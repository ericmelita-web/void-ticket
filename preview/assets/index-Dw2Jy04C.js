var e0=Object.defineProperty;var n0=(i,t,e)=>t in i?e0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Q=(i,t,e)=>n0(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zc="188",i0=0,Sh=1,s0=2,a0=0,to=1,r0=2,Da=3,xs=0,On=1,bn=2,Qs=0,Oa=1,Mh=2,yh=3,bh=4,o0=5,$s=100,l0=101,c0=102,d0=103,h0=104,u0=200,f0=201,p0=202,m0=203,Hu=204,Vu=205,g0=206,v0=207,x0=208,_0=209,S0=210,M0=211,y0=212,b0=213,T0=214,Jl=0,Ql=1,jl=2,za=3,tc=4,ec=5,nc=6,ic=7,Wu=0,w0=1,E0=2,Di=0,Xu=1,qu=2,Yu=3,Ku=4,$u=5,Zu=6,Ju=7,Qu=300,ts=301,_s=302,eo=303,no=304,Ss=1e3,li=1001,sc=1002,Zt=1003,ul=1004,Th=1005,hn=1006,A0=1007,ra=1008,Xn=1009,ju=1010,tf=1011,Ha=1012,Jc=1013,xi=1014,ri=1015,_i=1016,Qc=1017,jc=1018,oa=1020,ef=35902,nf=35899,sf=1021,af=1022,vi=1023,Ui=1026,Ci=1027,rf=1028,td=1029,Ms=1030,ed=1031,nd=1033,io=33776,so=33777,ao=33778,ro=33779,ac=35840,rc=35841,oc=35842,lc=35843,cc=36196,dc=37492,hc=37496,uc=37488,fc=37489,uo=37490,pc=37491,mc=37808,gc=37809,vc=37810,xc=37811,_c=37812,Sc=37813,Mc=37814,yc=37815,bc=37816,Tc=37817,wc=37818,Ec=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Lc=36495,Ic=36283,Dc=36284,fo=36285,kc=36286,R0=3200,Nc=0,C0=1,Qi="",Kt="srgb",po="srgb-linear",mo="linear",Ie="srgb",fl=7680,P0=519,L0=512,I0=513,D0=514,of=515,k0=516,N0=517,lf=518,cf=519,U0=35044,wh="300 es",ci=2e3,Va=2001;function O0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function F0(){const i=Wa("canvas");return i.style.display="block",i}const Eh={};function Ah(...i){const t="THREE."+i.shift();console.log(t,...i)}function df(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=df(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=df(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pi(...i){const t=i.join(" ");t in Eh||(Eh[t]=!0,qt(...i))}function B0(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const G0={[Jl]:Jl,[jl]:nc,[tc]:tc,[za]:ec,[Ql]:Ql,[nc]:jl,[ic]:ic,[ec]:za};class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pl=Math.PI/180,go=180/Math.PI;function qa(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function z0(i,t){return(i%t+t)%t}function ml(i,t,e){return(1-e)*i+e*t}function Uc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function id(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function H0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function V0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=id(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Id=class Id{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Id.prototype.isVector2=!0;let kt=Id;class ha{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=a[r+0],p=a[r+1],v=a[r+2],x=a[r+3];if(h!==x||l!==u||c!==p||d!==v){let m=l*u+c*p+d*v+h*x;m<0&&(u=-u,p=-p,v=-v,x=-x,m=-m);let f=1-o;if(m<.9995){const _=Math.acos(m),w=Math.sin(_);f=Math.sin(f*_)/w,o=Math.sin(o*_)/w,l=l*f+u*o,c=c*f+p*o,d=d*f+v*o,h=h*f+x*o}else{l=l*f+u*o,c=c*f+p*o,d=d*f+v*o,h=h*f+x*o;const _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=a[r],u=a[r+1],p=a[r+2],v=a[r+3];return t[e]=o*v+d*h+l*p-c*u,t[e+1]=l*v+d*u+c*h-o*p,t[e+2]=c*v+d*p+o*u-l*h,t[e+3]=d*v-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(a/2),u=l(n/2),p=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*p*v,this._y=c*p*h-u*d*v,this._z=c*d*v+u*p*h,this._w=c*d*h-u*p*v;break;case"YXZ":this._x=u*d*h+c*p*v,this._y=c*p*h-u*d*v,this._z=c*d*v-u*p*h,this._w=c*d*h+u*p*v;break;case"ZXY":this._x=u*d*h-c*p*v,this._y=c*p*h+u*d*v,this._z=c*d*v+u*p*h,this._w=c*d*h-u*p*v;break;case"ZYX":this._x=u*d*h-c*p*v,this._y=c*p*h+u*d*v,this._z=c*d*v-u*p*h,this._w=c*d*h+u*p*v;break;case"YZX":this._x=u*d*h+c*p*v,this._y=c*p*h+u*d*v,this._z=c*d*v-u*p*h,this._w=c*d*h-u*p*v;break;case"XZY":this._x=u*d*h-c*p*v,this._y=c*p*h-u*d*v,this._z=c*d*v+u*p*h,this._w=c*d*h+u*p*v;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-n*c,this._z=a*d+r*c+n*l-s*o,this._w=r*d-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Dd=class Dd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*n),d=2*(o*e-a*s),h=2*(a*n-r*e);return this.x=e+l*c+r*h-o*d,this.y=n+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dd.prototype.isVector3=!0;let A=Dd;const gl=new A,Rh=new ha,kd=class kd{constructor(t,e,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c)}set(t,e,n,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],v=n[8],x=s[0],m=s[3],f=s[6],_=s[1],w=s[4],S=s[7],E=s[2],b=s[5],g=s[8];return a[0]=r*x+o*_+l*E,a[3]=r*m+o*w+l*b,a[6]=r*f+o*S+l*g,a[1]=c*x+d*_+h*E,a[4]=c*m+d*w+h*b,a[7]=c*f+d*S+h*g,a[2]=u*x+p*_+v*E,a[5]=u*m+p*w+v*b,a[8]=u*f+p*S+v*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-n*a*d+n*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,u=o*l-d*a,p=c*a-r*l,v=e*h+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=h*x,t[1]=(s*c-d*n)*x,t[2]=(o*n-s*r)*x,t[3]=u*x,t[4]=(d*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kd.prototype.isMatrix3=!0;let Jt=kd;const vl=new Jt,Ch=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){const i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ie&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ie&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:t,whitePoint:n,transfer:mo,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}const _e=W0();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ks;class X0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=Wa("canvas")),ks.width=t.width,ks.height=t.height;const s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ki(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let q0=0;class sd{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(xl(s[r].image)):a.push(xl(s[r]))}else a=xl(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?X0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let Y0=0;const _l=new A;class gn extends ys{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,n=li,s=li,a=hn,r=ra,o=vi,l=Xn,c=gn.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=qa(),this.name="",this.source=new sd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Qu;gn.DEFAULT_ANISOTROPY=1;const Nd=class Nd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ue(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],v=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,S=(p+1)/2,E=(f+1)/2,b=(d+u)/4,g=(h+x)/4,T=(v+m)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=b/n,a=g/n):S>E?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=b/s,a=T/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=T/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-v)*(m-v)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(h-x)/_,this.z=(u-d)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nd.prototype.isVector4=!0;let Ge=Nd;class K0 extends ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new gn({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sd(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends K0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hf extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $0 extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ro=class Ro{constructor(t,e,n,s,a,r,o,l,c,d,h,u,p,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,c,d,h,u,p,v,x,m)}set(t,e,n,s,a,r,o,l,c,d,h,u,p,v,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=v,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),a=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,p=r*h,v=o*d,x=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+v*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=v+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,v=c*d,x=c*h;e[0]=u+x*o,e[4]=v*o-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=p*o-v,e[6]=x+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,v=c*d,x=c*h;e[0]=u-x*o,e[4]=-r*h,e[8]=v+p*o,e[1]=p+v*o,e[5]=r*d,e[9]=x-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,p=r*h,v=o*d,x=o*h;e[0]=l*d,e[4]=v*c-p,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=p*c-v,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,v=o*l,x=o*c;e[0]=l*d,e[4]=x-u*h,e[8]=v*h+p,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*h+v,e[10]=u-x*h}else if(t.order==="XZY"){const u=r*l,p=r*c,v=o*l,x=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+x,e[5]=r*d,e[9]=p*h-v,e[2]=v*h-p,e[6]=o*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Hi.crossVectors(n,Hn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Hi.crossVectors(n,Hn)),Hi.normalize(),Tr.crossVectors(Hn,Hi),s[0]=Hi.x,s[4]=Tr.x,s[8]=Hn.x,s[1]=Hi.y,s[5]=Tr.y,s[9]=Hn.y,s[2]=Hi.z,s[6]=Tr.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],v=n[2],x=n[6],m=n[10],f=n[14],_=n[3],w=n[7],S=n[11],E=n[15],b=s[0],g=s[4],T=s[8],L=s[12],C=s[1],O=s[5],F=s[9],I=s[13],V=s[2],X=s[6],et=s[10],H=s[14],at=s[3],B=s[7],it=s[11],st=s[15];return a[0]=r*b+o*C+l*V+c*at,a[4]=r*g+o*O+l*X+c*B,a[8]=r*T+o*F+l*et+c*it,a[12]=r*L+o*I+l*H+c*st,a[1]=d*b+h*C+u*V+p*at,a[5]=d*g+h*O+u*X+p*B,a[9]=d*T+h*F+u*et+p*it,a[13]=d*L+h*I+u*H+p*st,a[2]=v*b+x*C+m*V+f*at,a[6]=v*g+x*O+m*X+f*B,a[10]=v*T+x*F+m*et+f*it,a[14]=v*L+x*I+m*H+f*st,a[3]=_*b+w*C+S*V+E*at,a[7]=_*g+w*O+S*X+E*B,a[11]=_*T+w*F+S*et+E*it,a[15]=_*L+w*I+S*H+E*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],v=t[3],x=t[7],m=t[11],f=t[15],_=l*p-c*u,w=o*p-c*h,S=o*u-l*h,E=r*p-c*d,b=r*u-l*d,g=r*h-o*d;return e*(x*_-m*w+f*S)-n*(v*_-m*E+f*b)+s*(v*w-x*E+f*g)-a*(v*S-x*b+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(r*d-o*c)-n*(a*d-o*l)+s*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],v=t[12],x=t[13],m=t[14],f=t[15],_=e*o-n*r,w=e*l-s*r,S=e*c-a*r,E=n*l-s*o,b=n*c-a*o,g=s*c-a*l,T=d*x-h*v,L=d*m-u*v,C=d*f-p*v,O=h*m-u*x,F=h*f-p*x,I=u*f-p*m,V=_*I-w*F+S*O+E*C-b*L+g*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/V;return t[0]=(o*I-l*F+c*O)*X,t[1]=(s*F-n*I-a*O)*X,t[2]=(x*g-m*b+f*E)*X,t[3]=(u*b-h*g-p*E)*X,t[4]=(l*C-r*I-c*L)*X,t[5]=(e*I-s*C+a*L)*X,t[6]=(m*S-v*g-f*w)*X,t[7]=(d*g-u*S+p*w)*X,t[8]=(r*F-o*C+c*T)*X,t[9]=(n*C-e*F-a*T)*X,t[10]=(v*b-x*S+f*_)*X,t[11]=(h*S-d*b-p*_)*X,t[12]=(o*L-r*O-l*T)*X,t[13]=(e*O-n*L+s*T)*X,t[14]=(x*w-v*E-m*_)*X,t[15]=(d*E-h*w+u*_)*X,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,h=o+o,u=a*c,p=a*d,v=a*h,x=r*d,m=r*h,f=o*h,_=l*c,w=l*d,S=l*h,E=n.x,b=n.y,g=n.z;return s[0]=(1-(x+f))*E,s[1]=(p+S)*E,s[2]=(v-w)*E,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(u+f))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(v+w)*g,s[9]=(m-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Ns.set(s[0],s[1],s[2]).length();const o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ni.copy(this);const c=1/r,d=1/o,h=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=d,ni.elements[5]*=d,ni.elements[6]*=d,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=ci,l=!1){const c=this.elements,d=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let v,x;if(l)v=a/(r-a),x=r*a/(r-a);else if(o===ci)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Va)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=ci,l=!1){const c=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s);let v,x;if(l)v=1/(r-a),x=r/(r-a);else if(o===ci)v=-2/(r-a),x=-(r+a)/(r-a);else if(o===Va)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ro.prototype.isMatrix4=!0;let Fe=Ro;const Ns=new A,ni=new Fe,Z0=new A(0,0,0),J0=new A(1,1,1),Hi=new A,Tr=new A,Hn=new A,Lh=new Fe,Ih=new ha;class es{constructor(t=0,e=0,n=0,s=es.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}es.DEFAULT_ORDER="XYZ";class ad{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Q0=0;const Dh=new A,Us=new ha,Ti=new Fe,wr=new A,Ea=new A,j0=new A,tm=new ha,kh=new A(1,0,0),Nh=new A(0,1,0),Uh=new A(0,0,1),Oh={type:"added"},em={type:"removed"},Os={type:"childadded",child:null},Sl={type:"childremoved",child:null};let Ml=!0,yl=!0;class Fn extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fn.DEFAULT_UP.clone();const t=new A,e=new es,n=new ha,s=new A(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Jt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new ad,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Ea,wr,this.up):Ti.lookAt(wr,Ea,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Ti),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),Os.child=t,this.dispatchEvent(Os),Os.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(t.shapes,h)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=t}}Fn.DEFAULT_UP=new A(0,1,0);class xe extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nm={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class pe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=z0(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Tl(r,a,t+1/3),this.g=Tl(r,a,t),this.b=Tl(r,a,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Kt){function n(a){a!==void 0&&parseFloat(a)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kt){const n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kt){return _e.workingToColorSpace(Sn.copy(this),t),Math.round(ue(Sn.r*255,0,255))*65536+Math.round(ue(Sn.g*255,0,255))*256+Math.round(ue(Sn.b*255,0,255))}getHexString(t=Kt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,a=Sn.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-n)/h+2;break;case a:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=Kt){_e.workingToColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==Kt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(cs),ii.s===0&&(ii.h=cs.h),cs.s===0&&(cs.h=ii.h);const n=ml(ii.h,cs.h,e),s=ml(ii.s,cs.s,e),a=ml(ii.l,cs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new pe;pe.NAMES=uf;class rd{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(t),this.near=e,this.far=n}clone(){return new rd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fh extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const si=new A,wi=new A,wl=new A,Ei=new A,Fs=new A,Bs=new A,Bh=new A,El=new A,Al=new A,Rl=new A,Cl=new Ge,Pl=new Ge,Ll=new Ge;class ji{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){si.subVectors(s,e),wi.subVectors(n,e),wl.subVectors(t,e);const r=si.dot(si),o=si.dot(wi),l=si.dot(wl),c=wi.dot(wi),d=wi.dot(wl),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,p=(c*l-o*d)*u,v=(r*d-o*l)*u;return a.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ei.x),l.addScaledVector(r,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return Cl.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Cl,a.x),r.addScaledVector(Pl,a.y),r.addScaledVector(Ll,a.z),r}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),wi.subVectors(t,e),si.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),si.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ji.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return ji.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;Fs.subVectors(s,n),Bs.subVectors(a,n),El.subVectors(t,n);const l=Fs.dot(El),c=Bs.dot(El);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,s);const d=Fs.dot(Al),h=Bs.dot(Al);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),e.copy(n).addScaledVector(Fs,r);Rl.subVectors(t,a);const p=Fs.dot(Rl),v=Bs.dot(Rl);if(v>=0&&p<=v)return e.copy(a);const x=p*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Bs,o);const m=d*v-p*h;if(m<=0&&h-d>=0&&p-v>=0)return Bh.subVectors(a,s),o=(h-d)/(h-d+(p-v)),e.copy(s).addScaledVector(Bh,o);const f=1/(m+x+u);return r=x*f,o=u*f,e.copy(n).addScaledVector(Fs,r).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ya{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ai):ai.fromBufferAttribute(a,r),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),Ar.subVectors(this.max,Aa),Gs.subVectors(t.a,Aa),zs.subVectors(t.b,Aa),Hs.subVectors(t.c,Aa),!Il(im,Gs,zs,Hs,Ar)))return!1;Vi.subVectors(zs,Gs),Wi.subVectors(Hs,zs),ds.subVectors(Gs,Hs);let e=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return Il(e,Gs,zs,Hs,Ar)?(Rr.crossVectors(Vi,Wi),e=[Rr.x,Rr.y,Rr.z],Il(e,Gs,zs,Hs,Ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ai=[new A,new A,new A,new A,new A,new A,new A,new A],ai=new A,Er=new Ya,Gs=new A,zs=new A,Hs=new A,Vi=new A,Wi=new A,ds=new A,Aa=new A,Ar=new A,Rr=new A,hs=new A,im=[1,0,0,0,1,0,0,0,1];function Il(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){hs.fromArray(i,a);const o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),d=n.dot(hs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const je=new A,Cr=new kt;let sm=0;class Ni extends ys{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=U0,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=t!==void 0?id(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):H0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):V0(t,this.array)}}class ff extends Ni{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pf extends Ni{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Ni{constructor(t,e,n){super(new Float32Array(t),e,n)}}const am=new Ya,Ra=new A,Dl=new A;class Co{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);const e=Ra.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Dl)),this.expandByPoint(Ra.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rm=0;const $n=new Fe,kl=new Fn,Vs=new A,Vn=new Ya,Ca=new Ya,ui=new A,Pr=new A,Lr=new A;class tn extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O0(t)?pf:ff)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return kl.lookAt(t),kl.updateMatrix(),this.applyMatrix4(kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ya);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Vn.setFromBufferAttribute(a),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Vn.min),Lr.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Pr),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Pr.addVectors(Vn.min,Ca.min),Lr.addVectors(Vn.max,Ca.max),Vn.expandByPoint(Pr),Vn.expandByPoint(Lr)):(Vn.expandByPoint(Ca.min),Vn.expandByPoint(Ca.max))}Vn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)ui.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ui.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),ui.add(Vs)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new A,l[L]=new A;const d=new A,h=new A,u=new A,p=new kt,v=new kt,x=new kt,m=new A,f=new A;function _(L,C,O){c[L]=c[C]=c[O]=1,d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,O),p.fromBufferAttribute(a,L),v.fromBufferAttribute(a,C),x.fromBufferAttribute(a,O),h.sub(d),u.sub(d),v.sub(p),x.sub(p);const F=1/(v.x*x.y-x.x*v.y);isFinite(F)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(F),f.copy(u).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(F),o[L].add(m),o[C].add(m),o[O].add(m),l[L].add(f),l[C].add(f),l[O].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,C=w.length;L<C;++L){const O=w[L],F=O.start,I=O.count;for(let V=F,X=Math.min(t.count,F+I);V<X;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const S=new A,E=new A,b=new A,g=new A;function T(L){b.fromBufferAttribute(s,L),g.copy(b);const C=o[L];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),E.crossVectors(g,C);const F=E.dot(l[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,F)}for(let L=0,C=n.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ni(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new A,a=new A,r=new A,o=new A,l=new A,c=new A,d=new A,h=new A;if(t)for(let u=0,p=t.count;u<p;u+=3){const v=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let p=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*d;for(let f=0;f<d;f++)u[v++]=c[p++]}return new Ni(u,d,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new A,om=new A,lm=new Jt;class $i{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Nl.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Nl),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let cm=0;class ua extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Oa,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Vu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ri=new A,Ul=new A,Ir=new A,Dr=new A;class od{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Dr.copy(this.origin).sub(Ul);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ir),o=Dr.dot(this.direction),l=-Dr.dot(Ir),c=Dr.lengthSq(),d=Math.abs(1-r*r);let h,u,p,v;if(d>0)if(h=r*l-o,u=r*o-l,v=a*d,h>=0)if(u>=-v)if(u<=v){const x=1/d;h*=x,u*=x,p=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),p=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ul).addScaledVector(Ir,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);const n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-r.x,u=t.y-r.y,p=t.z-r.z,v=e.x-r.x,x=e.y-r.y,m=e.z-r.z,f=n.x-r.x,_=n.y-r.y,w=n.z-r.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(d);let g,T,L,C,O,F,I,V,X,et,H,at;if(S>=E&&S>=b?(L=l,F=h,X=v,at=f,l>=0?(g=c,T=d,C=u,O=p,I=x,V=m,et=_,H=w):(g=d,T=c,C=p,O=u,I=m,V=x,et=w,H=_)):E>=b?(L=c,F=u,X=x,at=_,c>=0?(g=d,T=l,C=p,O=h,I=m,V=v,et=w,H=f):(g=l,T=d,C=h,O=p,I=v,V=m,et=f,H=w)):(L=d,F=p,X=m,at=w,d>=0?(g=l,T=c,C=h,O=u,I=v,V=x,et=f,H=_):(g=c,T=l,C=u,O=h,I=x,V=v,et=_,H=f)),L===0)return null;const B=g/L,it=T/L,st=1/L,bt=C-B*F,Ct=O-it*F,tt=I-B*X,vt=V-it*X,Mt=et-B*at,Ft=H-it*at,yt=Mt*vt-Ft*tt,Xt=bt*Ft-Ct*Mt,Ue=tt*Ct-vt*bt;if(s){if(yt<0||Xt<0||Ue<0)return null}else if((yt<0||Xt<0||Ue<0)&&(yt>0||Xt>0||Ue>0))return null;const Dt=yt+Xt+Ue;if(Dt===0)return null;const ce=st*(yt*F+Xt*X+Ue*at);return(Dt>0?ce<0:ce>0)?null:this.at(ce/Dt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mn extends ua{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gh=new Fe,us=new od,kr=new Co,zh=new A,Nr=new A,Ur=new A,Or=new A,Hh=new A,Vh=new A,Wh=new A,Fr=new kt,Br=new kt,Gr=new kt,Ol=new Ge,zr=new Ge,Xh=new A,Hr=new A;class U extends Fn{constructor(t=new tn,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){zr.setScalar(0);for(let c=0,d=r.length;c<d;c++){const h=l[c];h!==0&&(Ol.fromBufferAttribute(r[c],e),o?zr.addScaledVector(Ol,h):zr.addScaledVector(Ol.sub(n),h))}n.add(zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(a),us.copy(t.ray).recast(t.near),!(kr.containsPoint(us.origin)===!1&&(us.intersectSphere(kr,zh)===null||us.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Gh.copy(a).invert(),us.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){const m=u[v],f=r[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,E=w;S<E;S+=3){const b=o.getX(S),g=o.getX(S+1),T=o.getX(S+2);s=Vr(this,f,t,n,c,d,h,b,g,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=v,f=x;m<f;m+=3){const _=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Vr(this,r,t,n,c,d,h,_,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){const m=u[v],f=r[m.materialIndex],_=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,E=w;S<E;S+=3){const b=S,g=S+1,T=S+2;s=Vr(this,f,t,n,c,d,h,b,g,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=v,f=x;m<f;m+=3){const _=m,w=m+1,S=m+2;s=Vr(this,r,t,n,c,d,h,_,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function dm(i,t,e,n,s,a,r,o){let l;if(t.side===On?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===xs,o),l===null)return null;Hr.copy(o),Hr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Hr);return c<e.near||c>e.far?null:{distance:c,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,Nr),i.getVertexAttribute("position",l,Ur),i.getVertexAttribute("position",c,Or);const d=dm(i,t,e,n,Nr,Ur,Or,Xh);if(d){const h=new A;ji.getBarycoord(Xh,Nr,Ur,Or,h),s&&(i.getVertexAttribute("uv",o,Fr),i.getVertexAttribute("uv",l,Br),i.getVertexAttribute("uv",c,Gr),d.uv=new kt().addScaledVector(Fr,h.x).addScaledVector(Br,h.y).addScaledVector(Gr,h.z)),a&&(i.getVertexAttribute("uv1",o,Fr),i.getVertexAttribute("uv1",l,Br),i.getVertexAttribute("uv1",c,Gr),d.uv1=new kt().addScaledVector(Fr,h.x).addScaledVector(Br,h.y).addScaledVector(Gr,h.z)),r&&(i.getVertexAttribute("normal",o,Hh),i.getVertexAttribute("normal",l,Vh),i.getVertexAttribute("normal",c,Wh),d.normal=new A().addScaledVector(Hh,h.x).addScaledVector(Vh,h.y).addScaledVector(Wh,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new A,materialIndex:0};ji.getNormal(Nr,Ur,Or,u.normal),d.face=u,d.barycoord=h}return d}class hm extends gn{constructor(t=null,e=1,n=1,s,a,r,o,l,c=Zt,d=Zt,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fs=new Co,um=new kt(.5,.5),Wr=new A;class Xa{constructor(t=new $i,e=new $i,n=new $i,s=new $i,a=new $i,r=new $i){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],p=a[7],v=a[8],x=a[9],m=a[10],f=a[11],_=a[12],w=a[13],S=a[14],E=a[15];if(s[0].setComponents(c-r,p-d,f-v,E-_).normalize(),s[1].setComponents(c+r,p+d,f+v,E+_).normalize(),s[2].setComponents(c+o,p+h,f+x,E+w).normalize(),s[3].setComponents(c-o,p-h,f-x,E-w).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,f-m,E-S).normalize();else if(s[4].setComponents(c-l,p-u,f-m,E-S).normalize(),e===ci)s[5].setComponents(c+l,p+u,f+m,E+S).normalize();else if(e===Va)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);const e=um.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qh=new Fe;class ld{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];qh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xa),n[s].setFromProjectionMatrix(qh,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xa),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new ld().copy(this)}}class mf extends ua{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const vo=new A,xo=new A,Yh=new Fe,Pa=new od,Xr=new Co,Fl=new A,Kh=new A;class fm extends Fn{constructor(t=new tn,e=new mf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)vo.fromBufferAttribute(e,s-1),xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=vo.distanceTo(xo);t.setAttribute("lineDistance",new fe(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=a,t.ray.intersectsSphere(Xr)===!1)return;Yh.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(Yh);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let x=p,m=v-1;x<m;x+=c){const f=d.getX(x),_=d.getX(x+1),w=qr(this,t,Pa,l,f,_,x);w&&e.push(w)}if(this.isLineLoop){const x=d.getX(v-1),m=d.getX(p),f=qr(this,t,Pa,l,x,m,v-1);f&&e.push(f)}}else{const p=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let x=p,m=v-1;x<m;x+=c){const f=qr(this,t,Pa,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){const x=qr(this,t,Pa,l,v-1,p,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function qr(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),xo.fromBufferAttribute(o,a),e.distanceSqToSegment(vo,xo,Fl,Kh)>n)return;Fl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Fl);if(!(c<t.near||c>t.far))return{distance:c,point:Kh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const $h=new A,Zh=new A;class pm extends fm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)$h.fromBufferAttribute(e,s),Zh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$h.distanceTo(Zh);t.setAttribute("lineDistance",new fe(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gf extends gn{constructor(t=[],e=ts,n,s,a,r,o,l,c,d){super(t,e,n,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Se extends gn{constructor(t,e,n,s,a,r,o,l,c){super(t,e,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class la extends gn{constructor(t,e,n=xi,s,a,r,o=Zt,l=Zt,c,d=Ui,h=1){if(d!==Ui&&d!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,s,a,r,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class vf extends la{constructor(t,e=xi,n=ts,s,a,r=Zt,o=Zt,l,c=Ui){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class xf extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yt extends tn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,p=0;v("z","y","x",-1,-1,n,e,t,r,a,0),v("z","y","x",1,-1,n,e,-t,r,a,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,a,4),v("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(h,2));function v(x,m,f,_,w,S,E,b,g,T,L){const C=S/g,O=E/T,F=S/2,I=E/2,V=b/2,X=g+1,et=T+1;let H=0,at=0;const B=new A;for(let it=0;it<et;it++){const st=it*O-I;for(let bt=0;bt<X;bt++){const Ct=bt*C-F;B[x]=Ct*_,B[m]=st*w,B[f]=V,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[f]=b>0?1:-1,d.push(B.x,B.y,B.z),h.push(bt/g),h.push(1-it/T),H+=1}}for(let it=0;it<T;it++)for(let st=0;st<g;st++){const bt=u+st+X*it,Ct=u+st+X*(it+1),tt=u+(st+1)+X*(it+1),vt=u+(st+1)+X*it;l.push(bt,Ct,vt),l.push(Ct,tt,vt),at+=6}o.addGroup(p,at,L),p+=at,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ps extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new A,d=new kt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ut extends tn{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],p=[];let v=0;const x=[],m=n/2;let f=0;_(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function _(){const S=new A,E=new A;let b=0;const g=(e-t)/n;for(let T=0;T<=a;T++){const L=[],C=T/a,O=C*(e-t)+t;for(let F=0;F<=s;F++){const I=F/s,V=I*l+o,X=Math.sin(V),et=Math.cos(V);E.x=O*X,E.y=-C*n+m,E.z=O*et,h.push(E.x,E.y,E.z),S.set(X,g,et).normalize(),u.push(S.x,S.y,S.z),p.push(I,1-C),L.push(v++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<a;L++){const C=x[L][T],O=x[L+1][T],F=x[L+1][T+1],I=x[L][T+1];(t>0||L!==0)&&(d.push(C,O,I),b+=3),(e>0||L!==a-1)&&(d.push(O,F,I),b+=3)}c.addGroup(f,b,0),f+=b}function w(S){const E=v,b=new kt,g=new A;let T=0;const L=S===!0?t:e,C=S===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),v++;const O=v;for(let F=0;F<=s;F++){const V=F/s*l+o,X=Math.cos(V),et=Math.sin(V);g.x=L*et,g.y=m*C,g.z=L*X,h.push(g.x,g.y,g.z),u.push(0,C,0),b.x=X*.5+.5,b.y=et*.5*C+.5,p.push(b.x,b.y),v++}for(let F=0;F<s;F++){const I=E+F,V=O+F;S===!0?d.push(V,V+1,I):d.push(V+1,V,I),T+=3}c.addGroup(f,T,S===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ms extends Ut{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ms(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cd extends tn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),c(n),d(),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(a.slice(),3)),this.setAttribute("uv",new fe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const w=new A,S=new A,E=new A;for(let b=0;b<e.length;b+=3)p(e[b+0],w),p(e[b+1],S),p(e[b+2],E),l(w,S,E,_)}function l(_,w,S,E){const b=E+1,g=[];for(let T=0;T<=b;T++){g[T]=[];const L=_.clone().lerp(S,T/b),C=w.clone().lerp(S,T/b),O=b-T;for(let F=0;F<=O;F++)F===0&&T===b?g[T][F]=L:g[T][F]=L.clone().lerp(C,F/O)}for(let T=0;T<b;T++)for(let L=0;L<2*(b-T)-1;L++){const C=Math.floor(L/2);L%2===0?(u(g[T][C+1]),u(g[T+1][C]),u(g[T][C])):(u(g[T][C+1]),u(g[T+1][C+1]),u(g[T+1][C]))}}function c(_){const w=new A;for(let S=0;S<a.length;S+=3)w.x=a[S+0],w.y=a[S+1],w.z=a[S+2],w.normalize().multiplyScalar(_),a[S+0]=w.x,a[S+1]=w.y,a[S+2]=w.z}function d(){const _=new A;for(let w=0;w<a.length;w+=3){_.x=a[w+0],_.y=a[w+1],_.z=a[w+2];const S=m(_)/2/Math.PI+.5,E=f(_)/Math.PI+.5;r.push(S,1-E)}v(),h()}function h(){for(let _=0;_<r.length;_+=6){const w=r[_+0],S=r[_+2],E=r[_+4],b=Math.max(w,S,E),g=Math.min(w,S,E);b>.9&&g<.1&&(w<.2&&(r[_+0]+=1),S<.2&&(r[_+2]+=1),E<.2&&(r[_+4]+=1))}}function u(_){a.push(_.x,_.y,_.z)}function p(_,w){const S=_*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function v(){const _=new A,w=new A,S=new A,E=new A,b=new kt,g=new kt,T=new kt;for(let L=0,C=0;L<a.length;L+=9,C+=6){_.set(a[L+0],a[L+1],a[L+2]),w.set(a[L+3],a[L+4],a[L+5]),S.set(a[L+6],a[L+7],a[L+8]),b.set(r[C+0],r[C+1]),g.set(r[C+2],r[C+3]),T.set(r[C+4],r[C+5]),E.copy(_).add(w).add(S).divideScalar(3);const O=m(E);x(b,C+0,_,O),x(g,C+2,w,O),x(T,C+4,S,O)}}function x(_,w,S,E){E<0&&_.x===1&&(r[w]=_.x-1),S.x===0&&S.z===0&&(r[w]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cd(t.vertices,t.indices,t.radius,t.detail)}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const a=n.length;let r;e?r=e:r=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(a-1);const d=n[s],u=n[s+1]-d,p=(r-d)/u;return(s+p)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new kt:new A);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new A,s=[],a=[],r=[],o=new A,l=new Fe;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new A)}a[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ue(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,v))}r[p].crossVectors(s[p],a[p])}if(e===!0){let p=Math.acos(ue(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let v=1;v<=t;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class _f extends Fi{constructor(t=0,e=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mm extends _f{constructor(t,e,n,s,a,r){super(t,e,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function dd(){let i=0,t=0,e=0,n=0;function s(a,r,o,l){i=a,t=o,e=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,p=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,p*=d,s(r,o,u,p)},calc:function(a){const r=a*a,o=r*a;return i+t*a+e*r+n*o}}}const Jh=new A,Qh=new A,Bl=new dd,Gl=new dd,zl=new dd;class qi extends Fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(Qh.subVectors(s[0],s[1]).add(s[0]),c=Qh);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(Jh.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Jh),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),Bl.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,v,x,m),Gl.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,v,x,m),zl.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,v,x,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Gl.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),zl.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(Bl.calc(l),Gl.calc(l),zl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jh(i,t,e,n,s){const a=(n-t)*.5,r=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+a+r)*l+(-3*e+3*n-2*a-r)*o+a*i+e}function gm(i,t){const e=1-i;return e*e*t}function vm(i,t){return 2*(1-i)*i*t}function xm(i,t){return i*i*t}function Fa(i,t,e,n){return gm(i,t)+vm(i,e)+xm(i,n)}function _m(i,t){const e=1-i;return e*e*e*t}function Sm(i,t){const e=1-i;return 3*e*e*i*t}function Mm(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function Ba(i,t,e,n,s){return _m(i,t)+Sm(i,e)+Mm(i,n)+ym(i,s)}class bm extends Fi{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ba(t,s.x,a.x,r.x,o.x),Ba(t,s.y,a.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tm extends Fi{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Ba(t,s.x,a.x,r.x,o.x),Ba(t,s.y,a.y,r.y,o.y),Ba(t,s.z,a.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wm extends Fi{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Em extends Fi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Am extends Fi{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Fa(t,s.x,a.x,r.x),Fa(t,s.y,a.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sf extends Fi{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,a=this.v1,r=this.v2;return n.set(Fa(t,s.x,a.x,r.x),Fa(t,s.y,a.y,r.y),Fa(t,s.z,a.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rm extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(jh(o,l.x,c.x,d.x,h.x),jh(o,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var Cm=Object.freeze({__proto__:null,ArcCurve:mm,CatmullRomCurve3:qi,CubicBezierCurve:bm,CubicBezierCurve3:Tm,EllipseCurve:_f,LineCurve:wm,LineCurve3:Em,QuadraticBezierCurve:Am,QuadraticBezierCurve3:Sf,SplineCurve:Rm});class _o extends cd{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _o(t.radius,t.detail)}}class Te extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=t/o,u=e/l,p=[],v=[],x=[],m=[];for(let f=0;f<d;f++){const _=f*u-r;for(let w=0;w<c;w++){const S=w*h-a;v.push(S,-_,0),x.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){const w=_+c*f,S=_+c*(f+1),E=_+1+c*(f+1),b=_+1+c*f;p.push(w,S,b),p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}class hd extends tn{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=t;const u=(e-t)/s,p=new A,v=new kt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const f=a+m/n*r;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/e+1)/2,v.y=(p.y/e+1)/2,d.push(v.x,v.y)}h+=u}for(let x=0;x<s;x++){const m=x*(n+1);for(let f=0;f<n;f++){const _=f+m,w=_,S=_+n+1,E=_+n+2,b=_+1;o.push(w,S,b),o.push(S,E,b)}}this.setIndex(o),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xe extends tn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new A,u=new A,p=[],v=[],x=[],m=[];for(let f=0;f<=n;f++){const _=[],w=f/n,S=r+w*o,E=t*Math.cos(S),b=Math.sqrt(t*t-E*E);let g=0;f===0&&r===0?g=.5/e:f===n&&l===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){const L=T/e,C=s+L*a;h.x=-b*Math.cos(C),h.y=E,h.z=b*Math.sin(C),v.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(L+g,1-w),_.push(c++)}d.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const w=d[f][_+1],S=d[f][_],E=d[f+1][_],b=d[f+1][_+1];(f!==0||r>0)&&p.push(w,S,b),(f!==n-1||l<Math.PI)&&p.push(S,E,b)}this.setIndex(p),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class yn extends tn{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new A,p=new A,v=new A;for(let x=0;x<=n;x++){const m=r+x/n*o;for(let f=0;f<=s;f++){const _=f/s*a;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),v.subVectors(p,u).normalize(),d.push(v.x,v.y,v.z),h.push(f/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const f=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,w=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(f,_,S),l.push(_,w,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Zi extends tn{constructor(t=new Sf(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const r=t.computeFrenetFrames(e,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new A,l=new A,c=new kt;let d=new A;const h=[],u=[],p=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function x(){for(let w=0;w<e;w++)m(w);m(a===!1?e:0),_(),f()}function m(w){d=t.getPointAt(w/e,d);const S=r.normals[w],E=r.binormals[w];for(let b=0;b<=s;b++){const g=b/s*Math.PI*2,T=Math.sin(g),L=-Math.cos(g);l.x=L*S.x+T*E.x,l.y=L*S.y+T*E.y,l.z=L*S.z+T*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){const E=(s+1)*(w-1)+(S-1),b=(s+1)*w+(S-1),g=(s+1)*w+S,T=(s+1)*(w-1)+S;v.push(E,b,T),v.push(b,g,T)}}function _(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Zi(new Cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ca(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(tu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){const t={};for(let e=0;e<i.length;e++){const n=ca(i[e]);for(const s in n)t[s]=n[s]}return t}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const Lm={clone:ca,merge:Pn};var Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends ua{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ca(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new A().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class km extends ns{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ne extends ua{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nm extends ua{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=R0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Um extends ua{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(eu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!eu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function eu(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Om{constructor(t,e,n){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Fm=new Om;class ud{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ud.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ws=new WeakMap;class Bm extends ud{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Hl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let h=Ws.get(r);h===void 0&&(h=[],Ws.set(r,h)),h.push({onLoad:e,onError:s})}return r}const o=Wa("img");function l(){d(),e&&e(this);const h=Ws.get(this)||[];for(let u=0;u<h.length;u++){const p=h[u];p.onLoad&&p.onLoad(this)}Ws.delete(this),a.manager.itemEnd(t)}function c(h){d(),s&&s(h),Hl.remove(`image:${t}`);const u=Ws.get(this)||[];for(let p=0;p<u.length;p++){const v=u[p];v.onError&&v.onError(h)}Ws.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hl.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Gm extends ud{constructor(t){super(t)}load(t,e,n,s){const a=new gn,r=new Bm(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,s),a}}class fd extends Fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class zm extends fd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Vl=new Fe,nu=new A,iu=new A;class yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Va||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yr=new A,Kr=new ha,fi=new A;class bf extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yr,Kr,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Kr,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yr,Kr,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Kr,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Xi=new A,su=new kt,au=new kt;class Wn extends bf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,su,au),e.subVectors(au,su)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hm extends yf{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=go*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class ru extends fd{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Hm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Vm extends yf{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}}class Le extends fd{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Tf extends bf{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xs=-90,qs=1;class pd extends Fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Wn(Xs,qs,t,e);s.layers=this.layers,this.add(s);const a=new Wn(Xs,qs,t,e);a.layers=this.layers,this.add(a);const r=new Wn(Xs,qs,t,e);r.layers=this.layers,this.add(r);const o=new Wn(Xs,qs,t,e);o.layers=this.layers,this.add(o);const l=new Wn(Xs,qs,t,e);l.layers=this.layers,this.add(l);const c=new Wn(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wm extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const ou=new Fe;class Xm{constructor(t,e,n=0,s=1/0){this.ray=new od(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ad,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,n=[]){return Oc(t,this,n,e),n.sort(lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Oc(t[s],this,n,e);return n.sort(lu),n}}function lu(i,t){return i.distance-t.distance}function Oc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let r=0,o=a.length;r<o;r++)Oc(a[r],t,e,!0)}}class qm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,qt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function cu(i,t,e,n){const s=Ym(n);switch(e){case sf:return i*t;case rf:return i*t/s.components*s.byteLength;case td:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case ed:return i*t*2/s.components*s.byteLength;case af:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case nd:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case lc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case dc:case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:case uo:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case Xn:case ju:return{byteLength:1,components:1};case Ha:case tf:case _i:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case xi:case Jc:case ri:return{byteLength:4,components:1};case ef:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zc}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wf(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Km(i){const t=new WeakMap;function e(l,c){const d=l.array,h=l.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,h),l.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){const h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){const x=u[p],m=u[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let v=0,x=u.length;v<x;v++){const m=u[v];i.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var $m=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,_g=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Yg=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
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
#endif`,cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vv=`#ifdef USE_NORMALMAP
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
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dv=`float getShadowMask() {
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
}`,kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform float backgroundBlurriness;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,_1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,M1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:$m,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:jm,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:ag,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:vg,common:xg,defaultnormal_vertex:_g,displacementmap_pars_vertex:Sg,displacementmap_vertex:Mg,emissivemap_fragment:yg,emissivemap_pars_fragment:bg,colorspace_fragment:Tg,colorspace_pars_fragment:wg,envmap_fragment:Eg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:Gg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Ig,fog_fragment:Dg,fog_pars_fragment:kg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Fg,lights_pars_begin:Bg,lights_toon_fragment:zg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Kg,lights_fragment_end:$g,lightprobes_pars_fragment:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:tv,map_fragment:ev,map_pars_fragment:nv,map_particle_fragment:iv,map_particle_pars_fragment:sv,metalnessmap_fragment:av,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:lv,morphnormal_vertex:cv,morphtarget_pars_vertex:dv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:pv,normal_pars_vertex:mv,normal_vertex:gv,normalmap_pars_fragment:vv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:_v,clearcoat_pars_fragment:Sv,iridescence_pars_fragment:Mv,opaque_fragment:yv,packing:bv,premultiplied_alpha_fragment:Tv,project_vertex:wv,dithering_fragment:Ev,dithering_pars_fragment:Av,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Dv,skinbase_vertex:kv,skinning_pars_vertex:Nv,skinning_vertex:Uv,skinnormal_vertex:Ov,specularmap_fragment:Fv,specularmap_pars_fragment:Bv,tonemapping_fragment:Gv,tonemapping_pars_fragment:zv,transmission_fragment:Hv,transmission_pars_fragment:Vv,uv_pars_fragment:Wv,uv_pars_vertex:Xv,uv_vertex:qv,worldpos_vertex:Yv,background_vert:Kv,background_frag:$v,backgroundCube_vert:Zv,backgroundCube_frag:Jv,cube_vert:Qv,cube_frag:jv,depth_vert:t1,depth_frag:e1,distance_vert:n1,distance_frag:i1,equirect_vert:s1,equirect_frag:a1,linedashed_vert:r1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:d1,meshlambert_frag:h1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:v1,meshphysical_vert:x1,meshphysical_frag:_1,meshtoon_vert:S1,meshtoon_frag:M1,points_vert:y1,points_frag:b1,shadow_vert:T1,shadow_frag:w1,sprite_vert:E1,sprite_frag:A1};class md extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),a=new ns({name:"CubemapFromEquirect",uniforms:ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:Qs});a.uniforms.tEquirect.value=e;const r=new U(s,a),o=e.minFilter;return e.minFilter===ra&&(e.minFilter=hn),new pd(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class Ef{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pd(1,10,null),this._boxMesh=new U(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ts||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function So(i,t,e){return new md(i,{minFilter:ra,generateMipmaps:t,type:_i,colorSpace:po,depthBuffer:e})}function fa(i,t,e){return new ns({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:On,blending:Qs,depthTest:!1,depthWrite:!1})}function du(i){return fa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hu(i){return fa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const R1=256,uu=256,C1=512;class P1{constructor(t){this._cubeMapGenerator=new Ef(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Uc(6/a),16),R1),o=Math.min(2*r,uu),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=So(r,!1,!1),n.texture.minFilter=hn);const h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=L1());const u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ts||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Uc(s),uu),C1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=So(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function L1(){return fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Et={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},gi={basic:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Pn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Pn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new pe(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Pn([Et.points,Et.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Pn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Pn([Et.common,Et.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Pn([Et.sprite,Et.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Pn([Et.common,Et.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Pn([Et.lights,Et.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};gi.physical={uniforms:Pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const $r={r:0,b:0,g:0},I1=new Fe,Af=new Jt;Af.set(-1,0,0,0,1,0,0,0,1);function D1(i,t,e,n,s,a){const r=new pe(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null,p=new WeakMap,v=null;function x(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){const g=b.mapping;(g===ts||g===_s||g===eo||g===no)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){const b=E.background;let g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));const T=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new P1(i)),g.renderTarget=v.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function f(E){let b=!1;const g=x(E);g===null?w(r,o):g&&g.isColor&&(w(g,1),b=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,b){const g=x(b);g&&g.isCubeTexture?(c===void 0&&(c=new U(new Yt(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:ca(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=_e.getTransfer(g.colorSpace)!==Ie,(d!==g||h!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new U(new Te(2,2),new ns({name:"BackgroundMaterial",uniforms:ca(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(g.colorSpace)!==Ie,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,h=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,b){E.getRGB($r,Mf(i)),e.buffers.color.setClear($r.r,$r.g,$r.b,b,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(E,b=1){r.set(E),o=b,w(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(r,o)},render:f,addToRenderList:_,dispose:S}}function k1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(O,F,I,V,X){let et=!1;const H=h(O,V,I,F);a!==H&&(a=H,c(a.object)),et=p(O,V,I,X),et&&v(O,V,I,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(et||r)&&(r=!1,S(O,F,I,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function d(O){return i.deleteVertexArray(O)}function h(O,F,I,V){const X=V.wireframe===!0;let et=n[F.id];et===void 0&&(et={},n[F.id]=et);const H=O.isInstancedMesh===!0?O.id:0;let at=et[H];at===void 0&&(at={},et[H]=at);let B=at[I.id];B===void 0&&(B={},at[I.id]=B);let it=B[X];return it===void 0&&(it=u(l()),B[X]=it),it}function u(O){const F=[],I=[],V=[];for(let X=0;X<e;X++)F[X]=0,I[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:V,object:O,attributes:{},index:null}}function p(O,F,I,V){const X=a.attributes,et=F.attributes;let H=0;const at=I.getAttributes();for(const B in at)if(at[B].location>=0){const st=X[B];let bt=et[B];if(bt===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;H++}return a.attributesNum!==H||a.index!==V}function v(O,F,I,V){const X={},et=F.attributes;let H=0;const at=I.getAttributes();for(const B in at)if(at[B].location>=0){let st=et[B];st===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(st=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(st=O.instanceColor));const bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),X[B]=bt,H++}a.attributes=X,a.attributesNum=H,a.index=V}function x(){const O=a.newAttributes;for(let F=0,I=O.length;F<I;F++)O[F]=0}function m(O){f(O,0)}function f(O,F){const I=a.newAttributes,V=a.enabledAttributes,X=a.attributeDivisors;I[O]=1,V[O]===0&&(i.enableVertexAttribArray(O),V[O]=1),X[O]!==F&&(i.vertexAttribDivisor(O,F),X[O]=F)}function _(){const O=a.newAttributes,F=a.enabledAttributes;for(let I=0,V=F.length;I<V;I++)F[I]!==O[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function w(O,F,I,V,X,et,H){H===!0?i.vertexAttribIPointer(O,F,I,X,et):i.vertexAttribPointer(O,F,I,V,X,et)}function S(O,F,I,V){x();const X=V.attributes,et=I.getAttributes(),H=F.defaultAttributeValues;for(const at in et){const B=et[at];if(B.location>=0){let it=X[at];if(it===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(it=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(it=O.instanceColor)),it!==void 0){const st=it.normalized,bt=it.itemSize,Ct=t.get(it);if(Ct===void 0)continue;const tt=Ct.buffer,vt=Ct.type,Mt=Ct.bytesPerElement,Ft=vt===i.INT||vt===i.UNSIGNED_INT||it.gpuType===Jc;if(it.isInterleavedBufferAttribute){const yt=it.data,Xt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Ue=it.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Dt=0;Dt<B.locationSize;Dt++)f(B.location+Dt,yt.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Dt=0;Dt<B.locationSize;Dt++)m(B.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Dt=0;Dt<B.locationSize;Dt++)w(B.location+Dt,bt/B.locationSize,vt,st,Xt*Mt,(Ue+bt/B.locationSize*Dt)*Mt,Ft)}else{if(it.isInstancedBufferAttribute){for(let yt=0;yt<B.locationSize;yt++)f(B.location+yt,it.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let yt=0;yt<B.locationSize;yt++)m(B.location+yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let yt=0;yt<B.locationSize;yt++)w(B.location+yt,bt/B.locationSize,vt,st,bt*Mt,bt/B.locationSize*yt*Mt,Ft)}}else if(H!==void 0){const st=H[at];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(B.location,st);break;case 3:i.vertexAttrib3fv(B.location,st);break;case 4:i.vertexAttrib4fv(B.location,st);break;default:i.vertexAttrib1fv(B.location,st)}}}}_()}function E(){L();for(const O in n){const F=n[O];for(const I in F){const V=F[I];for(const X in V){const et=V[X];for(const H in et)d(et[H].object),delete et[H];delete V[X]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;const F=n[O.id];for(const I in F){const V=F[I];for(const X in V){const et=V[X];for(const H in et)d(et[H].object),delete et[H];delete V[X]}}delete n[O.id]}function g(O){for(const F in n){const I=n[F];for(const V in I){const X=I[V];if(X[O.id]===void 0)continue;const et=X[O.id];for(const H in et)d(et[H].object),delete et[H];delete X[O.id]}}}function T(O){for(const F in n){const I=n[F],V=O.isInstancedMesh===!0?O.id:0,X=I[V];if(X!==void 0){for(const et in X){const H=X[et];for(const at in H)d(H[at].object),delete H[at];delete X[et]}delete I[V],Object.keys(I).length===0&&delete n[F]}}}function L(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function N1(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function r(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function U1(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==vi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const T=g===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Xn&&g!==ri&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(qt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:b}}function O1(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new $i,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const v=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||v===null||v.length===0||a&&!m)a?d(null):c();else{const _=a?0:n,w=_*4;let S=f.clippingState||null;l.value=S,S=d(v,u,w,p);for(let E=0;E!==w;++E)S[E]=e[E];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,v){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const f=p+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,S=p;w!==x;++w,S+=4)r.copy(h[w]).applyMatrix4(_,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const fu=256,F1=3,B1=20,Rf=256,Cf=16,G1=3,z1=new A,H1=new pe;class Mo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ef(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=z1}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(H1));const m=new pd(n,s,d);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=v,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fu,Uc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===_s?this._setSize(t.image.length===0?fu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=So(t,!1,!1),n=Math.log2(t)-F1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=So(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V1(),this._integrationMaterial=W1());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Cf);for(let r=0;r<=n;r++){const o=Mo.lodToRoughness(r,n);if(r>n-G1)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Rf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X1());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function V1(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function W1(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function X1(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B1}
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
	`)}function q1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?r(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===eo||p===no)if(t.has(u)){const v=t.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const x=new md(v.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,v=p===eo||p===no,x=p===ts||p===_s;if(v||x){let m=e.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Mo(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return v&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Mo(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===eo?u.mapping=ts:p===no&&(u.mapping=_s),u}function l(u){let p=0;const v=6;for(let x=0;x<v;x++)u[x]!==void 0&&p++;return p===v}function c(u){const p=u.target;p.removeEventListener("dispose",c);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Y1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function K1(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(const m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);const x=a.get(v);x&&(t.remove(x),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function d(v){const x=v.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function h(v){const x=v.index,m=v.attributes.position;let f=0;if(m===void 0)return;const _=x!==null?x.count:m.count-1,w=m.count>=65535?pf:ff,S=new w(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){const g=x.array;f=x.version;for(let T=0,L=0;T<_;T+=3){const C=g[T+0],O=g[T+1],F=g[T+2];E[L++]=C,E[L++]=O,E[L++]=O,E[L++]=F,E[L++]=F,E[L++]=C}}else{f=m.version;for(let g=0,T=0;g<_;g+=3){const L=g+0,C=g+1,O=g+2;E[T++]=L,E[T++]=C,E[T++]=C,E[T++]=O,E[T++]=O,E[T++]=L}}S.version=f;const b=a.get(v);b&&t.remove(b),a.set(v,S)}function u(v){const x=a.get(v);if(x){const m=v.index;m!==null&&x.version<m.version&&h(v)}else h(v);return a.get(v)}function p(){for(const v in s){const x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function $1(i,t,e){let n;function s(h){n=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,u){i.drawElements(n,u,a,h*r),e.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,h*r,p),e.update(u,n,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,h,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Z1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:be("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J1(i,t,e){const n=new WeakMap,s=new Ge;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let C=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var p=C;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;v===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let E=o.attributes.position.count*S,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const g=new Float32Array(E*b*4*h),T=new hf(g,E,b,h);T.type=ri,T.needsUpdate=!0;const L=S*4;for(let O=0;O<h;O++){const F=f[O],I=_[O],V=w[O],X=E*b*4*O;for(let et=0;et<F.count;et++){const H=et*L;v===!0&&(s.fromBufferAttribute(F,et),g[X+H+0]=s.x,g[X+H+1]=s.y,g[X+H+2]=s.z,g[X+H+3]=0),x===!0&&(s.fromBufferAttribute(I,et),g[X+H+4]=s.x,g[X+H+5]=s.y,g[X+H+6]=s.z,g[X+H+7]=0),m===!0&&(s.fromBufferAttribute(V,et),g[X+H+8]=s.x,g[X+H+9]=s.y,g[X+H+10]=s.z,g[X+H+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new kt(E,b)},n.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Q1(i,t,e,n,s){let a=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=t.get(c,h);if(a.get(u)!==d&&(t.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const j1={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[$u]:"CUSTOM_TONE_MAPPING"};function tx(i,t,e,n,s,a){const r=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new tn;d.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new fe([0,2,0,0,2,0],2));const h=new km({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new U(d,h),p=new Tf(-1,1,1,-1,0,1);let v=null,x=null,m=!1,f,_=null,w=[],S=!1,E=performance.now();this.setSize=function(b,g){r.setSize(b,g),o!==null&&o.setSize(b,g),l!==null&&l.setSize(b,g);for(let T=0;T<w.length;T++){const L=w[T];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;const g=r.width,T=r.height;w.length>0&&o===null&&(o=new di(g,T,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new di(g,T,{type:_i,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&w.some(C=>C.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new la(g,T),a===!0&&(c.format=Ci,c.type=oa)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let C=0;C<w.length;C++){const O=w[C];O.setSize&&O.setSize(g,T),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===Di&&w.length===0)return!1;if(_=g,g!==null){const T=g.width,L=g.height;(r.width!==T||r.height!==L)&&this.setSize(T,L)}return S===!1&&b.setRenderTarget(r),f=b.toneMapping,b.toneMapping=Di,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=f,m=!0;const g=performance.now(),T=(g-E)/1e3;E=g;let L=r,C=o;for(let O=0;O<w.length;O++){const F=w[O];F.enabled!==!1&&(F.render(b,C,L,T),F.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(v!==b.outputColorSpace||x!==b.toneMapping){v=b.outputColorSpace,x=b.toneMapping,h.defines={},_e.getTransfer(v)===Ie&&(h.defines.SRGB_TRANSFER="");const O=j1[x];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(_),b.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Pf=new gn,Lf=new la(1,1),If=new vf(1),Df=new hf,kf=new $0,Nf=new gf,pu=[],mu=[],gu=new Float32Array(16),vu=new Float32Array(9),xu=new Float32Array(4);function pa(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=pu[s];if(a===void 0&&(a=new Float32Array(s),pu[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function ax(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),cn(e,n)}}function rx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;vu.set(n),i.uniformMatrix3fv(this.addr,!1,vu),cn(e,n)}}function ox(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),cn(e,n)}}function lx(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function hx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function ux(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Lo(i){return i.version===0&&(i.compareFunction=cf,i.needsUpdate=!0),i}function gx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo(Lf):a=Pf,e.setTexture2D(t||a,s)}function vx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function xx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(If):a=Nf,e.setTextureCube(t||a,s)}function _x(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function Sx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return ax;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return dx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(i,t){i.uniform1fv(this.addr,t)}function yx(i,t){const e=pa(t,this.size,2);i.uniform2fv(this.addr,e)}function bx(i,t){const e=pa(t,this.size,3);i.uniform3fv(this.addr,e)}function Tx(i,t){const e=pa(t,this.size,4);i.uniform4fv(this.addr,e)}function wx(i,t){const e=pa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){const e=pa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){const e=pa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rx(i,t){i.uniform1iv(this.addr,t)}function Cx(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Lx(i,t){i.uniform4iv(this.addr,t)}function Ix(i,t){i.uniform1uiv(this.addr,t)}function Dx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function Nx(i,t){i.uniform4uiv(this.addr,t)}function Ux(i,t,e){const n=this.cache,s=t.length,a=Po(e,s);ln(n,a)||(i.uniform1iv(this.addr,a),cn(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo(Lf):r=Pf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function Ox(i,t,e){const n=this.cache,s=t.length,a=Po(e,s);ln(n,a)||(i.uniform1iv(this.addr,a),cn(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||kf,a[r])}function Fx(i,t,e){const n=this.cache,s=t.length,a=Po(e,s);ln(n,a)||(i.uniform1iv(this.addr,a),cn(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(If):r=Nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function Bx(i,t,e){const n=this.cache,s=t.length,a=Po(e,s);ln(n,a)||(i.uniform1iv(this.addr,a),cn(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Df,a[r])}function Gx(i){switch(i){case 5126:return Mx;case 35664:return yx;case 35665:return bx;case 35666:return Tx;case 35674:return wx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Dx;case 36295:return kx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Bx}}class zx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}}class Hx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}}class Vx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function Wx(i,t,e){const n=i.name,s=n.length;for(Wl.lastIndex=0;;){const a=Wl.exec(n),r=Wl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){_u(e,c===void 0?new zx(o,i,t):new Hx(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Vx(o),_u(e,h)),e=h}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);Wx(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Su(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xx=37297;let qx=0;function Yx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Mu=new Jt;function Kx(i){_e._getMatrix(Mu,_e.workingColorSpace,i);const t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Yx(i.getShaderSource(t),o)}else return a}function $x(i,t){const e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zx={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[Ku]:"ACESFilmic",[Zu]:"AgX",[Ju]:"Neutral",[$u]:"Custom"};function Jx(i,t){const e=Zx[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zr=new A;function Qx(){_e.getLuminanceCoefficients(Zr);const i=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function t_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ka(i){return i!==""}function bu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(n_,i_)}function i_(i,t){const e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fc(e)}const s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(i){return i.replace(s_,a_)}function a_(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const r_={[to]:"SHADOWMAP_TYPE_PCF",[Da]:"SHADOWMAP_TYPE_VSM"};function o_(i){return r_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l_={[_s]:"ENVMAP_MODE_REFRACTION"};function c_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const d_={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[E0]:"ENVMAP_BLENDING_ADD"};function h_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d_[i.combine]||"ENVMAP_BLENDING_NONE"}function u_(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=o_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=c_(e),h=h_(e),u=jx(e),p=t_(a),v=s.createProgram();let x,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(x=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?re.tonemapping_pars_fragment:"",e.toneMapping!==Di?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),r=Fc(r),r=bu(r,e),r=Tu(r,e),o=Fc(o),o=bu(o,e),o=Tu(o,e),r=wu(r),o=wu(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=f+x+r,w=f+m+o,S=Su(s,s.VERTEX_SHADER,_),E=Su(s,s.FRAGMENT_SHADER,w);s.attachShader(v,S),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(E)||"",V=O.trim(),X=F.trim(),et=I.trim();let H=!0,at=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,E);else{const B=yu(s,S,"vertex"),it=yu(s,E,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+B+`
`+it)}else V!==""?qt("WebGLProgram: Program Info Log:",V):(X===""||et==="")&&(at=!1);at&&(C.diagnostics={runnable:H,programLog:V,vertexShader:{log:X,prefix:x},fragmentShader:{log:et,prefix:m}})}s.deleteShader(S),s.deleteShader(E),g=new oo(s,v),T=e_(s,v)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,Xx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let f_=0;class p_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new m_(t),e.set(t,n)),n}}class m_{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}}function g_(i){return i===Ms||i===uo||i===fo}function v_(i,t,e,n,s,a){const r=new ad,o=new p_,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,T,L,C,O,F){const I=C.fog,V=O.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||X,et),at=u[g.type];let B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=it!==void 0?it.length:0;let bt=0;V.morphAttributes.position!==void 0&&(bt=1),V.morphAttributes.normal!==void 0&&(bt=2),V.morphAttributes.color!==void 0&&(bt=3);let Ct,tt,vt,Mt;if(at){const Tt=gi[at];Ct=Tt.vertexShader,tt=Tt.fragmentShader}else{Ct=g.vertexShader,tt=g.fragmentShader;const Tt=o.getVertexShaderStage(g),jt=o.getFragmentShaderStage(g);o.update(g,Tt,jt),vt=Tt.id,Mt=jt.id}const Ft=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Xt=O.isInstancedMesh===!0,Ue=O.isBatchedMesh===!0,Dt=!!g.map,ce=!!g.matcap,me=!!H,ne=me&&H.isPMREMTexture===!0,ze=!!g.aoMap,oe=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,vn=!!g.displacementMap,He=!!g.emissiveMap,Qe=!!g.metalnessMap,en=!!g.roughnessMap,fn=g.anisotropy>0,k=g.clearcoat>0,pn=g.diffuseRoughness>0,Ae=g.dispersion>0,Me=g.retroreflectivity>0,pt=g.iridescence>0,Oe=g.sheen>0,zt=g.transmission>0,Vt=fn&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,M=k&&!!g.clearcoatNormalMap,G=k&&!!g.clearcoatRoughnessMap,ot=pn&&!!g.diffuseRoughnessMap,nt=pt&&!!g.iridescenceMap,Z=pt&&!!g.iridescenceThicknessMap,rt=Oe&&!!g.sheenColorMap,q=Oe&&!!g.sheenRoughnessMap,K=!!g.specularMap,ft=!!g.specularColorMap,Rt=!!g.specularIntensityMap,P=zt&&!!g.transmissionMap,j=zt&&!!g.thicknessMap,ct=!!g.gradientMap,ut=!!g.alphaMap,xt=g.alphaTest>0,_t=!!g.alphaHash,Wt=!!g.extensions;let ht=Di;g.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ht=i.toneMapping);const $t=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Nt={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:Ct,fragmentShader:tt,defines:g.defines,customVertexShaderID:vt,customFragmentShaderID:Mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Ue,batchingColor:Ue&&O._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&O.instanceColor!==null,instancingMorph:Xt&&O.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Dt,matcap:ce,envMap:me,envMapMode:me&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?$t.length-1:null,envMapSize:ne?$t[0].width:null,aoMap:ze,lightMap:oe,bumpMap:Je,normalMap:Pe,displacementMap:vn,emissiveMap:He,normalMapObjectSpace:Pe&&g.normalMapType===C0,normalMapTangentSpace:Pe&&g.normalMapType===Nc,packedNormalMap:Pe&&g.normalMapType===Nc&&g_(g.normalMap.format),metalnessMap:Qe,roughnessMap:en,anisotropy:fn,anisotropyMap:Vt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:pn,diffuseRoughnessMap:ot,dispersion:Ae,retroreflection:Me,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:Z,sheen:Oe,sheenColorMap:rt,sheenRoughnessMap:q,specularMap:K,specularColorMap:ft,specularIntensityMap:Rt,transmission:zt,transmissionMap:P,thicknessMap:j,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Oa&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:xt,alphaHash:_t,combine:g.combine,mapUv:Dt&&p(g.map.channel),aoMapUv:ze&&p(g.aoMap.channel),lightMapUv:oe&&p(g.lightMap.channel),bumpMapUv:Je&&p(g.bumpMap.channel),normalMapUv:Pe&&p(g.normalMap.channel),displacementMapUv:vn&&p(g.displacementMap.channel),emissiveMapUv:He&&p(g.emissiveMap.channel),metalnessMapUv:Qe&&p(g.metalnessMap.channel),roughnessMapUv:en&&p(g.roughnessMap.channel),anisotropyMapUv:Vt&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(g.sheenRoughnessMap.channel),specularMapUv:K&&p(g.specularMap.channel),specularColorMapUv:ft&&p(g.specularColorMap.channel),specularIntensityMapUv:Rt&&p(g.specularIntensityMap.channel),transmissionMapUv:P&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:ut&&p(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Pe||fn),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Dt||ut),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Dt&&g.map.isVideoTexture===!0&&_e.getTransfer(g.map.colorSpace)===Ie,decodeVideoTextureEmissive:He&&g.emissiveMap.isVideoTexture===!0&&_e.getTransfer(g.emissiveMap.colorSpace)===Ie,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===On,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(g){const T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)T.push(L),T.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(T,g),f(T,g)),T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function f(g,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function _(g){const T=u[g.type];let L;if(T){const C=gi[T];L=Lm.clone(C.uniforms)}else L=g.uniforms;return L}function w(g,T){let L=d.get(T);return L!==void 0?++L.usedTimes:(L=new u_(i,T,g,s),c.push(L),d.set(T,L)),L}function S(g){if(--g.usedTimes===0){const T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function x_(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function __(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ru(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,x,m,f){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:v,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:f},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=v,_.materialVariant=r(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=f),t++,_}function l(u,p,v,x,m,f,_){_.reversedDepth===!0&&(m=-m);const w=o(u,p,v,x,m,f);v.transmission>0?n.push(w):v.transparent===!0?s.push(w):e.push(w)}function c(u,p,v,x,m,f){const _=o(u,p,v,x,m,f);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):e.unshift(_)}function d(u,p){e.length>1&&e.sort(u||__),n.length>1&&n.sort(p||Au),s.length>1&&s.sort(p||Au)}function h(){for(let u=t,p=i.length;u<p;u++){const v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:h,sort:d}}function S_(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Ru,i.set(n,[r])):s>=a.length?(r=new Ru,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new pe};break;case"SpotLight":e={position:new A,direction:new A,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function y_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){const t=new M_,e=y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new A,a=new Fe,r=new Fe;function o(c){let d=0,h=0,u=0,p=0,v=0,x=0,m=0,f=0,_=0,w=0,S=0,E=0,b=0,g=0,T=0,L=0;c.sort(T_);for(let O=0,F=c.length;O<F;O++){const I=c[O],V=I.color,X=I.intensity,et=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=V.r*X,h+=V.g*X,u+=V.b*X;else if(I.isSunLight){const at=t.get(I);if(at.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,it=e.get(I);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[v]=it,n.sunShadowMap[v]=H;const st=B.getViewportCount();for(let bt=0;bt<st;bt++)n.sunShadowMatrix[x+bt]=B.getMatrix(bt),n.sunShadowCascade[x+bt]=B._cascadeData[bt];x+=st,v++}n.sun[p]=at,p++}else if(I.isDirectionalLight){const at=t.get(I);if(at.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,it=e.get(I);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=at,m++}else if(I.isSpotLight){const at=t.get(I);at.position.setFromMatrixPosition(I.matrixWorld),at.color.copy(V).multiplyScalar(X),at.distance=et,at.coneCos=Math.cos(I.angle),at.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),at.decay=I.decay,n.spot[_]=at;const B=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,B.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=B.matrix,I.castShadow){const it=e.get(I);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,n.spotShadow[_]=it,n.spotShadowMap[_]=H,g++}_++}else if(I.isRectAreaLight){const at=t.get(I);at.color.copy(V).multiplyScalar(X),at.halfWidth.set(I.width*.5,0,0),at.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=at,w++}else if(I.isPointLight){const at=t.get(I);if(at.color.copy(I.color).multiplyScalar(I.intensity),at.distance=I.distance,at.decay=I.decay,I.castShadow){const B=I.shadow,it=e.get(I);it.shadowIntensity=B.intensity,it.shadowBias=B.bias,it.shadowNormalBias=B.normalBias,it.shadowRadius=B.radius,it.shadowMapSize=B.mapSize,it.shadowCameraNear=B.camera.near,it.shadowCameraFar=B.camera.far,n.pointShadow[f]=it,n.pointShadowMap[f]=H,n.pointShadowMatrix[f]=I.shadow.matrix,b++}n.point[f]=at,f++}else if(I.isHemisphereLight){const at=t.get(I);at.skyColor.copy(I.color).multiplyScalar(X),at.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[S]=at,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=f,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=m,C.pointLength=f,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=T,n.version=b_++)}function l(c,d){let h=0,u=0,p=0,v=0,x=0,m=0;const f=d.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const S=c[_];if(S.isSunLight){const E=n.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),h++}else if(S.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(S.isSpotLight){const E=n.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(S.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),r.identity(),a.copy(S.matrixWorld),a.premultiply(f),r.extractRotation(a),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Cu(i){const t=new w_(i),e=[],n=[],s=[];function a(h){d.camera=h,e.length=0,n.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function E_(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Cu(i),t.set(s,[o])):a>=r.length?(o=new Cu(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,C_=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],P_=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],Pu=new Fe,La=new A,Xl=new A;function L_(i,t,e){let n=new Xa;const s=new kt,a=new kt,r=new Ge,o=new Nm,l=new Um,c={},d=e.maxTextureSize,h={[xs]:On,[On]:xs,[bn]:bn},u=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new tn;v.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new U(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let f=this.type;this.render=function(b,g,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===r0&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);const L=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Qs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=f!==this.type;I&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=b.length;V<X;V++){const et=b[V],H=et.shadow;if(H===void 0){qt("WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const at=H.getFrameExtents();s.multiply(at),a.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/at.x),s.x=a.x*at.x,H.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/at.y),s.y=a.y*at.y,H.mapSize.y=a.y));const B=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Da){if(et.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new di(s.x,s.y,{format:Ms,type:_i,minFilter:hn,magFilter:hn,generateMipmaps:!1}),H.map.texture.name=et.name+".shadowMap",H.map.depthTexture=new la(s.x,s.y,ri),H.map.depthTexture.name=et.name+".shadowMapDepth",H.map.depthTexture.format=Ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt}else et.isPointLight?(H.map=new md(s.x),H.map.depthTexture=new vf(s.x,xi)):(H.map=new di(s.x,s.y),H.map.depthTexture=new la(s.x,s.y,xi)),H.map.depthTexture.name=et.name+".shadowMap",H.map.depthTexture.format=Ui,this.type===to?(H.map.depthTexture.compareFunction=B?lf:of,H.map.depthTexture.minFilter=hn,H.map.depthTexture.magFilter=hn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();et.isPointLight!==!0&&H.updateMatrices(et,T);const st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let bt=0;bt<it;bt++){const Ct=H.getCamera(bt);if(et.isPointLight){const tt=H.camera,vt=H.matrix,Mt=et.distance||tt.far;Mt!==tt.far&&(tt.far=Mt,tt.updateProjectionMatrix()),La.setFromMatrixPosition(et.matrixWorld),tt.position.copy(La),Xl.copy(tt.position),Xl.add(C_[bt]),tt.up.copy(P_[bt]),tt.lookAt(Xl),tt.updateMatrixWorld(),vt.makeTranslation(-La.x,-La.y,-La.z),Pu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pu,tt.coordinateSystem,tt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(H.map),i.clear());const tt=H.getViewport(bt);r.set(a.x*tt.x,a.y*tt.y,a.x*tt.z,a.y*tt.w),F.viewport(r)}n=H.getFrustum(bt),S(g,T,Ct,et,st,this.type)}H.isPointLightShadow!==!0&&this.type===Da&&_(H,T),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,O)};function _(b,g){const T=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new di(s.x,s.y,{format:Ms,type:_i}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,T,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,T,p,x,null)}function w(b,g,T,L){let C=null;const O=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)C=O;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=C.uuid,I=g.uuid;let V=c[F];V===void 0&&(V={},c[F]=V);let X=V[I];X===void 0&&(X=C.clone(),V[I]=X,g.addEventListener("dispose",E)),C=X}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Da?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:h[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=i.properties.get(C);F.light=T}return C}function S(b,g,T,L,C,O){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===Da)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const V=t.update(b),X=b.material;if(Array.isArray(X)){const et=V.groups;for(let H=0,at=et.length;H<at;H++){const B=et[H],it=X[B.materialIndex];if(it&&it.visible){const st=w(b,it,L,O);b.onBeforeShadow(i,b,g,T,V,st,B),i.renderBufferDirect(T,null,V,st,b,B),b.onAfterShadow(i,b,g,T,V,st,B)}}}else if(X.visible){const et=w(b,X,L,O);b.onBeforeShadow(i,b,g,T,V,et,null),i.renderBufferDirect(T,null,V,et,b,null),b.onAfterShadow(i,b,g,T,V,et,null)}}const I=b.children;for(let V=0,X=I.length;V<X;V++)S(I[V],g,T,L,C,O)}function E(b){b.target.removeEventListener("dispose",E);for(const T in c){const L=c[T],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function I_(i,t){function e(){let P=!1;const j=new Ge;let ct=null;const ut=new Ge(0,0,0,0);return{setMask:function(xt){ct!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),ct=xt)},setLocked:function(xt){P=xt},setClear:function(xt,_t,Wt,ht,$t){$t===!0&&(xt*=ht,_t*=ht,Wt*=ht),j.set(xt,_t,Wt,ht),ut.equals(j)===!1&&(i.clearColor(xt,_t,Wt,ht),ut.copy(j))},reset:function(){P=!1,ct=null,ut.set(-1,0,0,0)}}}function n(){let P=!1,j=!1,ct=null,ut=null,xt=null;return{setReversed:function(_t){if(j!==_t){const Wt=t.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=_t;const ht=xt;xt=null,this.setClear(ht)}},getReversed:function(){return j},setTest:function(_t){_t?yt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(_t){ct!==_t&&!P&&(i.depthMask(_t),ct=_t)},setFunc:function(_t){if(j&&(_t=G0[_t]),ut!==_t){switch(_t){case Jl:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case za:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=_t}},setLocked:function(_t){P=_t},setClear:function(_t){xt!==_t&&(xt=_t,j&&(_t=1-_t),i.clearDepth(_t))},reset:function(){P=!1,ct=null,ut=null,xt=null,j=!1}}}function s(){let P=!1,j=null,ct=null,ut=null,xt=null,_t=null,Wt=null,ht=null,$t=null;return{setTest:function(Nt){P||(Nt?yt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!P&&(i.stencilMask(Nt),j=Nt)},setFunc:function(Nt,Tt,jt){(ct!==Nt||ut!==Tt||xt!==jt)&&(i.stencilFunc(Nt,Tt,jt),ct=Nt,ut=Tt,xt=jt)},setOp:function(Nt,Tt,jt){(_t!==Nt||Wt!==Tt||ht!==jt)&&(i.stencilOp(Nt,Tt,jt),_t=Nt,Wt=Tt,ht=jt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){$t!==Nt&&(i.clearStencil(Nt),$t=Nt)},reset:function(){P=!1,j=null,ct=null,ut=null,xt=null,_t=null,Wt=null,ht=null,$t=null}}}const a=new e,r=new n,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},p=new WeakMap,v=[],x=null,m=!1,f=null,_=null,w=null,S=null,E=null,b=null,g=null,T=new pe(0,0,0),L=0,C=!1,O=null,F=null,I=null,V=null,X=null;const et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,at=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=at>=1):B.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=at>=2);let it=null,st={};const bt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),tt=new Ge().fromArray(bt),vt=new Ge().fromArray(Ct);function Mt(P,j,ct,ut){const xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(P,_t),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<ct;Wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(j+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}const Ft={};Ft[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),r.setFunc(za),Pe(!1),vn(Sh),yt(i.CULL_FACE),oe(Qs);function yt(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Xt(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function Ue(P,j){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[P]===j?!1:(i.bindFramebuffer(P,j),u[P]=j,!0)}function Dt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ce(P,j){let ct=v,ut=!1;if(P){ct=p.get(j),ct===void 0&&(ct=[],p.set(j,ct));const xt=P.textures;if(ct.length!==xt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Wt=xt.length;_t<Wt;_t++)ct[_t]=i.COLOR_ATTACHMENT0+_t;ct.length=xt.length,ut=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ut=!0);ut&&i.drawBuffers(ct)}function me(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const ne={[$s]:i.FUNC_ADD,[l0]:i.FUNC_SUBTRACT,[c0]:i.FUNC_REVERSE_SUBTRACT};ne[d0]=i.MIN,ne[h0]=i.MAX;const ze={[u0]:i.ZERO,[f0]:i.ONE,[p0]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[S0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[g0]:i.DST_ALPHA,[m0]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[v0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[T0]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(P,j,ct,ut,xt,_t,Wt,ht,$t,Nt){if(P===Qs){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),P!==o0){if(P!==f||Nt!==C){if((_!==$s||E!==$s)&&(i.blendEquation(i.FUNC_ADD),_=$s,E=$s),Nt)switch(P){case Oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",P);break}else switch(P){case Oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",P);break}w=null,S=null,b=null,g=null,T.set(0,0,0),L=0,f=P,C=Nt}return}xt=xt||j,_t=_t||ct,Wt=Wt||ut,(j!==_||xt!==E)&&(i.blendEquationSeparate(ne[j],ne[xt]),_=j,E=xt),(ct!==w||ut!==S||_t!==b||Wt!==g)&&(i.blendFuncSeparate(ze[ct],ze[ut],ze[_t],ze[Wt]),w=ct,S=ut,b=_t,g=Wt),(ht.equals(T)===!1||$t!==L)&&(i.blendColor(ht.r,ht.g,ht.b,$t),T.copy(ht),L=$t),f=P,C=!1}function Je(P,j){P.side===bn?Xt(i.CULL_FACE):yt(i.CULL_FACE);let ct=P.side===On;j&&(ct=!ct),Pe(ct),P.blending===Oa&&P.transparent===!1?oe(Qs):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const ut=P.stencilWrite;o.setTest(ut),ut&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function vn(P){P!==i0?(yt(i.CULL_FACE),P!==F&&(P===Sh?i.cullFace(i.BACK):P===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),F=P}function He(P){P!==I&&(H&&i.lineWidth(P),I=P)}function Qe(P,j,ct){P?(yt(i.POLYGON_OFFSET_FILL),(V!==j||X!==ct)&&(V=j,X=ct,r.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Xt(i.POLYGON_OFFSET_FILL)}function en(P){P?yt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function fn(P){P===void 0&&(P=i.TEXTURE0+et-1),it!==P&&(i.activeTexture(P),it=P)}function k(P,j,ct){ct===void 0&&(it===null?ct=i.TEXTURE0+et-1:ct=it);let ut=st[ct];ut===void 0&&(ut={type:void 0,texture:void 0},st[ct]=ut),(ut.type!==P||ut.texture!==j)&&(it!==ct&&(i.activeTexture(ct),it=ct),i.bindTexture(P,j||Ft[P]),ut.type=P,ut.texture=j)}function pn(){const P=st[it];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function pt(){try{i.texSubImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){be("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){be("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){be("WebGLState:",P)}}function ot(){try{i.texImage3D(...arguments)}catch(P){be("WebGLState:",P)}}function nt(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function Z(P,j){h[P]!==j&&(i.pixelStorei(P,j),h[P]=j)}function rt(P){tt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),tt.copy(P))}function q(P){vt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),vt.copy(P))}function K(P,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let ut=ct.get(P);ut===void 0&&(ut=i.getUniformBlockIndex(j,P.name),i.uniformBlockBinding(j,ut,ut),ct.set(P,ut))}function ft(P,j,ct){const xt=c.get(j).get(P);l[xt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ct),l[xt]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},it=null,st={},u={},l={},p=new WeakMap,v=[],x=null,m=!1,f=null,_=null,w=null,S=null,E=null,b=null,g=null,T=new pe(0,0,0),L=0,C=!1,O=null,F=null,I=null,V=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:yt,disable:Xt,bindFramebuffer:Ue,getBoundFramebuffer:Dt,drawBuffers:ce,useProgram:me,setBlending:oe,setMaterial:Je,setFlipSided:Pe,setCullFace:vn,setLineWidth:He,setPolygonOffset:Qe,setScissorTest:en,activeTexture:fn,bindTexture:k,unbindTexture:pn,compressedTexImage2D:Ae,compressedTexImage3D:Me,texImage2D:G,texImage3D:ot,pixelStorei:Z,getParameter:nt,updateUBOMapping:K,uniformBlockBinding:ft,texStorage2D:R,texStorage3D:M,texSubImage2D:pt,texSubImage3D:Oe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Vt,scissor:rt,viewport:q,reset:Rt}}function D_(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,d=new WeakMap,h=new Set;let u;const p=new WeakMap,v=new Set,x=new FinalizationRegistry(R=>v.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,M){return m?new OffscreenCanvas(R,M):Wa("canvas")}function _(R,M,G){let ot=1;const nt=Vt(R);if((nt.width>G||nt.height>G)&&(ot=G/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(ot*nt.width),rt=Math.floor(ot*nt.height);u===void 0&&(u=f(Z,rt));const q=M?f(Z,rt):u;return q.width=Z,q.height=rt,q.getContext("2d").drawImage(R,0,0,Z,rt),qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+rt+")."),q}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function w(R){return R.type===ri&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,G,ot,nt,Z=!1){if(R!==null){if(i[R]!==void 0)return i[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let rt;ot&&(rt=t.get("EXT_texture_norm16"),rt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=M;if(M===i.RED&&(G===i.FLOAT&&(q=i.R32F),G===i.HALF_FLOAT&&(q=i.R16F),G===i.UNSIGNED_BYTE&&(q=i.R8),G===i.UNSIGNED_SHORT&&rt&&(q=rt.R16_EXT),G===i.SHORT&&rt&&(q=rt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.R8UI),G===i.UNSIGNED_SHORT&&(q=i.R16UI),G===i.UNSIGNED_INT&&(q=i.R32UI),G===i.BYTE&&(q=i.R8I),G===i.SHORT&&(q=i.R16I),G===i.INT&&(q=i.R32I)),M===i.RG&&(G===i.FLOAT&&(q=i.RG32F),G===i.HALF_FLOAT&&(q=i.RG16F),G===i.UNSIGNED_BYTE&&(q=i.RG8),G===i.UNSIGNED_SHORT&&rt&&(q=rt.RG16_EXT),G===i.SHORT&&rt&&(q=rt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RG8UI),G===i.UNSIGNED_SHORT&&(q=i.RG16UI),G===i.UNSIGNED_INT&&(q=i.RG32UI),G===i.BYTE&&(q=i.RG8I),G===i.SHORT&&(q=i.RG16I),G===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(q=i.RGB16UI),G===i.UNSIGNED_INT&&(q=i.RGB32UI),G===i.BYTE&&(q=i.RGB8I),G===i.SHORT&&(q=i.RGB16I),G===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),G===i.UNSIGNED_INT&&(q=i.RGBA32UI),G===i.BYTE&&(q=i.RGBA8I),G===i.SHORT&&(q=i.RGBA16I),G===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&rt&&(q=rt.RGB16_EXT),G===i.SHORT&&rt&&(q=rt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){const K=Z?mo:_e.getTransfer(nt);G===i.FLOAT&&(q=i.RGBA32F),G===i.HALF_FLOAT&&(q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(q=K===Ie?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&rt&&(q=rt.RGBA16_EXT),G===i.SHORT&&rt&&(q=rt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function g(R,M){let G;return R?M===null||M===xi||M===oa?G=i.DEPTH24_STENCIL8:M===ri?G=i.DEPTH32F_STENCIL8:M===Ha&&(G=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xi||M===oa?G=i.DEPTH_COMPONENT24:M===ri?G=i.DEPTH_COMPONENT32F:M===Ha&&(G=i.DEPTH_COMPONENT16),G}function T(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){const M=new WeakRef(R);n.get(R).__ref=M,v.add(M),x.register(R,M,M)}function C(R){const M=n.get(R).__ref;M!==void 0&&(v.delete(M),x.unregister(M))}function O(R){I(R.target)}function F(R){V(R.target)}function I(R){R.removeEventListener("dispose",O),C(R),et(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function V(R){R.removeEventListener("dispose",F),C(R),at(R)}function X(){for(const R of v){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):I(M))}v.clear(),h.clear()}function et(R){const M=n.get(R);if(M.__webglInit===void 0)return;const G=R.source,ot=p.get(G);if(ot){const nt=ot[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(R),Object.keys(ot).length===0&&p.delete(G)}n.remove(R)}function H(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const G=R.source,ot=p.get(G);delete ot[M.__cacheKey],r.memory.textures--}function at(R){const M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const G=R.depthTexture;if(G&&G.renderTarget===R&&I(G),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let Z=0;Z<M.__webglFramebuffer[nt].length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[nt][Z]);else i.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[nt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ot=R.textures;for(let nt=0,Z=ot.length;nt<Z;nt++){const rt=n.get(ot[nt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),r.memory.textures--),n.remove(ot[nt])}n.remove(R)}let B=0;function it(){B=0}function st(){return B}function bt(R){B=R}function Ct(){const R=B;return R>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function tt(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function vt(R,M){const G=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){const ot=R.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(G,R,M);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function Mt(R,M){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){oe(G,R,M);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function Ft(R,M){const G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){oe(G,R,M);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function yt(R,M){const G=n.get(R);if(R.version>0&&G.__version!==R.version){Je(G,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}const Xt={[Ss]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},Ue={[Zt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Th]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[A0]:i.LINEAR_MIPMAP_NEAREST,[ra]:i.LINEAR_MIPMAP_LINEAR},Dt={[L0]:i.NEVER,[cf]:i.ALWAYS,[I0]:i.LESS,[of]:i.LEQUAL,[D0]:i.EQUAL,[lf]:i.GEQUAL,[k0]:i.GREATER,[N0]:i.NOTEQUAL};function ce(R,M){let G=M.magFilter,ot=M.minFilter;if(M.type===ri&&M.format!==Ui&&M.format!==Ci&&t.has("OES_texture_float_linear")===!1&&((G!==Zt||ot!==Zt&&ot!==ul)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Zt,ot=ot!==Zt&&ot!==hn&&M.mipmaps.length>0?ul:Zt),i.texParameteri(R,i.TEXTURE_WRAP_S,Xt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ue[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ue[ot]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Zt||M.minFilter!==Th&&M.minFilter!==ra||M.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function me(R,M){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",O),L(M));const ot=M.source;let nt=p.get(ot);nt===void 0&&(nt={},p.set(ot,nt));const Z=tt(M);if(Z!==R.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,G=!0),nt[Z].usedTimes++;const rt=nt[R.__cacheKey];rt!==void 0&&(nt[R.__cacheKey].usedTimes--,rt.usedTimes===0&&H(M)),R.__cacheKey=Z,R.__webglTexture=nt[Z].texture}return G}function ne(R,M,G){return Math.floor(Math.floor(R/G)/M)}function ze(R,M,G,ot){const Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,ot,M.data);else{Z.sort((Rt,P)=>Rt.start-P.start);let rt=0;for(let Rt=1;Rt<Z.length;Rt++){const P=Z[rt],j=Z[Rt],ct=P.start+P.count,ut=ne(j.start,M.width,4),xt=ne(P.start,M.width,4);j.start<=ct+1&&ut===xt&&ne(j.start+j.count-1,M.width,4)===ut?P.count=Math.max(P.count,j.start+j.count-P.start):(++rt,Z[rt]=j)}Z.length=rt+1;const q=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Rt=0,P=Z.length;Rt<P;Rt++){const j=Z[Rt],ct=Math.floor(j.start/4),ut=Math.ceil(j.count/4),xt=ct%M.width,_t=Math.floor(ct/M.width),Wt=ut,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,xt,_t,Wt,ht,G,ot,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function oe(R,M,G){let ot=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=i.TEXTURE_3D);const nt=me(R,M),Z=M.source;e.bindTexture(ot,R.__webglTexture,i.TEXTURE0+G);const rt=n.get(Z);if(Z.version!==rt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ht=_e.getPrimaries(_e.workingColorSpace),$t=M.colorSpace===Qi?null:_e.getPrimaries(M.colorSpace),Nt=M.colorSpace===Qi||ht===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=_(M.image,!1,s.maxTextureSize);K=zt(M,K);const ft=a.convert(M.format,M.colorSpace),Rt=a.convert(M.type);let P=b(M.internalFormat,ft,Rt,M.normalized,M.colorSpace,M.isVideoTexture);ce(ot,M);let j;const ct=M.mipmaps,ut=M.isVideoTexture!==!0,xt=rt.__version===void 0||nt===!0,_t=Z.dataReady,Wt=T(M,K);if(M.isDepthTexture)P=g(M.format===Ci,M.type),xt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,P,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ft,Rt,null));else if(M.isDataTexture)if(ct.length>0){ut&&xt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,ct[0].width,ct[0].height);for(let ht=0,$t=ct.length;ht<$t;ht++)j=ct[ht],ut?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ft,Rt,j.data):e.texImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,ft,Rt,j.data);M.generateMipmaps=!1}else ut?(xt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,K.width,K.height),_t&&ze(M,K,ft,Rt)):e.texImage2D(i.TEXTURE_2D,0,P,K.width,K.height,0,ft,Rt,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ut&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,P,ct[0].width,ct[0].height,K.depth);for(let ht=0,$t=ct.length;ht<$t;ht++)if(j=ct[ht],M.format!==vi)if(ft!==null)if(ut){if(_t)if(M.layerUpdates.size>0){const Nt=cu(j.width,j.height,M.format,M.type);for(const Tt of M.layerUpdates){const jt=j.data.subarray(Tt*Nt/j.data.BYTES_PER_ELEMENT,(Tt+1)*Nt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Tt,j.width,j.height,1,ft,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,K.depth,ft,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,P,j.width,j.height,K.depth,0,j.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,j.width,j.height,K.depth,ft,Rt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,P,j.width,j.height,K.depth,0,ft,Rt,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ut&&xt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,ct[0].width,ct[0].height);for(let ht=0,$t=ct.length;ht<$t;ht++)j=ct[ht],M.format!==vi?ft!==null?ut?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ft,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,j.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,j.width,j.height,ft,Rt,j.data):e.texImage2D(i.TEXTURE_2D,ht,P,j.width,j.height,0,ft,Rt,j.data)}else if(M.isDataArrayTexture)if(ut){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,P,K.width,K.height,K.depth),_t)if(M.layerUpdates.size>0){const ht=cu(K.width,K.height,M.format,M.type);for(const $t of M.layerUpdates){const Nt=K.data.subarray($t*ht/K.data.BYTES_PER_ELEMENT,($t+1)*ht/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,K.width,K.height,1,ft,Rt,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Rt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ft,Rt,K.data);else if(M.isData3DTexture)ut?(xt&&e.texStorage3D(i.TEXTURE_3D,Wt,P,K.width,K.height,K.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Rt,K.data)):e.texImage3D(i.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ft,Rt,K.data);else if(M.isFramebufferTexture){if(xt)if(ut)e.texStorage2D(i.TEXTURE_2D,Wt,P,K.width,K.height);else{let ht=K.width,$t=K.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,ht,$t,0,ft,Rt,null),ht>>=1,$t>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ht){ht.appendChild(K),h.add(M),ht.onpaint=jt=>{const Ve=jt.changedElements;for(const Dn of h)Ve.includes(Dn.image)&&(Dn.needsUpdate=!0)},ht.requestPaint();return}let $t;try{$t=ht.getElementImageDefaultSize(K)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;ht.requestPaint();return}const Nt=Math.ceil($t.width),Tt=Math.ceil($t.height);if(Nt===0||Tt===0)return;(xt||R.__width!==Nt||R.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Nt,R.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Nt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ut&&xt){const ht=Vt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Wt,P,ht.width,ht.height)}for(let ht=0,$t=ct.length;ht<$t;ht++)j=ct[ht],ut?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,ft,Rt,j):e.texImage2D(i.TEXTURE_2D,ht,P,ft,Rt,j);M.generateMipmaps=!1}else if(ut){if(xt){const ht=Vt(K);e.texStorage2D(i.TEXTURE_2D,Wt,P,ht.width,ht.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,K)}else e.texImage2D(i.TEXTURE_2D,0,P,ft,Rt,K);w(M)&&M.mipmapsAutoUpdate===!0&&S(ot),rt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Je(R,M,G){if(M.image.length!==6)return;const ot=me(R,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);const Z=n.get(nt);if(nt.version!==Z.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);const rt=_e.getPrimaries(_e.workingColorSpace),q=M.colorSpace===Qi?null:_e.getPrimaries(M.colorSpace),K=M.colorSpace===Qi||rt===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ft=M.isCompressedTexture||M.image[0].isCompressedTexture,Rt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let Tt=0;Tt<6;Tt++)!ft&&!Rt?P[Tt]=_(M.image[Tt],!0,s.maxCubemapSize):P[Tt]=Rt?M.image[Tt].image:M.image[Tt],P[Tt]=zt(M,P[Tt]);const j=P[0],ct=a.convert(M.format,M.colorSpace),ut=a.convert(M.type);let xt=b(M.internalFormat,ct,ut,M.normalized,M.colorSpace);const _t=M.isVideoTexture!==!0,Wt=Z.__version===void 0||ot===!0,ht=nt.dataReady;let $t=T(M,j);ce(i.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(xt=g(M.format===Ci,M.type),Wt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,j.width,j.height,0,ct,ut,null)}else if(ft){_t&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,xt,j.width,j.height);for(let Tt=0;Tt<6;Tt++){Nt=P[Tt].mipmaps;for(let jt=0;jt<Nt.length;jt++){const Ve=Nt[jt];M.format!==vi?ct!==null?_t?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Ve.width,Ve.height,ct,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,xt,Ve.width,Ve.height,0,Ve.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Ve.width,Ve.height,ct,ut,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,xt,Ve.width,Ve.height,0,ct,ut,Ve.data)}}}else{if(Nt=M.mipmaps,_t&&Wt){Nt.length>0&&$t++;const Tt=Vt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,xt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){_t?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,P[Tt].width,P[Tt].height,ct,ut,P[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,P[Tt].width,P[Tt].height,0,ct,ut,P[Tt].data);for(let jt=0;jt<Nt.length;jt++){const Dn=Nt[jt].image[Tt].image;_t?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,Dn.width,Dn.height,ct,ut,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,xt,Dn.width,Dn.height,0,ct,ut,Dn.data)}}else{_t?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ct,ut,P[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,xt,ct,ut,P[Tt]);for(let jt=0;jt<Nt.length;jt++){const Ve=Nt[jt];_t?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,ct,ut,Ve.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,xt,ct,ut,Ve.image[Tt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Z.__version=nt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Pe(R,M,G,ot,nt,Z){const rt=a.convert(G.format,G.colorSpace),q=a.convert(G.type),K=b(G.internalFormat,rt,q,G.normalized,G.colorSpace),ft=n.get(M),Rt=n.get(G);if(Rt.__renderTarget=M,!ft.__hasExternalTextures){const P=Math.max(1,M.width>>Z),j=Math.max(1,M.height>>Z);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,K,P,j,M.depth,0,rt,q,null):e.texImage2D(nt,Z,K,P,j,0,rt,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,nt,Rt.__webglTexture,0,Me(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,nt,Rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const ot=M.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,Z=g(M.stencilBuffer,nt),rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),Z,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,R)}else{const ot=M.textures;for(let nt=0;nt<ot.length;nt++){const Z=ot[nt],rt=a.convert(Z.format,Z.colorSpace),q=a.convert(Z.type),K=b(Z.internalFormat,rt,q,Z.normalized,Z.colorSpace);pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),K,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(R,M,G){const ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=n.get(M.depthTexture);nt.__renderTarget=M;const Z=ot?M.depthTexture.image[0]:M.depthTexture.image;(!nt.__webglTexture||Z.width!==M.width||Z.height!==M.height)&&(Z.width=M.width,Z.height=M.height,M.depthTexture.needsUpdate=!0),ot?yt(M.depthTexture,0):vt(M.depthTexture,0);const rt=nt.__webglTexture,q=Me(M),K=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ft=M.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ui)pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,rt,0);else if(M.depthTexture.format===Ci)pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,K,rt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,K,rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(R){const M=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=ot}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)He(M.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],R,0):He(M.__webglFramebuffer,R,0);else if(G){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=i.createRenderbuffer(),vn(M.__webglDepthbuffer[ot],R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),vn(M.__webglDepthbuffer,R,!1);else{const nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function en(R,M,G){const ot=n.get(R);M!==void 0&&Pe(ot.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Qe(R)}function fn(R){const M=R.texture,G=n.get(R),ot=n.get(M);R.addEventListener("dispose",F),L(R);const nt=R.textures,Z=R.isWebGLCubeRenderTarget===!0,rt=nt.length>1;if(rt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=M.version,r.memory.textures++),Z){G.__webglFramebuffer=[];for(let q=0;q<6;q++)if(M.mipmaps.length>0){G.__webglFramebuffer[q]=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[q][K]=i.createFramebuffer()}else G.__webglFramebuffer[q]=i.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let q=0;q<M.mipmaps.length;q++)G.__webglFramebuffer[q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(rt)for(let q=0,K=nt.length;q<K;q++){const ft=n.get(nt[q]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&pt(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let q=0;q<nt.length;q++){const K=nt[q];G.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[q]);const ft=a.convert(K.format,K.colorSpace),Rt=a.convert(K.type),P=b(K.internalFormat,ft,Rt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),j=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,G.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),ce(i.TEXTURE_CUBE_MAP,M);for(let q=0;q<6;q++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Pe(G.__webglFramebuffer[q][K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else Pe(G.__webglFramebuffer[q],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(rt){for(let q=0,K=nt.length;q<K;q++){const ft=nt[q],Rt=n.get(ft);let P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Rt.__webglTexture),ce(P,ft),Pe(G.__webglFramebuffer,R,ft,i.COLOR_ATTACHMENT0+q,P,0),w(ft)&&S(P)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,ot.__webglTexture),ce(q,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Pe(G.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,q,K);else Pe(G.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,q,0);w(M)?S(q):M.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Qe(R)}function k(R){const M=R.textures;for(let G=0,ot=M.length;G<ot;G++){const nt=M[G];if(w(nt)&&nt.mipmapsAutoUpdate===!0){const Z=E(R),rt=n.get(nt).__webglTexture;e.bindTexture(Z,rt),S(Z),e.unbindTexture()}}}const pn=[];function Ae(R){if(R.samples>0){if(pt(R)===!1){const M=R.textures,G=R.width,ot=R.height;let nt=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(R),q=M.length>1;if(q)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ft]);const Rt=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,G,ot,0,0,G,ot,nt,i.NEAREST),l===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pn.push(Z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,rt.__webglColorRenderbuffer[ft]);const Rt=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function pt(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(R){const M=r.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function zt(R,M){const G=R.colorSpace,ot=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==po&&G!==Qi&&(_e.getTransfer(G)===Ie?(ot!==vi||nt!==Xn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",G)),M}function Vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=it,this.getTextureUnits=st,this.setTextureUnits=bt,this.setTexture2D=vt,this.setTexture2DArray=Mt,this.setTexture3D=Ft,this.setTextureCube=yt,this.rebindTextures=en,this.setupRenderTarget=fn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=pt,this.dispose=X}function k_(i,t){function e(n,s=Qi){let a;const r=_e.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ju)return i.BYTE;if(n===tf)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===Jc)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===af)return i.RGB;if(n===vi)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===td)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===ed)return i.RG_INTEGER;if(n===nd)return i.RGBA_INTEGER;if(n===io||n===so||n===ao||n===ro)if(r===Ie)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===rc||n===oc||n===lc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ac)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===dc||n===hc||n===uc||n===fc||n===uo||n===pc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===cc||n===dc)return r===Ie?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===hc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===uc)return a.COMPRESSED_R11_EAC;if(n===fc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return a.COMPRESSED_RG11_EAC;if(n===pc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===vc||n===xc||n===_c||n===Sc||n===Mc||n===yc||n===bc||n===Tc||n===wc||n===Ec||n===Ac||n===Rc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===mc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Lc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Cc)return r===Ie?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Dc||n===fo||n===kc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ic)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`;class O_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ns({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new U(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F_ extends ys{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,v=null;const x=typeof XRWebGLBinding<"u",m=new O_,f={},_=e.getContextAttributes();let w=null,S=null;const E=[],b=[],g=new kt;let T=null,L=null;const C=new Wn;C.viewport=new Ge;const O=new Wn;O.viewport=new Ge;const F=[C,O],I=new Wm;let V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let vt=E[tt];return vt===void 0&&(vt=new bl,E[tt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(tt){let vt=E[tt];return vt===void 0&&(vt=new bl,E[tt]=vt),vt.getGripSpace()},this.getHand=function(tt){let vt=E[tt];return vt===void 0&&(vt=new bl,E[tt]=vt),vt.getHandSpace()};function et(tt){const vt=b.indexOf(tt.inputSource);if(vt===-1)return;const Mt=E[vt];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,c||r),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<E.length;tt++){const vt=b[tt];vt!==null&&(b[tt]=null,E[tt].disconnect(vt))}V=null,X=null,m.reset();for(const tt in f)delete f[tt];if(t.setRenderTarget(w),p=null,u=null,h=null,s=null,S=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),L!==null){const tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",H),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ft=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?Ci:Ui,Ft=_.stencil?oa:xi);const Xt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new di(u.textureWidth,u.textureHeight,{format:vi,type:Xn,depthTexture:new la(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new di(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(tt){for(let vt=0;vt<tt.removed.length;vt++){const Mt=tt.removed[vt],Ft=b.indexOf(Mt);Ft>=0&&(b[Ft]=null,E[Ft].disconnect(Mt))}for(let vt=0;vt<tt.added.length;vt++){const Mt=tt.added[vt];let Ft=b.indexOf(Mt);if(Ft===-1){for(let Xt=0;Xt<E.length;Xt++)if(Xt>=b.length){b.push(Mt),Ft=Xt;break}else if(b[Xt]===null){b[Xt]=Mt,Ft=Xt;break}if(Ft===-1)break}const yt=E[Ft];yt&&yt.connect(Mt)}}function B(tt,vt){vt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(vt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let vt=tt.near,Mt=tt.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),I.near=O.near=C.near=vt,I.far=O.far=C.far=Mt,(V!==I.near||X!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,X=I.far),I.layers.mask=tt.layers.mask|6,C.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;const Ft=tt.parent,yt=I.cameras;B(I,Ft);for(let Xt=0;Xt<yt.length;Xt++)B(yt[Xt],Ft);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),it(tt,I,Ft)};function it(tt,vt,Mt){Mt===null?tt.matrix.copy(vt.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(vt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=go*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(tt){return f[tt]};let st=null;function bt(tt,vt){if(d=vt.getViewerPose(c||r),v=vt,d!==null){const Mt=d.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ft=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let Dt=0;Dt<Mt.length;Dt++){const ce=Mt[Dt];let me=null;if(p!==null)me=p.getViewport(ce);else{const ze=h.getViewSubImage(u,ce);me=ze.viewport,Dt===0&&(t.setRenderTargetTextures(S,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(S))}let ne=F[Dt];ne===void 0&&(ne=new Wn,ne.layers.enable(Dt),ne.viewport=new Ge,F[Dt]=ne),ne.matrix.fromArray(ce.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ce.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(me.x,me.y,me.width,me.height),Dt===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(ne)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Dt=h.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Dt=0;Dt<Mt.length;Dt++){const ce=Mt[Dt].camera;if(ce){let me=f[ce];me||(me=new xf,f[ce]=me);const ne=h.getCameraImage(ce);me.sourceTexture=ne}}}}for(let Mt=0;Mt<E.length;Mt++){const Ft=b[Mt],yt=E[Mt];Ft!==null&&yt!==void 0&&yt.update(Ft,vt,c||r)}st&&st(tt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),v=null}const Ct=new wf;Ct.setAnimationLoop(bt),this.setAnimationLoop=function(tt){st=tt},this.dispose=function(){}}}const B_=new Fe,Uf=new Jt;Uf.set(-1,0,0,0,1,0,0,0,1);function G_(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Mf(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,w,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),h(m,f)):f.isMeshPhongMaterial?(a(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(a(m,f),v(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),x(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,_,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===On&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===On&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f),w=_.envMap,S=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z_(i,t,e,n){let s={},a={};function r(_,w){const S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,w){let S=s[_.id];S===void 0&&(v(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));const E=w.program;n.updateUBOMapping(_,E);const b=t.render.frame;a[_.id]!==b&&(c(_),a[_.id]=b)}function l(_){const w=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){const w=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,g=S.length;b<g;b++){const T=S[b];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)d(T[L],b,L,E);else d(T,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,S,E){if(u(_,w,S,E)===!0){const b=_.__offset,g=_.value;if(Array.isArray(g)){let T=0;for(let L=0;L<g.length;L++){const C=g[L],O=x(C,!0);h(C,_.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function u(_,w,S,E){const b=_.value,g=w+"_"+S;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);const T=E[g];let L=!1;for(let C=0;C<b.length;C++)p(b[C],T,C)===!0&&(L=!0);return L}return p(b,E,g)}function p(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{const E=w[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){const w=_.uniforms;let S=0;const E=16;for(let g=0,T=w.length;g<T;g++){const L=Array.isArray(w[g])?w[g]:[w[g]];for(let C=0,O=L.length;C<O;C++){const F=L[C],I=Array.isArray(F.value)?F.value:[F.value],V=Array.isArray(w[g])||Array.isArray(F.value);let X=S;for(let H=0,at=I.length;H<at;H++){const B=I[H],it=x(B,V),st=S%E,bt=st%it.boundary,Ct=st+bt;S+=bt,Ct!==0&&E-Ct<it.storage&&(S+=E-Ct),H===0&&(X=S),S+=it.storage}const et=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new et((S-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}const b=S%E;return b>0&&(S+=E-b),_.__size=S,_.__cache={},this}function x(_,w){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){const w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function f(){for(const _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:f}}const H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function V_(){return pi===null&&(pi=new hm(H_,16,16,Ms,_i),pi.name="DFG_LUT",pi.minFilter=hn,pi.magFilter=hn,pi.wrapS=li,pi.wrapT=li,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class W_{constructor(t={}){const{canvas:e=F0(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;const x=p,m=new Set([nd,ed,td]),f=new Set([Xn,xi,Ha,oa,Qc,jc]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,b=null;const g=[],T=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let O=!1,F=null,I=null,V=null,X=null;this._outputColorSpace=Kt;let et=0,H=0,at=null,B=-1,it=null;const st=new Ge,bt=new Ge;let Ct=null;const tt=new pe(0);let vt=0,Mt=e.width,Ft=e.height,yt=1,Xt=null,Ue=null;const Dt=new Ge(0,0,Mt,Ft),ce=new Ge(0,0,Mt,Ft);let me=!1;const ne=new Xa,ze=new ld;let oe=!1,Je=!1;const Pe=new Fe,vn=new A,He=new Ge,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function fn(){return at===null?yt:1}let k=n;function pn(y,D){return e.getContext(y,D)}let Ae,Me,pt,Oe,zt,Vt,R,M,G,ot,nt,Z,rt,q,K,ft,Rt,P,j,ct,ut,xt,_t;try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zc}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){const D="webgl2";if(k=pn(D,y),k===null)throw pn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),be("WebGLRenderer: "+y.message),y}function Wt(){Ae=new Y1(k),Ae.init(),ut=new k_(k,Ae),Me=new U1(k,Ae,t,ut),pt=new I_(k,Ae),Me.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),V=k.createFramebuffer(),X=k.createFramebuffer(),Oe=new Z1(k),zt=new x_,Vt=new D_(k,Ae,pt,zt,Me,ut,Oe),R=new q1(C),M=new Km(k),xt=new k1(k,M),G=new K1(k,M,Oe,xt),ot=new Q1(k,G,M,xt,Oe),P=new J1(k,Me,Vt),K=new O1(zt),nt=new v_(C,R,Ae,Me,xt,K),Z=new G_(C,zt),rt=new S_,q=new E_(Ae),Rt=new D1(C,R,pt,ot,v,l),ft=new L_(C,ot,Me),_t=new z_(k,Oe,Me,pt),j=new N1(k,Ae,Oe),ct=new $1(k,Ae,Oe),Oe.programs=nt.programs,C.capabilities=Me,C.extensions=Ae,C.properties=zt,C.renderLists=rt,C.shadowMap=ft,C.state=pt,C.info=Oe}x!==Xn&&(L=new tx(x,e.width,e.height,o,s,a));const ht=new F_(C,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const y=Ae.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ae.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(y){y===void 0||y===yt||(yt=y,this.setSize(Mt,Ft,!1))},this.getSize=function(y){return y.set(Mt,Ft)},this.setSize=function(y,D,$=!0){if(ht.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=y,Ft=D,e.width=Math.floor(y*yt),e.height=Math.floor(D*yt),$===!0&&(e.style.width=y+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Mt*yt,Ft*yt).floor()},this.setDrawingBufferSize=function(y,D,$){Mt=y,Ft=D,yt=$,e.width=Math.floor(y*$),e.height=Math.floor(D*$),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(x===Xn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(st)},this.getViewport=function(y){return y.copy(Dt)},this.setViewport=function(y,D,$,z){y.isVector4?Dt.set(y.x,y.y,y.z,y.w):Dt.set(y,D,$,z),pt.viewport(st.copy(Dt).multiplyScalar(fn()).round())},this.getScissor=function(y){return y.copy(ce)},this.setScissor=function(y,D,$,z){y.isVector4?ce.set(y.x,y.y,y.z,y.w):ce.set(y,D,$,z),pt.scissor(bt.copy(ce).multiplyScalar(fn()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(y){pt.setScissorTest(me=y)},this.setOpaqueSort=function(y){Xt=y},this.setTransparentSort=function(y){Ue=y},this.getClearColor=function(y){return y.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,$=!0){let z=0;if(y){let W=!1;if(at!==null){const mt=at.texture.format;W=m.has(mt)}if(W){const mt=at.texture.type,Pt=f.has(mt),St=Rt.getClearColor(),wt=Rt.getClearAlpha(),Bt=St.r,Ot=St.g,se=St.b;Pt?(_[0]=Bt,_[1]=Ot,_[2]=se,_[3]=wt,k.clearBufferuiv(k.COLOR,0,_)):(w[0]=Bt,w[1]=Ot,w[2]=se,w[3]=wt,k.clearBufferiv(k.COLOR,0,w))}else z|=k.COLOR_BUFFER_BIT}D&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),Rt.dispose(),rt.dispose(),q.dispose(),Vt.dispose(),zt.dispose(),R.dispose(),ot.dispose(),G.dispose(),xt.dispose(),_t.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ts),ht.removeEventListener("sessionend",xa),de.stop()};function $t(y){y.preventDefault(),Ah("WebGLRenderer: Context Lost."),O=!0}function Nt(){Ah("WebGLRenderer: Context Restored."),O=!1;const y=Oe.autoReset,D=ft.enabled,$=ft.autoUpdate,z=ft.needsUpdate,W=ft.type;Wt(),Oe.autoReset=y,ft.enabled=D,ft.autoUpdate=$,ft.needsUpdate=z,ft.type=W}function Tt(y){be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function jt(y){const D=y.target;D.removeEventListener("dispose",jt),Ve(D)}function Ve(y){Dn(y),zt.remove(y)}function Dn(y){const D=zt.get(y).programs;D!==void 0&&(D.forEach(function($){nt.releaseProgram($)}),(y.isShaderMaterial||y.isNodeMaterial)&&nt.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,$,z,W,mt){D===null&&(D=Qe);const Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,St=tr(y,D,$,z,W);pt.setMaterial(z,Pt);let wt=$.index,Bt=1;if(z.wireframe===!0){if(wt=G.getWireframeAttribute($),wt===void 0)return;Bt=2}const Ot=$.drawRange,se=$.attributes.position;let It=Ot.start*Bt,Qt=(Ot.start+Ot.count)*Bt;mt!==null&&(It=Math.max(It,mt.start*Bt),Qt=Math.min(Qt,(mt.start+mt.count)*Bt)),wt!==null?(It=Math.max(It,0),Qt=Math.min(Qt,wt.count)):se!=null&&(It=Math.max(It,0),Qt=Math.min(Qt,se.count));const Re=Qt-It;if(Re<0||Re===1/0)return;xt.setup(W,z,St,$,wt);let De,ye=j;if(wt!==null&&(De=M.get(wt),ye=ct,ye.setIndex(De)),W.isMesh)z.wireframe===!0?(pt.setLineWidth(z.wireframeLinewidth*fn()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(W.isLine){let ae=z.linewidth;ae===void 0&&(ae=1),pt.setLineWidth(ae*fn()),W.isLineSegments?ye.setMode(k.LINES):W.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else W.isPoints?ye.setMode(k.POINTS):W.isSprite&&ye.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ae=W._multiDrawStarts,Lt=W._multiDrawCounts,nn=W._multiDrawCount,te=wt?M.get(wt).bytesPerElement:1,Mi=zt.get(z).currentProgram.getUniforms();for(let sn=0;sn<nn;sn++)Mi.setValue(k,"_gl_DrawID",sn),ye.render(ae[sn]/te,Lt[sn])}else if(W.isInstancedMesh)ye.renderInstances(It,Re,W.count);else if($.isInstancedBufferGeometry){const ae=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,ae);ye.renderInstances(It,Re,Lt)}else ye.render(It,Re)};function va(y,D,$,z){F!==null&&y.isNodeMaterial&&F.setObject(z,y),oe===!0&&K.setState(y,$,!1),y.transparent===!0&&y.side===bn&&y.forceSinglePass===!1?(y.side=On,y.needsUpdate=!0,Si(y,D,z),y.side=xs,y.needsUpdate=!0,Si(y,D,z),y.side=bn):Si(y,D,z)}this.compile=function(y,D,$=null){$===null&&($=y),F!==null&&F.renderStart(y,D,$),b=q.get($),b.init(D),T.push(b),$.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),y!==$&&y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Je=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Je),oe===!0&&K.setGlobalState(this.clippingPlanes,D),F!==null&&ft.render(b.state.shadowsArray,$,D);const z=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let Pt=0;Pt<mt.length;Pt++){const St=mt[Pt];va(St,$,D,W),z.add(St)}else va(mt,$,D,W),z.add(mt)}),b=T.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(y,D,$=null){const z=this.compile(y,D,$);return new Promise(W=>{function mt(){if(z.forEach(function(Pt){const wt=zt.get(Pt).currentProgram;(wt===void 0||wt.isReady())&&z.delete(Pt)}),z.size===0){W(y);return}setTimeout(mt,10)}Ae.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let rs=null;function ja(y){rs&&rs(y)}function Ts(){de.stop()}function xa(){de.start()}const de=new wf;de.setAnimationLoop(ja),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(y){rs=y,ht.setAnimationLoop(y),y===null?de.stop():de.start()},ht.addEventListener("sessionstart",Ts),ht.addEventListener("sessionend",xa),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(y,D);const $=ht.enabled===!0&&ht.isPresenting===!0,z=L!==null&&(at===null||$)&&L.begin(C,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(D),D=ht.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,D,at),b=q.get(y,T.length),b.init(D),b.state.textureUnits=Vt.getTextureUnits(),T.push(b),Pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ze.setFromArrayCamera(D):ne.setFromProjectionMatrix(Pe,ci,D.reversedDepth),Je=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Je),E=rt.get(y,g.length),E.init(),g.push(E),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){const Pt=C.xr.getDepthSensingMesh();Pt!==null&&ie(Pt,D,-1/0,C.sortObjects)}ie(y,D,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(Xt,Ue),en=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,en&&Rt.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&K.beginShadows();const W=b.state.shadowsArray;if(ft.render(W,y,D),oe===!0&&K.endShadows(),(z&&L.hasRenderPass())===!1){const Pt=E.opaque,St=E.transmissive;if(b.setupLights(),D.isArrayCamera){const wt=D.cameras;if(St.length>0)for(let Bt=0,Ot=wt.length;Bt<Ot;Bt++){const se=wt[Bt];_a(Pt,St,y,se)}en&&Rt.render(y);for(let Bt=0,Ot=wt.length;Bt<Ot;Bt++){const se=wt[Bt];Bi(E,y,se,se.viewport)}}else St.length>0&&_a(Pt,St,y,D),en&&Rt.render(y),Bi(E,y,D)}at!==null&&H===0&&(Vt.updateMultisampleRenderTarget(at),Vt.updateRenderTargetMipmap(at)),z&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,D),xt.resetDefaultState(),B=-1,it=null,T.pop(),T.length>0?(b=T[T.length-1],Vt.setTextureUnits(b.state.textureUnits),oe===!0&&K.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,F!==null&&F.renderEnd()};function ie(y,D,$,z){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const Pt=D.isArrayCamera?ze:ne;if(!y.frustumCulled||y.intersectsFrustum(Pt)){z&&He.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Pe);const St=ot.update(y),wt=y.material;wt.visible&&E.push(y,St,wt,$,He.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){const Pt=D.isArrayCamera?ze:ne;if(!y.frustumCulled||y.intersectsFrustum(Pt)){const St=ot.update(y),wt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),He.copy(y.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),He.copy(St.boundingSphere.center)),He.applyMatrix4(y.matrixWorld).applyMatrix4(Pe)),Array.isArray(wt)){const Bt=St.groups;for(let Ot=0,se=Bt.length;Ot<se;Ot++){const It=Bt[Ot],Qt=wt[It.materialIndex];Qt&&Qt.visible&&E.push(y,St,Qt,$,He.z,It,D)}}else wt.visible&&E.push(y,St,wt,$,He.z,null,D)}}}const mt=y.children;for(let Pt=0,St=mt.length;Pt<St;Pt++)ie(mt[Pt],D,$,z)}function Bi(y,D,$,z){const{opaque:W,transmissive:mt,transparent:Pt}=y;b.setupLightsView($),oe===!0&&K.setGlobalState(C.clippingPlanes,$),z&&pt.viewport(st.copy(z)),W.length>0&&Gi(W,D,$),mt.length>0&&Gi(mt,D,$),Pt.length>0&&Gi(Pt,D,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function _a(y,D,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){const It=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new di(1,1,{generateMipmaps:!0,type:It?_i:Xn,minFilter:ra,samples:Math.max(4,Me.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}const mt=b.state.transmissionRenderTarget[z.id],Pt=z.viewport||st;mt.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);const St=C.getRenderTarget(),wt=C.getActiveCubeFace(),Bt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(tt),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),en&&Rt.render($);const Ot=C.toneMapping;C.toneMapping=Di;const se=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),oe===!0&&K.setGlobalState(C.clippingPlanes,z),Gi(y,$,z),Vt.updateMultisampleRenderTarget(mt),Vt.updateRenderTargetMipmap(mt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Qt=0,Re=D.length;Qt<Re;Qt++){const De=D[Qt],{object:ye,geometry:ae,material:Lt,group:nn}=De;if(Lt.side===bn&&ye.layers.test(z.layers)){const te=Lt.side;Lt.side=On,Lt.needsUpdate=!0,os(ye,$,z,ae,Lt,nn),Lt.side=te,Lt.needsUpdate=!0,It=!0}}It===!0&&(Vt.updateMultisampleRenderTarget(mt),Vt.updateRenderTargetMipmap(mt))}C.setRenderTarget(St,wt,Bt),C.setClearColor(tt,vt),se!==void 0&&(z.viewport=se),C.toneMapping=Ot}function Gi(y,D,$){const z=D.isScene===!0?D.overrideMaterial:null;for(let W=0,mt=y.length;W<mt;W++){const Pt=y[W],{object:St,geometry:wt,group:Bt}=Pt;let Ot=Pt.material;Ot.allowOverride===!0&&z!==null&&(Ot=z),St.layers.test($.layers)&&os(St,D,$,wt,Ot,Bt)}}function os(y,D,$,z,W,mt){F!==null&&W.isNodeMaterial&&F.setObject(y,W),y.onBeforeRender(C,D,$,z,W,mt),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(C,D,$,z,y,mt),W.transparent===!0&&W.side===bn&&W.forceSinglePass===!1?(W.side=On,W.needsUpdate=!0,C.renderBufferDirect($,D,z,W,y,mt),W.side=xs,W.needsUpdate=!0,C.renderBufferDirect($,D,z,W,y,mt),W.side=bn):C.renderBufferDirect($,D,z,W,y,mt),y.onAfterRender(C,D,$,z,W,mt)}function We(y){let D=0;for(const $ of y)$.texture!==null&&D++;return D}function Si(y,D,$){D.isScene!==!0&&(D=Qe);const z=zt.get(y),W=b.state.lights,mt=b.state.shadowsArray,Pt=W.state.version,St=nt.getParameters(y,W.state,mt,D,$,b.state.lightProbeGridArray),wt=nt.getProgramCacheKey(St);let Bt=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;const Ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=R.get(y.envMap||z.environment,Ot),z.envMapRotation=z.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Bt===void 0&&(y.addEventListener("dispose",jt),Bt=new Map,z.programs=Bt,z.programVariants=new Map);let se=Bt.get(wt);if(se!==void 0){if(z.currentProgram===se&&z.lightsStateVersion===Pt)return Es(y,St),se}else St.uniforms=nt.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,$,St),y.onBeforeCompile(St,C),se=nt.acquireProgram(St,wt),Bt.set(wt,se),z.uniforms=St.uniforms;const It=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(It.clippingPlanes=K.uniform),Es(y,St),z.needsLights=nr(y),z.lightsStateVersion=Pt,z.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.sunLights.value=W.state.sun,It.sunLightShadows.value=W.state.sunShadow,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.sunShadowMatrix.value=W.state.sunShadowMatrix,It.sunShadowCascade.value=W.state.sunShadowCascade,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),z.numLightProbeGrids=We(b.state.lightProbeGridArray),z.currentProgram=se,z.uniformsList=null,se}function Sa(y,D,$,z,W){const mt=zt.get(y),Pt=mt.currentProgram.id+","+z+","+W;let St=mt.programVariants.get(Pt);return St===void 0?(St=Si(y,D,$),mt.programVariants.set(Pt,St)):(mt.currentProgram=St,mt.uniformsList=null,mt.outputColorSpace=z,mt.toneMapping=W),St}function ws(y){if(y.uniformsList===null){const D=y.currentProgram.getUniforms();y.uniformsList=oo.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Es(y,D){const $=zt.get(y);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function tr(y,D,$,z,W){D.isScene!==!0&&(D=Qe),Vt.resetTextureUnits();const mt=D.fog,Pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,St=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_e.workingColorSpace,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=R.get(z.envMap||Pt,wt),Ot=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),It=!!$.morphAttributes.position,Qt=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color;let De=Di;z.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(De=C.toneMapping);const ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=ye!==void 0?ye.length:0,Lt=zt.get(z),nn=b.state.lights;if(oe===!0&&(Je===!0||y!==it)){const Ce=y===it&&z.id===B;K.setState(z,y,Ce)}let te=!1,Mi=!1;z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==nn.state.version||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==Bt||z.fog===!0&&Lt.fog!==mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==K.numPlanes||Lt.numIntersection!==K.numIntersection)||Lt.vertexAlphas!==Ot||Lt.vertexTangents!==se||Lt.morphTargets!==It||Lt.morphNormals!==Qt||Lt.morphColors!==Re||Lt.morphTargetsCount!==ae||Lt.numLightProbeGrids!==We(b.state.lightProbeGridArray)?te=!0:(Lt.outputColorSpace!==St||Lt.toneMapping!==De)&&(Mi=!0):(te=!0,Lt.__version=z.version);let sn=Lt.currentProgram;(te===!0||Mi===!0)&&(sn=Mi===!0?Sa(z,D,W,St,De):Si(z,D,W),F&&z.isNodeMaterial&&F.onUpdateProgram(z,sn,Lt));let kn=!1,Qn=!1,jn=!1;const he=sn.getUniforms(),lt=Lt.uniforms;if(pt.useProgram(sn.program)&&(kn=!0,Qn=!0,jn=!0),z.id!==B&&(B=z.id,Qn=!0),kn||it!==y){pt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),he.setValue(k,"projectionMatrix",y.projectionMatrix),he.setValue(k,"viewMatrix",y.matrixWorldInverse);const qe=he.map.cameraPosition;qe!==void 0&&qe.setValue(k,vn.setFromMatrixPosition(y.matrixWorld)),Me.logarithmicDepthBuffer&&he.setValue(k,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(k,"isOrthographic",y.isOrthographicCamera===!0),it!==y&&(it=y,Qn=!0,jn=!0)}if(Lt.needsLights&&(nn.state.sunShadowMap.length>0&&he.setValue(k,"sunShadowMap",nn.state.sunShadowMap,Vt),nn.state.directionalShadowMap.length>0&&he.setValue(k,"directionalShadowMap",nn.state.directionalShadowMap,Vt),nn.state.spotShadowMap.length>0&&he.setValue(k,"spotShadowMap",nn.state.spotShadowMap,Vt),nn.state.pointShadowMap.length>0&&he.setValue(k,"pointShadowMap",nn.state.pointShadowMap,Vt)),W.isSkinnedMesh){he.setOptional(k,W,"bindMatrix"),he.setOptional(k,W,"bindMatrixInverse");const Ce=W.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(k,"boneTexture",Ce.boneTexture,Vt))}W.isBatchedMesh&&(he.setOptional(k,W,"batchingTexture"),he.setValue(k,"batchingTexture",W._matricesTexture,Vt),he.setOptional(k,W,"batchingIdTexture"),he.setValue(k,"batchingIdTexture",W._indirectTexture,Vt),he.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&he.setValue(k,"batchingColorTexture",W._colorsTexture,Vt));const xn=$.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&P.update(W,$,sn),(Qn||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,he.setValue(k,"receiveShadow",W.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(lt.envMapIntensity.value=D.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=V_()),Qn){if(he.setValue(k,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&er(lt,jn),mt&&z.fog===!0&&Z.refreshFogUniforms(lt,mt),Z.refreshMaterialUniforms(lt,z,yt,Ft,b.state.transmissionRenderTarget[y.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){const Ce=S;let qe=0;for(const an of b.state.lightProbeGridArray)an.texture!==null&&(Ce.textures[qe]=an.texture,Ce.min[qe]=an.boundingBox.min,Ce.max[qe]=an.boundingBox.max,Ce.resolution[qe]=an.resolution,Ce.intensity[qe]=an.intensity,qe++);for(const an in Ce)Ce[an].length=qe;lt.probesSH.value=Ce.textures,lt.probesMin.value=Ce.min,lt.probesMax.value=Ce.max,lt.probesResolution.value=Ce.resolution,lt.probesIntensity.value=Ce.intensity}oo.upload(k,ws(Lt),lt,Vt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(oo.upload(k,ws(Lt),lt,Vt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(k,"center",W.center),he.setValue(k,"modelViewMatrix",W.modelViewMatrix),he.setValue(k,"normalMatrix",W.normalMatrix),he.setValue(k,"modelMatrix",W.matrixWorld),z.uniformsGroups!==void 0){const Ce=z.uniformsGroups;for(let qe=0,an=Ce.length;qe<an;qe++){const As=Ce[qe];_t.update(As,sn),_t.bind(As,sn)}}return sn}function er(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function nr(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,D,$){const z=zt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),zt.get(y.texture).__webglTexture=D,zt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){const $=zt.get(y);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,$=0){at=y,et=D,H=$;let z=null,W=!1,mt=!1;if(y){const St=zt.get(y);if(St.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),st.copy(y.viewport),bt.copy(y.scissor),Ct=y.scissorTest,pt.viewport(st),pt.scissor(bt),pt.setScissorTest(Ct),B=-1;return}else if(St.__webglFramebuffer===void 0)Vt.setupRenderTarget(y);else if(St.__hasExternalTextures)Vt.rebindTextures(y,zt.get(y.texture).__webglTexture,zt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ot=y.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&zt.has(Ot)&&(y.width!==Ot.image.width||y.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(y)}}const wt=y.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);const Bt=zt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Bt[D])?z=Bt[D][$]:z=Bt[D],W=!0):y.samples>0&&Vt.useMultisampledRTT(y)===!1?z=zt.get(y).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[$]:z=Bt,st.copy(y.viewport),bt.copy(y.scissor),Ct=y.scissorTest}else st.copy(Dt).multiplyScalar(yt).round(),bt.copy(ce).multiplyScalar(yt).round(),Ct=me;if($!==0&&(z=I),pt.bindFramebuffer(k.FRAMEBUFFER,z)&&pt.drawBuffers(y,z),pt.viewport(st),pt.scissor(bt),pt.setScissorTest(Ct),W){const St=zt.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,$)}else if(mt){const St=D;for(let wt=0;wt<y.textures.length;wt++){const Bt=zt.get(y.textures[wt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,$,St)}}else if(y!==null&&$!==0){const St=zt.get(y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,$)}B=-1};function Bn(y){const D=zt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=Me.textureFormatReadable(y.format),D.__typeReadable=Me.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,$,z,W,mt,Pt,St=0){if(!(y&&y.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt){const Bt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,wt);try{const Ot=y.textures[St],se=Ot.format,It=Ot.type;y.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);const Qt=Bn(Ot);if(Qt.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-z&&$>=0&&$<=y.height-W&&k.readPixels(D,$,z,W,ut.convert(se),ut.convert(It),mt)}finally{pt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(y,D,$,z,W,mt,Pt,St=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(D>=0&&D<=y.width-z&&$>=0&&$<=y.height-W){const Bt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,wt);const Ot=y.textures[St],se=Ot.format,It=Ot.type;y.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);const Qt=Bn(Ot);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Re=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.bufferData(k.PIXEL_PACK_BUFFER,mt.byteLength,k.STREAM_READ),k.readPixels(D,$,z,W,ut.convert(se),ut.convert(It),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);const De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await B0(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Re),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Re),k.deleteSync(De),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,$=0){const z=Math.pow(2,-$),W=Math.floor(y.image.width*z),mt=Math.floor(y.image.height*z),Pt=D!==null?D.x:0,St=D!==null?D.y:0;Vt.setTexture2D(y,0),pt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Pt,St,W,mt),pt.unbindTexture()},this.copyTextureToTexture=function(y,D,$=null,z=null,W=0,mt=0){let Pt,St,wt,Bt,Ot,se,It,Qt,Re;const De=y.isCompressedTexture?y.mipmaps[mt]:y.image;if($!==null)Pt=$.max.x-$.min.x,St=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Bt=$.min.x,Ot=$.min.y,se=$.isBox3?$.min.z:0;else{const he=Math.pow(2,-W);Pt=Math.floor(y.width*he),St=Math.floor(y.height*he),y.isDataArrayTexture?wt=De.depth:y.isData3DTexture?wt=Math.floor(De.depth*he):wt=1,Bt=0,Ot=0,se=0}z!==null?(It=z.x,Qt=z.y,Re=z.z):(It=0,Qt=0,Re=0);const ye=ut.convert(D.format),ae=ut.convert(D.type);let Lt;D.isData3DTexture?(Vt.setTexture3D(D,0),Lt=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Vt.setTexture2DArray(D,0),Lt=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(D,0),Lt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);const nn=pt.getParameter(k.UNPACK_ROW_LENGTH),te=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),Mi=pt.getParameter(k.UNPACK_SKIP_PIXELS),sn=pt.getParameter(k.UNPACK_SKIP_ROWS),kn=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,De.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Ot),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,se);const Qn=y.isDataArrayTexture||y.isData3DTexture,jn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){const he=zt.get(y),lt=zt.get(D),xn=zt.get(he.__renderTarget),Ce=zt.get(lt.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,xn.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let qe=0;qe<wt;qe++)Qn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(y).__webglTexture,W,se+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,mt,Re+qe)),k.blitFramebuffer(Bt,Ot,Bt+Pt,Ot+St,It,Qt,It+Pt,Qt+St,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||zt.has(y)){const he=zt.get(y),lt=zt.get(D);pt.bindFramebuffer(k.READ_FRAMEBUFFER,V),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let xn=0;xn<wt;xn++)Qn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,he.__webglTexture,W,se+xn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,W),jn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,lt.__webglTexture,mt,Re+xn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,lt.__webglTexture,mt),W!==0?k.blitFramebuffer(Bt,Ot,Bt+Pt,Ot+St,It,Qt,It+Pt,Qt+St,k.COLOR_BUFFER_BIT,k.NEAREST):jn?k.copyTexSubImage3D(Lt,mt,It,Qt,Re+xn,Bt,Ot,Pt,St):k.copyTexSubImage2D(Lt,mt,It,Qt,Bt,Ot,Pt,St);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else jn?y.isDataTexture||y.isData3DTexture?k.texSubImage3D(Lt,mt,It,Qt,Re,Pt,St,wt,ye,ae,De.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,mt,It,Qt,Re,De.width,De.height,wt,ye,De.data):k.texSubImage3D(Lt,mt,It,Qt,Re,Pt,St,wt,ye,ae,De):y.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,mt,It,Qt,Pt,St,ye,ae,De.data):y.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,mt,It,Qt,De.width,De.height,ye,De.data):k.texSubImage2D(k.TEXTURE_2D,mt,It,Qt,Pt,St,ye,ae,De);pt.pixelStorei(k.UNPACK_ROW_LENGTH,nn),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Mi),pt.pixelStorei(k.UNPACK_SKIP_ROWS,sn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,kn),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),pt.unbindTexture()},this.initRenderTarget=function(y){zt.get(y).__webglFramebuffer===void 0&&Vt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Vt.setTextureCube(y,0):y.isData3DTexture?Vt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Vt.setTexture2DArray(y,0):Vt.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){et=0,H=0,at=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}const Ys=["window","right","back","left"],Ks={ticket_window:"window",drawer:"window",receipt_board:"right",ticket_shelf:"right",terminal:"right",door:"back",ticket_door:"back",shift_log:"back",jacket:"back",breaker:"left",safe:"left"},Ia={ticket:{pos:new A(.18,2.28,1.18),look:new A(0,.98,.18)},booth:{pos:new A(-.15,1.78,3.55),look:new A(-.18,1.18,-1.15)},safe:{pos:new A(-1.15,1.62,1.85),look:new A(-1.55,1.36,.15)},shelf:{pos:new A(1.72,1.58,2.15),look:new A(1.72,1.78,-.32)}};function X_(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");let n=17;const s=()=>(n=(n*16807+i.length*13)%2147483647,n%1e3/1e3),a={laminate:"#8a6840",metal:"#6d7578",rust:"#5c6568",wood:"#4a301e",glass:"#9bb8b0",asphalt:"#1a1e22",wall:"#3a3a32",ceiling:"#6a6758",pump:"#8a342c",tray:"#9aa3a8"};if(e.fillStyle=a[i],e.fillRect(0,0,128,128),i==="wood"){for(let o=0;o<128;o+=3)e.fillStyle=o%6===0?"rgba(20,10,6,0.35)":"rgba(90,55,28,0.28)",e.fillRect(0,o,128,1+o%2);e.strokeStyle="rgba(18,8,4,0.55)";for(let o=0;o<8;o++)e.beginPath(),e.moveTo(s()*128,s()*128),e.lineTo(s()*128,s()*128),e.stroke();e.fillStyle="rgba(210,190,140,0.28)",e.fillRect(18,40,22,8),e.fillRect(78,86,16,6)}if(i==="ceiling"){e.strokeStyle="rgba(30,28,22,0.7)",e.lineWidth=2;for(let o=0;o<=128;o+=32)e.beginPath(),e.moveTo(o,0),e.lineTo(o,128),e.stroke(),e.beginPath(),e.moveTo(0,o),e.lineTo(128,o),e.stroke();for(let o=0;o<7;o++)e.fillStyle="rgba(90, 70, 28, 0.35)",e.beginPath(),e.ellipse(s()*128,s()*128,10+s()*16,6+s()*10,s(),0,Math.PI*2),e.fill()}if(i==="laminate"){e.fillStyle="rgba(40, 24, 10, 0.28)",e.fillRect(0,0,128,8),e.fillRect(0,120,128,8),e.fillRect(0,0,8,128),e.fillRect(120,0,8,128);for(let o=0;o<7;o++){const l=14+s()*100,c=14+s()*100;e.strokeStyle="rgba(32, 16, 6, 0.9)",e.lineWidth=3,e.beginPath(),e.arc(l,c,8+s()*10,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(70, 38, 12, 0.55)",e.beginPath(),e.arc(l,c,5+s()*6,0,Math.PI*2),e.stroke()}for(let o=0;o<6;o++)e.fillStyle="rgba(18, 10, 6, 0.75)",e.beginPath(),e.arc(s()*128,s()*128,1.5+s()*2,0,Math.PI*2),e.fill()}if(i==="rust"||i==="metal"||i==="tray"||i==="pump"){for(let o=0;o<10;o++)e.fillStyle="rgba(56, 50, 44, 0.34)",e.fillRect(s()*114,s()*114,10+s()*18,6+s()*14),e.fillStyle="rgba(32, 30, 28, 0.26)",e.fillRect(s()*116,s()*116,8+s()*12,5+s()*10);e.fillStyle="rgba(20, 16, 12, 0.35)",e.fillRect(0,0,128,6),e.fillRect(0,122,128,6)}if(i==="glass"){e.clearRect(0,0,128,128);const o=e.createRadialGradient(64,64,20,64,64,90);o.addColorStop(0,"rgba(180, 200, 190, 0.02)"),o.addColorStop(.7,"rgba(40, 36, 24, 0.18)"),o.addColorStop(1,"rgba(22, 24, 12, 0.85)"),e.fillStyle=o,e.fillRect(0,0,128,128),e.fillStyle="rgba(50, 58, 30, 0.35)",e.fillRect(0,0,18,128),e.fillRect(110,0,18,128),e.fillRect(0,0,128,14),e.fillRect(0,114,128,14)}if(i==="asphalt")for(let o=0;o<12;o++)e.fillStyle="rgba(8, 6, 4, 0.55)",e.beginPath(),e.ellipse(s()*128,s()*128,6+s()*14,3+s()*8,s()*2,0,Math.PI*2),e.fill();if(i==="wall"){for(let o=0;o<18;o++)e.fillStyle=s()>.5?"rgba(20,16,12,0.28)":"rgba(80,70,50,0.18)",e.fillRect(s()*128,s()*128,4+s()*16,2+s()*8);e.fillStyle="rgba(70, 58, 30, 0.3)",e.fillRect(10,0,16,50)}for(let o=0;o<40;o++)e.fillStyle="rgba(0,0,0,0.12)",e.fillRect(Math.floor(s()*128),Math.floor(s()*128),1,1);if(i!=="glass"){e.strokeStyle="rgba(230,220,190,0.18)";for(let o=0;o<14;o++){e.beginPath();const l=s()*128,c=s()*128;e.moveTo(l,c),e.lineTo(l+8+s()*18,c+(s()-.5)*6),e.stroke()}}const r=new Se(t);return r.colorSpace=Kt,r.magFilter=Zt,r.minFilter=Zt,r.generateMipmaps=!1,r.wrapS=Ss,r.wrapT=Ss,r.needsUpdate=!0,r}function ql(i){const t=new Se(i);return t.colorSpace=Kt,t.minFilter=hn,t.magFilter=hn,t.generateMipmaps=!1,t}function q_(){const i=document.createElement("canvas");return i.width=256,i.height=96,i}function Y_(){const i=new tn,t=new Float32Array([-.05,0,-.02,.05,0,-.02,.04,.018,.02,-.05,0,-.02,.04,.018,.02,-.045,.022,.025,-.045,.022,.025,.04,.018,.02,0,.04,.045]);return i.setAttribute("position",new Ni(t,3)),i.computeVertexNormals(),i}class K_{constructor(t,e){Q(this,"renderer");Q(this,"canvas");Q(this,"scene",new Fh);Q(this,"camera");Q(this,"hooks");Q(this,"station","ticket");Q(this,"cinematic",!1);Q(this,"counterCam",!1);Q(this,"standing",!1);Q(this,"standPos",new A(0,1.54,.72));Q(this,"standingWall","window");Q(this,"focusedId",null);Q(this,"interactables",[]);Q(this,"backWallGroup",null);Q(this,"sideWallsGroup",null);Q(this,"menuLegacyGroup",null);Q(this,"drawerReceiptMesh",null);Q(this,"breakerLever",null);Q(this,"breakerLedMat",null);Q(this,"breakerSignCanvas",null);Q(this,"breakerSignTex",null);Q(this,"rightWallBulbMat",null);Q(this,"rightWallSpot",null);Q(this,"pinnedReceiptMesh",null);Q(this,"safeKeypadLedMat",null);Q(this,"termSwitchMeshes",[]);Q(this,"termScreenMat",null);Q(this,"doorChainMesh",null);Q(this,"oldTicketMeshes",{});Q(this,"activeMarker",null);Q(this,"counterTopMesh",null);Q(this,"counterTrayMeshes",[]);Q(this,"seatedCounterMeshes",[]);Q(this,"collectorGloveMat",null);Q(this,"collectorGloveSeatedHex",8027778);Q(this,"collectorCuffMat",null);Q(this,"collectorCuffSeatedHex",6975090);Q(this,"collectorCoatCuffs",[]);Q(this,"collectorHands",[]);Q(this,"doorLeafPivot",null);Q(this,"stoolGroup",null);Q(this,"dawnPortalMesh",null);Q(this,"dawnLight",null);Q(this,"endingMode","none");Q(this,"collectorLean",!1);Q(this,"collectorLeanAmt",0);Q(this,"cheatTellOn",!1);Q(this,"flinchAmt",0);Q(this,"mockAmt",0);Q(this,"collectorBaseZ",-2.02);Q(this,"seatedTopMat",null);Q(this,"seatedTrayMat",null);Q(this,"standCounterMat",null);Q(this,"standTrayMat",null);Q(this,"windowPanelsGroup",null);Q(this,"pendantForced",!1);Q(this,"inputLocked",!1);Q(this,"punch",0);Q(this,"camPos",Ia.ticket.pos.clone());Q(this,"camLook",Ia.ticket.look.clone());Q(this,"targetPos",Ia.ticket.pos.clone());Q(this,"targetLook",Ia.ticket.look.clone());Q(this,"ticketMesh");Q(this,"ticketTex");Q(this,"coin");Q(this,"coinVisible",!1);Q(this,"coinHold",0);Q(this,"fluoro");Q(this,"fluoroTube");Q(this,"uvLight");Q(this,"uvBulbMesh");Q(this,"neonSign");Q(this,"neonLight");Q(this,"laser");Q(this,"laserT",-1);Q(this,"rain");Q(this,"rainPos");Q(this,"headL");Q(this,"headR");Q(this,"headMesh");Q(this,"intercomLamp");Q(this,"intercomGroup");Q(this,"speakPulse",0);Q(this,"intercomSpeaking",!1);Q(this,"safeLedCanvas",q_());Q(this,"safeLedTex");Q(this,"priceStickers",[]);Q(this,"shavings",[]);Q(this,"shavingGeo",Y_());Q(this,"raycaster",new Xm);Q(this,"pointer",new kt);Q(this,"draggingTicket",!1);Q(this,"activePointer",null);Q(this,"downX",0);Q(this,"downY",0);Q(this,"moved",!1);Q(this,"clock",new qm);Q(this,"rt");Q(this,"postScene",new Fh);Q(this,"postCam",new Tf(-1,1,1,-1,0,1));Q(this,"postMat");Q(this,"lowScale",.82);Q(this,"grime",{});Q(this,"routeMan",null);Q(this,"routeManBaseY",.3);Q(this,"rimUniform",{value:.44});Q(this,"lightningKey",null);Q(this,"lightningBack",null);Q(this,"lightningSkyMat",null);Q(this,"lightningCooldown",7.5);Q(this,"lightningAge",-1);Q(this,"thunderDelay",-1);Q(this,"lightningOverride",null);this.hooks=e,this.renderer=new W_({antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=a0,this.renderer.outputColorSpace=Kt,this.canvas=this.renderer.domElement,this.canvas.id="booth-gl",this.canvas.style.touchAction="none",this.canvas.style.display="block",this.canvas.style.width="100%",this.canvas.style.height="100%",t.appendChild(this.canvas),this.camera=new Wn(48,1,.05,40),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.ticketTex=ql(e.ticketCanvas),this.safeLedTex=ql(this.safeLedCanvas),this.rt=new di(320,480,{minFilter:Zt,magFilter:Zt,depthBuffer:!0}),this.postMat=new ns({uniforms:{tDiffuse:{value:this.rt.texture},uRes:{value:new kt(320,480)},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1});const n=new U(new Te(2,2),this.postMat);this.postScene.add(n),this.buildWorld(),this.bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}punchCamera(){this.punch=1}setCollectorLean(t){this.collectorLean=t}setCheatTell(t){this.cheatTellOn=t}triggerCounterSlam(){this.flinchAmt=1,this.punch=1.45}triggerCollectorMock(){this.mockAmt=1}setTicketMeshVisible(t){this.ticketMesh&&(this.ticketMesh.visible=t),this.scene.traverse(e=>{e.name==="ticket"&&(e.visible=t)})}getStation(){return this.station}setInputLocked(t){this.inputLocked=t}setCounterCamera(t){if(t&&(this.standing=!1,this.focusedId=null),this.counterCam===t)return;this.counterCam=t,this.routeMan&&(this.routeMan.visible=t);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=t);const n=this.scene.getObjectByName("glass");n&&(n.visible=!t);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!t),this.rain&&(this.rain.visible=!t);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=t);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=t),t?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}applyCounterCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,2.15,1.9),this.targetLook.set(0,.72,-1.4)):(this.targetPos.set(0,2.45,3),this.targetLook.set(0,.7,-.7)),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook)}setTitleCamera(t){this.cinematic=t,this.backWallGroup&&(this.backWallGroup.visible=!t),this.sideWallsGroup&&(this.sideWallsGroup.visible=!t),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!t),t?(this.standing=!1,this.focusedId=null,this.applyTitleCamera()):this.standing||this.setStation(this.station)}getWallView(t){const e=this.canvas.clientHeight>this.canvas.clientWidth*1.1;return t==="window"?e?{pos:new A(0,1.68,.86),look:new A(0,1.2,-1.25),fov:70}:{pos:new A(0,1.52,.72),look:new A(0,1.24,-1.35),fov:54}:t==="right"?e?{pos:new A(-.04,1.48,1.28),look:new A(3.02,1.46,1.28),fov:68}:{pos:new A(.24,1.48,1.3),look:new A(3.02,1.46,1.3),fov:54}:t==="back"?e?{pos:new A(.12,1.44,.72),look:new A(.12,1.3,3.92),fov:70}:{pos:new A(-.02,1.48,1.28),look:new A(-.02,1.3,3.92),fov:56}:e?{pos:new A(-.46,1.52,1.4),look:new A(-3.02,1.5,1.4),fov:68}:{pos:new A(-.22,1.5,1.4),look:new A(-3.02,1.5,1.4),fov:54}}setStandingMode(t){if(this.standing!==t){this.standing=t,this.focusedId=null;for(const e of this.seatedCounterMeshes)e.visible=!t;this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(t?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=t?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(t?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=t?0:.12);for(const e of this.collectorCoatCuffs)e.visible=!t;for(const e of this.collectorHands)t?(e.obj.position.y=e.seatedY+.042,e.obj.position.z=e.seatedZ-.088,e.obj.rotation.set(.24,-e.side*.22,e.side*.04)):(e.obj.position.y=e.seatedY,e.obj.position.z=e.seatedZ,e.obj.rotation.set(.18,-e.side*.26,e.side*.04));if(this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!t),!t){this.backWallGroup&&(this.backWallGroup.visible=!1),this.sideWallsGroup&&(this.sideWallsGroup.visible=!1),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!1);const e=this.canvas.clientHeight>this.canvas.clientWidth*1.15;this.camera.fov=e?72:46,this.camera.updateProjectionMatrix()}if(t){this.counterCam=!1,this.cinematic=!1,this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),this.routeMan&&(this.routeMan.visible=!0);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=!0);const n=this.scene.getObjectByName("glass");n&&(n.visible=!1);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!1),this.rain&&(this.rain.visible=!1);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=!0);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=!0),this.standingWall="window",this.updateStandingTarget(!0)}}}setEndingMode(t){if(this.endingMode=t,t==="none"){this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.doorChainMesh&&(this.doorChainMesh.visible=!0),this.stoolGroup&&(this.stoolGroup.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(this.standing?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=this.standing?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(this.standing?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=this.standing?0:.12),this.standing?this.updateStandingTarget(!0):this.counterCam&&this.applyCounterCamera();return}this.counterCam=!1,this.cinematic=!1;for(const e of this.seatedCounterMeshes)e.visible=!1;if(this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!1),this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),t==="void")this.routeMan&&(this.routeMan.visible=!1),this.doorChainMesh&&(this.doorChainMesh.visible=!1),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=-1.48,this.doorLeafPivot.visible=!1),this.stoolGroup&&(this.stoolGroup.visible=!1),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!0),this.dawnLight&&(this.dawnLight.intensity=3.6),this.targetPos.set(-.28,1.52,1.78),this.targetLook.set(-.28,1.5,3.92),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);else if(t==="dawn"){this.stoolGroup&&(this.stoolGroup.visible=!0),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(2764080),this.collectorGloveMat.emissiveIntensity=.015),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(1579548),this.collectorCuffMat.emissiveIntensity=0);const e=this.scene.getObjectByName("teller-window");e&&(e.visible=!0),this.rain&&(this.rain.visible=!0),this.targetPos.set(0,1.62,.72),this.targetLook.set(0,1.58,-1.55),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=64,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook)}}isStanding(){return this.standing}getFocusedId(){return this.focusedId}getStandingWall(){return this.standingWall}setStandingWall(t,e=!1){this.standing&&(this.focusedId=null,this.standingWall=t,this.updateStandingTarget(e))}stepStandingWall(t){const e=Ys.indexOf(this.standingWall),n=Ys[(e+t+Ys.length)%Ys.length];return this.setStandingWall(n,!1),n}setStandingLook(t){if(!this.standing)return;const e=Math.atan2(Math.sin(t),Math.cos(t));let n="window";e>Math.PI*.25&&e<=Math.PI*.75?n="left":e<-Math.PI*.25&&e>=-Math.PI*.75?n="right":Math.abs(e)>Math.PI*.75&&(n="back"),this.setStandingWall(n,!0)}getArrowDotDirection(){if(!this.standing||this.focusedId||!this.activeMarker)return null;const t=Ks[this.activeMarker];if(!t||t===this.standingWall)return null;const e=Ys.indexOf(this.standingWall);return(Ys.indexOf(t)-e+4)%4===3?"left":"right"}updateStandingTarget(t){if(this.focusedId){const e=this.interactables.find(n=>n.id===this.focusedId);e&&(this.targetPos.copy(e.focusPos),this.targetLook.copy(e.focusLook))}else{const e=this.getWallView(this.standingWall);this.standPos.copy(e.pos),this.targetPos.copy(e.pos),this.targetLook.copy(e.look),Math.abs(this.camera.fov-e.fov)>.05&&(this.camera.fov=e.fov,this.camera.updateProjectionMatrix())}t&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}focusStandingObject(t){if(!this.standing)return null;if(!t)return this.focusedId=null,this.updateStandingTarget(!1),null;const e=this.interactables.find(s=>s.id===t);if(!e)return null;const n=Ks[e.id];return n&&(this.standingWall=n),this.focusedId=e.id,this.updateStandingTarget(!1),{id:e.id,label:e.label,note:e.note}}pickStandingObject(t,e){if(!this.standing)return null;const n=this.canvas.getBoundingClientRect();this.pointer.x=(t-n.left)/n.width*2-1,this.pointer.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=[],a=new Map;for(const o of this.interactables)if(!(Ks[o.id]&&Ks[o.id]!==this.standingWall))for(const l of o.meshes)s.push(l),l.traverse(c=>a.set(c,o));const r=this.raycaster.intersectObjects(s,!0);for(const o of r){const l=a.get(o.object);if(l)return this.focusStandingObject(l.id)}return null}getStandingHotspots(){if(!this.standing||this.focusedId)return[];const t=this.canvas.getBoundingClientRect(),e=new A;this.camera.getWorldDirection(e);const n=[];for(const s of this.interactables){if(Ks[s.id]&&Ks[s.id]!==this.standingWall)continue;const a=s.anchor.clone().sub(this.camera.position),r=a.length(),o=a.normalize().dot(e),l=s.anchor.clone().project(this.camera),c=(l.x*.5+.5)*t.width,d=(-l.y*.5+.5)*t.height,h=o>.35&&r<5.2&&l.z<1&&c>18&&c<t.width-18&&d>54&&d<t.height-90,u=this.activeMarker!==null&&this.activeMarker===s.id;n.push({id:s.id,label:s.label,x:c,y:d,visible:h&&u})}return n}setRoomState(t){var e;if(t.breakerOn!==void 0&&(this.breakerLever&&(this.breakerLever.rotation.x=t.breakerOn?-.58:.58),this.breakerLedMat&&(this.breakerLedMat.color.setHex(t.breakerOn?5826680:14694444),this.breakerLedMat.emissive.setHex(t.breakerOn?3725408:13116440)),this.redrawBreakerSign(t.breakerOn)),t.rightLampOn!==void 0&&(this.rightWallSpot&&(this.rightWallSpot.intensity=t.rightLampOn?16:0),this.rightWallBulbMat&&(this.rightWallBulbMat.emissiveIntensity=t.rightLampOn?2.2:0,this.rightWallBulbMat.color.setHex(t.rightLampOn?16773312:460550))),t.receiptInDrawer!==void 0&&this.drawerReceiptMesh&&(this.drawerReceiptMesh.visible=t.receiptInDrawer),t.receiptPinned!==void 0&&this.pinnedReceiptMesh&&(this.pinnedReceiptMesh.visible=t.receiptPinned),t.safeUnlocked!==void 0&&(this.safeKeypadLedMat&&(this.safeKeypadLedMat.color.setHex(t.safeUnlocked?5826680:16726831),this.safeKeypadLedMat.emissive.setHex(t.safeUnlocked?3725408:14690332)),this.redrawSafeLed(t.safeUnlocked)),t.terminalSwitches)for(let n=0;n<Math.min(3,this.termSwitchMeshes.length);n++)this.termSwitchMeshes[n].rotation.x=t.terminalSwitches[n]?-.42:.42;if(t.terminalDark!==void 0&&this.termScreenMat&&(this.termScreenMat.emissiveIntensity=t.terminalDark?0:.9,this.termScreenMat.color.setHex(t.terminalDark?1448472:16777215)),t.doorUnlocked!==void 0&&this.doorChainMesh&&(this.doorChainMesh.visible=!t.doorUnlocked),t.scratchedTickets!==void 0||t.receiptPinned!==void 0){const n=!!t.receiptPinned;for(const s of["window","shelf","door"]){const a=(e=t.scratchedTickets)==null?void 0:e[s],r=this.oldTicketMeshes[s];if(r){const o=a!==void 0&&n?a:n?"scratchable":"stuck",l=this.createOldTicketCanvas(s,o),c=new Se(l);c.magFilter=Zt,c.minFilter=Zt,c.colorSpace=Kt,r.material.map=c,r.material.needsUpdate=!0}}}t.activeMarker!==void 0&&(this.activeMarker=t.activeMarker)}setPendantForced(t){if(this.pendantForced=t,t){this.uvBulbMesh.visible=!0;const e=this.scene.getObjectByName("uvcord");e&&(e.visible=!0);const n=this.scene.getObjectByName("uvpendant");n&&(n.visible=!0)}}applyTitleCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(.05,2.12,4.45),this.targetLook.set(-.05,1.22,-1.05)):(this.targetPos.set(-.42,1.82,3.85),this.targetLook.set(-.02,1.16,-1.25))}setStation(t){this.cinematic=!1,this.station=t;const e=this.canvas.clientHeight>this.canvas.clientWidth*1.15,n=Ia[t];this.targetPos.copy(n.pos),this.targetLook.copy(n.look),e&&t==="ticket"&&(this.targetPos.set(0,2.92,1.28),this.targetLook.set(0,.98,.24)),e&&t==="booth"&&(this.targetPos.set(0,2.05,4.2),this.targetLook.set(0,1.25,-1)),e&&t==="safe"&&(this.targetPos.set(-1.2,1.85,2.45),this.targetLook.set(-1.55,1.38,.1)),e&&t==="shelf"&&(this.targetPos.set(1.72,1.62,2.35),this.targetLook.set(1.72,1.42,-.32))}pulseIntercom(){this.speakPulse=1}setIntercomSpeaking(t){this.intercomSpeaking=t,t&&(this.speakPulse=1)}sweepLaser(){this.laserT=0}burstShavings(t){const e=this.coin.position;for(let n=0;n<t;n++)this.spawnShaving(e.x,e.y+.02,e.z)}grimeMap(t){return this.grime[t]||(this.grime[t]=X_(t)),this.grime[t]}mat(t,e){return new Ne({color:t,map:e==null?void 0:e.map,roughness:(e==null?void 0:e.rough)??.82,metalness:(e==null?void 0:e.metal)??.08,emissive:(e==null?void 0:e.emissive)??0,emissiveIntensity:(e==null?void 0:e.emissiveIntensity)??1})}box(t,e,n,s,a,r,o,l=!0){const c=new U(new Yt(t,e,n),s);return c.position.set(a,r,o),c.castShadow=l,c.receiveShadow=l,c}buildWorld(){this.scene.background=new pe(461068),this.scene.fog=new rd(461068,6,16);const t=new zm(9347224,2759702,.72);this.scene.add(t),this.fluoro=new Le(13172696,26,11,1.35),this.fluoro.position.set(0,2.55,.2),this.fluoro.castShadow=!0,this.fluoro.shadow.mapSize.set(512,512),this.scene.add(this.fluoro);const e=new Le(16731558,6,7,1.8);e.position.set(-1.4,2.4,-.4),this.scene.add(e),this.uvLight=new Le(10771711,0,3.2,1.4),this.uvLight.position.set(.15,1.7,.35),this.scene.add(this.uvLight),this.uvBulbMesh=new U(new Xe(.07,8,6),new Ne({color:14203135,emissive:10114559,emissiveIntensity:2.2})),this.uvBulbMesh.position.set(.42,1.55,-.15),this.uvBulbMesh.visible=!1,this.scene.add(this.uvBulbMesh);const n=new xe;n.name="uvpendant";const s=new U(new ms(.13,.09,8,1,!0),this.mat(1711134,{metal:.75,rough:.35}));s.position.set(.42,1.64,-.15),n.add(s);const a=new U(new Ut(.028,.034,.045,8),this.mat(2764338,{metal:.8,rough:.3}));a.position.set(.42,1.69,-.15),n.add(a),n.visible=!1,this.scene.add(n);const r=this.box(.012,.62,.012,this.mat(2236962),.42,2.08,-.15,!1);r.name="uvcord",this.uvCordMesh=r,r.visible=!1,this.scene.add(r),this.neonLight=new Le(16727434,0,4,1.6),this.neonLight.position.set(1.15,2.2,-1.1),this.scene.add(this.neonLight);const o=new Le(16761994,7,2.6,1.3);o.position.set(2.15,1.9,.15),this.scene.add(o);const l=new Le(10117887,3.2,2.2,1.4);l.position.set(1.25,1.7,.05),this.scene.add(l);const c=new Le(16765600,8,3.2,1.5);c.position.set(1.7,2.15,.35),this.scene.add(c);const d=new Le(16746598,5,2.8,1.5);d.position.set(-1.55,2.05,.7),this.scene.add(d);const h=this.mat(6971988,{rough:.95,map:this.grimeMap("wall")}),u=this.box(8,.08,9.2,this.mat(1841686,{rough:.92,map:this.grimeMap("asphalt")}),0,-.04,.6);this.scene.add(u),this.scene.add(this.box(.12,3.2,7.6,h,-3.1,1.6,.4,!1)),this.scene.add(this.box(.12,3.2,7.6,h,3.1,1.6,.4,!1)),this.scene.add(this.box(8,.1,7.6,this.mat(9077868,{rough:.9,map:this.grimeMap("ceiling")}),0,3.05,.4,!1));const p=this.mat(2763822,{metal:.7,rough:.45});this.scene.add(this.box(.05,.05,4.6,p,-1.8,2.92,.1,!1)),this.scene.add(this.box(.05,.05,4.6,p,1.9,2.92,-.2,!1)),this.scene.add(this.box(3.8,.035,.035,p,.1,2.9,1.3,!1));const v=this.box(.018,.55,.018,this.mat(1709072),-1.8,2.62,.8,!1);v.rotation.z=.18,this.scene.add(v);const x=this.box(7.2,.02,2.4,this.mat(790034),0,.02,-3.3,!1);this.scene.add(x);const m=this.box(.06,2.2,.06,this.mat(2764852,{metal:.6}),-2.2,1.1,-3.4,!1);this.scene.add(m);const f=new U(new Xe(.12,8,6),new Ne({color:16767392,emissive:16763e3,emissiveIntensity:2.2}));f.position.set(-2.2,2.25,-3.4),this.scene.add(f);const _=new Le(16763e3,4,6,2);_.position.copy(f.position),this.scene.add(_);const w=this.box(6.4,.015,.06,this.mat(13153386,{emissive:6969890,emissiveIntensity:.6}),0,.04,-3.5,!1);this.scene.add(w);const S=new U(new Xe(.08,6,5),new Mn({color:16769192}));S.position.set(1.8,1.35,-3.6),this.scene.add(S);const E=new U(new Te(16,6),new Mn({color:461586}));E.position.set(0,2.2,-6.4),this.scene.add(E);const b=new U(new Te(14,8),new Ne({color:2763816,roughness:.55,metalness:.35,map:this.grimeMap("asphalt")}));b.rotation.x=-Math.PI/2,b.position.set(0,.01,-4.4),b.receiveShadow=!0,this.scene.add(b);for(const[Z,rt,q,K]of[[-1.6,-3.2,.08,16757082],[-.9,-3.6,.05,16765066],[.6,-3.4,.07,10147839],[1.5,-3.8,.06,16747082],[-2.3,-4.1,.05,16763e3]]){const ft=new U(new Te(q,1.8),new Mn({color:K,transparent:!0,opacity:.38}));ft.rotation.x=-Math.PI/2,ft.position.set(Z,.03,rt),this.scene.add(ft)}const g=this.box(3.6,.1,1.1,this.mat(2761760,{rough:.6}),.2,2.35,-3.6,!1);this.scene.add(g);const T=new U(new Yt(3.4,.05,.9),new Ne({color:16773572,emissive:16765562,emissiveIntensity:2.6}));T.position.set(.2,2.26,-3.6),this.scene.add(T);const L=new Le(16767392,10,7,1.4);L.position.set(.2,2.05,-3.3),this.scene.add(L),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),-1.3,1.05,-4.3,!1)),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),1.6,1.05,-4.3,!1));const C=-3.48,O=this.mat(4603444,{rough:.82,emissive:1446155,emissiveIntensity:.22});this.scene.add(this.box(2.86,1.38,.7,O,.02,.69,C,!1));for(const Z of[-1.36,1.38])this.scene.add(this.box(.068,.34,.068,this.mat(10389556,{rough:.72,emissive:2366726,emissiveIntensity:.28}),Z,1.54,C+.16,!1)),this.scene.add(this.box(.072,.045,.072,this.mat(1447446),Z,1.64,C+.16,!1));const F=(Z,rt)=>{const q=document.createElement("canvas");q.width=128,q.height=64;const K=q.getContext("2d");K.fillStyle="#06120c",K.fillRect(0,0,128,64),K.fillStyle=rt,K.font="900 36px Courier New, monospace",K.textAlign="center",K.textBaseline="middle",K.fillText(Z,64,34);const ft=new Se(q);return ft.magFilter=Zt,ft.colorSpace=Kt,ft};for(const[Z,rt,q,K]of[[-.96,"3.49","#6cd484",-1],[.98,"3.89","#dca84e",1]]){const ft=this.box(.38,.42,.28,this.mat(7222059,{rough:.82,emissive:2362377,emissiveIntensity:.24,map:this.grimeMap("pump")}),Z,1.59,C,!1);this.scene.add(ft),this.scene.add(this.box(.4,.12,.3,this.mat(11708562,{rough:.72,emissive:2235926,emissiveIntensity:.22,map:this.grimeMap("wall")}),Z,1.84,C,!1)),this.scene.add(this.box(.41,.032,.31,this.mat(8949908,{metal:.55,rough:.52}),Z,1.915,C,!1));const Rt=this.box(.43,.075,.31,this.mat(13150822,{rough:.55,emissive:11961916,emissiveIntensity:.78}),Z,1.965,C,!1);this.scene.add(Rt),this.scene.add(this.box(.44,.025,.32,this.mat(3025444,{rough:.85}),Z,2.012,C,!1));const P=F(rt,q),j=new U(new Te(.24,.115),new Ne({map:P,emissive:16777215,emissiveIntensity:.68,emissiveMap:P}));j.position.set(Z,1.72,C+.155),this.scene.add(j);const ct=Z+K*.2;this.scene.add(this.box(.05,.11,.07,this.mat(2237478,{metal:.45,rough:.65}),ct,1.7,C+.07,!1));const ut=this.box(.034,.1,.034,this.mat(9081494,{metal:.65,rough:.48}),ct+K*.035,1.7,C+.1,!1);ut.rotation.z=K*.28,this.scene.add(ut);const xt=new qi([new A(ct+K*.015,1.78,C+.06),new A(ct+K*.14,1.63,C+.12),new A(ct+K*.12,1.46,C+.12),new A(ct+K*.03,1.41,C+.08)]);this.scene.add(new U(new Zi(xt,12,.017,6,!1),this.mat(1447962,{rough:.78})));const _t=new Le(15248988,2.7,2.8,1.5);_t.position.set(Z,1.98,C+.55),this.scene.add(_t)}const I=new U(new Te(5.4,2.35),new Ne({color:9418928,transparent:!0,opacity:.16,roughness:.15,metalness:.05,side:bn}));I.position.set(0,1.55,-1.55),I.name="glass",this.scene.add(I);const V=new U(new Te(5.4,2.35),new Mn({map:this.grimeMap("glass"),transparent:!0,depthWrite:!1,opacity:1}));V.position.set(0,1.55,-1.53),V.name="glass-dirt",this.scene.add(V);const X=this.mat(2896696,{metal:.55,rough:.45});this.scene.add(this.box(5.6,.08,.08,X,0,2.72,-1.55,!1)),this.scene.add(this.box(5.6,.08,.08,X,0,.4,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,-2.75,1.55,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,2.75,1.55,-1.55,!1));const et=90;this.rainPos=new Float32Array(et*6);for(let Z=0;Z<et;Z++){const rt=(Math.random()-.5)*5.1,q=Math.random()*2.2+.45,K=-1.52;this.rainPos[Z*6]=rt,this.rainPos[Z*6+1]=q,this.rainPos[Z*6+2]=K,this.rainPos[Z*6+3]=rt+.015,this.rainPos[Z*6+4]=q-.16-Math.random()*.12,this.rainPos[Z*6+5]=K}const H=new tn;H.setAttribute("position",new Ni(this.rainPos,3)),this.rain=new pm(H,new mf({color:9077872,transparent:!0,opacity:.55})),this.scene.add(this.rain),this.headL=new ru(16773576,0,12,.38,.45,1.2),this.headR=new ru(16773576,0,12,.38,.45,1.2),this.headL.position.set(-4,.7,-3.2),this.headR.position.set(-4,.7,-2.9),this.headL.target.position.set(0,1.1,-1.4),this.headR.target.position.set(.2,1,-1.4),this.scene.add(this.headL,this.headR,this.headL.target,this.headR.target),this.headMesh=new U(new Yt(.7,.28,1.3),new Ne({color:1711136,emissive:3352600,emissiveIntensity:.2})),this.headMesh.position.set(-5,.45,-3.1),this.scene.add(this.headMesh);const at=this.mat(6968376,{rough:.78,metal:.04,map:this.grimeMap("laminate")}),B=this.box(4.6,.9,2.15,at,0,.45,.15);B.name="counter",this.scene.add(B),this.seatedTopMat=this.mat(8020544,{rough:.62,map:this.grimeMap("laminate")});const it=this.box(4.7,.05,2.25,this.seatedTopMat,0,.92,.15);this.counterTopMesh=it,this.scene.add(it),this.seatedCounterMeshes.push(B,it);for(let Z=0;Z<14;Z++){const rt=this.box(.35+Z%4*.12,.004,.012,this.mat(2761756),-1.6+Z*.27%3.2,.948,-.5+Z%5*.28,!1);rt.rotation.y=0,this.seatedCounterMeshes.push(rt),this.scene.add(rt)}const st=this.mat(11055284,{metal:.7,rough:.48,map:this.grimeMap("tray")});this.seatedTrayMat=st;const bt=document.createElement("canvas");bt.width=512,bt.height=512;const Ct=bt.getContext("2d"),tt=Ct.createLinearGradient(0,0,0,512);tt.addColorStop(0,"#241e18"),tt.addColorStop(.25,"#3a3127"),tt.addColorStop(.75,"#332a21"),tt.addColorStop(1,"#1e1914"),Ct.fillStyle=tt,Ct.fillRect(0,0,512,512);let vt=419;const Mt=()=>(vt=vt*1664525+1013904223>>>0,vt/4294967296);for(let Z=0;Z<4200;Z++){const rt=Math.floor(24+Mt()*52);Ct.fillStyle="rgba("+rt+","+Math.floor(rt*.86)+","+Math.floor(rt*.68)+","+(.08+Mt()*.18).toFixed(2)+")",Ct.fillRect(Mt()*512,Mt()*512,2+Mt()*12,1+Mt()*5)}for(let Z=0;Z<18;Z++){const rt=Mt()*512,q=Mt()*512,K=28+Mt()*64,ft=Ct.createRadialGradient(rt,q,2,rt,q,K);ft.addColorStop(0,"rgba(12,9,6,0.36)"),ft.addColorStop(1,"rgba(12,9,6,0)"),Ct.fillStyle=ft,Ct.fillRect(rt-K,q-K,K*2,K*2)}for(let Z=0;Z<140;Z++){Ct.strokeStyle=Mt()>.35?"rgba(16,12,8,0.42)":"rgba(116,102,82,0.22)",Ct.lineWidth=.8+Mt()*1.2;const rt=Mt()*512,q=Mt()*512;Ct.beginPath(),Ct.moveTo(rt,q),Ct.lineTo(rt+(Mt()-.5)*68,q+(Mt()-.5)*18),Ct.stroke()}for(const[Z,rt,q]of[[126,178,26],[362,194,22],[218,310,30]])Ct.strokeStyle="rgba(42,24,10,0.42)",Ct.lineWidth=3.5,Ct.beginPath(),Ct.arc(Z,rt,q,0,Math.PI*2),Ct.stroke();Ct.fillStyle="rgba(108,94,64,0.20)",Ct.fillRect(156,98,46,14),Ct.fillRect(320,266,38,12);const Ft=Ct.createLinearGradient(0,0,0,95);Ft.addColorStop(0,"rgba(4,3,2,0.78)"),Ft.addColorStop(1,"rgba(4,3,2,0)"),Ct.fillStyle=Ft,Ct.fillRect(0,0,512,95);const yt=new Se(bt);yt.colorSpace=Kt,this.standCounterMat=this.mat(7234132,{rough:.86,metal:.08,map:yt}),this.standTrayMat=this.mat(4606022,{rough:.82,metal:.24,map:yt});const Xt=this.box(1.55,.04,1.72,st,0,.965,.22);Xt.name="tray";const Ue=this.box(1.62,.06,.05,st,0,.99,-.64),Dt=this.box(1.62,.06,.05,st,0,.99,1.08),ce=this.box(.05,.06,1.72,st,-.8,.99,.22),me=this.box(.05,.06,1.72,st,.8,.99,.22);this.counterTrayMeshes=[Xt,Ue,Dt,ce,me],this.seatedCounterMeshes.push(Xt,Ue,Dt,ce,me),this.scene.add(Xt,Ue,Dt,ce,me);const ne=new Te(1.28,1.48),ze=new Ne({map:this.ticketTex,roughness:.55,metalness:.18});this.ticketMesh=new U(ne,ze),this.ticketMesh.rotation.x=-Math.PI/2,this.ticketMesh.position.set(0,.995,.22),this.ticketMesh.name="ticket",this.scene.add(this.ticketMesh),this.coin=new xe;const oe=new U(new Ut(.115,.115,.028,18),new Ne({color:14135642,metalness:.85,roughness:.28,emissive:3811848,emissiveIntensity:.25})),Je=new U(new yn(.108,.012,6,18),new Ne({color:15783050,metalness:.9,roughness:.22}));Je.rotation.x=Math.PI/2,this.coin.add(oe,Je),this.coin.visible=!1,this.coin.position.set(.2,1.03,.3),this.scene.add(this.coin),this.fluoroTube=new U(new Ut(.035,.035,1.8,8),new Ne({color:15131296,emissive:13030506,emissiveIntensity:2.2})),this.fluoroTube.rotation.z=Math.PI/2,this.fluoroTube.position.set(0,2.78,.15),this.scene.add(this.fluoroTube),this.scene.add(this.box(1.95,.04,.12,this.mat(2764850,{metal:.4}),0,2.86,.15,!1)),this.intercomGroup=new xe;const Pe=this.mat(11569736,{metal:.7,rough:.5,emissive:3811856,emissiveIntensity:.3,map:this.grimeMap("rust")}),vn=this.box(.34,.26,.16,Pe,0,.02,0,!1);this.intercomGroup.add(vn);for(let Z=0;Z<5;Z++)this.intercomGroup.add(this.box(.22,.014,.02,this.mat(2760980,{metal:.45}),-.02,-.06+Z*.032,.085,!1));this.intercomLamp=new U(new Xe(.012,8,6),new Ne({color:2498584,emissive:1708554,emissiveIntensity:0,roughness:.85})),this.intercomLamp.position.set(.1,.08,.084),this.intercomLamp.visible=!1,this.intercomGroup.add(this.intercomLamp);const He=new U(new Ut(.012,.012,.16,6),this.mat(2764338,{metal:.7,rough:.35}));He.position.set(-.12,.16,.02),He.rotation.z=.45,this.intercomGroup.add(He);const Qe=new U(new Xe(.028,7,5),this.mat(1842720,{metal:.4,rough:.5}));Qe.position.set(-.18,.24,.02),this.intercomGroup.add(Qe);const en=[];for(let Z=0;Z<=28;Z++){const rt=Z/28*Math.PI*6;en.push(new A(.16+Math.cos(rt)*.035,-.12-Z*.006,.04+Math.sin(rt)*.035))}const fn=new U(new Zi(new qi(en),40,.008,5,!1),this.mat(1316376,{rough:.6}));this.intercomGroup.add(fn),this.intercomGroup.position.set(-1.22,1.07,-.82),this.intercomGroup.rotation.y=.25,this.intercomGroup.scale.setScalar(.9),this.intercomGroup.name="intercom",this.intercomGroup.traverse(Z=>{Z.name="intercom"}),this.scene.add(this.intercomGroup);const k=new xe;k.name="menu-legacy-props",this.menuLegacyGroup=k;const pn=this.mat(6976118,{metal:.62,rough:.55,map:this.grimeMap("rust")}),Ae=this.box(.85,.78,.7,pn,-1.55,1.37,.05);Ae.name="safe",k.add(Ae);const Me=this.box(.72,.64,.04,this.mat(7634048,{metal:.6,rough:.52,map:this.grimeMap("rust")}),-1.55,1.37,.41);Me.name="safe",k.add(Me);const pt=this.box(.34,.035,.05,this.mat(658446),-1.55,1.57,.44,!1);pt.name="safe",k.add(pt);const Oe=new U(new Te(.7,.27),new Mn({map:this.safeLedTex}));Oe.position.set(-1.55,1.3,.438),Oe.name="safe",k.add(Oe);for(const[Z,rt]of[[-1.86,1.63],[-1.24,1.63],[-1.86,1.11],[-1.24,1.11]]){const q=new U(new Ut(.025,.025,.03,6),this.mat(9080982,{metal:.8}));q.rotation.x=Math.PI/2,q.position.set(Z,rt,.44),q.name="safe",k.add(q)}const zt=this.mat(6964784,{rough:.88,map:this.grimeMap("wood")}),Vt=this.box(1.15,1.15,.08,zt,1.72,1.55,-.55);Vt.name="shelf",k.add(Vt);const R=this.box(.05,1.2,.46,zt,1.14,1.55,-.32);R.name="shelf",k.add(R);const M=this.box(.05,1.2,.46,zt,2.3,1.55,-.32);M.name="shelf",k.add(M);for(let Z=0;Z<3;Z++){const rt=this.box(1.15,.04,.42,zt,1.72,1.05+Z*.38,-.32);rt.name="shelf",k.add(rt)}this.scene.add(k),this.priceStickers=[];const G=document.createElement("canvas");G.width=256,G.height=128;const ot=G.getContext("2d");ot.fillStyle="#12080e",ot.fillRect(0,0,256,128),ot.font="900 78px Impact, sans-serif",ot.textAlign="center",ot.textBaseline="middle",ot.fillStyle="#ff4f9a",ot.shadowColor="#ff4f9a",ot.shadowBlur=18,ot.fillText("7s",128,68);const nt=ql(G);this.neonSign=new U(new Te(.62,.31),new Ne({map:nt,emissive:16723834,emissiveIntensity:.15,emissiveMap:nt,roughness:.4})),this.neonSign.position.set(1.72,2.02,-.48),this.neonSign.visible=!1,this.scene.add(this.neonSign),this.laser=new U(new Yt(1.35,.012,.02),new Mn({color:16720452,transparent:!0,opacity:.9})),this.laser.visible=!1,this.laser.position.set(0,1.02,.22),this.scene.add(this.laser),this.buildRouteMan(),this.buildExplorationRoom(),this.paintSafeLed()}makeRelicProp(t){const e=new xe,n=(a,r)=>new Ne({color:a,metalness:(r==null?void 0:r.metal)??.15,roughness:(r==null?void 0:r.rough)??.6,emissive:(r==null?void 0:r.emissive)??0,emissiveIntensity:(r==null?void 0:r.ei)??1,transparent:(r==null?void 0:r.opacity)!==void 0,opacity:(r==null?void 0:r.opacity)??1}),s=(a,r=0,o=0,l=0)=>(a.position.set(r,o+.03,l),e.add(a),a);if(t==="rigged_scanner"){e.scale.setScalar(1.18);const a=s(new U(new Yt(.045,.11,.04),n(1711134,{rough:.7})),-.01,.05,.01);a.rotation.x=.35,s(new U(new Yt(.018,.03,.02),n(12859954)),.012,.07,.03),s(new U(new Yt(.07,.045,.11),n(1316376,{metal:.35,rough:.45})),0,.115,-.01);const r=s(new U(new Yt(.078,.05,.04),n(789775,{metal:.3})),0,.12,-.07);r.rotation.x=-.2,s(new U(new Yt(.07,.016,.018),n(16720452,{emissive:16715816,ei:4.2})),0,.118,.062)}else if(t==="blacklight_bulb")s(new U(new Ut(.008,.008,.08,5),n(1710618)),0,.16,0),s(new U(new Ut(.028,.032,.045,8),n(12103840,{metal:.85,rough:.28})),0,.105,0),s(new U(new Ut(.03,.03,.012,8),n(9077880,{metal:.8,rough:.3})),0,.078,0),s(new U(new Xe(.048,8,6),n(4857984,{emissive:8011263,ei:1.6,rough:.35})),0,.03,0).scale.set(1,1.25,1),s(new U(new Xe(.012,6,4),n(14731519,{emissive:13213951,ei:3})),0,.03,0);else if(t==="magnetic_quarter"){const a=s(new U(new yn(.045,.014,6,10,Math.PI),n(9313832,{metal:.35,rough:.45})),0,.03,0);a.rotation.z=Math.PI,s(new U(new Yt(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),-.045,.02,0),s(new U(new Yt(.022,.03,.022),n(13686492,{metal:.8,rough:.25})),.045,.02,0);const r=s(new U(new Ut(.042,.042,.01,14),n(14015972,{metal:.9,rough:.22})),0,.07,.01);r.rotation.x=Math.PI/2-.45;const o=s(new U(new yn(.04,.005,5,14),n(15922936,{metal:.95,rough:.18})),0,.07,.012);o.rotation.x=-.45}else if(t==="neon_7s"){s(new U(new Yt(.15,.1,.025),n(1709080,{metal:.45,rough:.4})),0,.07,0),s(new U(new Yt(.13,.08,.01),n(2756632,{emissive:3803156,ei:.4})),0,.07,.016);const a=n(16732042,{emissive:16723834,ei:2.6,rough:.3});s(new U(new Yt(.055,.01,.012),a),-.012,.1,.026);const r=s(new U(new Yt(.01,.055,.012),a),.012,.072,.026);r.rotation.z=-.35,s(new U(new Yt(.028,.008,.01),a),.038,.055,.026),s(new U(new Yt(.04,.03,.03),n(2763310,{metal:.5})),0,.012,.01)}else if(t==="copper_penny")for(let a=0;a<4;a++){const r=s(new U(new Ut(.04,.042,.012,12),n(a%2?11889210:9260584,{metal:.75,rough:.38})),0,.012+a*.014,0);r.rotation.y=a*.3;const o=s(new U(new yn(.04,.004,4,12),n(13666898,{metal:.8,rough:.3})),0,.018+a*.014,0);o.rotation.x=Math.PI/2}else if(t==="razor_blade"){const a=s(new U(new Yt(.16,.01,.07),n(16054524,{metal:1,rough:.06,emissive:12044500,ei:.85})),0,.028,0);a.rotation.y=.2,a.rotation.z=.44;const r=s(new U(new Yt(.155,.004,.008),n(16777215,{metal:1,rough:.04,emissive:16777215,ei:1.4})),0,.034,.03);r.rotation.y=.2,r.rotation.z=.44,s(new U(new Yt(.018,.008,.012),n(1711650)),0,.022,0),s(new U(new Yt(.012,.008,.01),n(1711650)),-.032,.022,0),s(new U(new Yt(.012,.008,.01),n(1711650)),.032,.022,0),s(new U(new Yt(.13,.003,.006),n(16777215,{metal:.9,rough:.1})),0,.024,.026)}else if(t==="loaded_die"){s(new U(new Yt(.075,.075,.075),n(16052194,{rough:.45})),0,.045,0);const a=n(1709072,{rough:.5}),r=(o,l,c)=>s(new U(new Xe(.007,5,4),a),o,l,c);r(-.02,.062,.039),r(.02,.062,.039),r(0,.045,.039),r(-.02,.028,.039),r(.02,.028,.039),r(-.016,.084,-.014),r(.016,.084,.014),r(.039,.06,-.016),r(.039,.045,0),r(.039,.03,.016)}else if(t==="corner_hustler"){for(let a=0;a<3;a++){const r=s(new U(new Yt(.12,.006,.055),n(a===1?4164178:3108416,{rough:.7})),0,.012+a*.008,a*.004);r.rotation.y=(a-1)*.08}s(new U(new Yt(.028,.04,.07),n(13936714,{metal:.85,rough:.28})),0,.028,0),s(new U(new Yt(.05,.012,.03),n(15786672,{rough:.6})),.02,.036,0)}else if(t==="row_sweeper"){const a=s(new U(new Yt(.035,.03,.09),n(2761760,{rough:.75})),0,.03,.03);a.rotation.x=-.25,s(new U(new Yt(.13,.012,.028),n(12964054,{metal:.85,rough:.22})),0,.02,-.03),s(new U(new Yt(.13,.01,.012),n(1842206,{rough:.8})),0,.012,-.046)}else if(t==="counterfeit_stamp")s(new U(new Ut(.016,.022,.07,8),n(7029286,{rough:.55})),0,.09,0),s(new U(new Xe(.024,7,5),n(8014378,{rough:.5})),0,.13,0),s(new U(new Ut(.03,.03,.016,8),n(13214282,{metal:.85,rough:.28})),0,.05,0),s(new U(new Yt(.07,.022,.05),n(9052208,{rough:.7})),0,.028,0),s(new U(new Yt(.062,.01,.042),n(12855352,{emissive:5902360,ei:.4})),0,.012,0);else if(t==="ice_veins"){const a=s(new U(new Ut(.042,.034,.07,8),n(15921386,{rough:.85})),0,.04,0);a.castShadow=!0,s(new U(new Ut(.044,.044,.01,8),n(14999766,{rough:.8})),0,.076,0);const r=n(12577023,{rough:.15,metal:.05,emissive:4890840,ei:.35,opacity:.82});s(new U(new Yt(.028,.03,.028),r),-.012,.09,.004).rotation.set(.4,.5,.2),s(new U(new Yt(.024,.034,.024),r),.014,.095,-.006).rotation.set(-.3,.2,.5);const c=s(new U(new _o(.018,0),r),0,.108,.01);c.rotation.y=.6}else if(t==="pawned_ring"){const a=s(new U(new yn(.038,.009,6,14),n(14727242,{metal:.9,rough:.22})),0,.05,0);a.rotation.x=Math.PI/2-.5,s(new U(new _o(.022,0),n(6950944,{metal:.35,rough:.2,emissive:4851732,ei:.6})),0,.085,.012).scale.set(1,.8,1),s(new U(new Ut(.016,.02,.012,6),n(13938506,{metal:.85,rough:.25})),0,.07,.008)}else s(new U(new Yt(.08,.06,.06),n(8947848)),0,.04,0);return e}paintSafeLed(){const t=this.safeLedCanvas.getContext("2d");t.fillStyle="#1a0508",t.fillRect(0,0,256,96),t.strokeStyle="#5a141c",t.lineWidth=4,t.strokeRect(4,4,248,88),t.fillStyle="#ff4438",t.font="900 44px Courier New, monospace",t.textAlign="center",t.fillText("LOCKED",128,64),this.safeLedTex.needsUpdate=!0}setLightningOverride(t){this.lightningOverride=t}addRimOutline(t,e=1){const n=this.rimUniform;return t.onBeforeCompile=s=>{s.uniforms.uRimBoost=n,s.fragmentShader=`uniform float uRimBoost;
`+s.fragmentShader.replace("#include <dithering_fragment>",`float _fres = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 2.35);
          gl_FragColor.rgb += vec3(0.54, 0.62, 0.68) * _fres * (uRimBoost * ${e.toFixed(2)});
          #include <dithering_fragment>`)},t}makeRouteManTex(t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");let s=t==="coat"?41:t==="hood"?59:73;const a=()=>(s=s*16807%2147483647,s%1e3/1e3);if(t==="coat"||t==="hood"){n.fillStyle=t==="hood"?"#262829":"#2d3032",n.fillRect(0,0,128,128);for(let l=0;l<128;l+=2){const c=Math.floor(34+a()*24);n.fillStyle=`rgba(${c},${c},${c},0.42)`,n.fillRect(l,0,1,128)}for(let l=0;l<128;l+=2){const c=Math.floor(24+a()*20);n.fillStyle=`rgba(${c},${c},${c},0.34)`,n.fillRect(0,l,128,1)}for(let l=0;l<28;l++){const c=a()*128,d=a()*128,h=8+a()*24,u=5+a()*20;n.fillStyle=a()>.44?"rgba(84,86,88,0.28)":"rgba(12,13,14,0.48)",n.fillRect(c,d,h,u)}for(let l=0;l<12;l++){const c=a()*128,d=a()*128,h=(a()-.5)*46,u=16+a()*34;n.lineWidth=3,n.strokeStyle="rgba(10,11,12,0.72)",n.beginPath(),n.moveTo(c,d),n.lineTo(c+h,d+u),n.stroke(),n.lineWidth=1.5,n.strokeStyle="rgba(96,98,100,0.38)",n.beginPath(),n.moveTo(c+2,d),n.lineTo(c+h+2,d+u),n.stroke()}const o=(l,c,d,h)=>{n.strokeStyle="rgba(8,9,10,0.92)",n.lineWidth=3,n.beginPath(),n.moveTo(l,c),n.lineTo(d,h),n.stroke(),n.strokeStyle="rgba(162,165,166,0.80)",n.lineWidth=1.8,n.setLineDash([4,3]),n.beginPath(),n.moveTo(l+2.5,c),n.lineTo(d+2.5,h),n.stroke(),n.setLineDash([])};t==="coat"?(o(32,0,32,128),o(96,0,96,128),o(0,42,128,42),o(0,92,128,92)):(o(64,0,64,128),o(20,0,24,128),o(108,0,104,128));for(let l=0;l<280;l++){const c=Math.floor(18+a()*56);n.fillStyle=`rgba(${c},${c},${c},0.34)`,n.fillRect(a()*128,a()*128,2,2)}}else{n.fillStyle="#909392",n.fillRect(0,0,128,128);for(let o=0;o<420;o++){const l=Math.floor(114+a()*52);n.fillStyle=`rgba(${l},${l+2},${l+1},0.38)`,n.fillRect(a()*128,a()*128,2,2)}n.strokeStyle="rgba(34,35,34,0.68)",n.lineWidth=1.8;for(let o=0;o<12;o++){const l=10+o*10+a()*3;n.beginPath(),n.moveTo(0,l),n.quadraticCurveTo(64,l+(a()-.5)*6,128,l+(a()-.5)*4),n.stroke()}n.strokeStyle="rgba(42,43,42,0.72)",n.lineWidth=1.6;for(const o of[38,64,90])n.beginPath(),n.moveTo(o,12),n.lineTo(o,116),n.stroke();for(let o=0;o<10;o++)n.fillStyle="rgba(176,178,176,0.20)",n.fillRect(a()*96,a()*108,14+a()*18,5+a()*6)}const r=new Se(e);return r.magFilter=Zt,r.minFilter=Zt,r.wrapS=Ss,r.wrapT=Ss,r.colorSpace=Kt,r}makeLoftGeo(t,e=16,n=!1,s=!1){const a=[],r=[],o=[],l=e+1;for(let d=0;d<t.length;d++){const h=t[d],u=d/Math.max(1,t.length-1),p=h.cx??0,v=h.cz??0,x=h.shoulder??0,m=h.tiltZ??0,f=h.fold??0;for(let _=0;_<=e;_++){const w=_/e,S=w*Math.PI*2,E=Math.cos(S),b=Math.sin(S),g=f*(Math.sin(S*5+d*.85)*.55+Math.cos(S*3-d*.5)*.45),T=b>0?1+.05*b:1-.06*-b,L=p+E*(h.rx+g),C=v+b*(h.rz*T+g*.55),O=h.y-x*Math.pow(Math.abs(E),1.8)+m*E;a.push(L,O,C),r.push(w*2,u*2)}}for(let d=0;d<t.length-1;d++)for(let h=0;h<e;h++){const u=d*l+h,p=u+1,v=(d+1)*l+h,x=v+1;o.push(u,v,p,p,v,x)}if(n&&t.length>0){const d=t[t.length-1],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,1);const u=(t.length-1)*l;for(let p=0;p<e;p++)o.push(u+p,h,u+p+1)}if(s&&t.length>0){const d=t[0],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,0);for(let u=0;u<e;u++)o.push(u+1,h,u)}const c=new tn;return c.setAttribute("position",new fe(a,3)),c.setAttribute("uv",new fe(r,2)),c.setIndex(o),c.computeVertexNormals(),c}makeTaperedTubeGeo(t,e,n=12,s=10){const a=new qi(t),r=a.computeFrenetFrames(n,!1),o=[],l=[],c=[],d=s+1;for(let u=0;u<=n;u++){const p=u/n,v=a.getPointAt(p),x=r.normals[u],m=r.binormals[u];for(let f=0;f<=s;f++){const _=f/s,w=_*Math.PI*2,S=e(p,w),E=Math.sin(w),b=Math.cos(w),g=v.x+S*(b*x.x+E*m.x),T=v.y+S*(b*x.y+E*m.y),L=v.z+S*(b*x.z+E*m.z);o.push(g,T,L),l.push(_,p*2)}}for(let u=0;u<n;u++)for(let p=0;p<s;p++){const v=u*d+p,x=v+1,m=(u+1)*d+p,f=m+1;c.push(v,m,x,x,m,f)}const h=new tn;return h.setAttribute("position",new fe(o,3)),h.setAttribute("uv",new fe(l,2)),h.setIndex(c),h.computeVertexNormals(),h}buildGlovedHand(t,e,n,s){const a=new xe,r=new U(new Ut(.048,.062,.155,10),n);r.rotation.x=Math.PI/2,r.position.set(0,.008,-.072),a.add(r);const o=new U(new yn(.053,.0085,6,12),s);o.position.set(0,.008,-.03),a.add(o);const l=new Yt(.128,.044,.104,4,2,4),c=l.attributes.position;for(let x=0;x<c.count;x++){let m=c.getX(x),f=c.getY(x),_=c.getZ(x);const w=(_+.052)/.104;m*=.82+w*.22;const S=1-Math.pow(Math.abs(m)/.072,2)*.26;f*=S,f>0&&(f+=Math.sin(w*Math.PI)*.008),c.setXYZ(x,m,f,_)}l.computeVertexNormals();const d=new U(l,e);d.position.set(0,.008,.022),a.add(d);for(const x of[-.028,0,.028]){const m=new U(new Yt(.005,.006,.072),s);m.position.set(x,.031,.022),a.add(m)}const h=[{x:-.056*t,len:.082,r:.0112,splay:-.01*t,drop:.008},{x:-.019*t,len:.094,r:.0118,splay:-.003*t,drop:.01},{x:.019*t,len:.088,r:.0114,splay:.004*t,drop:.009},{x:.054*t,len:.072,r:.0102,splay:.012*t,drop:.007}];for(const x of h){const m=new U(new Xe(x.r*1.15,7,6),e);m.scale.set(1,.78,1),m.position.set(x.x,.018,.07),a.add(m);const f=[new A(x.x,.014,.07),new A(x.x+x.splay*.55,.006,.07+x.len*.55),new A(x.x+x.splay,-x.drop,.07+x.len)],_=this.makeTaperedTubeGeo(f,S=>x.r*(1-S*.18),6,8);a.add(new U(_,e));const w=new U(new Xe(x.r*.85,7,6),e);w.position.set(x.x+x.splay,-x.drop,.07+x.len),a.add(w)}const u=[new A(-.062*t,.008,.006),new A(-.098*t,.002,.048),new A(-.106*t,-.012,.088)],p=this.makeTaperedTubeGeo(u,x=>.0135*(1-x*.18),6,8);a.add(new U(p,e));const v=new U(new Xe(.0112,7,6),e);return v.position.set(-.106*t,-.012,.088),a.add(v),a}makeTellerGlassTex(){const t=document.createElement("canvas");t.width=512,t.height=384;const e=t.getContext("2d");let n=317;const s=()=>(n=n*16807%2147483647,n%1e3/1e3);e.fillStyle="rgba(18, 24, 22, 0.14)",e.fillRect(0,0,512,384);const a=e.createRadialGradient(256,184,116,256,192,312);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.78,"rgba(24, 30, 26, 0.16)"),a.addColorStop(1,"rgba(12, 16, 14, 0.48)"),e.fillStyle=a,e.fillRect(0,0,512,384),e.save(),e.fillStyle="rgba(218, 232, 222, 0.13)",e.beginPath(),e.moveTo(36,0),e.lineTo(108,0),e.lineTo(28,384),e.lineTo(-28,384),e.closePath(),e.fill(),e.fillStyle="rgba(226, 238, 228, 0.17)",e.beginPath(),e.moveTo(128,0),e.lineTo(156,0),e.lineTo(72,384),e.lineTo(48,384),e.closePath(),e.fill(),e.fillStyle="rgba(214, 228, 220, 0.11)",e.beginPath(),e.moveTo(328,0),e.lineTo(384,0),e.lineTo(284,384),e.lineTo(232,384),e.closePath(),e.fill(),e.fillStyle="rgba(232, 242, 236, 0.15)",e.beginPath(),e.moveTo(404,0),e.lineTo(424,0),e.lineTo(328,384),e.lineTo(310,384),e.closePath(),e.fill(),e.restore();const r=(l,c,d,h)=>{const u=e.createRadialGradient(l,c+d*.3,0,l,c+d*.25,d*1.45);u.addColorStop(0,`rgba(8, 12, 12, ${(h*.58).toFixed(2)})`),u.addColorStop(1,"rgba(8, 12, 12, 0)"),e.fillStyle=u,e.beginPath(),e.ellipse(l,c+d*.24,d*1.32,d*1.5,0,0,Math.PI*2),e.fill();const p=e.createRadialGradient(l-d*.16,c+d*.18,d*.08,l,c,d*1.15);p.addColorStop(0,`rgba(238, 248, 244, ${Math.min(.95,h*1.05).toFixed(2)})`),p.addColorStop(.52,`rgba(198, 214, 210, ${(h*.48).toFixed(2)})`),p.addColorStop(1,"rgba(186, 204, 200, 0)"),e.fillStyle=p,e.beginPath(),e.ellipse(l,c,d,d*1.24,0,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(248, 255, 252, ${Math.min(.92,h*.95).toFixed(2)})`,e.beginPath(),e.arc(l-d*.18,c+d*.26,Math.max(.8,d*.3),0,Math.PI*2),e.fill()};for(let l=0;l<36;l++){let c=16+s()*480;const d=s()*250,h=52+s()*112,u=8,p=[[c,d]];for(let f=1;f<=u;f++)c+=(s()-.46)*5.2,p.push([c,d+h*f/u]);const v=.3+s()*.22,x=1.7+s()*1.1;e.strokeStyle=`rgba(10, 14, 14, ${(v*.45).toFixed(2)})`,e.lineWidth=x+1.4,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(p[0][0]+1.2,p[0][1]);for(let f=1;f<p.length;f++)e.lineTo(p[f][0]+1.2,p[f][1]);e.stroke();const m=e.createLinearGradient(p[0][0],d,c,d+h);m.addColorStop(0,"rgba(208, 224, 220, 0)"),m.addColorStop(.28,`rgba(216, 232, 228, ${(v*.72).toFixed(2)})`),m.addColorStop(1,`rgba(238, 248, 244, ${Math.min(.85,v*1.32).toFixed(2)})`),e.strokeStyle=m,e.lineWidth=x,e.beginPath(),e.moveTo(p[0][0],p[0][1]);for(let f=1;f<p.length;f++)e.lineTo(p[f][0],p[f][1]);e.stroke(),r(c,d+h,3.4+s()*2.6,.62+s()*.28)}for(let l=0;l<120;l++){const c=12+s()*488,d=10+s()*364,h=2+s()*2.8;r(c,d,h,.42+s()*.34)}const o=new Se(t);return o.magFilter=hn,o.minFilter=hn,o.colorSpace=Kt,o}buildTellerWindow(){const t=new xe;t.name="teller-window";const e=this.mat(3554109,{metal:.25,rough:.78,map:this.grimeMap("rust"),emissive:526859,emissiveIntensity:.25}),n=this.mat(5396571,{metal:.3,rough:.7,emissive:790032,emissiveIntensity:.22}),s=this.mat(1316376,{rough:.95}),a=this.mat(5001814,{metal:.36,rough:.66,map:this.grimeMap("rust"),emissive:790032,emissiveIntensity:.24}),r=this.mat(6449776,{metal:.42,rough:.58,map:this.grimeMap("rust"),emissive:1053462,emissiveIntensity:.24}),o=new Mn({color:395016}),l=this.mat(3813928,{rough:.9,metal:.04,map:this.grimeMap("wall"),emissive:526085,emissiveIntensity:.18});this.mat(4475212,{metal:.2,rough:.88,emissive:658445,emissiveIntensity:.22});const c=-1.55,d=-1.04,h=1.04,u=1.6,p=2.5,v=h-d,x=p-u,m=(p+u)*.5;for(const b of[d,h])t.add(this.box(.095,x+.55,.12,e,b,m-.12,c,!1)),t.add(this.box(.016,x,.08,n,b+(b<0?.052:-.052),m,c+.025,!1)),t.add(this.box(.014,x,.04,s,b+(b<0?.062:-.062),m,c+.01,!1));t.add(this.box(v+.24,.09,.13,e,0,p+.032,c,!1)),t.add(this.box(v,.016,.08,n,0,p-.012,c+.025,!1)),t.add(this.box(v+.22,.03,.09,e,0,u,c,!1)),t.add(this.box(v,.008,.06,n,0,u+.016,c+.022,!1));const f=.54,_=Math.max(.1,h-f);for(const b of[-1,1]){const g=b*(f+_*.5);t.add(this.box(_,.3,.14,l,g,u-.165,c+.02,!1)),t.add(this.box(_,.028,.18,e,g,u-.02,c+.03,!1))}const w=this.makeTellerGlassTex(),S=new U(new Te(v-.06,x-.03),new Mn({map:w,transparent:!0,depthWrite:!1,opacity:1}));S.position.set(0,m,c+.012),S.renderOrder=2,t.add(S),t.add(this.box(v+.26,.66,.26,l,0,u-.5,c+.06,!1));const E=f*2;t.add(this.box(E+.14,.036,.13,r,0,u-.03,c+.025,!1)),t.add(this.box(E-.02,.145,.06,o,0,u-.115,c-.01,!1));for(const b of[-1,1])t.add(this.box(.062,.195,.13,r,b*(f+.028),u-.115,c+.025,!1));t.add(this.box(E+.02,.038,.54,a,0,u-.195,c+.14,!1)),t.add(this.box(E+.1,.048,.056,r,0,u-.18,c+.4,!1));for(const b of[-1,1])t.add(this.box(.048,.088,.44,a,b*(f+.006),u-.152,c+.19,!1)),t.add(this.box(.018,.092,.44,r,b*(f+.024),u-.148,c+.19,!1));t.visible=!1,this.scene.add(t)}buildHeavyHood(t,e){const n=new xe,s=11,a=18,r=[],o=[],l=[],c=a+1;for(let p=0;p<s;p++){const v=p/(s-1),x=-.07+v*.44;let m,f;if(v<.25){const w=v/.25;m=.275-w*.085,f=.205-w*.045}else if(v<.72){const w=(v-.25)/.47;m=.19+Math.sin(w*Math.PI)*.025,f=.165+Math.sin(w*Math.PI)*.032}else{const w=(v-.72)/.28;m=.19*(1-w*.88),f=.165*(1-w*.75)}const _=.77*Math.PI+(v>.75?(v-.75)/.25*.23*Math.PI:0);for(let w=0;w<=a;w++){const S=w/a,E=-_+S*(_*2),b=Math.sin(E),g=Math.cos(E),T=Math.sin(E*5+v*2.2)*.013*(1-v*.5)+Math.cos(E*3-v*3)*.011;let L=b*(m+T),C=-g*(f+T*.7),O=x;const F=Math.pow(Math.abs(S-.5)*2,2.2);if(v>.18&&v<.92&&(C+=F*(.042+Math.sin(v*Math.PI)*.028)),L-=v*.014,v>.65){const I=(v-.65)/.35;O+=I*.024*(1-Math.abs(b)*.7),C-=I*.028*Math.max(0,g)}if(v<.28){const I=1-v/.28;O-=I*.045*Math.abs(b)}r.push(L,O,C),o.push(S*2,v*2)}}for(let p=0;p<s-1;p++)for(let v=0;v<a;v++){const x=p*c+v,m=x+1,f=(p+1)*c+v,_=f+1;l.push(x,m,f,m,_,f)}const d=new tn;d.setAttribute("position",new fe(r,3)),d.setAttribute("uv",new fe(o,2)),d.setIndex(l),d.computeVertexNormals(),n.add(new U(d,t));for(const p of[-1,1]){const v=[new A(p*.012-.01,.382,.142),new A(p*.115-.008,.305,.146),new A(p*.168-.005,.175,.128),new A(p*.175,.035,.118),new A(p*.215,-.055,.078)],x=this.makeTaperedTubeGeo(v,(m,f)=>(.03+m*.018)*(1+.26*Math.cos(f*2+m*4)),12,8);n.add(new U(x,t))}const h=new U(new Xe(.118,12,10),e);h.scale.set(.86,1.24,.96),h.position.set(0,.175,.015),n.add(h);const u=new U(new Ut(.125,.155,.24,10),e);return u.position.set(0,.06,0),n.add(u),n}buildRouteMan(){const t=new xe,e=this.makeRouteManTex("coat"),n=this.makeRouteManTex("hood"),s=this.makeRouteManTex("glove"),a=this.addRimOutline(this.mat(12895940,{rough:.9,metal:.02,map:e,emissive:789773,emissiveIntensity:.26}),.95),r=this.addRimOutline(this.mat(10132634,{rough:.92,metal:.02,map:e,emissive:526601,emissiveIntensity:.22}),.85),o=this.addRimOutline(this.mat(11711666,{rough:.9,metal:.02,map:n,emissive:592394,emissiveIntensity:.24}),1.15);o.side=bn;const l=new Mn({color:263430}),c=this.mat(10791079,{rough:.88,metal:0,map:s,emissive:2763820,emissiveIntensity:.38}),d=this.mat(8290945,{rough:.9,metal:0,map:s,emissive:1974304,emissiveIntensity:.32}),h=this.mat(5001296,{rough:.92,metal:0,emissive:1053202,emissiveIntensity:.22}),u=this.makeLoftGeo([{y:.56,rx:.305,rz:.168,cz:-.05,fold:.014},{y:.8,rx:.3,rz:.168,cz:-.035,fold:.012},{y:1.04,rx:.312,rz:.176,cz:-.01,fold:.011},{y:1.24,rx:.34,rz:.188,cz:.022,tiltZ:.014,fold:.009},{y:1.37,rx:.362,rz:.186,cz:.042,shoulder:.02,tiltZ:.022,fold:.007},{y:1.44,rx:.328,rz:.162,cz:.048,shoulder:.034,tiltZ:.02,fold:.005},{y:1.5,rx:.225,rz:.135,cz:.054,shoulder:.022,tiltZ:.012},{y:1.55,rx:.145,rz:.12,cz:.058}],16,!0,!1);t.add(new U(u,a));const p=[new A(.018,1.49,.172),new A(.014,1.32,.205),new A(.01,1.12,.192),new A(.008,.94,.172)],v=this.makeTaperedTubeGeo(p,(F,I)=>.034*(1+.45*Math.cos(I*2)),10,6);t.add(new U(v,r));const x=[new A(-.31,1.34,.07),new A(-.16,1.37,.175),new A(0,1.38,.195),new A(.16,1.39,.175),new A(.31,1.37,.07)],m=this.makeTaperedTubeGeo(x,()=>.014,12,6);t.add(new U(m,r));for(const F of[-1,1]){const I=F===1?.022:-.016,V=F===1?.024:0,X=F===1?-.015:0,et=new Xe(.114,10,8);et.scale(1.06,.94,1.08);const H=new U(et,a);H.position.set(F*.298,1.35+I,.032),t.add(H);const at=[new A(F*.284,1.36+I,.024),new A(F*.344,1.23+I*.5,.062),new A(F*.326,1.12,.145),new A(F*.264,1.115,.265+V*.4),new A(F*.222+X,1.12,.395+V*.5)],B=this.makeTaperedTubeGeo(at,(bt,Ct)=>{const tt=.104*(1-bt)+.066*bt,vt=Math.exp(-Math.pow((bt-.46)*5,2))*.012*Math.sin(Ct*3);return tt+vt},14,10);t.add(new U(B,a));const it=new U(new Ut(.068,.074,.075,10),r);it.position.set(F*.222+X,1.122,.405+V*.5),it.rotation.set(Math.PI/2+.06,0,F*.22),this.collectorCoatCuffs.push(it),t.add(it),!this.collectorGloveMat&&c instanceof Ne&&(this.collectorGloveMat=c,this.collectorGloveSeatedHex=c.color.getHex()),!this.collectorCuffMat&&d instanceof Ne&&(this.collectorCuffMat=d,this.collectorCuffSeatedHex=d.color.getHex());const st=this.buildGlovedHand(F,c,d,h);st.position.set(F*.2+X,1.122,.562+V),st.rotation.set(.18,-F*.26,F*.04),st.scale.setScalar(1.18),this.collectorHands.push({obj:st,side:F,seatedX:F*.2+X,seatedY:1.122,seatedZ:.562+V}),t.add(st)}const f=this.buildHeavyHood(o,l);f.position.set(-.008,1.54,.068),f.rotation.set(.14,-.06,.055),t.add(f),t.rotation.y=.065,t.position.set(0,this.routeManBaseY,-2.02),t.scale.setScalar(1.04),t.visible=!1,t.name="route-man",this.routeMan=t,this.scene.add(t);const _=new Le(14475486,1.35,2.2,1.65);_.position.set(0,1.52,-1.06),_.name="route-man-lamp",_.visible=!1,this.scene.add(_);const w=new Le(15132902,6.2,4.6,1.25);w.position.set(.76,2.58,-2.38),w.name="route-man-rim",w.visible=!1,this.scene.add(w);const S=new Le(15247464,1.8,2.8,1.5);S.position.set(-.95,2.02,-.45),t.add(S);const E=new Le(15001316,2.45,3.6,1.35);E.position.set(-.52,1.72,.82),t.add(E),this.lightningKey=new Le(14215418,0,1.45,2),this.lightningKey.position.set(-.38,1.98,.14),t.add(this.lightningKey),this.lightningBack=new Le(13164799,0,2.6,1.6),this.lightningBack.position.set(.52,2.15,-.62),t.add(this.lightningBack);const b=document.createElement("canvas");b.width=128,b.height=128;const g=b.getContext("2d"),T=g.createLinearGradient(0,0,0,128);T.addColorStop(0,"rgba(196, 220, 246, 0.92)"),T.addColorStop(.45,"rgba(162, 192, 224, 0.78)"),T.addColorStop(.82,"rgba(110, 138, 168, 0.35)"),T.addColorStop(1,"rgba(60, 80, 102, 0.0)"),g.fillStyle=T,g.fillRect(0,0,128,128);const L=g.createRadialGradient(42,34,6,42,34,54);L.addColorStop(0,"rgba(235, 246, 255, 0.55)"),L.addColorStop(1,"rgba(235, 246, 255, 0)"),g.fillStyle=L,g.fillRect(0,0,128,128);const C=new Se(b);C.colorSpace=Kt,this.lightningSkyMat=new Mn({map:C,transparent:!0,opacity:0,depthWrite:!1});const O=new U(new Te(4.8,2),this.lightningSkyMat);O.position.set(0,1.85,-1.65),t.add(O),this.buildTellerWindow()}registerInteractable(t,e,n,s,a,r,o){o.userData.interactId=t,o.traverse(l=>{l.userData.interactId=t}),this.interactables.push({id:t,label:e,note:n,anchor:s,focusPos:a,focusLook:r,meshes:[o]})}drawMarkOnCanvas(t,e,n,s,a){t.save(),t.strokeStyle="#621812",t.lineWidth=Math.max(2,a*.22),t.lineCap="round",t.lineJoin="round",e==="window"?(t.beginPath(),t.arc(n,s,a*.85,0,Math.PI*2),t.stroke(),t.lineWidth=Math.max(1.2,a*.12),t.beginPath(),t.arc(n-a*.15,s-a*.1,a*.45,Math.PI*.9,Math.PI*1.55),t.stroke()):e==="shelf"?(t.beginPath(),t.moveTo(n,s-a*.88),t.lineTo(n+a*.88,s+a*.78),t.lineTo(n-a*.88,s+a*.78),t.closePath(),t.stroke(),t.lineWidth=Math.max(1.2,a*.12),t.beginPath(),t.moveTo(n,s-a*.22),t.lineTo(n,s+a*.42),t.stroke()):(t.beginPath(),t.moveTo(n-a*.76,s-a*.76),t.lineTo(n+a*.76,s+a*.76),t.moveTo(n+a*.76,s-a*.76),t.lineTo(n-a*.76,s+a*.76),t.stroke()),t.restore()}redrawBreakerSign(t){if(!this.breakerSignCanvas||!this.breakerSignTex)return;const e=this.breakerSignCanvas.getContext("2d");e.fillStyle=t?"#5f8c54":"#c89b2a",e.fillRect(0,0,128,48),e.fillStyle="#141414",e.fillRect(4,4,120,40),e.fillStyle=t?"#4e7c44":"#987c2c",e.fillRect(8,8,112,32),e.fillStyle="#141311",e.font="bold 12px monospace",e.fillText("MAIN BREAKER",18,22),e.font="bold 10px monospace",e.fillText(t?"240V - LIVE":"240V - POWER CUT",t?28:14,36),this.breakerSignTex.needsUpdate=!0}redrawSafeLed(t){const e=this.safeLedCanvas.getContext("2d");e.fillStyle="#0e0a0c",e.fillRect(0,0,256,96),e.strokeStyle=t?"#1d5a2e":"#5a141c",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle=t?"#52e87a":"#ff4438",e.font="900 44px Courier New, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(t?"OPEN":"LOCKED",128,50),this.safeLedTex.needsUpdate=!0}createOldTicketCanvas(t,e="stuck"){const n=document.createElement("canvas");n.width=192,n.height=108;const s=n.getContext("2d");if(s.fillStyle="#8a7e64",s.fillRect(0,0,192,108),s.fillStyle="rgba(38,28,16,0.24)",s.fillRect(0,0,192,14),s.fillRect(0,92,192,16),s.beginPath(),s.arc(36,86,28,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(164,24,24,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(28,20,12,0.35)",s.lineWidth=2,s.beginPath(),s.moveTo(118,0),s.lineTo(148,108),s.stroke(),s.fillStyle="#481f18",s.fillRect(6,6,180,24),s.strokeStyle="rgba(28,20,12,0.82)",s.lineWidth=3,s.strokeRect(3,3,186,102),s.fillStyle="#b8ab8e",s.font="bold 13px monospace",s.fillText("CASH DROP · VOID",14,23),e!=="stuck"&&e!=="scratchable")s.fillStyle="#cfc3a4",s.fillRect(14,38,86,48),s.strokeStyle="#3a2d1c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.fillStyle="#6e1c16",s.font="bold 36px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(e,57,63),s.textAlign="start",s.textBaseline="alphabetic";else if(e==="stuck"){s.fillStyle="#3a3833",s.fillRect(14,38,86,48),s.strokeStyle="#221e18",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(110,104,92,0.28)",s.lineWidth=3;for(let a=18;a<98;a+=11)s.beginPath(),s.moveTo(a,40),s.lineTo(a-8,84),s.stroke();s.fillStyle="#9c937f",s.font="bold 11px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText("STUCK",57,62),s.textAlign="start",s.textBaseline="alphabetic"}else{s.fillStyle="#565a5c",s.fillRect(14,38,86,48),s.strokeStyle="#282b2c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(165,172,174,0.30)",s.lineWidth=2;for(let a=20;a<92;a+=12)s.beginPath(),s.moveTo(a,44),s.lineTo(a-6,80),s.stroke();s.fillStyle="#1e1913",s.font="bold 11px monospace",s.fillText("SCRATCH",32,66)}s.strokeStyle="rgba(98,24,18,0.58)",s.lineWidth=1.5,s.strokeRect(112,36,36,34),this.drawMarkOnCanvas(s,t,130,53,12),s.fillStyle="#261d14",s.font="bold 8px monospace",s.fillText("NO.0419",152,49),s.fillText("$50 MAX",152,62);for(let a=108;a<180;a+=4)s.fillRect(a,74,a%8===0?2.5:1.2,16);return n}makeOldTicketMesh(t,e){const n=new xe,s=this.createOldTicketCanvas(t,"stuck"),a=new Se(s);a.magFilter=Zt,a.minFilter=Zt,a.colorSpace=Kt;const r=new U(new Yt(.28,.005,.16),this.mat(9208426,{rough:.98,map:a}));n.add(r);const o=new U(new Yt(.056,.005,.02),this.mat(4932404,{rough:.99,metal:0}));return o.position.set(0,.004,-.076),o.rotation.y=.1,n.add(o),n}buildExplorationRoom(){const t=this.mat(6182988,{rough:.94,map:this.grimeMap("wall"),emissive:723464,emissiveIntensity:.22}),e=this.mat(2631202,{rough:.88}),n=this.mat(3159610,{metal:.45,rough:.65,map:this.grimeMap("rust")}),s=this.mat(6049072,{metal:.42,rough:.68}),a=this.mat(2761758,{rough:.92,map:this.grimeMap("wood")}),r=(Y,At)=>{const ve=new xe;ve.add(this.box(Y,At,.025,n,0,0,0,!1)),ve.add(this.box(Y-.04,At-.04,.015,this.mat(1316376,{rough:.95}),0,0,.008,!1));const Ye=Math.max(3,Math.floor(At/.045));for(let rn=0;rn<Ye;rn++){const br=At*.38-rn/Math.max(1,Ye-1)*(At*.76),_h=this.box(Y-.05,.014,.022,this.mat(4607056,{metal:.4,rough:.6}),0,br,.014,!1);_h.rotation.x=.45,ve.add(_h)}return ve},o=new xe;o.name="window-wall-panels",o.add(this.box(2.04,3.15,.14,t,-2.1,1.56,-1.56,!1)),o.add(this.box(2.04,3.15,.14,t,2.1,1.56,-1.56,!1)),o.add(this.box(2.26,.58,.14,t,0,2.83,-1.56,!1)),o.add(this.box(2.26,1.24,.14,t,0,.62,-1.56,!1)),o.add(this.box(2.04,.12,.16,e,-2.1,.06,-1.55,!1)),o.add(this.box(2.04,.12,.16,e,2.1,.06,-1.55,!1));const l=this.mat(4607314,{metal:.52,rough:.55});o.add(this.box(6.1,.045,.04,e,0,1.18,-1.48,!1)),o.add(this.box(6.2,.12,.18,a,0,2.98,-1.44,!1)),o.add(this.box(2.34,.065,.12,n,0,2.58,-1.48,!1)),o.add(this.box(2.6,.028,.028,l,0,2.84,-1.47,!1)),o.add(this.box(.028,.34,.028,l,-.58,2.74,-1.47,!1)),o.add(this.box(.028,.24,.028,l,0,2.92,-1.47,!1)),o.add(this.box(.11,.11,.05,n,0,2.84,-1.46,!1));const c=r(.42,.22);c.position.set(.56,2.74,-1.47),o.add(c);const d=new xe;d.add(this.box(.1,.08,.06,n,0,.04,0,!1));const h=this.box(.11,.09,.22,this.mat(5920848,{rough:.72,map:this.grimeMap("rust")}),0,-.02,.12,!1);h.rotation.x=.24,h.rotation.y=.16,d.add(h);const u=new U(new Ut(.026,.028,.04,8),this.mat(1447962,{metal:.5,rough:.3}));u.rotation.x=Math.PI/2+.24,u.position.set(.02,-.045,.23),d.add(u);const p=new U(new Xe(.009,6,6),new Ne({color:16724008,emissive:14687252,emissiveIntensity:1.8}));p.position.set(-.02,-.01,.23),d.add(p),d.position.set(-.56,2.74,-1.46),o.add(d);const v=document.createElement("canvas");v.width=192,v.height=40;const x=v.getContext("2d");x.fillStyle="#262824",x.fillRect(0,0,192,40),x.strokeStyle="#8a7e5c",x.lineWidth=3,x.strokeRect(3,3,186,34),x.fillStyle="#c8b88a",x.font="bold 15px monospace",x.textAlign="center",x.fillText("EXIT 44 · BOOTH 02",96,26);const m=new Se(v);m.magFilter=Zt,m.colorSpace=Kt;const f=new U(new Te(.56,.12),this.mat(12103836,{rough:.85,map:m}));f.position.set(0,2.52,-1.47),o.add(f);const _=document.createElement("canvas");_.width=512,_.height=160;const w=_.getContext("2d"),S=w.createLinearGradient(0,0,0,160);S.addColorStop(0,"#12100e"),S.addColorStop(.22,"#2a2621"),S.addColorStop(.85,"#23201c"),S.addColorStop(1,"#0d0b09"),w.fillStyle=S,w.fillRect(0,0,512,160);let E=773;const b=()=>(E=E*1664525+1013904223>>>0,E/4294967296);for(let Y=0;Y<1800;Y++){const At=Math.floor(18+b()*44);w.fillStyle="rgba("+At+","+Math.floor(At*.92)+","+Math.floor(At*.8)+",0.16)",w.fillRect(b()*512,b()*160,2+b()*10,1+b()*4)}for(let Y=0;Y<24;Y++){const At=100+b()*312,ve=24+b()*88;w.fillStyle="rgba(48,22,12,0.28)",w.fillRect(At,0,2+b()*5,ve)}w.fillStyle="rgba(8,7,6,0.72)";for(const Y of[138,374]){w.fillRect(Y,0,3,160);for(let At=18;At<150;At+=28)w.fillStyle="rgba(10,9,8,0.85)",w.beginPath(),w.arc(Y-9,At,2.5,0,Math.PI*2),w.fill(),w.beginPath(),w.arc(Y+11,At,2.5,0,Math.PI*2),w.fill()}const g=new Se(_);g.colorSpace=Kt;const T=new U(new Te(2.3,.42),this.mat(8156264,{rough:.88,metal:.22,map:g}));T.position.set(0,1.15,-1.356),o.add(T),o.add(this.box(2.32,.035,.14,this.mat(3552304,{metal:.35,rough:.78,map:this.grimeMap("rust")}),0,1.355,-1.38,!1));const L=document.createElement("canvas");L.width=128,L.height=96;const C=L.getContext("2d");C.fillStyle="#7a7058",C.fillRect(0,0,128,96),C.fillStyle="rgba(28,20,12,0.28)",C.fillRect(0,0,128,12),C.fillRect(0,82,128,14),C.fillStyle="#461b16",C.fillRect(6,6,116,22),C.fillStyle="#b8ae94",C.font="bold 11px monospace",C.fillText("EXACT CHANGE",16,21),C.fillStyle="#241d15",C.font="bold 9px monospace",C.fillText("NO BILLS OVER $20",12,46),C.fillText("AFTER MIDNIGHT",18,62),C.fillText("GLASS STAYS SHUT",14,78);const O=new Se(L);O.magFilter=Zt,O.colorSpace=Kt;const F=new U(new Te(.24,.18),this.mat(8156258,{rough:.96,map:O}));F.position.set(.38,1.18,-1.348),F.rotation.z=-.04,o.add(F);const I=this.makeOldTicketMesh("window","#8a7e64");I.position.set(-.38,1.18,-1.348),I.rotation.set(Math.PI/2,0,.05),o.add(I),this.oldTicketMeshes.window=I.children[0],this.registerInteractable("ticket_window","Old Ticket (Window)","A stained scratch-off ticket taped to the panel below the window.",new A(-.38,1.18,-1.33),new A(-.38,1.18,-.6),new A(-.38,1.07,-1.35),I);const V=new U(new Yt(1.08,.24,.46),new Mn({visible:!1}));V.position.set(0,1.46,-1.3),o.add(V);const X=document.createElement("canvas");X.width=96,X.height=128;const et=X.getContext("2d");et.fillStyle="#9a9078",et.fillRect(0,0,96,128),et.fillStyle="#3a2e20",et.font="bold 10px monospace",et.fillText("REG #2",26,22),this.drawMarkOnCanvas(et,"window",48,46,10),this.drawMarkOnCanvas(et,"shelf",48,76,10),this.drawMarkOnCanvas(et,"door",48,106,10);const H=new Se(X);H.magFilter=Zt,H.colorSpace=Kt;const at=new U(new Yt(.18,.006,.24),this.mat(10129528,{rough:.94,map:H}));at.position.set(.08,1.425,-1.28),at.rotation.y=-.22,at.visible=!1,this.drawerReceiptMesh=at,o.add(at),this.registerInteractable("drawer","Pass-Through Drawer","The worn steel pass-through drawer under the glass.",new A(0,1.46,-1.2),new A(0,1.54,-.48),new A(0,1.32,-1.32),V);const B=.935;o.add(this.box(2.44,.058,.62,this.standCounterMat,0,.906,-1.07,!1)),o.add(this.box(2.45,.062,.028,this.mat(7238260,{metal:.45,rough:.56,map:this.grimeMap("rust")}),0,.906,-.752,!1));const it=document.createElement("canvas");it.width=512,it.height=256;const st=it.getContext("2d"),bt=st.createLinearGradient(0,0,0,256);bt.addColorStop(0,"#241e18"),bt.addColorStop(.16,"#584a3b"),bt.addColorStop(.84,"#463a2d"),bt.addColorStop(1,"#221c16"),st.fillStyle=bt,st.fillRect(0,0,512,256),st.strokeStyle="rgba(18,14,10,0.85)",st.lineWidth=4;for(const Y of[18,180,342])st.strokeRect(Y,22,148,206),st.fillStyle="rgba(255,235,205,0.06)",st.fillRect(Y+6,28,136,194);st.strokeStyle="rgba(14,11,8,0.88)",st.lineWidth=3;for(const Y of[24,186,348])st.fillStyle="rgba(32,26,20,0.34)",st.fillRect(Y,26,136,56),st.strokeRect(Y,26,136,56),st.fillStyle="#1d1b18",st.fillRect(Y+52,48,32,11),st.fillStyle="#7a7365",st.fillRect(Y+54,49,28,4),st.fillStyle="rgba(255,235,205,0.03)",st.fillRect(Y,92,136,132),st.strokeRect(Y,92,136,132),st.fillStyle="#221e1a",st.fillRect(Y+14,112,8,22),st.fillStyle="#6e6658",st.fillRect(Y+15,114,5,18);for(const Y of[24,186,348]){const At=st.createRadialGradient(Y+68,54,4,Y+68,54,34);At.addColorStop(0,"rgba(12,9,6,0.48)"),At.addColorStop(1,"rgba(12,9,6,0)"),st.fillStyle=At,st.fillRect(Y+28,22,80,62),st.fillStyle="rgba(168,144,108,0.34)",st.fillRect(Y+6,78,42,4),st.fillRect(Y+84,79,36,3),st.fillRect(Y+4,218,96,5)}for(const Y of[62,148,214,318,392,456])st.fillStyle="rgba(16,12,8,0.42)",st.fillRect(Y,14,3+Y%3,48+Y%75);for(let Y=0;Y<220;Y++)st.fillStyle=Y%3===0?"rgba(12,9,6,0.48)":Y%3===1?"rgba(156,136,106,0.28)":"rgba(28,22,16,0.36)",st.fillRect(10+Y*73%492,118+Y*29%130,8+Y%34,2+Y%4);const Ct=new Se(it);Ct.colorSpace=Kt,o.add(this.box(2.4,.72,.52,this.mat(10128762,{rough:.88,map:Ct}),0,.52,-1.1,!1)),o.add(this.box(2.38,.16,.36,this.mat(1775636,{rough:.94}),0,.08,-1.18,!1));const tt=document.createElement("canvas");tt.width=512,tt.height=512;const vt=tt.getContext("2d");vt.fillStyle="#181614",vt.fillRect(0,0,512,512);for(let Y=0;Y<16;Y++)for(let At=0;At<16;At++)vt.fillStyle=(At+Y)%2===0?"#625c4d":"#26231e",vt.fillRect(At*32+1,Y*32+1,30,30);for(let Y=0;Y<1800;Y++)vt.fillStyle=Y%3===0?"rgba(12,10,8,0.34)":"rgba(78,72,60,0.14)",vt.fillRect(Y*197%512,Y*311%512,4+Y%12,2+Y%7);const Mt=new Se(tt);Mt.colorSpace=Kt;const Ft=new U(new Te(3.8,2.8),this.mat(10130050,{rough:.9,map:Mt}));Ft.rotation.x=-Math.PI/2,Ft.position.set(0,.008,.42),o.add(Ft);const yt=new Le(14991238,6.2,4.6,1.25);yt.position.set(-.12,1.34,-.68),o.add(yt);const Xt=new Le(13154972,5.4,4.4,1.18);Xt.position.set(0,.62,.24),o.add(Xt);const Ue=new Mn({color:328707,transparent:!0,opacity:.72}),Dt=(Y,At,ve,Ye)=>{const rn=new U(new ps(1,12),Ue);rn.rotation.x=-Math.PI/2,rn.scale.set(ve,Ye,1),rn.position.set(Y,B+.002,At),o.add(rn)},ce=document.createElement("canvas");ce.width=192,ce.height=96;const me=ce.getContext("2d");me.fillStyle="#222526",me.fillRect(0,0,192,96),me.strokeStyle="#484d4d",me.lineWidth=4,me.strokeRect(4,4,184,88);for(let Y=14;Y<84;Y+=7)me.fillStyle="rgba(74,80,78,0.45)",me.fillRect(10,Y,172,2);const ne=new Se(ce);ne.colorSpace=Kt,o.add(this.box(.58,.014,.3,this.mat(8948358,{rough:.92,map:ne}),0,B+.007,-1.04,!1));const ze=document.createElement("canvas");ze.width=128,ze.height=96;const oe=ze.getContext("2d"),Je=oe.createLinearGradient(0,0,0,96);Je.addColorStop(0,"#786d5a"),Je.addColorStop(.45,"#92856e"),Je.addColorStop(1,"#423a2e"),oe.fillStyle=Je,oe.fillRect(0,0,128,96),oe.fillStyle="#56241a",oe.fillRect(0,26,128,22),oe.fillStyle="#cfc2a2",oe.font="bold 11px monospace",oe.fillText("EXIT 44",36,41),oe.fillStyle="#2e1808",oe.fillRect(0,0,128,9),oe.fillRect(22,9,7,38),oe.fillRect(88,9,5,24),oe.fillStyle="#241f18",oe.fillRect(58,0,12,6);const Pe=new Se(ze);Pe.colorSpace=Kt;const vn=this.mat(11576462,{rough:.8,map:Pe});Dt(-.44,-.92,.088,.088);const He=new U(new Ut(.058,.05,.132,14),vn);He.position.set(-.44,B+.066,-.92),o.add(He);const Qe=new U(new ps(.048,12),this.mat(1708040,{rough:.3}));Qe.rotation.x=-Math.PI/2,Qe.position.set(-.44,B+.133,-.92),o.add(Qe);const en=new U(new yn(.034,.009,6,10,Math.PI),vn);en.rotation.z=-Math.PI/2,en.position.set(-.388,B+.066,-.92),o.add(en);const fn=new U(new Ut(.068,.068,.005,12),this.mat(7233350,{rough:.96,map:this.grimeMap("wall")}));fn.position.set(-.44,B+.003,-.92),o.add(fn),Dt(-.54,-1.08,.072,.072);const k=new U(new Ut(.052,.058,.016,12),this.mat(2631202,{metal:.45,rough:.65}));k.position.set(-.54,B+.008,-1.08),o.add(k);const pn=new U(new Xe(.044,12,8,0,Math.PI*2,0,Math.PI*.55),this.mat(10125896,{metal:.62,rough:.42}));pn.position.set(-.54,B+.014,-1.08),o.add(pn);const Ae=new U(new Ut(.011,.009,.015,8),this.mat(7367262,{metal:.6,rough:.4}));Ae.position.set(-.54,B+.06,-1.08),o.add(Ae);const Me=document.createElement("canvas");Me.width=64,Me.height=48;const pt=Me.getContext("2d");pt.fillStyle="#9e9274",pt.fillRect(0,0,64,48),pt.fillStyle="#5c5f62",pt.fillRect(8,14,48,20),pt.strokeStyle="#7a1d17",pt.lineWidth=3,pt.beginPath(),pt.moveTo(10,10),pt.lineTo(54,38),pt.moveTo(54,10),pt.lineTo(10,38),pt.stroke();const Oe=new Se(Me);Oe.colorSpace=Kt;const zt=this.box(.11,.006,.075,this.mat(11050632,{rough:.94,map:Oe}),-.34,B+.004,-1.16,!1);zt.rotation.y=.32,o.add(zt),Dt(.42,-1.18,.065,.065);const Vt=new U(new Ut(.036,.036,.062,12),this.mat(7893086,{rough:.95,map:this.grimeMap("wall")}));Vt.rotation.z=Math.PI/2,Vt.rotation.y=.42,Vt.position.set(.42,B+.036,-1.18),o.add(Vt);const R=new U(new Ut(.014,.014,.064,8),this.mat(2630686,{rough:.92}));R.rotation.z=Math.PI/2,R.rotation.y=.42,R.position.set(.42,B+.036,-1.18),o.add(R);const M=this.box(.09,.003,.056,this.mat(8287844,{rough:.96,map:this.grimeMap("wall")}),.35,B+.003,-1.16,!1);M.rotation.y=.35,o.add(M),Dt(.49,-.98,.06,.06);const G=new U(new Ut(.042,.036,.068,12),this.mat(5922656,{metal:.58,rough:.56,map:this.grimeMap("rust")}));G.position.set(.49,B+.034,-.98),o.add(G);for(const[Y,At]of[[.39,-.92],[.42,-.89],[-.14,-1.15]]){const ve=new U(new Ut(.013,.013,.004,10),this.mat(10126408,{metal:.65,rough:.42}));ve.position.set(Y,B+.003,At),o.add(ve)}Dt(-.2,-.87,.095,.115);const ot=document.createElement("canvas");ot.width=64,ot.height=96;const nt=ot.getContext("2d");nt.fillStyle="#988e76",nt.fillRect(0,0,64,96),nt.fillStyle="rgba(40,30,18,0.32)",nt.fillRect(0,0,64,12),nt.fillStyle="#2b241c";for(let Y=18;Y<86;Y+=9)nt.fillRect(8,Y,36+Y%14,2.5);const Z=new Se(ot);Z.colorSpace=Kt;const rt=this.box(.15,.01,.2,this.mat(11050630,{rough:.94,map:Z}),-.2,B+.006,-.87,!1);rt.rotation.y=.22,o.add(rt);const q=new U(new Ut(.0065,.0065,.18,6),this.mat(5394248,{rough:.65}));q.rotation.z=Math.PI/2,q.rotation.y=.38,q.position.set(-.08,B+.008,-.83),o.add(q),Dt(.38,-.92,.115,.115);const K=this.mat(7106674,{metal:.5,rough:.62,map:this.grimeMap("rust")}),ft=new U(new Ut(.105,.09,.028,14),K);ft.position.set(.38,B+.014,-.92),o.add(ft);const Rt=new U(new ps(.086,12),this.mat(2500650,{rough:.8}));Rt.rotation.x=-Math.PI/2,Rt.position.set(.38,B+.029,-.92),o.add(Rt);for(const[Y,At]of[[.35,-.91],[.41,-.93],[.38,-.89]]){const ve=new U(new Ut(.017,.017,.006,8),this.mat(10126420,{metal:.6,rough:.52}));ve.position.set(Y,B+.032,At),o.add(ve)}Dt(.22,-1.14,.055,.055);const P=new U(new yn(.036,.014,6,14),this.mat(9338454,{rough:.9,map:this.grimeMap("wall")}));P.rotation.x=Math.PI/2,P.position.set(.22,B+.014,-1.14),o.add(P);for(const[Y,At,ve]of[[-.48,-1.16,.35],[-.42,-1.19,-.25],[.48,-1.12,.18]]){const Ye=this.box(.11,.008,.075,this.mat(8155224,{rough:.95,map:this.grimeMap("wall")}),Y,B+.005,At,!1);Ye.rotation.y=ve,o.add(Ye)}const j=new Ne({color:2956044,roughness:.92,transparent:!0,opacity:.42}),ct=new U(new hd(.036,.044,16),j);ct.rotation.x=-Math.PI/2,ct.position.set(-.26,B+.002,-.94),o.add(ct);const ut=new xe,xt=new U(new Ut(.0055,.0055,.16,6),this.mat(12094254,{rough:.72}));xt.rotation.z=Math.PI/2,ut.add(xt);const _t=new U(new ms(.0055,.022,6),this.mat(12757118,{rough:.85}));_t.rotation.z=-Math.PI/2,_t.position.x=.091,ut.add(_t);const Wt=new U(new ms(.0022,.008,6),this.mat(1842206,{rough:.6}));Wt.rotation.z=-Math.PI/2,Wt.position.x=.101,ut.add(Wt);const ht=new U(new Ut(.0058,.0058,.014,6),this.mat(9080460,{metal:.5,rough:.5}));ht.rotation.z=Math.PI/2,ht.position.x=-.086,ut.add(ht);const $t=new U(new Ut(.0054,.0054,.012,6),this.mat(10377300,{rough:.9}));$t.rotation.z=Math.PI/2,$t.position.x=-.098,ut.add($t),ut.position.set(-.04,B+.006,-.9),ut.rotation.y=.42,o.add(ut),Dt(.12,-.9,.06,.07);const Nt=this.box(.068,.016,.082,this.mat(10104866,{rough:.85,map:this.grimeMap("wall")}),.12,B+.008,-.9,!1);Nt.rotation.y=-.26,o.add(Nt);const Tt=this.box(.048,.003,.036,this.mat(14207132,{rough:.9}),.12,B+.0165,-.905,!1);Tt.rotation.y=-.26,o.add(Tt);const jt=this.box(.115,.006,.074,this.mat(12101244,{rough:.92,map:this.grimeMap("wall")}),.21,B+.004,-.98,!1);jt.rotation.y=.48,o.add(jt);const Ve=this.box(.062,.003,.026,this.mat(7238774,{metal:.35,rough:.65}),.21,B+.0075,-.98,!1);Ve.rotation.y=.48,o.add(Ve);const Dn=this.box(.095,.006,.064,this.mat(10390632,{rough:.95,map:this.grimeMap("wall")}),-.18,B+.004,-.99,!1);Dn.rotation.y=-.35,o.add(Dn),Dt(.02,-1.06,.07,.07);const va=new U(new Ut(.062,.054,.024,10),this.mat(6053982,{metal:.4,rough:.68}));va.position.set(.02,B+.012,-1.06),o.add(va);const rs=new U(new ps(.048,10),this.mat(2631204,{rough:.95}));rs.rotation.x=-Math.PI/2,rs.position.set(.02,B+.025,-1.06),o.add(rs);const ja=new U(new Ut(.015,.015,.004,10),this.mat(11046740,{metal:.65,rough:.45}));ja.position.set(.09,B+.003,-.97),o.add(ja);const Ts=new U(new yn(.018,.0035,6,12),this.mat(8944724,{metal:.6,rough:.5}));Ts.rotation.x=Math.PI/2,Ts.position.set(-.27,B+.004,-1.03),o.add(Ts);const xa=this.box(.044,.004,.012,this.mat(9602136,{metal:.6,rough:.5}),-.238,B+.004,-1.04,!1);xa.rotation.y=-.35,o.add(xa),o.visible=!1,this.windowPanelsGroup=o,this.scene.add(o);const de=new xe;de.name="back-wall-group";const ie=3.92;de.add(this.box(6.3,3.15,.14,t,0,1.56,ie+.07,!1)),de.add(this.box(6.3,.14,.16,e,0,.07,ie+.04,!1)),de.add(this.box(6.3,.12,.18,a,0,2.98,ie-.02,!1));const Bi=new xe,_a=new U(new Ut(.14,.16,.06,12),n);_a.rotation.x=Math.PI/2,Bi.add(_a);const Gi=new U(new Xe(.1,10,8),new Ne({color:15116364,emissive:13929006,emissiveIntensity:1.25,roughness:.42}));Gi.scale.set(1,1.15,.65),Gi.position.set(0,0,-.04),Bi.add(Gi);for(const Y of[0,Math.PI/3,-Math.PI/3]){const At=new U(new yn(.112,.01,5,12,Math.PI),n);At.rotation.y=Math.PI/2,At.rotation.x=Y,At.position.set(0,0,-.03),Bi.add(At)}Bi.position.set(.24,2.66,ie-.02),de.add(Bi);const os=document.createElement("canvas");os.width=96,os.height=96;const We=os.getContext("2d");We.fillStyle="#7e7664",We.beginPath(),We.arc(48,48,44,0,Math.PI*2),We.fill(),We.strokeStyle="#22201c",We.lineWidth=4,We.stroke();for(let Y=0;Y<12;Y++){const At=Y/12*Math.PI*2;We.beginPath(),We.moveTo(48+Math.cos(At)*34,48+Math.sin(At)*34),We.lineTo(48+Math.cos(At)*40,48+Math.sin(At)*40),We.stroke()}We.lineWidth=4,We.beginPath(),We.moveTo(48,48),We.lineTo(48,18),We.stroke(),We.beginPath(),We.moveTo(48,48),We.lineTo(72,48),We.stroke();const Si=new Se(os);Si.magFilter=Zt,Si.colorSpace=Kt;const Sa=new U(new Ut(.16,.16,.045,16),n);Sa.rotation.x=Math.PI/2,Sa.position.set(-.28,2.48,ie-.025),de.add(Sa);const ws=new U(new ps(.145,16),this.mat(12761764,{rough:.85,map:Si}));ws.rotation.y=Math.PI,ws.position.set(-.28,2.48,ie-.05),de.add(ws);const Es=r(.44,.22);Es.rotation.y=Math.PI,Es.position.set(.62,2.66,ie-.02),de.add(Es);const tr=new Le(16767132,15,9.5,1.05);tr.position.set(-.24,2.56,ie-.72),de.add(tr);const er=new Le(15718834,26,13,.95);er.position.set(0,2.68,2.05),de.add(er);const nr=new Le(12767176,16,11,.95);nr.position.set(.28,1.25,2.2),de.add(nr);const Bn=new xe,y=this.mat(7240834,{metal:.3,rough:.62,map:this.grimeMap("rust"),emissive:1316890,emissiveIntensity:.34}),D=this.mat(5266272,{metal:.28,rough:.68,map:this.grimeMap("rust")});Bn.add(this.box(.07,2.18,.1,n,-.415,1.09,-.02,!1)),Bn.add(this.box(.07,2.18,.1,n,.415,1.09,-.02,!1)),Bn.add(this.box(.9,.08,.1,n,0,2.18,-.02,!1));const $=new Gm().load("./ending-void-sunrise.jpg");$.colorSpace=Kt,$.wrapS=li,$.wrapT=li,$.offset.y=-.26;const z=new U(new Te(.76,2.12),new Mn({map:$,side:bn}));z.rotation.y=Math.PI,z.position.set(0,1.06,-.012),z.visible=!1,this.dawnPortalMesh=z,Bn.add(z);const W=new Le(16758886,0,5.5,1.6);W.position.set(0,1.32,-.35),this.dawnLight=W,Bn.add(W);const mt=new xe;mt.position.set(-.38,0,-.01),mt.add(this.box(.76,2.12,.05,y,.38,1.06,0,!1)),mt.add(this.box(.56,.76,.02,D,.38,1.56,-.026,!1)),mt.add(this.box(.56,.66,.02,D,.38,.68,-.026,!1)),mt.add(this.box(.74,.22,.02,this.mat(5397086,{metal:.6,rough:.5,map:this.grimeMap("tray")}),.38,.13,-.028,!1)),mt.add(this.box(.06,.14,.03,s,.66,1.02,-.035,!1)),mt.add(this.box(.12,.026,.03,s,.61,1.02,-.065,!1));const Pt=new U(new Ut(.032,.032,.035,10),s);Pt.rotation.x=Math.PI/2,Pt.position.set(.66,1.18,-.04),mt.add(Pt),mt.add(this.box(.14,.03,.025,s,.68,1.32,-.038,!1));const St=[new A(.42,1.32,-.055),new A(.35,1.27,-.07),new A(.28,1.32,-.055)],wt=new U(new Zi(new qi(St),10,.008,5,!1),s);this.doorChainMesh=wt,Bn.add(wt);const Bt=document.createElement("canvas");Bt.width=128,Bt.height=48;const Ot=Bt.getContext("2d");Ot.fillStyle="#5e201a",Ot.fillRect(0,0,128,48),Ot.strokeStyle="#d8cdb4",Ot.lineWidth=3,Ot.strokeRect(4,4,120,40),Ot.fillStyle="#e6dcc2",Ot.font="bold 17px monospace",Ot.textAlign="center",Ot.fillText("LOCKED",64,22),Ot.font="bold 11px monospace",Ot.fillText("STAFF ONLY",64,38);const se=new Se(Bt);se.magFilter=Zt,se.colorSpace=Kt;const It=new U(new Te(.34,.13),this.mat(10130048,{rough:.92,map:se}));It.rotation.y=Math.PI,It.position.set(.38,1.66,-.04),mt.add(It),this.doorLeafPivot=mt,Bn.add(mt),Bn.position.set(-.28,0,ie),de.add(Bn),this.registerInteractable("door","Locked Back Door","Heavy steel door bolted from the inside.",new A(-.38,1.28,ie-.08),new A(-.32,1.34,ie-1.18),new A(-.38,1.12,ie),Bn);const Qt=this.makeOldTicketMesh("door","#8a7e64");Qt.rotation.set(Math.PI/2,Math.PI,-.06),Qt.position.set(.38,1.24,ie-.02),de.add(Qt),this.oldTicketMeshes.door=Qt.children[0],this.registerInteractable("ticket_door","Old Ticket (Door)","A faded scratch-off ticket taped to the cinderblock beside the back door.",new A(.38,1.24,ie-.04),new A(.38,1.24,ie-.58),new A(.38,1.13,ie),Qt);const Re=new xe,De=this.mat(5387808,{rough:.88,map:this.grimeMap("wood")});Re.add(this.box(.34,.44,.018,De,0,0,0,!1)),Re.add(this.box(.12,.045,.028,n,0,.195,-.014,!1));const ye=document.createElement("canvas");ye.width=128,ye.height=160;const ae=ye.getContext("2d");ae.fillStyle="#988d72",ae.fillRect(0,0,128,160),ae.fillStyle="#2b241c",ae.font="bold 12px monospace",ae.fillText("SHIFT LOG",26,22),ae.fillRect(10,27,108,2),ae.strokeStyle="rgba(65,78,96,0.45)";for(let Y=40;Y<150;Y+=14)ae.beginPath(),ae.moveTo(10,Y),ae.lineTo(118,Y),ae.stroke();ae.fillStyle="#362b22",ae.font="9px monospace",ae.fillText("11/02  SHELF - OK",12,38),ae.fillText("11/03  DOOR  - LOCKED",12,52),ae.fillText("11/04  CNTR  - CHECK",12,66),ae.fillText("11/05  SAFE  - ???",12,80),ae.fillText("NOTE: CHECK ORDER",12,108),ae.strokeStyle="rgba(84,48,22,0.45)",ae.lineWidth=3,ae.beginPath(),ae.arc(92,126,18,0,Math.PI*2),ae.stroke();const Lt=new Se(ye);Lt.magFilter=Zt,Lt.colorSpace=Kt;const nn=new U(new Te(.28,.36),this.mat(8156256,{rough:.98,metal:0,map:Lt}));nn.rotation.y=Math.PI,nn.position.set(0,-.015,-.012),Re.add(nn),Re.position.set(.38,1.66,ie-.02),Re.rotation.z=-.03,de.add(Re),this.registerInteractable("shift_log","Shift Log","A stained clipboard listing the previous clerk's nightly checks.",new A(.38,1.66,ie-.05),new A(.38,1.66,ie-.72),new A(.38,1.56,ie),Re);const te=new xe,Mi=this.mat(10121802,{rough:.78,map:this.grimeMap("wood")}),sn=this.mat(7371392,{metal:.55,rough:.45}),kn=.74,Qn=new U(new Ut(.21,.2,.048,16),Mi);Qn.position.set(0,kn,0),te.add(Qn);for(const[Y,At]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const ve=[new A(Y*.12,kn-.02,At*.12),new A(Y*.18,.02,At*.18)];te.add(new U(new Zi(new qi(ve),4,.015,6,!1),sn));const Ye=new U(new Ut(.022,.024,.03,8),this.mat(1579548,{rough:.9}));Ye.position.set(Y*.18,.015,At*.18),te.add(Ye)}const jn=new U(new yn(.175,.012,6,16),sn);jn.rotation.x=Math.PI/2,jn.position.set(0,.26,0),te.add(jn);const he=document.createElement("canvas");he.width=384,he.height=384;const lt=he.getContext("2d");lt.clearRect(0,0,384,384);const xn=lt.createLinearGradient(20,80,118,350);xn.addColorStop(0,"#4c4a3a"),xn.addColorStop(.6,"#3b3a2d"),xn.addColorStop(1,"#29281f"),lt.fillStyle=xn,lt.beginPath(),lt.moveTo(116,76),lt.quadraticCurveTo(58,102,40,194),lt.lineTo(28,336),lt.lineTo(86,332),lt.quadraticCurveTo(92,214,128,138),lt.closePath(),lt.fill(),lt.strokeStyle="rgba(18,16,12,0.45)",lt.lineWidth=7,lt.beginPath(),lt.moveTo(76,122),lt.quadraticCurveTo(56,212,58,318),lt.stroke(),lt.fillStyle="#2b2822",lt.fillRect(28,322,58,22),lt.strokeStyle="rgba(190,180,152,0.22)",lt.lineWidth=2,lt.strokeRect(28,322,58,22);const Ce=lt.createLinearGradient(110,48,330,290);Ce.addColorStop(0,"#555240"),Ce.addColorStop(.5,"#424032"),Ce.addColorStop(1,"#2d2b22"),lt.fillStyle=Ce,lt.beginPath(),lt.moveTo(112,74),lt.lineTo(156,48),lt.lineTo(278,50),lt.lineTo(324,82),lt.quadraticCurveTo(334,152,304,246),lt.lineTo(242,258),lt.lineTo(222,244),lt.lineTo(176,260),lt.lineTo(106,242),lt.quadraticCurveTo(102,148,112,74),lt.closePath(),lt.fill(),lt.strokeStyle="rgba(20,18,14,0.42)",lt.lineWidth=4,lt.beginPath(),lt.moveTo(216,112),lt.lineTo(218,246),lt.moveTo(132,92),lt.quadraticCurveTo(144,176,136,246),lt.moveTo(286,94),lt.quadraticCurveTo(282,174,272,246),lt.stroke(),lt.strokeStyle="rgba(218,210,184,0.22)",lt.lineWidth=6,lt.beginPath(),lt.moveTo(138,66),lt.quadraticCurveTo(216,54,294,70),lt.stroke(),lt.fillStyle="#4d473a",lt.beginPath(),lt.moveTo(176,54),lt.lineTo(256,54),lt.lineTo(216,118),lt.closePath(),lt.fill(),lt.fillStyle="#29251f",lt.beginPath(),lt.moveTo(154,44),lt.quadraticCurveTo(216,26,278,46),lt.lineTo(290,86),lt.lineTo(244,116),lt.lineTo(216,86),lt.lineTo(188,116),lt.lineTo(142,84),lt.closePath(),lt.fill(),lt.strokeStyle="rgba(180,170,145,0.24)",lt.lineWidth=2,lt.stroke(),lt.save(),lt.translate(262,146),lt.rotate(-.14),lt.fillStyle="#7d745e",lt.fillRect(-14,-16,26,22),lt.strokeStyle="rgba(38,30,20,0.55)",lt.lineWidth=1.5,lt.strokeRect(-14,-16,26,22),lt.beginPath(),lt.moveTo(-10,-9),lt.lineTo(8,-9),lt.moveTo(-10,-4),lt.lineTo(5,-4),lt.stroke(),lt.restore(),lt.fillStyle="#363429",lt.fillRect(240,150,44,48);for(let Y=0;Y<220;Y++)lt.fillStyle=Y%2===0?"rgba(18,16,12,0.28)":"rgba(110,104,84,0.14)",lt.fillRect(42+Y*67%270,58+Y*41%240,5,3);lt.strokeStyle="rgba(22,20,16,0.55)",lt.lineWidth=2,lt.strokeRect(240,150,44,48);const qe=new Se(he);qe.colorSpace=Kt;const an=new xe,As=new Te(.72,.62,12,12),ir=As.attributes.position;for(let Y=0;Y<ir.count;Y++){const At=ir.getX(Y),ve=ir.getY(Y);let Ye=ve,rn=0;if(ve>.06){const br=(ve-.06)/.25;Ye=.06+Math.sin(br*.92)*.14,rn=-Math.pow(br,1.25)*.22}else rn=Math.sin(At*9)*.016+(.06-ve)*.04;ir.setXYZ(Y,At,Ye,rn)}As.computeVertexNormals();const Xo=new U(As,new Ne({color:11709850,map:qe,transparent:!0,alphaTest:.35,roughness:.96,side:bn}));Xo.rotation.y=Math.PI,Xo.position.set(.05,kn-.06,-.215),an.add(Xo);const sr=this.mat(2630685,{rough:.96,map:this.grimeMap("wall")}),Ud=this.mat(4933688,{rough:.95,map:this.grimeMap("wall")}),ar=new U(new yn(.115,.026,7,14,Math.PI*1.15),sr);ar.rotation.x=Math.PI/2-.22,ar.rotation.z=-.08,ar.position.set(.02,kn+.042,-.04),an.add(ar);const rr=new U(new Ut(.048,.056,.34,8),Ud);rr.rotation.z=Math.PI/2,rr.scale.set(1,1,.58),rr.position.set(.03,kn+.028,-.1),an.add(rr);const Od=this.box(.065,.018,.095,sr,-.055,kn+.034,-.135,!1);Od.rotation.set(.32,.28,.14),an.add(Od);const Fd=this.box(.065,.018,.095,sr,.11,kn+.034,-.135,!1);Fd.rotation.set(.32,-.28,-.14),an.add(Fd);const or=new U(new Ut(.042,.034,.34,8),Ud);or.scale.set(1,1,.52),or.position.set(.245,kn-.15,-.175),or.rotation.z=.14,an.add(or);const lr=new U(new Ut(.036,.036,.036,8),sr);lr.scale.set(1,1,.55),lr.position.set(.268,kn-.325,-.172),lr.rotation.z=.14,an.add(lr);const Bd=new Le(13812898,.95,2.6,1.38);Bd.position.set(.16,1.02,-.82),te.add(Bd),te.add(an),te.position.set(.44,0,ie-.3),te.rotation.y=-.1,this.stoolGroup=te,de.add(te),this.registerInteractable("jacket","Clerk's Jacket on Stool","A worn work jacket left draped over the shop stool. Something is tucked in the pocket.",new A(.44,.82,ie-.36),new A(.42,1.18,ie-1.16),new A(.44,.62,ie-.3),te);const qo=this.mat(4607314,{metal:.55,rough:.52});de.add(this.box(.028,.34,.028,qo,.24,2.84,ie-.025,!1)),de.add(this.box(.78,.026,.026,qo,.62,2.66,ie-.025,!1)),de.add(this.box(.026,1.34,.026,qo,1,1.99,ie-.025,!1)),de.add(this.box(.08,.12,.035,n,1,1.32,ie-.025,!1)),de.add(this.box(.022,.038,.025,this.mat(13156264,{rough:.7}),1,1.32,ie-.048,!1));const Rs=2.12,Cs=.6;de.add(this.box(.62,.03,.24,n,Cs,Rs,ie-.13,!1));for(const Y of[-.24,.24])de.add(this.box(.03,.18,.2,n,Cs+Y,Rs-.09,ie-.11,!1));de.add(this.box(.24,.13,.18,this.mat(8151620,{rough:.9,map:this.grimeMap("wood")}),Cs+.18,Rs+.08,ie-.13,!1)),de.add(this.box(.18,.1,.16,this.mat(9335376,{rough:.9,map:this.grimeMap("wood")}),Cs+.16,Rs+.19,ie-.13,!1));const Gd=new U(new Ut(.042,.046,.14,10),this.mat(3818038,{metal:.35,rough:.78,map:this.grimeMap("rust")}));Gd.position.set(Cs-.12,Rs+.085,ie-.13),de.add(Gd);const zd=new U(new Ut(.032,.026,.08,8),this.mat(5130302,{rough:.9,map:this.grimeMap("wall")}));zd.position.set(Cs-.26,Rs+.055,ie-.12),de.add(zd);const cr=document.createElement("canvas");cr.width=128,cr.height=160;const Rn=cr.getContext("2d");Rn.fillStyle="#9c9178",Rn.fillRect(0,0,128,160),Rn.fillStyle="#6e2620",Rn.fillRect(8,10,112,26),Rn.fillStyle="#e0d6be",Rn.font="bold 12px monospace",Rn.fillText("NIGHT SHIFT",22,27),Rn.fillStyle="#2b241c",Rn.font="bold 10px monospace",Rn.fillText("1. LOCK BACK DOOR",10,56),Rn.fillText("2. LOG EVERY ROLL",10,76),Rn.fillText("3. NO REFUNDS",10,96),Rn.fillText("4. DROP CASH",10,116),Rn.fillStyle="rgba(55,40,24,0.28)",Rn.fillRect(0,132,128,28);const Yo=new Se(cr);Yo.magFilter=Zt,Yo.colorSpace=Kt;const dr=new U(new Te(.32,.4),this.mat(10129528,{rough:.95,map:Yo}));dr.rotation.y=Math.PI,dr.rotation.z=.035,dr.position.set(.76,1.56,ie-.015),de.add(dr),de.visible=!1,this.backWallGroup=de,this.scene.add(de);const Ht=new xe;Ht.name="side-walls-group";const ge=-3.02,ke=3.02,Ps=this.mat(4870742,{metal:.56,rough:.5}),Hd=this.mat(4864554,{rough:.9,map:this.grimeMap("wood")});Ht.add(this.box(.04,.05,5.6,e,ge+.01,1.18,1.1,!1)),Ht.add(this.box(.05,.14,5.6,e,ge+.01,.07,1.1,!1)),Ht.add(this.box(.16,.12,5.6,a,ge+.06,2.98,1.1,!1)),Ht.add(this.box(.03,.03,5.4,Ps,ge+.03,2.74,1.1,!1));const Vd=new Le(15652008,13,7.5,1.1);Vd.position.set(-1.75,2.38,1.36),Ht.add(Vd),Ht.add(this.box(.62,.05,2.04,Hd,ge+.32,.88,1.36,!1)),Ht.add(this.box(.58,.04,2,n,ge+.31,.84,1.36,!1));for(const Y of[.42,2.3])Ht.add(this.box(.05,.84,.05,n,ge+.08,.42,Y,!1)),Ht.add(this.box(.05,.84,.05,n,ge+.56,.42,Y,!1));Ht.add(this.box(.54,.035,1.92,this.mat(3813928,{rough:.92,map:this.grimeMap("wood")}),ge+.31,.24,1.36,!1));const Wd=new Le(12363908,2.5,3.8,1.4);Wd.position.set(-1.58,.56,1.38),Ht.add(Wd);const hr=document.createElement("canvas");hr.width=128,hr.height=96;const qn=hr.getContext("2d");qn.fillStyle="#46392a",qn.fillRect(0,0,128,96),qn.fillStyle="#5c513e",qn.fillRect(0,10,128,10),qn.fillStyle="#8a8068",qn.fillRect(18,34,92,40),qn.fillStyle="#221b13",qn.font="bold 12px monospace",qn.fillText("TICKET",36,51),qn.fillText("ROLLS #4",28,66);for(let Y=0;Y<160;Y++)qn.fillStyle="rgba(18,14,10,0.28)",qn.fillRect(Y*29%124,Y*43%92,6,3);const Xd=new Se(hr);Xd.colorSpace=Kt;const qd=this.mat(7629144,{rough:.96,map:Xd});Ht.add(this.box(.32,.22,.38,qd,ge+.32,.37,1.06,!1)),Ht.add(this.box(.28,.16,.32,qd,ge+.3,.56,1.08,!1)),Ht.add(this.box(.28,.18,.3,this.mat(3554360,{metal:.35,rough:.8,map:this.grimeMap("rust")}),ge+.32,.35,1.46,!1));const Yd=new U(new Yt(.13,.22,.13),this.mat(3686982,{rough:.82,map:this.grimeMap("wall")}));Yd.position.set(ge+.38,.37,1.72),Ht.add(Yd);const Kd=new U(new Ut(.023,.026,.036,8),this.mat(4859938,{rough:.78}));Kd.position.set(ge+.38,.5,1.72),Ht.add(Kd);const $d=new U(new Ut(.145,.115,.24,12),this.mat(4735796,{rough:.88,map:this.grimeMap("wall")}));$d.position.set(ge+.36,.38,1.94),Ht.add($d);const Zd=new U(new Ut(.055,.08,.12,8),this.mat(4867644,{rough:.96}));Zd.position.set(ge+.36,.48,1.94),Ht.add(Zd);const Ko=new U(new Ut(.012,.012,.36,8),this.mat(5390379,{rough:.92}));Ko.position.set(ge+.36,.62,1.96),Ko.rotation.set(-.24,0,.1),Ht.add(Ko);const $o=new U(new yn(.085,.014,7,14),this.mat(2040099,{rough:.88}));$o.rotation.x=Math.PI/2,$o.position.set(ge+.38,.275,1.54),Ht.add($o),Ht.add(this.box(.22,.16,.36,this.mat(7219748,{metal:.35,rough:.68,map:this.grimeMap("rust")}),ge+.3,.99,.96,!1)),Ht.add(this.box(.03,.04,.14,n,ge+.3,1.09,.96,!1)),Ht.add(this.box(.16,.022,.14,this.mat(3946032,{rough:.96,map:this.grimeMap("wall")}),ge+.4,.916,1.22,!1)),Ht.add(this.box(.22,.04,.28,this.mat(4866614,{rough:.92}),ge+.32,.925,1.98,!1)),Ht.add(this.box(.18,.025,.22,this.mat(8155742,{rough:.94}),ge+.34,.958,1.98,!1));const Jd=new U(new Ut(.15,.12,.34,10,1,!0),new Ne({color:3159352,roughness:.85,side:bn}));Jd.position.set(ge+.34,.43,.92),Ht.add(Jd);const Gn=new xe,Vp=this.mat(5397086,{metal:.55,rough:.6,map:this.grimeMap("rust")}),Wp=this.mat(6186602,{metal:.55,rough:.56,map:this.grimeMap("rust")});Gn.add(this.box(.42,.44,.46,Vp,0,0,0,!1)),Gn.add(this.box(.03,.38,.4,Wp,.215,0,0,!1)),Gn.add(this.box(.03,.024,.2,this.mat(658446),.23,.13,0,!1));const Zo=new U(new Te(.34,.095),new Mn({map:this.safeLedTex}));Zo.rotation.y=Math.PI/2,Zo.position.set(.232,-.125,0),Gn.add(Zo);for(const[Y,At]of[[.16,-.17],[.16,.17],[-.16,-.17],[-.16,.17]]){const ve=new U(new Ut(.016,.016,.022,6),this.mat(9080982,{metal:.8}));ve.rotation.z=Math.PI/2,ve.position.set(.232,Y,At),Gn.add(ve)}const ur=document.createElement("canvas");ur.width=96,ur.height=128;const Yn=ur.getContext("2d");Yn.fillStyle="#1c2024",Yn.fillRect(0,0,96,128),Yn.fillStyle="#14261c",Yn.fillRect(10,8,76,18),Yn.fillStyle="#ff4433",Yn.fillRect(76,13,6,6);const Xp=["1","2","3","4","5","6","7","8","9","*","0","#"];Yn.font="bold 14px monospace",Yn.textAlign="center";for(let Y=0;Y<12;Y++){const At=Y%3,ve=Math.floor(Y/3),Ye=12+At*26,rn=34+ve*22;Yn.fillStyle="#485056",Yn.fillRect(Ye,rn,20,17),Yn.fillStyle="#d8e0e4",Yn.fillText(Xp[Y],Ye+10,rn+13)}const Jo=new Se(ur);Jo.magFilter=Zt,Jo.colorSpace=Kt,Gn.add(this.box(.032,.19,.15,n,.235,.03,-.09,!1));const Qo=new U(new Te(.13,.17),this.mat(16777215,{rough:.65,map:Jo,emissive:1448476,emissiveIntensity:.25}));Qo.rotation.y=Math.PI/2,Qo.position.set(.253,.03,-.09),Gn.add(Qo),this.safeKeypadLedMat=new Ne({color:16726831,emissive:14690332,emissiveIntensity:1.6});const Qd=new U(new Xe(.009,8,6),this.safeKeypadLedMat);Qd.position.set(.256,.095,-.135),Gn.add(Qd),Gn.add(this.box(.038,.12,.034,s,.24,.01,.12,!1)),Gn.add(this.box(.032,.028,.085,s,.255,.055,.095,!1)),Gn.position.set(ge+.3,1.125,1.54),Ht.add(Gn),this.registerInteractable("safe","Drop Safe & Keypad","A heavy steel drop safe bolted to the workbench. The 12-key pad blinks red.",new A(ge+.56,1.15,1.54),new A(ge+1.38,1.24,1.54),new A(ge+.32,1,1.54),Gn);const Kn=new xe,qp=this.mat(5398106,{metal:.42,rough:.64,map:this.grimeMap("rust")}),Yp=this.mat(2633006,{metal:.45,rough:.72});Kn.add(this.box(.14,.6,.44,qp,0,0,0,!1)),Kn.add(this.box(.04,.48,.32,Yp,.06,0,0,!1));const fr=document.createElement("canvas");fr.width=96,fr.height=160;const ti=fr.getContext("2d");ti.fillStyle="#343a38",ti.fillRect(0,0,96,160),ti.strokeStyle="#1c201e",ti.lineWidth=6,ti.strokeRect(3,3,90,154),ti.fillStyle="#8a826c",ti.fillRect(14,24,68,104),ti.fillStyle="#221c16",ti.font="bold 9px monospace",ti.fillText("CIRCUITS",22,40);for(let Y=52;Y<120;Y+=11)ti.fillRect(20,Y,56,2);const jd=new Se(fr);jd.colorSpace=Kt;const th=this.box(.022,.54,.28,this.mat(7370354,{metal:.35,rough:.72,map:jd}),.12,0,.3,!1);th.rotation.y=.52,Kn.add(th);const Ma=document.createElement("canvas");Ma.width=128,Ma.height=48;const ei=Ma.getContext("2d");ei.fillStyle="#c89b2a",ei.fillRect(0,0,128,48),ei.fillStyle="#141414",ei.fillRect(4,4,120,40),ei.fillStyle="#987c2c",ei.fillRect(8,8,112,32),ei.fillStyle="#161412",ei.font="bold 12px monospace",ei.fillText("MAIN BREAKER",18,22),ei.font="bold 10px monospace",ei.fillText("240V - POWER CUT",14,36);const pr=new Se(Ma);pr.magFilter=Zt,pr.colorSpace=Kt,this.breakerSignCanvas=Ma,this.breakerSignTex=pr;const jo=new U(new Te(.3,.115),this.mat(9866872,{rough:.92,map:pr}));jo.rotation.y=Math.PI/2,jo.position.set(.082,.17,0),Kn.add(jo);for(let Y=0;Y<6;Y++){const At=.04-Y*.044;Kn.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,At,-.052,!1)),Kn.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,At,.052,!1))}this.breakerLedMat=new Ne({color:14694444,emissive:13116440,emissiveIntensity:1.7});const eh=new U(new Xe(.017,8,6),this.breakerLedMat);eh.position.set(.085,.23,-.12),Kn.add(eh);const ya=new xe;ya.position.set(.03,.04,-.22),ya.rotation.x=.58;const Kp=this.box(.05,.07,.04,n,.01,0,0,!1),$p=this.box(.026,.18,.026,s,.02,-.09,-.01,!1),tl=new U(new Ut(.022,.022,.09,8),this.mat(9316898,{rough:.7}));tl.rotation.z=Math.PI/2,tl.position.set(.035,-.17,-.01),ya.add(Kp,$p,tl),this.breakerLever=ya,Kn.add(ya);for(const Y of[-.12,0,.12])Kn.add(this.box(.03,.92,.03,Ps,-.01,.72,Y,!1));Kn.position.set(ge+.07,1.96,1.44),Ht.add(Kn),this.registerInteractable("breaker","Breaker Box","A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is pulled down.",new A(ge+.18,1.96,1.44),new A(ge+1.12,1.92,1.44),new A(ge+.08,1.8,1.44),Kn);const el=r(.42,.22);el.rotation.y=Math.PI/2,el.position.set(ge+.03,2.38,.68),Ht.add(el),Ht.add(this.box(.06,.14,.14,n,ge+.04,2.74,1.88,!1)),Ht.add(this.box(.026,.85,.026,Ps,ge+.03,2.3,1.88,!1));const Nn=new xe,nh=this.mat(9183771,{metal:.28,rough:.56,map:this.grimeMap("rust")}),mr=this.mat(7896706,{metal:.65,rough:.44}),Zp=this.mat(10126408,{metal:.62,rough:.42}),ih=this.mat(3159096,{metal:.52,rough:.48}),Jp=new U(new Ut(.07,.07,.44,16),nh);Nn.add(Jp);const sh=new U(new Xe(.07,12,8,0,Math.PI*2,0,Math.PI/2),nh);sh.position.y=.22,Nn.add(sh);const gr=document.createElement("canvas");gr.width=128,gr.height=160;const mn=gr.getContext("2d");mn.fillStyle="#9c937c",mn.fillRect(0,0,128,160),mn.strokeStyle="#1a1714",mn.lineWidth=4,mn.strokeRect(4,4,120,152),mn.fillStyle="#1b1815",mn.fillRect(8,10,112,34),mn.fillStyle="#c8be9e",mn.font="bold 20px monospace",mn.fillText("FIRE",36,34),mn.fillStyle="#6e221a",mn.fillRect(14,52,100,22),mn.fillStyle="#d0c6aa",mn.font="bold 14px monospace",mn.fillText("CLASS ABC",24,68),mn.fillStyle="#241e18";for(let Y=88;Y<144;Y+=11)mn.fillRect(16,Y,96,4);const ah=new Se(gr);ah.colorSpace=Kt;const rh=new U(new Ut(.0725,.0725,.22,12,1,!0,Math.PI*.2,Math.PI*.6),this.mat(9998462,{rough:.84,map:ah}));rh.position.y=.01,Nn.add(rh),Nn.add(this.box(.03,.42,.07,mr,-.082,0,0,!1));for(const Y of[.12,-.12]){const At=new U(new Ut(.076,.076,.026,16,1,!0),mr);At.position.y=Y,Nn.add(At),Nn.add(this.box(.04,.03,.155,mr,-.055,Y,0,!1))}const oh=new U(new Ut(.022,.028,.082,10),Zp);oh.position.y=.3,Nn.add(oh);const lh=this.box(.022,.018,.145,ih,.012,.365,.062,!1);lh.rotation.x=-.26;const Qp=this.box(.022,.016,.132,ih,.012,.32,.058,!1);Nn.add(lh,Qp);const nl=new U(new yn(.016,.004,6,12),mr);nl.rotation.y=Math.PI/2,nl.position.set(.028,.342,.025),Nn.add(nl);const il=new U(new Ut(.02,.02,.014,10),this.mat(14209208,{rough:.45}));il.rotation.z=Math.PI/2,il.position.set(.036,.305,0),Nn.add(il);const jp=[new A(.02,.31,-.022),new A(.05,.25,-.105),new A(.055,.04,-.125),new A(.05,-.14,-.102)],ch=this.mat(2895925,{rough:.78});Nn.add(new U(new Zi(new qi(jp),16,.015,8,!1),ch));const dh=new U(new ms(.034,.092,10),ch);dh.position.set(.05,-.185,-.102),Nn.add(dh),Nn.position.set(ge+.11,1.62,1.96),Ht.add(Nn),Ht.add(this.box(.04,.05,5.6,e,ke-.01,1.18,1.1,!1)),Ht.add(this.box(.05,.14,5.6,e,ke-.01,.07,1.1,!1)),Ht.add(this.box(.16,.12,5.6,a,ke-.06,2.98,1.1,!1)),Ht.add(this.box(.03,.03,5.4,Ps,ke-.03,2.74,1.1,!1));const hh=new Le(12108476,8,7.2,1.15);hh.position.set(1.75,2.22,1.36),Ht.add(hh),Ht.add(this.box(.62,.05,2.04,Hd,ke-.32,.88,1.36,!1)),Ht.add(this.box(.58,.04,2,n,ke-.31,.84,1.36,!1));for(const Y of[.42,2.3])Ht.add(this.box(.05,.84,.05,n,ke-.08,.42,Y,!1)),Ht.add(this.box(.05,.84,.05,n,ke-.56,.42,Y,!1));const vr=document.createElement("canvas");vr.width=128,vr.height=96;const yi=vr.getContext("2d");yi.fillStyle="#544430",yi.fillRect(0,0,128,96),yi.fillStyle="#2e2418",yi.fillRect(0,38,128,10),yi.fillStyle="#8a806a",yi.fillRect(14,14,62,18),yi.fillStyle="#1c1610",yi.font="bold 9px monospace",yi.fillText("ROLLS 40MM",18,26);const Ls=new Se(vr);Ls.colorSpace=Kt,Ht.add(this.box(.24,.11,.22,this.mat(8155744,{rough:.94,map:Ls}),ke-.32,.96,.94,!1)),Ht.add(this.box(.22,.022,.28,this.mat(3812898,{rough:.94,map:this.grimeMap("wood")}),ke-.34,.916,1.92,!1)),Ht.add(this.box(.32,.24,.34,this.mat(6575166,{rough:.94,map:Ls}),ke-.3,.12,1.06,!1));const dn=new xe,uh=this.mat(4604732,{rough:.9,metal:.05,map:this.grimeMap("wall")}),sl=this.mat(2106146,{rough:.88,metal:.12}),al=this.mat(2961454,{rough:.82,metal:.1});dn.add(this.box(.46,.12,.42,uh,0,.064,0,!1)),dn.add(this.box(.44,.02,.4,sl,0,.01,0,!1)),dn.add(this.box(.44,.26,.28,uh,0,.245,-.05,!1)),dn.add(this.box(.32,.2,.04,al,-.05,.245,.084,!1));const xr=document.createElement("canvas");xr.width=128,xr.height=96;const bi=xr.getContext("2d");bi.fillStyle="#06140c",bi.fillRect(0,0,128,96),bi.fillStyle="#46be68",bi.font="bold 12px monospace",bi.fillText("LOTTO TERM #04",10,22),bi.fillText("ROLL: STANDBY",10,44),bi.fillText("SW: [0] [0] [0]",10,66),bi.fillStyle="#226236",bi.fillText("READY_",10,84);const _r=new Se(xr);_r.magFilter=Zt,_r.colorSpace=Kt,this.termScreenMat=new Ne({map:_r,emissive:3057748,emissiveMap:_r,emissiveIntensity:.68,roughness:.4});const fh=new U(new Te(.26,.16),this.termScreenMat);fh.position.set(-.05,.245,.106),dn.add(fh),dn.add(this.box(.082,.2,.042,sl,.16,.245,.08,!1));for(let Y=0;Y<3;Y++){dn.add(this.box(.03,.042,.02,al,.16,.3-Y*.058,.1,!1));const At=this.box(.015,.024,.032,this.mat(10106414,{rough:.64}),.16,.3-Y*.058,.116,!1);At.rotation.x=.42,this.termSwitchMeshes.push(At),dn.add(At)}const ph=this.box(.42,.038,.15,al,0,.12,.14,!1);ph.rotation.x=.32,dn.add(ph);for(let Y=0;Y<3;Y++)for(let At=0;At<5;At++){const ve=At===4&&Y===2?3562554:5525576,Ye=this.box(.04,.016,.026,this.mat(ve,{rough:.82}),-.12+At*.06,.148-Y*.012,.11+Y*.036,!1);Ye.rotation.x=.32,dn.add(Ye)}dn.add(this.box(.2,.055,.13,sl,-.05,.4,-.07,!1));const rl=new U(new Ut(.032,.032,.13,10),this.mat(8287844,{rough:.92}));rl.rotation.z=Math.PI/2,rl.position.set(-.05,.42,-.07),dn.add(rl);const mh=this.box(.12,.058,.005,this.mat(8945774,{rough:.94}),-.05,.448,-.03,!1);mh.rotation.x=.35,dn.add(mh);const gh=new Le(14995622,13.8,7.5,1.08);gh.position.set(ke-1.15,1.92,1.22),Ht.add(gh),dn.position.set(ke-.34,.905,1.56),dn.rotation.y=-Math.PI/2,dn.scale.setScalar(.94),Ht.add(dn),this.registerInteractable("terminal","Lottery Terminal","An old countertop lottery terminal with three toggle switches beside the screen.",new A(ke-.44,1.14,1.56),new A(ke-1.26,1.24,1.56),new A(ke-.34,1,1.56),dn);const Cn=new xe,ba=this.mat(6045226,{rough:.9,map:this.grimeMap("wood")});Cn.add(this.box(.04,.62,.68,ba,.14,0,0,!1)),Cn.add(this.box(.28,.032,.68,ba,0,-.16,0,!1)),Cn.add(this.box(.28,.032,.68,ba,0,.18,0,!1)),Cn.add(this.box(.28,.62,.035,ba,0,0,-.34,!1)),Cn.add(this.box(.28,.62,.035,ba,0,0,.34,!1)),Cn.add(this.box(.18,.14,.24,this.mat(6574138,{rough:.94,map:Ls}),.02,.265,-.18,!1)),Cn.add(this.box(.16,.11,.22,this.mat(4602410,{rough:.92,map:this.grimeMap("wood")}),.02,.25,.12,!1)),Cn.add(this.box(.14,.06,.16,this.mat(5648934,{rough:.9,map:this.grimeMap("wall")}),.02,.335,.12,!1)),Cn.add(this.box(.18,.16,.2,this.mat(6048310,{rough:.94,map:Ls}),.02,-.065,-.2,!1)),Cn.add(this.box(.14,.24,.06,this.mat(3818042,{rough:.92,map:this.grimeMap("wall")}),.05,-.025,.04,!1)),Cn.add(this.box(.14,.22,.06,this.mat(5387302,{rough:.92,map:this.grimeMap("wall")}),.05,-.035,.11,!1)),Cn.add(this.box(.14,.23,.06,this.mat(4603442,{rough:.92,map:this.grimeMap("wall")}),.05,-.03,.18,!1)),Cn.add(this.box(.16,.12,.1,this.mat(6574138,{rough:.94,map:Ls}),.02,-.085,.27,!1)),Cn.position.set(ke-.18,1.56,.9),Ht.add(Cn);const ls=this.makeOldTicketMesh("shelf","#8a7e64");this.oldTicketMeshes.shelf=ls.children[0],ls.position.set(ke-.22,1.495,.98),ls.rotation.order="YXZ",ls.rotation.y=-Math.PI/2,ls.rotation.x=1.24,Ht.add(ls),this.registerInteractable("ticket_shelf","Old Ticket (Shelf)","An old half-scratched ticket propped on the wooden shelf.",new A(ke-.22,1.5,.98),new A(ke-.92,1.5,.98),new A(ke-.2,1.39,.98),ls);const hi=new xe,Ta=this.mat(5388836,{rough:.88,map:this.grimeMap("wood")}),Sr=document.createElement("canvas");Sr.width=256,Sr.height=176;const $e=Sr.getContext("2d");$e.fillStyle="#483e32",$e.fillRect(0,0,256,176);let ol=91;const Is=()=>(ol=ol*1664525+1013904223>>>0,ol/4294967296);for(let Y=0;Y<1200;Y++)$e.fillStyle=Is()>.5?"rgba(38,26,14,0.28)":"rgba(140,112,74,0.20)",$e.fillRect(Is()*256,Is()*176,2+Is()*4,2+Is()*3);$e.fillStyle="#867b64",$e.fillRect(70,10,116,20),$e.fillStyle="#261d14",$e.font="bold 11px monospace",$e.fillText("BOOTH RECEIPTS",80,24);for(const[Y,At,ve,Ye]of[[18,42,54,86],[184,38,52,92],[26,134,62,28]]){$e.fillStyle="#8a806c",$e.fillRect(Y,At,ve,Ye),$e.fillStyle="#342b20";for(let rn=At+10;rn<At+Ye-8;rn+=8)$e.fillRect(Y+6,rn,ve-14-Math.floor(Is()*12),2);$e.fillStyle="#7c221a",$e.beginPath(),$e.arc(Y+ve/2,At+5,3.5,0,Math.PI*2),$e.fill()}$e.strokeStyle="rgba(32,22,12,0.60)",$e.setLineDash([4,4]),$e.strokeRect(92,46,72,96),$e.setLineDash([]);const ll=new Se(Sr);ll.magFilter=Zt,ll.colorSpace=Kt,hi.add(this.box(.03,.52,.68,Ta,0,0,0,!1)),hi.add(this.box(.05,.038,.72,Ta,-.01,.27,0,!1)),hi.add(this.box(.05,.038,.72,Ta,-.01,-.27,0,!1)),hi.add(this.box(.05,.58,.038,Ta,-.01,0,-.34,!1)),hi.add(this.box(.05,.58,.038,Ta,-.01,0,.34,!1));const cl=new U(new Te(.64,.48),this.mat(8418916,{rough:.96,map:ll}));cl.rotation.y=-Math.PI/2,cl.position.set(-.018,0,0),hi.add(cl);const Mr=document.createElement("canvas");Mr.width=96,Mr.height=128;const zn=Mr.getContext("2d");zn.fillStyle="#c2b698",zn.fillRect(0,0,96,128),zn.fillStyle="#4c3e2b",zn.font="bold 9px monospace",zn.fillText("EXIT 44 · #2",14,18),zn.fillStyle="#3a2d1e",zn.font="bold 11px monospace",zn.fillText("1",16,48),this.drawMarkOnCanvas(zn,"window",54,44,11),zn.fillText("2",16,79),this.drawMarkOnCanvas(zn,"shelf",54,75,11),zn.fillText("3",16,110),this.drawMarkOnCanvas(zn,"door",54,106,11);const dl=new Se(Mr);dl.magFilter=Zt,dl.colorSpace=Kt;const wa=new U(new Te(.2,.26),this.mat(12760728,{rough:.92,map:dl}));wa.rotation.y=-Math.PI/2,wa.position.set(-.024,-.01,0),wa.visible=!1,this.pinnedReceiptMesh=wa,hi.add(wa),hi.position.set(ke-.03,1.94,1.64),Ht.add(hi),this.registerInteractable("receipt_board","Receipt Board","A corkboard crowded with yellowed receipts. An empty pinned space sits in the middle.",new A(ke-.14,1.94,1.64),new A(ke-1.06,1.92,1.64),new A(ke-.04,1.8,1.64),hi);const zi=new xe,t0=new qi([new A(0,0,0),new A(-.18,.1,0),new A(-.32,.04,0),new A(-.34,-.08,0)]);zi.add(new U(new Zi(t0,10,.015,6,!1),Ps)),zi.add(this.box(.04,.1,.1,n,0,0,0,!1));const vh=new U(new ms(.16,.11,12,1,!0),new Ne({color:2506802,metalness:.35,roughness:.45,side:bn}));vh.position.set(-.34,-.14,0),zi.add(vh),this.rightWallBulbMat=new Ne({color:328964,emissive:16765562,emissiveIntensity:0,roughness:1,metalness:0});const xh=new U(new Xe(.046,8,6),this.rightWallBulbMat);xh.position.set(-.34,-.17,0),zi.add(xh),this.rightWallSpot=new Le(16765572,0,6.2,1.15),this.rightWallSpot.position.set(-.34,-.24,0),zi.add(this.rightWallSpot),zi.add(this.box(.026,.56,.026,Ps,-.01,.3,0,!1)),zi.position.set(ke-.02,2.48,1.64),Ht.add(zi);const hl=r(.42,.22);hl.rotation.y=-Math.PI/2,hl.position.set(ke-.03,2.4,.94),Ht.add(hl);const Ds=new xe,yr=this.mat(2369064,{metal:.2,rough:.55});Ds.add(this.box(.08,.24,.16,yr,0,0,0,!1)),Ds.add(this.box(.045,.26,.048,yr,-.055,.01,0,!1)),Ds.add(this.box(.06,.05,.055,yr,-.045,.11,0,!1)),Ds.add(this.box(.06,.05,.055,yr,-.045,-.09,0,!1)),Ds.position.set(ke-.05,1.44,2.85),Ht.add(Ds),Ht.visible=!1,this.sideWallsGroup=Ht,this.scene.add(Ht)}syncState(){this.ticketTex.needsUpdate=!0}bindPointer(){}onStationPropSafe(){}placeCoin(t){this.coin.position.set(t.x,t.y+.045,t.z),this.coin.rotation.x=-.55,this.coin.rotation.z+=.15,this.coin.visible=!0,this.coinVisible=!0}hit(t,e=!1){const n=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-n.left)/n.width*2-1,this.pointer.y=-((t.clientY-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects(this.scene.children,!0);let a=null;for(const r of s){const o=r.object.name;if(o==="ticket"&&r.uv){const l=this.hooks.ticketSize();return{kind:"ticket",point:r.point.clone(),cx:r.uv.x*l.w,cy:(1-r.uv.y)*l.h}}if(!e&&(o==="safe"||o==="shelf"||o==="intercom")){let l=r.object.userData.relicId,c=r.object.parent;for(;!l&&c;)l=c.userData.relicId,c=c.parent;if(o==="shelf"&&!l){a??(a={kind:o,point:r.point.clone(),cx:0,cy:0});continue}return{kind:o,point:r.point.clone(),cx:0,cy:0,relicId:l}}}return a}projectTicketPoint(t,e){const n=this.hooks.ticketSize(),s=t/n.w,a=1-e/n.h,r=new A((s-.5)*1.28,(a-.5)*1.48,0),l=this.ticketMesh.localToWorld(r).project(this.camera),c=this.canvas.getBoundingClientRect();return{x:c.left+(l.x*.5+.5)*c.width,y:c.top+(-l.y*.5+.5)*c.height}}spawnShaving(t,e,n){if(this.shavings.length>140)return;const s=Math.random()<.35,a=new U(this.shavingGeo,new Mn({color:s?16769162:15923195,side:bn})),r=1.7+Math.random()*.8;a.scale.setScalar(r),a.position.set(t,e,n),a.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(a),this.shavings.push({mesh:a,vx:(Math.random()-.5)*.7,vy:.12+Math.random()*.18,vz:(Math.random()-.5)*.55,life:1.4+Math.random()*.6,spin:(Math.random()-.5)*8})}resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(t,e,!1),this.camera.aspect=t/e;const n=e>t*1.15;this.camera.fov=n?72:46,this.camera.updateProjectionMatrix();const s=Math.max(160,Math.round(t*this.lowScale)),a=Math.max(160,Math.round(e*this.lowScale));this.rt.setSize(s,a),this.postMat.uniforms.uRes.value.set(s,a),this.standing?this.updateStandingTarget(!0):this.counterCam?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}frame(){var p,v;const t=Math.min(.05,this.clock.getDelta()),e=this.clock.elapsedTime;this.camPos.lerp(this.targetPos,1-Math.pow(.001,t)),this.camLook.lerp(this.targetLook,1-Math.pow(.001,t)),this.camera.position.copy(this.camPos),this.cinematic&&(this.camera.position.x+=Math.sin(e*.22)*.07,this.camera.position.y+=Math.sin(e*.31)*.03),this.punch>0&&(this.punch=Math.max(0,this.punch-t*2.2),this.camera.position.z-=Math.sin(this.punch*Math.PI)*.08,this.camera.position.y+=Math.sin(this.punch*Math.PI*2)*.015),this.camera.lookAt(this.camLook);const n=.78+.22*Math.sin(e*17)*Math.sin(e*3.1),s=Math.sin(e*.7)>.96?.35:1,a=this.counterCam||this.standing;this.fluoro.intensity=(a?7:16)*n*s,a?this.fluoro.color.setHex(15266e3):this.fluoro.color.setHex(13172696);const r=this.fluoroTube.material;r.emissiveIntensity=1.6+n*1.4*s,Math.sin(e*11)>.2?r.emissive.setHex(14081144):r.emissive.setHex(12108890);for(let x=0;x<this.rainPos.length;x+=6)this.rainPos[x+1]-=t*(.55+x%5*.08),this.rainPos[x+4]-=t*(.55+x%5*.08),this.rainPos[x+1]<.4&&(this.rainPos[x+1]=2.6,this.rainPos[x+4]=2.6-.18);this.rain.geometry.getAttribute("position").needsUpdate=!0;const o=e%11/11,l=o>.62&&o<.92,c=l?(o-.62)/.3:0,d=-5+c*10;this.headMesh.position.x=d,this.headL.position.x=d,this.headR.position.x=d;const h=l?Math.sin(c*Math.PI)*28:0;this.headL.intensity=h,this.headR.intensity=h*.85,this.intercomSpeaking?this.speakPulse=1:this.speakPulse>0&&(this.speakPulse=Math.max(0,this.speakPulse-t*.7));const u=this.intercomLamp.material;if(u.emissiveIntensity=this.standing?0:this.speakPulse*1.4,this.intercomGroup.position.x=-1.22+(this.speakPulse>0?Math.sin(e*40)*.006*this.speakPulse:0),this.routeMan&&this.routeMan.visible){const x=this.collectorLean&&!this.standing&&this.endingMode==="none"?1:0;this.collectorLeanAmt+=(x-this.collectorLeanAmt)*Math.min(1,t*6.5),this.flinchAmt>0&&(this.flinchAmt=Math.max(0,this.flinchAmt-t*.55)),this.mockAmt>0&&(this.mockAmt=Math.max(0,this.mockAmt-t*.45));const m=this.mockAmt>0?Math.abs(Math.sin(e*13))*.018*this.mockAmt:0;this.routeMan.position.x=this.mockAmt*.11-this.flinchAmt*.07,this.routeMan.position.y=this.routeManBaseY+Math.sin(e*1.35)*.005-this.collectorLeanAmt*.055+m,this.routeMan.position.z=this.collectorBaseZ+this.collectorLeanAmt*.44-this.flinchAmt*.62+this.mockAmt*.1,this.routeMan.rotation.x=this.collectorLeanAmt*.24-this.flinchAmt*.28+this.mockAmt*.06,this.routeMan.rotation.y=.065+this.mockAmt*.22-this.flinchAmt*.16,this.routeMan.rotation.z=this.mockAmt*.24-this.flinchAmt*.15;const f=e*1.15%1.75,_=this.cheatTellOn&&this.flinchAmt<.05&&!this.standing&&this.endingMode==="none"&&f<.26?Math.sin(f*48)*.019:0,w=_!==0?Math.abs(Math.sin(f*32))*.014:0;for(const E of this.collectorHands){const b=this.standing?1.075:E.seatedY,g=this.standing?.56:E.seatedZ,T=E.side===1?this.mockAmt*.065:0;E.obj.position.y=b+this.flinchAmt*.11+T+(E.side===1?w:0),E.obj.position.z=g+this.collectorLeanAmt*.11-this.flinchAmt*.3+(E.side===1?this.mockAmt*.04:0),E.obj.position.x=E.seatedX+(E.side===1?_:0)}let S=0;if(this.lightningOverride!==null)S=Math.max(0,Math.min(1,this.lightningOverride));else{if(this.lightningAge>=0){this.lightningAge+=t;const E=this.lightningAge;E<.03?S=E/.03:E<.09?S=1-(E-.03)/.06*.72:E<.14?S=.28+(E-.09)/.05*.56:E<.32?S=.84*(1-(E-.14)/.18):(this.lightningAge=-1,S=0)}else this.lightningCooldown-=t,this.lightningCooldown<=0&&(this.lightningAge=0,this.thunderDelay=.3+Math.random()*.18,this.lightningCooldown=11.5+Math.random()*7.5);this.thunderDelay>=0&&(this.thunderDelay-=t,this.thunderDelay<=0&&(this.thunderDelay=-1,(v=(p=this.hooks).onThunder)==null||v.call(p)))}this.rimUniform.value=.44+S*.72,this.lightningKey&&(this.lightningKey.intensity=S*10.5),this.lightningBack&&(this.lightningBack.intensity=S*13),this.lightningSkyMat&&(this.lightningSkyMat.opacity=S*.58)}this.neonLight.intensity>0&&(this.neonLight.intensity=4.2+Math.sin(e*28)*.8),this.laserT>=0&&(this.laserT+=t*1.6,this.laser.visible=!0,this.laser.position.z=-.45+this.laserT*1.4,this.laserT>1.15&&(this.laserT=-1,this.laser.visible=!1)),!this.draggingTicket&&this.coinHold>0&&(this.coinHold-=t,this.coinHold<=0&&(this.coin.visible=!1,this.coinVisible=!1));for(let x=this.shavings.length-1;x>=0;x--){const m=this.shavings[x];m.life-=t,m.vy-=1.8*t,m.mesh.position.x+=m.vx*t,m.mesh.position.y+=m.vy*t,m.mesh.position.z+=m.vz*t,m.mesh.rotation.x+=m.spin*t,m.mesh.rotation.z+=m.spin*.6*t,m.mesh.position.y<.95&&(m.mesh.position.y=.95,m.vy*=-.25,m.vx*=.6),m.life<=0&&(this.scene.remove(m.mesh),this.shavings.splice(x,1))}this.ticketTex.needsUpdate=!0,this.postMat.uniforms.uTime.value=e,this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}}const ta="The Collector",yo=ta.toUpperCase();class $_{constructor(){Q(this,"ctx",null);Q(this,"muted",!1);Q(this,"noiseBuffer",null);Q(this,"scrapeSource",null);Q(this,"scrapeFilter",null);Q(this,"scrapeGain",null);Q(this,"lastScrapeTime",0);Q(this,"humOsc",null);Q(this,"humGain",null);Q(this,"ambientGain",null);Q(this,"ambientDucked",!1);Q(this,"tenseDropOn",!1);Q(this,"tensePulseTimer",null)}isMuted(){return this.muted}setMuted(t){this.muted=t,t&&(this.stopScrape(),this.setTension(0))}toggleMute(){return this.setMuted(!this.muted),this.muted}duckAmbient(t){if(this.ambientDucked=t,!this.ctx||!this.ambientGain)return;const e=this.ctx.currentTime,n=.035;this.ambientGain.gain.setTargetAtTime(t?n*.562:n,e,.2)}startAmbientBed(){if(!this.ctx||this.ambientGain||!this.noiseBuffer)return;const t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=700;const n=this.ctx.createGain();n.gain.value=this.ambientDucked?.035*.562:.035,t.connect(e),e.connect(n),n.connect(this.ctx.destination),t.start(),this.ambientGain=n}unlock(){if(!this.muted){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startAmbientBed()}}buildNoiseBuffer(){if(!this.ctx)return;const t=this.ctx.sampleRate*1.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++){const a=Math.random()*2-1;n[s]=a*(.7+.3*Math.sin(s*.45))}this.noiseBuffer=e}updateScrape(t){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime;if(this.lastScrapeTime=e,!this.scrapeSource){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2800,e),o.Q.setValueAtTime(2.6,e);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),r.connect(o),o.connect(l),l.connect(this.ctx.destination),r.start(e),this.scrapeSource=r,this.scrapeFilter=o,this.scrapeGain=l}const n=Math.min(1,Math.max(.08,t/900)),s=1900+n*2800,a=.04+n*.11;this.scrapeFilter.frequency.setTargetAtTime(s,e,.025),this.scrapeGain.gain.setTargetAtTime(a,e,.02)}tickScrapeDecay(){if(!this.ctx||!this.scrapeGain)return;const t=this.ctx.currentTime;t-this.lastScrapeTime>.06&&this.scrapeGain.gain.setTargetAtTime(1e-4,t,.03)}stopScrape(){this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.02)}setTension(t){if(this.muted||!this.ctx)return;const e=Math.max(0,Math.min(1,t)),n=this.ctx.currentTime;if(e<=.02){this.humGain&&this.humGain.gain.setTargetAtTime(1e-4,n,.12);return}if(!this.humOsc){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(58,n);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,n),s.connect(a),a.connect(this.ctx.destination),s.start(n),this.humOsc=s,this.humGain=a}this.humOsc.frequency.setTargetAtTime(55+e*22,n,.2),this.humGain.gain.setTargetAtTime(e*.045,n,.15)}playReveal(t,e){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(360,n),s.frequency.exponentialRampToValueAtTime(110,n+.055),a.gain.setValueAtTime(.12,n),a.gain.exponentialRampToValueAtTime(.001,n+.06),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.065);const r=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],o=r[Math.min(r.length-1,Math.max(0,t-1))];(e==="jackpot"?[o,o*1.25,o*1.5,o*2]:e==="mult"?[o*1.25,o*1.5]:[o]).forEach((c,d)=>{const h=n+.02+d*.055,u=this.ctx.createOscillator(),p=this.ctx.createGain();u.type=e==="mult"||e==="jackpot"?"triangle":"sine",u.frequency.setValueAtTime(c,h),p.gain.setValueAtTime(.11,h),p.gain.exponentialRampToValueAtTime(.001,h+.22),u.connect(p),p.connect(this.ctx.destination),u.start(h),u.stop(h+.24)})}playCashRoll(t,e=!1){if(this.muted||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle";const r=(e?520:420)*Math.pow(1.12,Math.max(0,t));s.frequency.setValueAtTime(r,n),a.gain.setValueAtTime(.07,n),a.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.1)}playCashOut(t=!1){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=s=>{const a=e+s,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(190,a),r.frequency.exponentialRampToValueAtTime(70,a+.06),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.065),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.07),[1760,2637,3520].forEach((l,c)=>{const d=this.ctx.createOscillator(),h=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(l,a+.045),h.gain.setValueAtTime(.1/(c+1),a+.045),h.gain.exponentialRampToValueAtTime(8e-4,a+.55),d.connect(h),h.connect(this.ctx.destination),d.start(a+.045),d.stop(a+.58)})};n(0),t&&([.14,.24].forEach(s=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(2400,e+s),r.gain.setValueAtTime(.07,e+s),r.gain.exponentialRampToValueAtTime(.001,e+s+.07),a.connect(r),r.connect(this.ctx.destination),a.start(e+s),a.stop(e+s+.075)}),n(.32))}playVoidBust(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1100,t),n.Q.setValueAtTime(.9,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,t),s.gain.exponentialRampToValueAtTime(.001,t+.42),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.45);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(120,t),a.frequency.exponentialRampToValueAtTime(42,t+.48),r.gain.setValueAtTime(.16,t),r.gain.exponentialRampToValueAtTime(.001,t+.5),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.52)}playDeadbolt(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(90,t),e.frequency.exponentialRampToValueAtTime(32,t+.22),n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.28,t+.012),n.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.3);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(420,t+.16),s.frequency.exponentialRampToValueAtTime(140,t+.28),a.gain.setValueAtTime(1e-4,t+.16),a.gain.exponentialRampToValueAtTime(.09,t+.17),a.gain.exponentialRampToValueAtTime(.001,t+.3),s.connect(a),a.connect(this.ctx.destination),s.start(t+.16),s.stop(t+.32)}playRadioSquelch(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1800,n.Q.value=1.4;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.12,t+.02),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.24)}playSafeClunk(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(145,t),e.frequency.exponentialRampToValueAtTime(44,t+.14),n.gain.setValueAtTime(.24,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.17);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(620,t+.08),s.frequency.exponentialRampToValueAtTime(260,t+.12),a.gain.setValueAtTime(.08,t+.08),a.gain.exponentialRampToValueAtTime(.001,t+.13),s.connect(a),a.connect(this.ctx.destination),s.start(t+.08),s.stop(t+.14)}playComboChime(t){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain(),a=520*Math.pow(1.16,Math.min(8,Math.max(0,t)));n.type="triangle",n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(a*1.25,e+.11),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.14,e+.015),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.2)}playRelicSpark(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[987.77,1318.51,1567.98].forEach((e,n)=>{const s=t+n*.045,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(e,s),r.gain.setValueAtTime(.09,s),r.gain.exponentialRampToValueAtTime(.001,s+.18),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.2)})}playThunder(){if(this.muted||!this.ctx||this.ctx.state!=="running"||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(360,t),n.frequency.exponentialRampToValueAtTime(140,t+.35),n.frequency.exponentialRampToValueAtTime(75,t+1.25),n.Q.setValueAtTime(1.4,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.24,t+.045),s.gain.exponentialRampToValueAtTime(.11,t+.32),s.gain.exponentialRampToValueAtTime(.001,t+1.32),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+1.36);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(62,t),a.frequency.exponentialRampToValueAtTime(28,t+.65),r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.16,t+.04),r.gain.exponentialRampToValueAtTime(.001,t+.72),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.75)}setTenseDrop(t){if(this.tenseDropOn===t||(this.tenseDropOn=t,this.tensePulseTimer!==null&&(window.clearInterval(this.tensePulseTimer),this.tensePulseTimer=null),!this.ctx))return;const e=this.ctx.currentTime;if(this.ambientGain){const n=this.ambientDucked?.019670000000000003:.035;this.ambientGain.gain.setTargetAtTime(t?.0015:n,e,.14)}if(t&&!this.muted){this.setTension(.85);const n=()=>{if(!this.ctx||this.muted||!this.tenseDropOn)return;const s=this.ctx.currentTime,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(52,s),a.frequency.exponentialRampToValueAtTime(34,s+.18),r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)};n(),this.tensePulseTimer=window.setInterval(n,780)}else this.setTension(0)}playTenseWinPayoff(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(110,t),e.frequency.exponentialRampToValueAtTime(38,t+.28),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.32),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.34),[523.25,659.25,783.99,1046.5].forEach((s,a)=>{const r=t+.03+a*.045,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,r),l.gain.setValueAtTime(.14,r),l.gain.exponentialRampToValueAtTime(.001,r+.42),o.connect(l),l.connect(this.ctx.destination),o.start(r),o.stop(r+.45)}),this.playCashOut(!0)}playTenseVoidSnap(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(1600,t);const s=this.ctx.createGain();s.gain.setValueAtTime(.32,t),s.gain.exponentialRampToValueAtTime(.001,t+.12),e.connect(n),n.connect(s),s.connect(this.ctx.destination),e.start(t),e.stop(t+.14);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(180,t),a.frequency.exponentialRampToValueAtTime(28,t+.36),r.gain.setValueAtTime(.24,t),r.gain.exponentialRampToValueAtTime(.001,t+.4),a.connect(r),r.connect(this.ctx.destination),a.start(t),a.stop(t+.42)}playCounterSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(34,t+.18),n.gain.setValueAtTime(.34,t),n.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.24);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(650,t),a.Q.setValueAtTime(1.1,t);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,t),r.gain.exponentialRampToValueAtTime(.001,t+.14),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(t),s.stop(t+.16)}playMockSting(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[310,232].forEach((e,n)=>{const s=t+n*.14,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(e,s),a.frequency.exponentialRampToValueAtTime(e*.92,s+.16);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900,r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(o),o.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)})}playRerollCrank(){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;for(let e=0;e<3;e++){const n=t+e*.055,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(260+e*75,n),a.gain.setValueAtTime(.07,n),a.gain.exponentialRampToValueAtTime(.001,n+.045),s.connect(a),a.connect(this.ctx.destination),s.start(n),s.stop(n+.05)}}}const Z_=.5,J_=7;class Lu{constructor(t){Q(this,"host");Q(this,"masks",new Map);Q(this,"key","");Q(this,"strokeId",null);Q(this,"strokeActive",!1);Q(this,"rubbing",!1);Q(this,"downX",0);Q(this,"downY",0);Q(this,"lastX",0);Q(this,"lastY",0);Q(this,"checks",0);this.host=t,this.bind()}cells(){return Array.from(this.host.surface.querySelectorAll("[data-scratch]"))}cell(t){return this.host.surface.querySelector('[data-scratch="'+t+'"]')}syncKey(){const t=this.host.ticketKey();t!==this.key&&(this.masks.clear(),this.key=t)}clearMasks(){this.masks.clear()}coverageOf(t){const e=this.masks.get(t);return e?Iu(e.canvas):0}isCommitted(t){var e;return!!((e=this.masks.get(t))!=null&&e.committed)}paintAll(){this.syncKey();for(const t of this.cells()){const e=t.querySelector("canvas.foil-layer");if(!e)continue;const n=t.dataset.scratch,s=t.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1);e.width=Math.max(2,Math.round(s.width*a)),e.height=Math.max(2,Math.round(s.height*a));const r=this.maskFor(n,e.width,e.height);if(r.canvas.width!==e.width||r.canvas.height!==e.height){const l=document.createElement("canvas");l.width=e.width,l.height=e.height,l.getContext("2d").drawImage(r.canvas,0,0,l.width,l.height),r.canvas=l}const o=e.getContext("2d");o.clearRect(0,0,e.width,e.height),o.drawImage(r.canvas,0,0,e.width,e.height)}}maskFor(t,e,n){let s=this.masks.get(t);if(!s){const a=document.createElement("canvas");a.width=Math.max(2,Math.round(e)),a.height=Math.max(2,Math.round(n)),Q_(a.getContext("2d"),a.width,a.height),s={canvas:a,committed:!1},this.masks.set(t,s)}return s}rubAt(t,e,n){const s=this.cell(t),a=s==null?void 0:s.querySelector("canvas.foil-layer");if(!s||!a)return;const r=a.getBoundingClientRect(),o=this.maskFor(t,a.width,a.height);if(!o.committed)return;const l=o.canvas.getContext("2d"),c=Math.min(o.canvas.width,Math.max(0,(e-r.left)/r.width*o.canvas.width)),d=Math.min(o.canvas.height,Math.max(0,(n-r.top)/r.height*o.canvas.height)),h=Math.max(8,o.canvas.width*.15);l.globalCompositeOperation="destination-out",l.fillStyle="#000",l.beginPath();const u=18;for(let v=0;v<=u;v++){const x=v/u*Math.PI*2,f=(v%2===0?1.15:.55)*(.86+.18*Math.abs(Math.sin(x*2.7+c*.11+d*.09))),_=c+Math.cos(x)*h*f,w=d+Math.sin(x)*h*f;v===0?l.moveTo(_,w):l.lineTo(_,w)}l.closePath(),l.fill(),l.globalCompositeOperation="source-over",j_(o.canvas);const p=a.getContext("2d");p.clearRect(0,0,a.width,a.height),p.drawImage(o.canvas,0,0,a.width,a.height),this.checks%4===0&&tS(e,n),this.checks++,Iu(o.canvas)>=Z_&&this.finish(t)}finish(t){const e=this.masks.get(t);!e||!e.committed||(e.committed=!1,this.masks.delete(t),this.strokeId=null,this.strokeActive=!1,this.rubbing=!1,this.host.finish(t))}bind(){const t=this.host.surface;t.addEventListener("pointerdown",n=>{var r,o;if(this.strokeActive)return;const s=(o=(r=n.target)==null?void 0:r.closest)==null?void 0:o.call(r,"[data-scratch]");if(!s)return;const a=s.dataset.scratch;if(this.host.canScratch(a)){this.strokeActive=!0,this.strokeId=a,this.rubbing=!1,this.downX=this.lastX=n.clientX,this.downY=this.lastY=n.clientY;try{t.setPointerCapture(n.pointerId)}catch{}}}),t.addEventListener("pointermove",n=>{var o,l;if(!this.strokeActive||this.strokeId==null)return;const s=this.strokeId;if(!this.rubbing){if(Math.hypot(n.clientX-this.downX,n.clientY-this.downY)<J_)return;if(this.syncKey(),!this.host.commit(s)){this.strokeActive=!1,this.strokeId=null;return}this.rubbing=!0;const c=this.cell(s),d=c==null?void 0:c.querySelector("canvas.foil-layer"),h=c==null?void 0:c.getBoundingClientRect();this.maskFor(s,(d==null?void 0:d.width)||(h==null?void 0:h.width)||100,(d==null?void 0:d.height)||(h==null?void 0:h.height)||100).committed=!0,c==null||c.classList.add("committed"),this.rubAt(s,this.downX,this.downY)}const a=Math.hypot(n.clientX-this.lastX,n.clientY-this.lastY),r=Math.max(1,Math.ceil(a/6));for(let c=1;c<=r&&this.strokeId!=null;c++)this.rubAt(s,this.lastX+(n.clientX-this.lastX)*c/r,this.lastY+(n.clientY-this.lastY)*c/r);(l=(o=this.host).onScrape)==null||l.call(o,Math.max(80,a*40)),this.lastX=n.clientX,this.lastY=n.clientY});const e=()=>{var a,r,o;if((r=(a=this.host).onScrapeEnd)==null||r.call(a),!this.strokeActive)return;this.strokeActive=!1;const n=this.strokeId;this.strokeId=null;const s=this.rubbing;this.rubbing=!1,!(n==null||!s)&&(o=this.masks.get(n))!=null&&o.committed&&this.finish(n)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}}function Iu(i){const t=i.getContext("2d").getImageData(0,0,i.width,i.height).data;let e=0,n=0;for(let s=0;s<i.height;s+=3)for(let a=0;a<i.width;a+=3)n++,t[(s*i.width+a)*4+3]<40&&e++;return n?e/n:0}function Q_(i,t,e){const n=i.createLinearGradient(0,0,t,e);{n.addColorStop(0,"#8e8c84"),n.addColorStop(.22,"#c9c6ba"),n.addColorStop(.38,"#7d7b73"),n.addColorStop(.55,"#bdbab0"),n.addColorStop(.72,"#74726a"),n.addColorStop(.88,"#cfccc2"),n.addColorStop(1,"#85837a"),i.globalCompositeOperation="source-over",i.fillStyle=n,i.fillRect(0,0,t,e);const s=3;for(let a=0;a<Math.round(t*e/38);a++){const r=(a*131+a*a*17%89)%Math.max(1,t),o=(a*197+a*37%61*7)%Math.max(1,e);i.fillStyle=a%3===0?"rgba(30, 26, 20, 0.35)":a%3===1?"rgba(190, 186, 170, 0.18)":"rgba(70, 52, 28, 0.3)",i.fillRect(r-r%s,o-o%s,s*(1+a%2),s)}i.fillStyle="rgba(28, 24, 18, 0.7)",i.font="900 "+Math.round(Math.min(t,e)*.34)+"px Arial, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("?",t/2,e/2);return}}function j_(i){const t=i.getContext("2d"),e=i.width,n=i.height,s=t.getImageData(0,0,e,n),a=s.data,r=new Uint8ClampedArray(e*n);for(let l=0;l<e*n;l++)r[l]=a[l*4+3];const o=(l,c)=>{let d=l*374761393+c*668265263|0;return d=(d^d>>13)*1274126177,((d^d>>16)>>>0)/4294967296};for(let l=1;l<n-1;l++)for(let c=1;c<e-1;c++){const d=l*e+c;if(r[d]>=40)continue;const h=(v,x)=>{const m=c+v,f=l+x;return m<0||f<0||m>=e||f>=n?!1:r[f*e+m]>80},u=h(-1,0)||h(1,0)||h(0,-1)||h(0,1)||h(-2,0)||h(2,0)||h(0,-2)||h(0,2),p=d*4;u&&o(c,l)>.3?(a[p]=176+Math.floor(o(c+3,l)*50),a[p+1]=182+Math.floor(o(c,l+5)*40),a[p+2]=188+Math.floor(o(c+7,l+2)*36),a[p+3]=255):o(c,l)>.93&&(a[p]=150,a[p+1]=154,a[p+2]=158,a[p+3]=120)}t.putImageData(s,0,0)}function tS(i,t){for(let e=0;e<3;e++){const n=document.createElement("i");n.className="foil-bit",n.style.left=i+"px",n.style.top=t+"px",n.style.setProperty("--dx",(Math.random()-.5)*46+"px"),n.style.setProperty("--dy",-8-Math.random()*36+"px"),document.body.appendChild(n),window.setTimeout(()=>n.remove(),480)}}const Of=[38,70,110],Ff=[17,21,26],Bf=[-2,-1,0,1,2,3],Gf=[-6,-5,-4,-3,-2],zf=[22,38,58],is=3,Ka=3,Io=5,Hf=.6,Vf=5,Wf=5,Xf=3,Na=5,qf=10,Do=3,Yf=3,Kf=10,$f=10,bo=12,Zf=2,Jf=5,An={coffee:{kind:"coffee",name:"Coffee Run",safeMin:4,safeMax:6,risky:!0,riskyAdd:6,riskyOutOf:3,power:""},night:{kind:"night",name:"Night Shift",safeMin:6,safeMax:6,risky:!1,riskyAdd:0,riskyOutOf:3,power:""},pump:{kind:"pump",name:"Double Pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:4,riskyOutOf:3,power:"Doubles the next ticket you play."},fuse:{kind:"fuse",name:"Spare Fuse",safeMin:3,safeMax:3,risky:!0,riskyAdd:4,riskyOutOf:3,power:"Blocks the next Void this round."},skim:{kind:"skim",name:"Skim",safeMin:2,safeMax:2,risky:!0,riskyAdd:4,riskyOutOf:3,power:"Lowers his number by $4."},carbon:{kind:"carbon",name:"Carbon Copy",safeMin:2,safeMax:2,risky:!0,riskyAdd:3,riskyOutOf:3,power:"Adds your previous ticket's value."},overtime:{kind:"overtime",name:"Overtime",safeMin:3,safeMax:3,risky:!0,riskyAdd:5,riskyOutOf:3,power:"+$4 per non-Void ticket played before this."},backroom:{kind:"backroom",name:"Backroom Roll",safeMin:2,safeMax:2,risky:!0,riskyAdd:8,riskyOutOf:2,power:"High-stakes +$8 risky hit (1 in 2 Void)."},tab:{kind:"tab",name:"House Tab",safeMin:4,safeMax:4,risky:!1,riskyAdd:0,riskyOutOf:3,power:"+$3 to every remaining ticket this round."},hotroll:{kind:"hotroll",name:"Hot Roll",safeMin:1,safeMax:1,risky:!0,riskyAdd:9,riskyOutOf:3,power:"If risky hits, also lowers his number by $3."},lastRoll:{kind:"lastRoll",name:"Last Roll",safeMin:0,safeMax:0,risky:!1,riskyAdd:0,riskyOutOf:1,power:"Voids The Collector's ticket and breaks the debt."}},eS=["coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],Qf=["coffee","coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],jf={plain:"Plain: no trick this round.",tax:"Tax: your first ticket pays half.",rush:"Rush: you may play only 2 tickets."},tp=["penny","mirror","purse","roll","ashtray","quarter","loupe","ink","chain","bell"],ep={penny:{name:"Lucky Penny",desc:"Your first risky scratch each round can't be a Void.",price:14},mirror:{name:"Cracked Mirror",desc:"Makes his cheating tell obvious.",price:10},purse:{name:"Heavy Purse",desc:"Beating his number by $10 or more pays an extra $10.",price:16},roll:{name:"Spare Roll",desc:"Your hand holds 5 tickets.",price:14},ashtray:{name:"Void Ashtray",desc:"Every Void pays +$5 to your total and +$3 cash.",price:12},quarter:{name:"Weighted Quarter",desc:"Every winning risky scratch pays an extra +$3.",price:14},loupe:{name:"Scratched Loupe",desc:"Every safe square pays an extra +$1.",price:12},ink:{name:"Double Ink",desc:"Your final ticket each round gets +$5 if it doesn't Void.",price:16},chain:{name:"Chain Key",desc:"Playing 3 tickets in a round adds +$6 to your total.",price:14},bell:{name:"Counter Bell",desc:"Catching a cheat pays +$5 extra and drops his number $2 more.",price:12}},Bc={safe:8,void:8};function Oi(i){i.rngState=i.rngState+1831565813|0;let t=i.rngState;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $a(i,t){for(let e=t.length-1;e>0;e--){const n=Math.floor(Oi(i)*(e+1));[t[e],t[n]]=[t[n],t[e]]}}function np(i){return(i<0?"-$":"$")+Math.abs(Math.round(i))}function ea(i){return Of[Math.min(Math.max(i,1),is)-1]}function ip(i){return i.trinkets.includes("roll")?5:4}function ma(i,t){return Array.isArray(i.activeUpgrades)&&i.activeUpgrades.includes(t)}function ko(i){return ma(i,"calm")?Xf:Wf}function Za(i){return Vf+(i.trinkets.includes("bell")?5:0)}function gd(i,t){return i.markedTicketUid!==null&&i.markedTicketUid===t.uid}function ss(i){const t=An[i.kind];return i.voidUpgrade?Math.max(t.riskyOutOf,Jf):t.riskyOutOf}function as(i,t,e=!1){const n=An[i.kind];return(t?n.riskyAdd*2:n.riskyAdd)+(e?3:0)}function No(i){if(i.kind==="lastRoll")return"VOID DEBT";const t=An[i.kind],e=t.safeMin+(i.safeBonus||0),n=t.safeMax+(i.safeBonus||0);return e===n?"$"+e:"$"+e+"–$"+n}function sp(i,t=!1,e=!1){if(!An[i.kind].risky)return"";const s=as(i,t,e);return t?"+$"+s+" (2x) or Void (-$5 wallet), 1 in "+ss(i):"+$"+s+" or Void, 1 in "+ss(i)}function ap(i,t){return{uid:++i.uidCounter,kind:t,safeBonus:0,voidUpgrade:!1}}function nS(i){for(i.hand=i.hand.filter(t=>t.kind!=="lastRoll");i.hand.length<ip(i);){if(i.deck.length===0){if(i.discard.length===0)break;i.deck=i.discard.filter(e=>e.kind!=="lastRoll"),i.discard=[],$a(i,i.deck)}const t=i.deck.pop();if(!t)break;i.hand.push(t)}}function Ja(i,t){if(!t){i.markedTicketUid=null;return}if(i.markedNightAssigned===i.night&&i.markedTicketUid!==null){const s=i.hand.some(r=>r.uid===i.markedTicketUid),a=i.played.some(r=>r.ticket.uid===i.markedTicketUid);if(s||a)return}if(i.markedNightAssigned===i.night)return;const e=i.hand.filter(s=>An[s.kind].risky);if(e.length===0)return;const n=e[Math.floor(Oi(i)*e.length)];i.markedTicketUid=n.uid,i.markedNightAssigned=i.night}function Uo(i,t){t&&(i.night!==is||i.round!==Ka||i.hand.some(e=>e.kind==="lastRoll")||i.played.some(e=>e.ticket.kind==="lastRoll")||i.hand.push(ap(i,"lastRoll")))}function iS(i){const t=Oi(i);return i.night===1?t<.5?"plain":t<.75?"tax":"rush":i.night===2?t<.34?"plain":t<.67?"tax":"rush":t<.25?"plain":t<.62?"tax":"rush"}function rp(i,t){i.round=1,i.markedTicketUid=null;const e=!!(t!=null&&t.forceCheat);i.cheatRound=e||Oi(i)<Hf?1+Math.floor(Oi(i)*Ka):0,op(i,t)}function op(i,t){const e=i.cheatRound===i.round,n=e?Gf:Bf,s=Ff[i.night-1]+n[Math.floor(Oi(i)*n.length)],a=iS(i);i.roundInfo={target:s+(e?Io:0),baseTarget:s,prize:zf[i.night-1],move:a,cheated:e,cheatRemoved:!1,called:!1,callResult:null},i.played=[],i.current=-1,i.pennyUsedThisRound=!1,i.pendingCheatChoice=!1,i.phase="roundStart",nS(i),t!=null&&t.assignMarked&&Ja(i,!0),t!=null&&t.lastRollUnlocked&&Uo(i,!0)}function vd(i=Math.random()*2**32>>>0,t){const e=((t==null?void 0:t.upgrades)??[]).slice(),n=e.includes("pocket")?3:0,s={version:1,seed:i,rngState:i|0,uidCounter:0,night:1,round:1,wallet:n,unpaidPenalty:0,collection:[],deck:[],hand:[],discard:[],trinkets:[],roundInfo:{target:0,baseTarget:0,prize:0,move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},cheatRound:0,played:[],current:-1,phase:"roundStart",pennyUsedThisRound:!1,lastRound:null,lastNight:null,shop:[],pendingUpgrade:-1,introSaid:!1,activeUpgrades:e,markedTicketUid:null,markedNightAssigned:0,steadyUsedNight:0,secondLookUsedNight:0,pendingCheatChoice:!1,boughtAnythingInShop:!1,roundsWon:0,nightsCleared:0,stampsPaid:!1,lastStampBreakdown:null,endingOutcome:null,partFinishedThisRun:0,shutdownTarget:null,lastRollPlayed:!1,rerollsUsedThisShop:0,bigCombosThisRun:0};return s.collection=Qf.map(a=>ap(s,a)),s.deck=s.collection.slice(),$a(s,s.deck),rp(s,{forceCheat:t==null?void 0:t.forceCheat,assignMarked:t==null?void 0:t.assignMarked,lastRollUnlocked:t==null?void 0:t.lastRollUnlocked}),s}function bs(i){return i.roundInfo.move==="rush"?2:Yf}function un(i){return i.current>=0?i.played[i.current]:null}function lp(i){return(i.phase==="roundStart"||i.phase==="scratching")&&i.current===-1&&i.played.length<bs(i)&&!i.pendingCheatChoice}function xd(i,t){return i.phase!=="roundStart"&&i.phase!=="scratching"||i.current!==-1||i.pendingCheatChoice?!1:t.kind==="lastRoll"?!0:i.played.length<bs(i)}function _d(i){return lp(i)&&ma(i,"second")&&i.secondLookUsedNight!==i.night&&i.hand.length>0&&(i.deck.length>0||i.discard.length>0)}function cp(i,t){if(!_d(i))return!1;const e=i.hand[t];if(!e||e.kind==="lastRoll")return!1;i.deck.length===0&&(i.deck=i.discard.filter(s=>s.kind!=="lastRoll"),i.discard=[],$a(i,i.deck));const n=i.deck.pop();return n?(i.hand[t]=n,i.discard.push(e),i.secondLookUsedNight=i.night,!0):!1}function dp(i,t){const e=i.hand[t];if(!e||!xd(i,e))return!1;i.hand.splice(t,1);const n=An[e.kind],s=gd(i,e);let a=n.safeMin+Math.floor(Oi(i)*(n.safeMax-n.safeMin+1))+(e.safeBonus||0);i.trinkets.includes("loupe")&&e.kind!=="lastRoll"&&(a+=1);let r=!1;return ma(i,"steady")&&i.steadyUsedNight!==i.night&&!s&&e.kind!=="lastRoll"&&(a+=1,i.steadyUsedNight=i.night,r=!0),i.played.push({ticket:e,safeValue:a,safe:"covered",risky:"covered",riskyVoid:!1,riskyBlocked:!1,voided:!1,done:!1,value:0,doubled:!1,halved:!1,marked:s,steadyApplied:r,note:""}),i.current=i.played.length-1,i.phase="scratching",!0}function Oo(i,t){const e=un(i);return i.phase!=="scratching"||!e||e.done||i.pendingCheatChoice||e.safe==="committed"||e.risky==="committed"?!1:t==="safe"?e.safe==="covered":An[e.ticket.kind].risky&&e.safe==="revealed"&&e.risky==="covered"}function hp(i,t){if(!Oo(i,t))return!1;const e=un(i);return t==="safe"?e.safe="committed":e.risky="committed",!0}function up(i){const t=un(i);return t?t.safe==="committed"?"safe":t.risky==="committed"?"risky":null:null}function fp(i){if(i.trinkets.includes("penny")&&!i.pennyUsedThisRound)return"penny";const t=i.current>=0?i.current:i.played.length;return i.played.some((n,s)=>s<t&&n.ticket.kind==="fuse"&&!n.voided&&!n.fuseUsed)?"fuse":null}function To(i,t,e){const n=i.played[t];if(!n||n.ticket.kind==="lastRoll")return{value:0,targetDrop:0};const s=i.trinkets.includes("quarter"),a=e?as(n.ticket,n.marked,s):0;let r=n.safeValue+a,o=0;for(let c=0;c<t;c++)i.played[c].ticket.kind==="tab"&&!i.played[c].voided&&(o+=3);if(r+=o,n.ticket.kind==="overtime"){let c=0;for(let d=0;d<t;d++)i.played[d].done&&!i.played[d].voided&&c++;r+=c*4}if(n.ticket.kind==="carbon"&&t>0){const c=i.played[t-1];c.done&&!c.voided&&(r+=c.value)}if(t===0&&i.roundInfo.move==="tax"&&(r=Math.floor(r/2)),t>0){const c=i.played[t-1];c.ticket.kind==="pump"&&!c.voided&&(r*=2)}if(i.trinkets.includes("ink")){const c=i.played.slice(0,t).filter(h=>h.done);c.length>0&&!c[c.length-1].voided&&c[c.length-1].ticket.kind!=="lastRoll"||(r+=5)}i.trinkets.includes("chain")&&t===2&&(r+=6);let l=0;return n.ticket.kind==="skim"&&(l+=4),n.ticket.kind==="hotroll"&&e&&(l+=3),{value:r,targetDrop:l}}function Fo(i){const t=un(i);if(!t||t.done||t.voided||t.safe!=="revealed"||t.risky==="revealed"||!An[t.ticket.kind].risky)return null;const n=ss(t.ticket),s=fp(i),a=s?0:Math.round(100/n),r=100-a,o=Go(i),l=To(i,i.current,!1),c=To(i,i.current,!0),d=o+l.value,h=i.roundInfo.target-l.targetDrop,u=o+c.value,p=i.roundInfo.target-c.targetDrop,v=Math.max(0,h+1-d),x=u-d+(h-p),m=i.played.length>=bs(i);return{tense:!s&&d<=h&&u>p&&(v<=10||m),shortBy:v,winPct:r,voidPct:a,outOf:n,protectedBy:s,riskyGain:x,target:h}}function pp(i,t){const e=un(i);if(!e)return null;if(t==="safe")return e.safe!=="committed"?null:(e.safe="revealed",e.ticket.kind==="lastRoll"?(i.roundInfo.target=0,i.lastRollPlayed=!0,i.endingOutcome="void",e.note="The Collector's ticket is voided. The debt is broken.",{square:"safe",voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!0,ashtrayTriggered:!1}):{square:"safe",voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!1,ashtrayTriggered:!1});if(e.risky!=="committed")return null;e.risky="revealed";const n=ss(e.ticket);let s=Math.floor(Oi(i)*n)===0;if(s&&i.trinkets.includes("penny")&&!i.pennyUsedThisRound&&(s=!1,e.riskyBlocked=!0),i.pennyUsedThisRound=!0,s){const l=i.played.findIndex((c,d)=>d<i.current&&c.ticket.kind==="fuse"&&!c.voided&&!c.fuseUsed);l>=0&&(i.played[l].fuseUsed=!0,s=!1,e.riskyBlocked=!0,e.note="Spare Fuse blocked the Void.")}let a=!1,r=0,o=!1;if(e.marked&&(a=!0,i.markedTicketUid=null),s){if(e.riskyVoid=!0,e.voided=!0,i.trinkets.includes("ashtray")){o=!0;const l=Math.min(3,i.unpaidPenalty);i.unpaidPenalty-=l,i.wallet+=3-l}if(e.marked){const l=Math.min(i.wallet,Na),c=Na-l;i.wallet-=l,i.unpaidPenalty+=c,r=Na,c===0?e.note="Red Mark Void! Ticket wiped and −$"+Na+" from wallet. Something clicked on the left wall.":l===0?e.note="Red Mark Void! Ticket wiped. −$"+c+" owed from next cash earned. Something clicked on the left wall.":e.note="Red Mark Void! −$"+l+" taken, −$"+c+" owed from next cash earned. Something clicked on the left wall."}else o&&(e.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")}else e.marked&&(e.note=e.riskyBlocked?"Void blocked! Double marked bonus paid and breaker lock opened.":"Marked scratch! Double bonus paid and breaker lock opened.");return{square:"risky",voided:s,blocked:e.riskyBlocked,markedLockOpened:a,markedPenalty:r,lastRollTriggered:!1,ashtrayTriggered:o}}function ga(i){const t=un(i);return i.phase!=="scratching"||!t||up(i)?!1:t.safe==="revealed"}function Bo(i){if(!ga(i))return!1;const t=i.current,e=i.played[t];if(e.done=!0,e.ticket.kind==="lastRoll")return e.value=0,i.current=-1,i.roundsWon++,i.nightsCleared=is,i.endingOutcome="void",i.phase="won",!0;if(e.voided){const n=[];let s=0;i.trinkets.includes("ashtray")?(s+=5,n.push("ASHTRAY +$5"),e.note||(e.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")):e.note||(e.note="Void. This ticket is worth $0 and its power is lost."),i.trinkets.includes("chain")&&t===2&&(s+=6,n.push("CHAIN KEY +$6")),e.value=s,n.length&&(e.comboTag=n.join(" · "))}else{const n=i.trinkets.includes("quarter"),s=e.risky==="revealed"?as(e.ticket,e.marked,n):0;let a=e.safeValue+s;const r=[];let o=0;for(let l=0;l<t;l++)i.played[l].ticket.kind==="tab"&&!i.played[l].voided&&(o+=3);if(o>0&&(a+=o,r.push("TAB +$"+o)),e.ticket.kind==="overtime"){let l=0;for(let c=0;c<t;c++)i.played[c].done&&!i.played[c].voided&&l++;l>0&&(a+=l*4,r.push("OVERTIME +$"+l*4))}if(e.ticket.kind==="carbon"&&t>0){const l=i.played[t-1];l.done&&!l.voided&&l.value>0&&(a+=l.value,e.copiedFrom=l.value,r.push("ADDED +$"+l.value))}if(t===0&&i.roundInfo.move==="tax"&&(a=Math.floor(a/2),e.halved=!0),t>0){const l=i.played[t-1];l.ticket.kind==="pump"&&!l.voided&&(a*=2,e.doubled=!0)}i.trinkets.includes("chain")&&t===2&&(a+=6,r.push("CHAIN KEY +$6")),e.value=a,r.length&&(e.comboTag=r.join(" · ")),e.ticket.kind==="skim"&&(i.roundInfo.target-=4),e.ticket.kind==="hotroll"&&e.risky==="revealed"&&(i.roundInfo.target-=3,e.comboTag=(e.comboTag?e.comboTag+" · ":"")+"HIS NUMBER -$3")}return i.current=-1,i.phase="roundStart",!0}function Sd(i){if(!i.trinkets.includes("ink"))return-1;let t=-1;for(let n=0;n<i.played.length;n++)i.played[n].done&&(t=n);if(t<0)return-1;const e=i.played[t];return!e.voided&&e.ticket.kind!=="lastRoll"?t:-1}function Md(i){return Sd(i)>=0?5:0}function Go(i){return i.played.reduce((t,e)=>t+(e.done?e.value:0),0)+Md(i)}function yd(i){if(i.phase!=="roundStart"&&i.phase!=="scratching"||i.pendingCheatChoice)return!1;if(i.current===-1)return!0;const t=un(i);return!!t&&t.ticket.kind!=="lastRoll"&&ga(i)}function mp(i){if(!yd(i)||i.current>=0&&!Bo(i))return!1;const t=Md(i);if(t>0){const l=i.played.filter(d=>d.done),c=l[l.length-1];c&&(c.value+=t,c.comboTag=(c.comboTag?c.comboTag+" · ":"")+"DOUBLE INK +$5")}const e=i.played.reduce((l,c)=>l+(c.done?c.value:0),0),n=i.roundInfo.target,s=e>n,a=s&&e-n>=bo;a&&(i.bigCombosThisRun=(i.bigCombosThisRun||0)+1);let r=0,o=0;if(s){i.roundsWon++,r=i.roundInfo.prize,i.trinkets.includes("purse")&&e-n>=Kf&&(o=$f);const l=r+o,c=Math.min(l,i.unpaidPenalty);i.unpaidPenalty-=c,i.wallet+=l-c,i.lastRound={won:s,total:e,target:n,paid:r,bonus:o,tabDeducted:c,bigCombo:a}}else i.lastRound={won:s,total:e,target:n,paid:r,bonus:o,tabDeducted:0,bigCombo:!1};for(const l of i.played)l.ticket.kind!=="lastRoll"&&i.discard.push(l.ticket);return i.played=[],i.phase="roundResult",!0}function bd(i){return(i.phase==="roundStart"||i.phase==="scratching")&&!i.roundInfo.called&&!i.pendingCheatChoice}function gp(i,t=!1){if(!bd(i))return null;const e=i.roundInfo;if(e.called=!0,e.cheated&&!e.cheatRemoved){e.cheatRemoved=!0;const n=i.trinkets.includes("bell")?2:0;if(e.target-=Io+n,e.callResult="caught",t)i.pendingCheatChoice=!0;else{const s=Za(i),a=Math.min(s,i.unpaidPenalty);i.unpaidPenalty-=a,i.wallet+=s-a}}else{const n=ko(i),s=Math.min(i.wallet,n),a=n-s;i.wallet-=s,i.unpaidPenalty+=a,e.callResult="wrong"}return e.callResult}function Gc(i,t){if(!i.pendingCheatChoice)return!1;if(i.pendingCheatChoice=!1,t==="cash"){const e=Za(i),n=Math.min(e,i.unpaidPenalty);i.unpaidPenalty-=n,i.wallet+=e-n}return!0}function vp(i,t){if(i.phase!=="roundResult")return"round";if(i.round<Ka)return i.round++,op(i,t),"round";const e=ea(i.night);return i.wallet<e?(i.endingOutcome="dawn",i.phase="lost","lost"):(i.wallet-=e,i.nightsCleared++,i.lastNight={paid:e,carried:i.wallet},i.night>=is?(i.endingOutcome=i.lastRollPlayed?"void":"paid",i.phase="won","won"):(i.phase="nightClear","nightClear"))}function xp(i,t){const e=ma(i,"fair")?2:0,n=[];for(const s of tp){if(i.trinkets.includes(s))continue;const a=ep[s];n.push({id:s,kind:"trinket",trinket:s,name:a.name,desc:a.desc,price:Math.max(1,a.price-e),sold:!1})}if(n.push({id:"up_safe",kind:"upgrade",upgrade:"safe",name:"Bigger Print",desc:"+$2 to the safe value of one ticket you pick.",price:Math.max(1,Bc.safe-e),sold:!1}),n.push({id:"up_void",kind:"upgrade",upgrade:"void",name:"Clean Roll",desc:"Lowers the Void chance on one ticket's risky square to 1 in 5.",price:Math.max(1,Bc.void-e),sold:!1}),$a(i,n),t&&t.size>0){const s=n.filter(r=>!t.has(r.id)),a=n.filter(r=>t.has(r.id));return[...s,...a].slice(0,3)}return n.slice(0,3)}function sS(i,t){const e=xp(i);return t&&e.push({id:"clerks_seal",kind:"seal",name:"Clerk's Seal",desc:"Heavy tarnished brass stamp. Does nothing for the duel.",price:qf,sold:!1}),e}function _p(i,t=!1){return i.phase!=="nightClear"?!1:(i.shop=sS(i,t),i.pendingUpgrade=-1,i.rerollsUsedThisShop=0,i.phase="shop",!0)}function Td(i){return i.phase==="shop"&&i.pendingUpgrade===-1&&i.wallet>=Do}function Sp(i){if(!Td(i))return!1;i.wallet-=Do,i.boughtAnythingInShop=!0,i.rerollsUsedThisShop=(i.rerollsUsedThisShop||0)+1;const t=i.shop.find(s=>s.kind==="seal"),e=new Set(i.shop.filter(s=>s.kind!=="seal").map(s=>s.id)),n=xp(i,e);return t&&n.push(t),i.shop=n,!0}function zc(i,t,e){if(i.phase!=="shop")return{ok:!1};const n=i.shop[t];if(!n||n.sold||i.wallet<n.price)return{ok:!1};if(n.kind==="seal")return i.wallet-=n.price,n.sold=!0,i.boughtAnythingInShop=!0,{ok:!0,kind:"seal"};if(n.kind==="trinket"&&n.trinket)return i.wallet-=n.price,i.trinkets.push(n.trinket),n.sold=!0,i.boughtAnythingInShop=!0,{ok:!0,kind:"trinket",trinket:n.trinket};if(n.kind==="upgrade"){if(e===void 0)return i.pendingUpgrade=t,{ok:!0,kind:"upgrade"};const s=i.collection.find(a=>a.uid===e);return s?n.upgrade==="void"&&!An[s.kind].risky?{ok:!1}:(i.wallet-=n.price,n.upgrade==="safe"?s.safeBonus=(s.safeBonus||0)+Zf:s.voidUpgrade=!0,n.sold=!0,i.pendingUpgrade=-1,i.boughtAnythingInShop=!0,{ok:!0,kind:"upgrade"}):{ok:!1}}return{ok:!1}}function aS(i){i.pendingUpgrade=-1}function Mp(i,t){return i.phase!=="shop"?!1:(i.pendingUpgrade=-1,i.night++,i.hand=[],i.discard=[],i.deck=i.collection.slice(),$a(i,i.deck),rp(i,t),!0)}function Qa(i){return i.phase==="won"||i.phase==="lost"}function yp(i){return bp(i)}function bp(i){const t=i.roundsWon||0,e=i.nightsCleared||0,n=i.phase==="won"?1:0;return{rounds:t,nights:e,winBonus:n,total:t+e+n}}function wd(i){return!i.roundInfo.cheated||i.roundInfo.cheatRemoved?"none":i.trinkets.includes("mirror")?"obvious":"subtle"}function Ed(i){return JSON.stringify(i)}function Tp(i){if(!i)return null;try{const t=JSON.parse(i);return!t||t.version!==1||!Array.isArray(t.hand)||!Array.isArray(t.collection)?null:(typeof t.unpaidPenalty!="number"&&(t.unpaidPenalty=0),Array.isArray(t.activeUpgrades)||(t.activeUpgrades=[]),typeof t.rerollsUsedThisShop!="number"&&(t.rerollsUsedThisShop=0),typeof t.bigCombosThisRun!="number"&&(t.bigCombosThisRun=0),t)}catch{return null}}const rS=Object.freeze(Object.defineProperty({__proto__:null,BIG_COMBO_MARGIN:bo,CALL_PENALTY:Wf,CALL_PENALTY_CALM:Xf,CALL_REWARD:Vf,CHEAT_AMOUNT:Io,CHEAT_BASE_SPREAD:Gf,CHEAT_CHANCE:Hf,DEBTS:Of,HEAVY_PURSE_BONUS:$f,HEAVY_PURSE_MARGIN:Kf,MARKED_VOID_PENALTY:Na,MAX_PLAYS:Yf,MOVE_TEXT:jf,PRIZES:zf,REGULAR_TICKET_KINDS:eS,REROLL_PRICE:Do,ROUNDS_PER_NIGHT:Ka,SEAL_PRICE:qf,STARTING_DECK:Qf,TARGETS:Ff,TARGET_SPREAD:Bf,TICKETS:An,TOTAL_NIGHTS:is,TRINKETS:ep,TRINKET_IDS:tp,UPGRADE_PRICE:Bc,UPGRADE_SAFE_BONUS:Zf,UPGRADE_VOID_OUT_OF:Jf,afterRound:vp,buyItem:zc,calculateStamps:yp,callIt:gp,callPenaltyFor:ko,callRewardFor:Za,canCall:bd,canFinishTicket:ga,canLockIn:yd,canPlay:lp,canPlayTicket:xd,canRerollShop:Td,canScratchSquare:Oo,canSecondLook:_d,cancelUpgradePick:aS,commitSquare:hp,committedSquare:up,computeStamps:bp,currentTicket:un,debtFor:ea,doubleInkBonus:Md,doubleInkIndex:Sd,ensureLastRollInHand:Uo,ensureMarkedTicket:Ja,finishTicket:Bo,getTenseRiskyInfo:Fo,handSize:ip,hasUpgrade:ma,isMarkedTicket:gd,isRiskyProtected:fp,isRunOver:Qa,leaveShop:Mp,lockIn:mp,maxPlays:bs,money:np,newRun:vd,openShop:_p,parseRun:Tp,playTicket:dp,projectedTicketOutcome:To,rand:Oi,rerollShop:Sp,resolveCheatChoice:Gc,revealSquare:pp,riskyBonusFor:as,riskyOutOf:ss,riskyText:sp,safeRangeText:No,secondLookSwap:cp,serializeRun:Ed,tellLevel:wd,yourTotal:Go},Symbol.toStringTag,{value:"Module"})),Ad="void_ticket_duel_meta_v1",zo=[{id:"pocket",name:"Pocket Change",cost:4,desc:"Start each run with $3."},{id:"steady",name:"Steady Hand",cost:6,desc:"First ticket each night gets +$1 on its safe square. Not the marked ticket."},{id:"second",name:"Second Look",cost:6,desc:"Once per night, swap one ticket in hand for the next in the deck."},{id:"fair",name:"Fair Price",cost:8,desc:"Trinkets and ticket upgrades cost $2 less. Not the Clerk's Seal."},{id:"calm",name:"Calm Call",cost:5,desc:"A wrong cheat call costs $3 instead of $5."}],wp=Object.fromEntries(zo.map(i=>[i.id,i])),Ho=["window","shelf","door"];function Ua(){return{version:1,part:1,jacketRead:!1,markedScratched:!1,breakerFlipped:!1,receiptInDrawer:!1,receiptTaken:!1,receiptPinned:!1,oldTicketsScratched:{window:!1,shelf:!1,door:!1},safeDigits:{window:4,shelf:7,door:2},safeUnlocked:!1,terminalPattern:[!0,!1,!0],sealOwned:!1,lastRollUnlocked:!1,standDotPending:!1,cheatTipSeen:!1,stamps:0,upgrades:[],endings:[],trinketsOwned:[],wonNoShop:!1}}function Rd(){try{const i=localStorage.getItem(Ad);if(!i)return Ua();const t=JSON.parse(i);if(!t||t.version!==1)return Ua();const e=Ua();return{...e,...t,oldTicketsScratched:{...e.oldTicketsScratched,...t.oldTicketsScratched??{}},safeDigits:{...e.safeDigits,...t.safeDigits??{}},terminalPattern:Array.isArray(t.terminalPattern)&&t.terminalPattern.length===3?[!!t.terminalPattern[0],!!t.terminalPattern[1],!!t.terminalPattern[2]]:e.terminalPattern,upgrades:Array.isArray(t.upgrades)?t.upgrades:[],endings:Array.isArray(t.endings)?t.endings:[],trinketsOwned:Array.isArray(t.trinketsOwned)?t.trinketsOwned:[]}}catch{return Ua()}}function wn(i){try{localStorage.setItem(Ad,JSON.stringify(i))}catch{}}function na(i){return i.oldTicketsScratched.window&&i.oldTicketsScratched.shelf&&i.oldTicketsScratched.door}function Ep(i){return Ho.map(t=>String(i.safeDigits[t])).join("")}function Hc(i){return i.map(t=>t?"UP":"DOWN").join(" · ")}function Ap(i,t){const e=wp[t];return!e||i.upgrades.includes(t)||i.stamps<e.cost?!1:(i.stamps-=e.cost,i.upgrades.push(t),!0)}function Rp(i,t){i.trinketsOwned.includes(t)||i.trinketsOwned.push(t)}function Vc(i,t){i.endings.includes(t)||i.endings.push(t)}function oS(i,t){return i.part===1?i.jacketRead?i.markedScratched?i.breakerFlipped?null:"breaker":null:"jacket":i.part===2?t==="receipt_board"||!i.receiptInDrawer&&!i.receiptTaken&&!i.receiptPinned?null:i.receiptInDrawer?"drawer":i.receiptTaken&&!i.receiptPinned?"receipt_board":na(i)?i.safeUnlocked?null:"safe":i.oldTicketsScratched.window?i.oldTicketsScratched.shelf?"ticket_door":"ticket_shelf":"ticket_window":i.part===3?t==="terminal"||!i.sealOwned||i.lastRollUnlocked?null:"terminal":null}function lS(i,t,e){if(i==="jacket")return t.markedScratched?t.breakerFlipped?"Power is back on the right wall.":"Flip the breaker on the left wall.":"Look for my red mark on a ticket at the counter.";if(i==="breaker")return t.jacketRead?t.markedScratched?t.breakerFlipped?e==="receipt_board"?"He locked the board. Wait until next shift.":"Catch him cheating at the counter and take his receipt.":"Throw the main handle to light the right wall.":"Scratch my red-marked ticket at the counter first.":"Check the jacket on the stool first.";if(i==="drawer")return t.receiptInDrawer?"Take his torn receipt and pin it to the receipt board.":t.part===2&&!t.receiptTaken&&!t.receiptPinned?"Catch him cheating at the counter to make him slide his receipt.":"Empty steel tray.";if(i==="receipt_board")return e==="receipt_board"?"Shut down by The Collector until your next run.":t.breakerFlipped?t.receiptTaken&&!t.receiptPinned?"Pin the torn receipt here.":t.receiptPinned?na(t)?t.safeUnlocked?"Order matched: window, shelf, door.":"Enter window, shelf, door on the safe keypad.":"Scratch the three old tickets: window, shelf, door.":"Catch him cheating at the counter and take his receipt.":"Too dark to read. Cut the lock on the breaker first.";if(i==="ticket_window"||i==="ticket_shelf"||i==="ticket_door"){const n=i.replace("ticket_","");return t.receiptPinned?t.oldTicketsScratched[n]?na(t)?t.safeUnlocked?"Digit logged: "+t.safeDigits[n]+".":"Enter window, shelf, door on the safe keypad.":"Scratch the remaining old ticket: "+Ho.filter(a=>!t.oldTicketsScratched[a]).join(", ")+".":"Rub off the foil to reveal the hidden digit.":"Pin his torn receipt to the right-wall board first."}return i==="safe"?t.receiptPinned?na(t)?t.safeUnlocked?e==="terminal"?"He locked the terminal. Buy the Clerk's Seal next shift.":t.sealOwned?t.lastRollUnlocked?"Ledger pattern: "+Hc(t.terminalPattern)+".":"Take the seal to the lottery terminal on the right wall.":"Buy the Clerk's Seal in the shop ($10).":"Enter window, shelf, door on the keypad.":"Scratch all three old tickets first.":"Find the ticket order on the receipt board first.":i==="terminal"?e==="terminal"?"Shut down by The Collector until your next run.":t.safeUnlocked?t.sealOwned?t.lastRollUnlocked?"Last Roll printed. Play it on Night 3, Round 3.":"Match the ledger switches ("+Hc(t.terminalPattern)+") to print Last Roll.":"Needs the Clerk's Seal from the shop ($10).":"Locked. Find the switch pattern in the drop safe.":i==="shift_log"?"Spend stamps on permanent upgrades, or check your progress.":i==="door"?t.lastRollUnlocked?"Play Last Roll on Night 3, Round 3 to break the debt.":"Bolted shut. Paying him won't unlock it.":""}function Cp(i){const e=[...[["Read the clerk's jacket note",i.jacketRead],["Scratch the red-marked ticket",i.markedScratched],["Flip the left-wall breaker",i.breakerFlipped],["Take the torn receipt",i.receiptTaken||i.receiptPinned],["Pin the receipt to the board",i.receiptPinned],["Scratch all three old tickets",na(i)],["Unlock the drop safe",i.safeUnlocked],["Acquire the Clerk's Seal",i.sealOwned],["Print Last Roll on the terminal",i.lastRollUnlocked]].map(([s,a])=>({group:"PUZZLE",label:a?s:"???",done:a})),{group:"ENDINGS",label:"Paid in Full (normal win)",done:i.endings.includes("paid")},{group:"ENDINGS",label:"Void the Debt (real ending)",done:i.endings.includes("void")},{group:"ENDINGS",label:"Dawn Never Comes (loss)",done:i.endings.includes("dawn")},{group:"TRINKETS",label:"Lucky Penny",done:i.trinketsOwned.includes("penny")},{group:"TRINKETS",label:"Cracked Mirror",done:i.trinketsOwned.includes("mirror")},{group:"TRINKETS",label:"Heavy Purse",done:i.trinketsOwned.includes("purse")},{group:"TRINKETS",label:"Spare Roll",done:i.trinketsOwned.includes("roll")},{group:"TRINKETS",label:"Void Ashtray",done:i.trinketsOwned.includes("ashtray")},{group:"TRINKETS",label:"Weighted Quarter",done:i.trinketsOwned.includes("quarter")},{group:"TRINKETS",label:"Scratched Loupe",done:i.trinketsOwned.includes("loupe")},{group:"TRINKETS",label:"Double Ink",done:i.trinketsOwned.includes("ink")},{group:"TRINKETS",label:"Chain Key",done:i.trinketsOwned.includes("chain")},{group:"TRINKETS",label:"Counter Bell",done:i.trinketsOwned.includes("bell")},...zo.map(s=>({group:"UPGRADES",label:s.name,done:i.upgrades.includes(s.id)})),{group:"CHALLENGE",label:"Win a run without buying anything",done:i.wonNoShop}],n=e.filter(s=>s.done).length;return{items:e,done:n,total:e.length}}const cS=Object.freeze(Object.defineProperty({__proto__:null,META_KEY:Ad,SAFE_ORDER:Ho,UPGRADES:zo,UPGRADE_BY_ID:wp,allOldTicketsScratched:na,buildChecklist:Cp,buyPermanentUpgrade:Ap,clerkHintForObject:lS,defaultMeta:Ua,getNextPuzzleMarker:oS,loadMeta:Rd,patternText:Hc,recordEnding:Vc,recordTrinket:Rp,safeCodeString:Ep,saveMeta:wn},Symbol.toStringTag,{value:"Module"})),Pp={coffee:{bg:"#a08a62",ink:"#3a2414",band:"#5e2a18",badge:"WIN UP TO $12"},night:{bg:"#7c8290",ink:"#1a1e2c",band:"#232a44",badge:"WIN $6"},pump:{bg:"#a27c66",ink:"#3e1810",band:"#6e221a",badge:"DOUBLE NEXT"},fuse:{bg:"#a3965e",ink:"#2e2a14",band:"#3a3830",badge:"BLOCK A VOID"},skim:{bg:"#7e9078",ink:"#16281c",band:"#1e4630",badge:"HIS NUMBER -$4"},carbon:{bg:"#a89a7c",ink:"#221e18",band:"#343b46",badge:"COPY LAST"},overtime:{bg:"#9c8258",ink:"#2e1e0e",band:"#5a3c16",badge:"+$4 PER PRIOR"},backroom:{bg:"#8d6d68",ink:"#2c1212",band:"#621b1b",badge:"1 IN 2 · +$8"},tab:{bg:"#9a9178",ink:"#282214",band:"#483c24",badge:"NEXT TICKETS +$3"},hotroll:{bg:"#a87e52",ink:"#34160a",band:"#7a2c12",badge:"+$9 & -$3 HIS"},lastRoll:{bg:"#18171c",ink:"#e8d6a6",band:"#7c1c16",badge:"VOID THE DEBT"}};function Cd(i){const t=(i*73856093^369609)>>>0;return String(1e5+t%9e5)}function Lp(i){return'<img class="tart ticket-img" src="./art/tickets/'+i+'.png" alt="" decoding="async" />'}function Du(i){return i==="seal"||i.kind==="seal"||i.id==="seal"?'<img class="shop-obj-img" src="./art/trinkets/seal.png" alt="" decoding="async" />':i.kind==="trinket"&&i.trinket?hS(i.trinket):'<img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" />'}function dS(){return'<img class="shop-obj-img" src="./art/trinkets/reroll.png" alt="" decoding="async" />'}function hS(i){return'<img class="shop-obj-img" src="./art/trinkets/'+i+'.png" alt="" decoding="async" />'}const Wc="void_ticket_duel_run_v1",Ip="void_ticket_duel_settings_v1",uS="Beat my number with your tickets. Lock in when you're done.",Gt=new $_;let J=null,Ke=null,lo=null,dt=Rd(),N=vd(),Zn=!0,Be=!1,we=null,oi=0,Un=!1,ia=!1,Jr="upgrades",Ji="",Zs="",Yi=[!1,!1,!1],Js="",In=null,Li=null,gs=null,Yl=0,sa=!1,ku=0,Ga=0;function Vo(){Ga&&(window.clearTimeout(Ga),Ga=0)}function Kl(i,t){Vo(),Ga=window.setTimeout(()=>{Ga=0;const e=un(N);e&&e.ticket.uid===t&&ga(N)&&Ld()},i)}let wo=null,co=null,Qr=0,jr=0,Nu=0,Uu=0;const Ou=[i=>"Nice try, clerk. My ink's dry. That'll be $"+i+".",i=>"Seeing smudges where there aren't any? Pay up — $"+i+".",i=>"Clean print. Sloppy eyes. Hand over $"+i+".",i=>"You're jumpy tonight, clerk. That guess costs $"+i+"."],Ii={sound:!0},gt=i=>document.getElementById(i),ee=np,le=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function fS(){try{const i=localStorage.getItem(Ip);i&&Object.assign(Ii,JSON.parse(i))}catch{}Gt.setMuted(!Ii.sound)}function pS(){try{localStorage.setItem(Ip,JSON.stringify(Ii))}catch{}}function Dp(){try{const i=Tp(localStorage.getItem(Wc));return i&&!Qa(i)?i:null}catch{return null}}function Jn(){try{Qa(N)?localStorage.removeItem(Wc):localStorage.setItem(Wc,Ed(N))}catch{}}function Ln(){wn(dt),Jn()}function da(){return dt.part===1&&dt.jacketRead&&!dt.markedScratched}function Pd(){return dt.part===2&&!dt.receiptInDrawer&&!dt.receiptTaken&&!dt.receiptPinned&&N.shutdownTarget!=="receipt_board"}function mS(){return dt.part===3&&!dt.sealOwned&&N.shutdownTarget!=="terminal"}function Tn(i,t,e){gs={title:i,sub:t,tone:e},Yl&&window.clearTimeout(Yl),Xc(),Yl=window.setTimeout(()=>{gs=null,Xc()},3200)}function Xc(){const i=gt("punch-banner");if(i){if(document.body.classList.toggle("has-punch",!!gs),!gs){i.hidden=!0;return}i.hidden=!1,i.className="punch-banner tone-"+gs.tone,i.innerHTML='<div class="pb-title">'+le(gs.title)+'</div><div class="pb-sub">'+le(gs.sub)+"</div>"}}function En(){if(!J)return;const i={};for(const e of Ho)dt.oldTicketsScratched[e]&&(i[e]=String(dt.safeDigits[e]));const t={breakerOn:dt.breakerFlipped,rightLampOn:dt.breakerFlipped,receiptInDrawer:dt.receiptInDrawer,receiptPinned:dt.receiptPinned,safeUnlocked:dt.safeUnlocked,terminalSwitches:dt.lastRollUnlocked?dt.terminalPattern:Yi,terminalDark:N.endingOutcome==="void",doorUnlocked:N.endingOutcome==="void",scratchedTickets:i,activeMarker:null};J.setRoomState(t)}function qc(){if(!Qa(N)||N.stampsPaid)return;Li=N.phase==="lost"?"dawn":N.endingOutcome==="void"?"void":"paid";const i=yp(N);if(dt.stamps+=i.total,N.stampsPaid=!0,N.lastStampBreakdown=i,N.phase==="lost")N.endingOutcome="dawn",Vc(dt,"dawn");else if(N.phase==="won"){const t=N.endingOutcome==="void"?"void":"paid";N.endingOutcome=t,Vc(dt,t),N.boughtAnythingInShop||(dt.wonNoShop=!0)}Ln(),En()}let mi="",Yc=!0,Eo="";function Ze(i,t=!0){mi=i,Yc=t,Eo=N.phase;const e=gt("intercom-text");if(e){if(gt("intercom").hidden=!mi,e.innerHTML="",t){const n=document.createElement("b");n.textContent=yo+": ",e.appendChild(n)}e.appendChild(document.createTextNode(t?'"'+i+'"':i)),t&&i&&Ii.sound&&(Gt.playRadioSquelch(),J==null||J.pulseIntercom())}}function vs(){mi="",Eo="";const i=gt("intercom");i&&(i.hidden=!0)}function gS(){const i=N.phase;if(i==="shop"||i==="nightClear"||i==="lost"||i==="won"||i==="roundResult")Eo!==i&&(mi="");else{const e=n=>n==="scratching"?"roundStart":n;mi&&e(Eo)!==e(i)&&(mi="")}const t=gt("intercom-text");if(gt("intercom").hidden=!mi,t.innerHTML="",!!mi){if(Yc){const e=document.createElement("b");e.textContent=yo+": ",t.appendChild(e)}t.appendChild(document.createTextNode(Yc?'"'+mi+'"':mi))}}function vS(){Ke=new Lu({surface:gt("stage"),ticketKey:()=>{const i=un(N);return N.night+":"+N.round+":"+N.played.length+":"+(i?i.ticket.uid:-1)},canScratch:i=>!Zn&&!Be&&!sa&&Oo(N,i),commit:i=>{const t=hp(N,i);return t&&Jn(),t},finish:i=>{const t=i,e=t==="risky"?Fo(N):null,n=s=>{sa=!1;const a=pp(N,t);if(!a){Ee();return}const r=un(N);if(a.lastRollTriggered){Gt.playThunder(),Gt.playVoidBust(),J==null||J.punchCamera(),Tn("LAST ROLL","The Collector's ticket is voided. The debt is broken.","void"),Ze("What did you just print?",!0),Ln(),Ee(),r&&Kl(1500,r.ticket.uid);return}if(a.markedLockOpened){co=r?r.ticket.uid:null,dt.markedScratched=!0,wn(dt),En(),Gt.playSafeClunk(),a.voided?(wo=r?r.ticket.uid:null,s?Gt.playTenseVoidSnap():Gt.playVoidBust(),J==null||J.punchCamera(),Tn("SOMETHING CLICKED","Marked Void! -$5 wallet. Something clicked inside the booth.","red"),Ze("Marked Void. -$5 from your wallet. Something clicked inside the booth.",!1)):(Gt.playRelicSpark(),s?Gt.playTenseWinPayoff():Gt.playReveal(1,"jackpot"),Tn("SOMETHING CLICKED","Double marked bonus! Something clicked inside the booth.","gold"),Ze("Double marked bonus. Something clicked inside the booth.",!1)),Ln(),Ee(),t==="risky"&&r&&Kl(a.voided?1150:950,r.ticket.uid);return}if(a.voided)wo=r?r.ticket.uid:null,s?(Gt.setTenseDrop(!1),Gt.playTenseVoidSnap(),J==null||J.punchCamera(),Tn("VOID BLACKOUT",a.ashtrayTriggered?"Ticket blacked out! Void Ashtray salvages +$5 total & +$3 cash.":"Ticket blacked out. Worth $0.","void"),Ze(a.ashtrayTriggered?"Blacked out — but that ashtray still pays you.":"Blacked out. Better luck next roll.",!0)):(Gt.playVoidBust(),J==null||J.punchCamera(),Ze(a.ashtrayTriggered?"Void — Void Ashtray pays +$5 to your total and +$3 cash.":"Void. That ticket is worth nothing.",!1));else if(s&&t==="risky"){Gt.setTenseDrop(!1),Gt.playTenseWinPayoff(),J==null||J.punchCamera();const o=r?as(r.ticket,r.marked,N.trinkets.includes("quarter")):0;Tn("CLUTCH HIT! +$"+o,"Risky square lands — you beat his number!","gold"),Ze("...Lucky scratch.",!0)}else Gt.playReveal(1,"cash"),a.blocked&&(r!=null&&r.note)?Ze(r.note,!1):a.blocked&&Ze("Lucky Penny kept that scratch safe.",!1);if(r&&r.safe==="revealed"&&!An[r.ticket.kind].risky&&r.ticket.kind!=="lastRoll"){Ld();return}if(Ln(),Ee(),t==="risky"&&r&&r.ticket.kind!=="lastRoll"){const o=a.voided?s?1150:850:s?950:450;Kl(o,r.ticket.uid)}};if(t==="risky"&&(e!=null&&e.tense)){sa=!0,Gt.setTenseDrop(!0),J==null||J.setCollectorLean(!0),Ee(),window.clearTimeout(ku),ku=window.setTimeout(()=>n(!0),1200);return}n(!1)},onScrape:i=>Gt.updateScrape(i),onScrapeEnd:()=>Gt.stopScrape()}),lo=new Lu({surface:gt("stand-action"),ticketKey:()=>"old:"+(we?we.id:"none"),canScratch:i=>Be&&dt.receiptPinned&&i.startsWith("old_")&&!dt.oldTicketsScratched[i.replace("old_","")],commit:()=>!0,finish:i=>{const t=i.replace("old_","");!dt.receiptPinned||dt.oldTicketsScratched[t]||(dt.oldTicketsScratched[t]=!0,wn(dt),Gt.playReveal(1,"symbol"),En(),Tn("DIGIT REVEALED: "+dt.safeDigits[t],"Old ticket ("+t.toUpperCase()+") scratched.","gold"),on())},onScrape:i=>Gt.updateScrape(i),onScrapeEnd:()=>Gt.stopScrape()})}function Ld(){Vo();const i=un(N),t=!!(i!=null&&i.voided),e=(i==null?void 0:i.ticket.kind)==="lastRoll";if(Bo(N),e){vs(),Gt.playDeadbolt(),Gt.playRadioSquelch(),J==null||J.punchCamera(),qc(),Ln(),Ee();return}const n=co!==null&&!!i&&co===i.ticket.uid;if(co=null,t&&!n&&vs(),wo=null,!t&&N.played.length){const s=N.played[N.played.length-1],a=Go(N),r=a-N.roundInfo.target;if(s.ticket.kind==="skim"?Ze("Skim. My number drops by $4.",!1):s.ticket.kind==="hotroll"&&s.risky==="revealed"?Ze("Hot Roll hits! His number drops by $3.",!1):s.ticket.kind==="carbon"&&s.copiedFrom&&Ze("Carbon Copy! Added +$"+s.copiedFrom+" from your last ticket.",!1),!n&&(r>=bo||s.value>=18)){Gt.playCashOut(!0),J==null||J.punchCamera();const o=gt("stat-you");o==null||o.classList.remove("combo-surge"),o==null||o.offsetWidth,o==null||o.classList.add("combo-surge"),window.clearTimeout(Nu),Nu=window.setTimeout(()=>{var l;return(l=gt("stat-you"))==null?void 0:l.classList.remove("combo-surge")},1400),r>=bo?Tn("BIG COMBO! +"+ee(s.value),"Total "+ee(a)+" blows past "+ee(N.roundInfo.target)+" by +"+ee(r)+"!","gold"):Tn("BIG HIT! +"+ee(s.value),r>0?"Total "+ee(a)+" beats "+ee(N.roundInfo.target)+" by +"+ee(r)+".":"Massive +"+ee(s.value)+" ticket!","gold")}}Ln(),Ee()}function kp(i){const t=[];return i.safeBonus&&t.push("+"+i.safeBonus+" SAFE"),i.voidUpgrade&&t.push("LOWER VOID"),t.join(" · ")}function xS(){gt("stat-night").textContent="NIGHT "+N.night+"/"+is,gt("stat-round").textContent="ROUND "+N.round;const i=N.phase==="scratching"?un(N):null,t=i&&i.safe==="revealed"&&!i.voided&&i.ticket.kind!=="lastRoll"?To(N,N.current,!1).value:0,e=N.phase==="roundResult"&&N.lastRound?N.lastRound.total:Go(N)+t,n=gt("stat-you");if(e>Qr&&(N.phase==="roundStart"||N.phase==="scratching")){const a=Qr,r=e-a,o=Math.min(620,Math.max(240,r*22)),l=performance.now();let c=a,d=0;cancelAnimationFrame(jr);const h=u=>{const p=Math.min(1,(u-l)/o),v=1-Math.pow(1-p,3),x=Math.round(a+r*v);x!==c&&(n.textContent=ee(x),x-c>=Math.max(1,Math.floor(r/8))&&Gt.playCashRoll(d++,r>=16),c=x),p<1?jr=requestAnimationFrame(h):(Qr=e,n.textContent=ee(e))};n.textContent=ee(a),jr=requestAnimationFrame(h)}else cancelAnimationFrame(jr),Qr=e,n.textContent=ee(e);const s=N.phase==="roundResult"&&N.lastRound?N.lastRound.target:N.roundInfo.target;gt("stat-his").textContent="TO BEAT "+ee(s),gt("stat-wallet").textContent=N.unpaidPenalty>0?ee(N.wallet)+" (−$"+N.unpaidPenalty+")":ee(N.wallet),gt("stat-debt").textContent="DEBT "+ee(ea(N.night))}function _S(){const i=N.roundInfo,t=wd(N);let e="rm-ticket";t==="subtle"&&(e+=" wet"),t==="obvious"&&(e+=" wet obvious");const n=i.cheatRemoved;return n&&(e+=" caught"),N.lastRollPlayed&&(e+=" voided-house"),'<div class="'+e+'" id="rm-ticket"><div class="t-edge">'+le(yo)+" · HOUSE TICKET · SERIAL "+Cd(N.night*10+N.round)+'</div><div class="rm-head"><span>'+le(yo)+"'S TICKET</span><span>"+(N.lastRollPlayed?"VOIDED":n?"CHEAT CAUGHT":t==="obvious"?'<span class="tell-flag">WET INK · CHEATING</span>':"BEAT MY NUMBER")+'</span></div><div class="beat"><div class="lbl">BEAT THIS</div><div class="foilbox">'+(t!=="none"?'<span class="wet-ink-smear" aria-hidden="true"></span>':"")+'<div class="big">'+(N.lastRollPlayed?"VOID":ee(i.target))+'</div></div></div><div class="prize"><div class="lbl">YOU WIN</div><div class="foilbox won"><div class="big">'+ee(i.prize)+'</div></div></div><div class="rm-move">'+le(jf[i.move])+"</div></div>"}function SS(i){const t=N.played[i],e=i>=bs(N);if(!t)return'<div class="slot'+(e?" closed":"")+'">'+(e?"NO TICKET":"TICKET "+(i+1))+"</div>";const n=An[t.ticket.kind];if(!t.done)return'<div class="slot filled current'+(t.voided?" voided":"")+'"><span class="sn">'+le(n.name.toUpperCase())+'</span><span class="sx">'+(t.voided?"VOID":"SCRATCHING")+"</span></div>";const s=Sd(N)===i,a=t.value+(s?5:0),r=[t.doubled?"DOUBLED":"",t.halved?"HALVED":"",t.comboTag||"",s?"DOUBLE INK +$5":"",t.ticket.kind==="skim"&&!t.voided?"HIS NUMBER -$4":"",t.ticket.kind==="pump"&&!t.voided?"DOUBLES NEXT":"",t.ticket.kind==="fuse"&&!t.voided?"BLOCKS A VOID":"",t.ticket.kind==="tab"&&!t.voided?"NEXT +$3":""].filter(Boolean).join(" · ");return'<div class="slot filled'+(t.voided?" voided":"")+'"><span class="sn">'+le(n.name.toUpperCase())+'</span><span class="sv">'+(t.voided?"VOID":ee(a))+'</span><span class="sx">'+le(r)+"</span></div>"}function Fu(i,t){const e=t==="safe"?i.safe:i.risky,n=as(i.ticket,i.marked,N.trinkets.includes("quarter"));let s="sq";t==="risky"&&i.marked&&(s+=" marked-sq");let a="";if(e==="revealed")return t==="safe"?i.ticket.kind==="lastRoll"?(s+=" lastroll-face",a='<span class="face"><span class="big">VOID DEBT</span><span class="small">LEDGER WIPED</span></span>'):(s+=" safe-face"+(i.voided?" wiped":""),a='<span class="face"><span class="big">'+ee(i.safeValue)+'</span><span class="small">'+(i.voided?"WIPED OUT":i.steadyApplied?"SAFE +$1":"SAFE")+"</span></span>"):i.riskyVoid?(s+=" void",a='<span class="face"><span class="big">VOID</span><span class="small">'+(i.marked?"−$5 RED MARK":"TICKET LOST")+"</span></span>"):(s+=" bonus"+(i.riskyBlocked?" blocked":""),a='<span class="face"><span class="big">+$'+n+'</span><span class="small">'+(i.marked?"2× RED MARK":i.riskyBlocked?"VOID BLOCKED":"BONUS")+"</span></span>"),'<div class="sq-wrap"><div class="'+s+'">'+a+"</div>"+Bu(i,t)+"</div>";const r=t==="risky"&&i.safe!=="revealed";t==="safe"?a=i.ticket.kind==="lastRoll"?'<span class="face"><span class="big">VOID</span><span class="small">LAST ROLL</span></span>':'<span class="face"><span class="big">'+ee(i.safeValue)+'</span><span class="small">'+(i.steadyApplied?"SAFE +$1":"SAFE")+"</span></span>":a='<span class="face"><span class="big">?</span></span>';const o=Oo(N,t)||e==="committed";return s+=(r?" locked":"")+(e==="committed"?" committed":""),'<div class="sq-wrap"><div class="'+s+'"'+(o||r?' data-scratch="'+t+'"':"")+">"+a+(o||r?'<canvas class="foil-layer" aria-hidden="true"></canvas>':"")+(t==="risky"&&i.marked?'<span class="red-mark-ring" aria-hidden="true"></span>':"")+"</div>"+Bu(i,t)+"</div>"}function Bu(i,t){const e=N.trinkets.includes("quarter");return i.ticket.kind==="lastRoll"?'<div class="sq-label lastroll-lbl"><b>LAST ROLL</b>Voids his ticket &amp; debt</div>':t==="safe"?'<div class="sq-label"><b>SAFE SQUARE</b>'+le(No(i.ticket))+"</div>":i.marked?'<div class="sq-label marked-lbl"><b>RED MARK</b>+$'+as(i.ticket,!0,e)+" (2×) or Void (−$5), 1 in "+ss(i.ticket)+"</div>":'<div class="sq-label"><b>RISKY SQUARE</b>'+le(sp(i.ticket,!1,e))+"</div>"}function MS(i){const t=An[i.ticket.kind],e=Pp[i.ticket.kind],n=!t.risky;let s="";i.ticket.kind==="lastRoll"&&i.safe==="revealed"?s='<div class="ticket-actions"><button type="button" class="btn lastroll-btn" id="done-btn">VOID THE DEBT</button></div>':i.voided?s='<div class="ticket-actions"><button type="button" class="btn alt" id="done-btn">SET IT DOWN</button></div>':ga(N)&&(s='<div class="ticket-actions"><button type="button" class="btn alt" id="done-btn">'+(t.risky&&i.risky==="covered"?"SKIP RISKY SQUARE":"SET IT DOWN")+"</button></div>");const a=Fo(N),r=i.voided&&wo===i.ticket.uid,o=(i.voided?" voided":"")+(r?" ticket-blackout":"")+(i.marked?" marked-ticket":"")+(a!=null&&a.tense?" tense-ticket":"")+(sa?" tense-revealing":""),l=i.voided?i.note||"Void. This ticket is worth $0.":t.power||(i.ticket.kind==="lastRoll"?"Voids his ticket & wipes the entire debt.":"");let c="";if(a!=null&&a.tense){const d=a.protectedBy?"100% SAFE · "+(a.protectedBy==="penny"?"LUCKY PENNY":"SPARE FUSE"):a.winPct+"% HIT  ·  "+a.voidPct+"% VOID (1 IN "+a.outOf+")",h="NEED +$"+a.shortBy+" TO BEAT $"+a.target;c='<div class="tense-odds-banner" id="tense-odds-banner"><div class="to-need">'+le(h)+'</div><div class="to-big">'+le(d)+'</div><div class="to-sub">'+(sa?"HOLD YOUR BREATH...":"SCRATCH FOR +$"+a.riskyGain+" OR WALK AWAY")+"</div></div>"}return'<div class="play-ticket k-'+i.ticket.kind+o+'" id="play-ticket"><div class="t-edge">'+(i.marked?"CLERK'S RED MARK · 2× RISKY BONUS · VOID −$5":i.ticket.kind==="lastRoll"?"TERMINAL #04 · BLACK ROLL · VOID THE DEBT":"VOID TICKET · SCRATCH WITH A COIN · NOT FOR SALE")+'</div><div class="play-head"><span class="t-art">'+Lp(i.ticket.kind)+"</span><strong>"+le(t.name.toUpperCase())+'</strong><span class="t-badge">'+le(i.marked?"RED MARK · 2×":e.badge)+'</span></div><div class="t-sub"><span>TICKET '+N.played.length+" OF "+bs(N)+"</span><span>SERIAL "+Cd(i.ticket.uid)+"</span></div>"+(c||(l?'<div class="power-line">'+le(l)+"</div>":""))+'<div class="squares'+(n?" single":"")+'">'+Fu(i,"safe")+(n?"":Fu(i,"risky"))+"</div>"+(r?'<div class="void-blackout-stamp" aria-hidden="true">VOID</div>':"")+s+"</div>"}function yS(i,t){const e=An[i.kind],n=kp(i),s=Pp[i.kind],a=gd(N,i),r=Un&&i.kind==="lastRoll",o=!xd(N,i)||r,l=as(i,a,N.trinkets.includes("quarter"));return'<button type="button" class="hand-card k-'+i.kind+(a?" marked-card":"")+(Un&&!r?" swap-pick":"")+'" data-hand="'+t+'"'+(o?" disabled":"")+">"+(a?'<span class="marked-stamp">RED MARK</span>':"")+'<span class="h-serial">No. '+Cd(i.uid)+'</span><span class="hn">'+le(e.name.toUpperCase())+'</span><span class="h-mid">'+Lp(i.kind)+'<span class="h-mid-r"><span class="hv">'+le(No(i))+'</span><span class="h-foils'+(e.risky?"":" one")+'"><i class="foil-mini"></i>'+(e.risky?'<i class="foil-mini'+(a?" marked-foil":"")+'"></i>':"")+"</span></span></span>"+(e.risky?a?'<span class="hr marked-hr">+$'+l+" (2×) or Void · −$5 · 1 in "+ss(i)+"</span>":'<span class="hr">+$'+l+" or Void · 1 in "+ss(i)+"</span>":'<span class="hr">'+(i.kind==="lastRoll"?"VOIDS HIS TICKET &amp; DEBT":"NO RISKY SQUARE")+"</span>")+(e.power?'<span class="hp">'+le(e.power)+"</span>":"")+(n?'<span class="hu">'+le(n)+"</span>":"")+'<span class="h-badge">'+le(a?"2× / −$5 VOID":s.badge)+"</span></button>"}function bS(){var s;const i=gt("stage");if(!(N.phase==="roundStart"||N.phase==="scratching")){i.innerHTML="";return}let e=_S();e+='<div class="played-row">'+[0,1,2].map(SS).join("")+"</div>";const n=un(N);n&&(e+=MS(n)),i.innerHTML=e,(s=gt("done-btn"))==null||s.addEventListener("click",()=>Ld()),Ke==null||Ke.paintAll()}function Np(){var u;const i=gt("bottom"),t=N.phase==="roundStart"||N.phase==="scratching";if(i.hidden=!t,!t)return;const e=gt("hand");e.hidden=!1,e.style.gridTemplateColumns="repeat("+Math.max(1,N.hand.length)+", 1fr)",e.innerHTML=N.hand.map(yS).join(""),e.querySelectorAll("[data-hand]").forEach(p=>p.addEventListener("click",()=>{const v=Number(p.dataset.hand);if(Un){cp(N,v)&&(Un=!1,Gt.playSafeClunk(),da()&&Ja(N,!0),Ze("Second Look: swapped for the next ticket in the deck.",!1),Jn(),Ee());return}dp(N,v)&&(Ke==null||Ke.clearMasks(),Gt.playSafeClunk(),Jn(),Ee())}));const n=gt("second-look-row");if(ma(N,"second")){n.hidden=!1;const p=_d(N),v=N.secondLookUsedNight===N.night;n.innerHTML='<button type="button" class="swap-btn'+(Un?" active":"")+'" id="second-look-btn"'+(!p&&!Un?" disabled":"")+">"+(Un?"CANCEL SWAP":v?"SECOND LOOK USED TONIGHT":"SECOND LOOK · SWAP 1 TICKET")+"</button>",(u=gt("second-look-btn"))==null||u.addEventListener("click",()=>{Un=!Un,Np()})}else Un=!1,n.hidden=!0,n.innerHTML="";const s=gt("lock-btn"),a=un(N),r=yd(N);s.disabled=!r;let o="END THE ROUND";!r&&a?o=a.ticket.kind==="lastRoll"?"SCRATCH LAST ROLL":"SCRATCH SAFE FIRST":a&&a.safe==="revealed"&&a.risky==="covered"&&(o="SKIP RISKY & END"),s.innerHTML='<span class="bl">LOCK IN</span><span class="bs">'+o+"</span>";const l=gt("call-btn");l.disabled=!bd(N);const c=ko(N);l.innerHTML=N.roundInfo.called?'<span class="bl">CALLED</span><span class="bs">ONE CALL A ROUND</span>':'<span class="bl">CALL CHEAT</span><span class="bs">+$'+Za(N)+" IF RIGHT<br>−$"+c+" IF WRONG</span>";const d=un(N);let h="";Un?h="Tap a ticket in your hand to swap it.":d?d.safe!=="revealed"?h=d.ticket.kind==="lastRoll"?"Rub Last Roll to void his debt.":"Rub the safe square.":d.voided?h="":An[d.ticket.kind].risky&&d.risky==="covered"&&(h=d.marked?"Rub the red-marked square, or skip it.":"Rub the risky square, or skip it."):N.played.length>=bs(N)?h="No more tickets this round. Press Lock In.":h="Tap a ticket in your hand to play it.",gt("hint").textContent=h,gt("hint").hidden=!h}function Up(i){let t='<div class="upg-header"><span>PERMANENT UPGRADES</span><span class="stamps-pill">STAMPS: '+dt.stamps+"</span></div>";t+='<div class="upg-sub">Bought once, always active. New upgrades take effect next run.</div><div class="upg-list">';for(const e of zo){const n=dt.upgrades.includes(e.id),s=dt.stamps>=e.cost;t+='<div class="upg-row'+(n?" owned":"")+'"><div class="upg-info"><div class="upg-name">'+le(e.name.toUpperCase())+'</div><div class="upg-desc">'+le(e.desc)+'</div></div><button type="button" class="btn upg-buy" data-upg="'+e.id+'"'+(n||!s?" disabled":"")+">"+(n?"OWNED":e.cost+" STAMPS")+"</button></div>"}return t+="</div>",i&&(t+='<button type="button" class="btn alt" id="close-upg-btn">BACK</button>'),t}function TS(){const i=Cp(dt);let t='<div class="upg-header"><span>100% CHECKLIST</span><span class="stamps-pill">'+i.done+" / "+i.total+"</span></div>",e="";t+='<div class="chk-list">';for(const n of i.items)n.group!==e&&(e=n.group,t+='<div class="chk-group">'+e+"</div>"),t+='<div class="chk-row'+(n.done?" done":"")+'"><span class="chk-box">'+(n.done?"✓":"□")+"</span><span>"+le(n.label)+"</span></div>";return t+="</div>",t}function Op(i,t){i.querySelectorAll("[data-upg]").forEach(e=>e.addEventListener("click",()=>{const n=e.dataset.upg;Ap(dt,n)&&(wn(dt),Gt.playCashOut(),t())}))}function $l(){return'<button type="button" class="btn alt stand-up-cta" id="stand-up-btn">STAND UP</button>'}function aa(){var s,a,r,o,l,c,d,h,u,p,v,x,m;const i=gt("panel-overlay"),t=gt("panel"),e=N.phase;if(i.classList.remove("cheat-open"),!Zn&&!Be&&N.pendingCheatChoice){i.hidden=!1,i.classList.add("cheat-open"),t.className="panel grimy-panel cheat-panel";const f=N.night>=is,_=f?"+$5 to your wallet. Final night — no second offer.":"+$5 to your wallet. He cheats again next night.";t.innerHTML='<div class="slip-head">PASS-THROUGH OFFER · NIGHT '+N.night+'</div><div class="cheat-stamp">HE BLINKED</div><h2>CHEAT CAUGHT</h2><p class="panel-lead">You caught '+le(ta)+' padding his ticket. The extra $5 is off his number.</p><p class="panel-quote">"Keep quiet for $5 — or I slide this torn receipt into the tray."</p><div class="choice-stack"><button type="button" class="btn warn choice-btn" id="cheat-cash-btn"><span class="cb-title">TAKE $5</span><span class="cb-sub">'+_+'</span></button><button type="button" class="btn choice-btn" id="cheat-receipt-btn"><span class="cb-title">TAKE THE RECEIPT</span><span class="cb-sub">$0 cash. He slides a torn receipt into the drawer.</span></button></div>',(s=gt("cheat-cash-btn"))==null||s.addEventListener("click",()=>{Gc(N,"cash"),Gt.playCashOut(),Ze(f?"Smart clerk. Here's $5.":"Smart clerk. Here's $5. Same game tomorrow.",!0),Ln(),Ee()}),(a=gt("cheat-receipt-btn"))==null||a.addEventListener("click",()=>{Gc(N,"receipt"),dt.receiptInDrawer=!0,wn(dt),Gt.playSafeClunk(),En(),Tn("RECEIPT IN DRAWER","Stand up after the round and check the pass-through drawer.","gold"),Ze("Suit yourself. It's in the drawer.",!0),Ln(),Ee()});return}if(!Zn&&!Be&&ia){i.hidden=!1,t.className="panel grimy-panel upg-panel",t.innerHTML=Up(!0),Op(t,()=>aa()),(r=gt("close-upg-btn"))==null||r.addEventListener("click",()=>{ia=!1,aa()});return}if(Zn||e==="roundStart"||e==="scratching"){i.hidden=!0,Ao();return}if(Qa(N)&&qc(),Ao(),Li){i.hidden=!0;return}i.hidden=!1,t.className="panel grimy-panel";let n="";if(e==="roundResult"&&N.lastRound){const f=N.lastRound;if(t.classList.add("receipt-panel",f.won?"good":"bad"),n+='<div class="slip-head">REGISTER SLIP · NIGHT '+N.night+" · ROUND "+N.round+"</div>",n+="<h2>"+(f.won?"ROUND WON":"ROUND LOST")+"</h2>",n+="<p>Your total "+ee(f.total)+" against his "+ee(f.target)+".</p>",f.won){const w=f.tabDeducted?" (−$"+f.tabDeducted+" unpaid tab)":"";n+="<p>You win "+ee(f.paid)+(f.bonus?" plus "+ee(f.bonus)+" from Heavy Purse":"")+w+". Wallet: "+ee(N.wallet)+".</p>"}else n+="<p>You needed more than "+ee(f.target)+". You win nothing. Wallet: "+ee(N.wallet)+(N.unpaidPenalty>0?" (−$"+N.unpaidPenalty+" tab)":"")+".</p>";const _=N.round>=Ka;n+='<button type="button" class="btn" id="after-round-btn">'+(_?"END THE NIGHT":"NEXT ROUND")+"</button>",n+=$l()}else if(e==="nightClear")t.classList.add("receipt-panel","good"),n+='<div class="slip-head">NIGHTLY REGISTER · EXIT 44</div>',n+="<h2>NIGHT "+N.night+" CLEARED</h2>",n+="<p>You paid "+le(ta)+"'s "+ee(((o=N.lastNight)==null?void 0:o.paid)??0)+" debt.</p>",n+="<p>Leftover cash carries over. You keep "+ee(N.wallet)+".</p>",n+='<div class="shop-debt">NIGHT '+(N.night+1)+" DEBT: "+ee(ea(N.night+1))+"</div>",n+='<button type="button" class="btn" id="shop-btn">SEE THE SHOP</button>',n+=$l();else if(e==="shop")if(t.classList.add("shop-board"),n+='<div class="board-rivets"><span></span><span>BOOTH COUNTER · PRICE BOARD</span><span></span></div>',n+="<h2>NIGHT SHOP</h2>",n+='<div class="shop-bar"><span class="shop-wallet">WALLET '+ee(N.wallet)+'</span><span class="shop-debt">NIGHT '+(N.night+1)+" DEBT: "+ee(ea(N.night+1))+"</span></div>",N.pendingUpgrade>=0){const f=N.shop[N.pendingUpgrade];n+="<p>Pick a ticket for "+le(f.name)+" ("+ee(f.price)+').</p><div class="pick-list">';for(const _ of N.collection){const w=An[_.kind],S=f.upgrade==="void"&&(!w.risky||_.voidUpgrade),E=kp(_);n+='<button type="button" class="pick-row" data-pick="'+_.uid+'"'+(S?" disabled":"")+"><strong>"+le(w.name)+"</strong><span>"+le(No(_)+(E?" · "+E:""))+"</span></button>"}n+='</div><button type="button" class="btn alt" id="pick-cancel">CANCEL</button>'}else{n+='<div class="shop-counter-grid">';const f=N.shop.map((S,E)=>({it:S,i:E})).filter(({it:S})=>S.kind!=="seal"),_=N.shop.map((S,E)=>({it:S,i:E})).filter(({it:S})=>S.kind==="seal");for(const{it:S,i:E}of f){const b=!S.sold&&N.wallet>=S.price,g=S.kind==="trinket"?"TRINKET":"UPGRADE";n+='<div class="shop-item'+(S.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+Du(S)+'<span class="ikind">'+g+'</span></div><div class="iname">'+le(S.name)+'</div><div class="idesc">'+le(S.desc)+'</div><button type="button" class="btn shop-buy-btn" data-buy="'+E+'"'+(b?"":" disabled")+">"+(S.sold?"SOLD":ee(S.price))+"</button></div>"}const w=Td(N);n+='<div class="shop-item reroll-item"><div class="shop-obj-stage">'+dS()+'<span class="ikind">COUNTER</span></div><div class="iname">Reroll Stock</div><div class="idesc">Deal 3 fresh goods on the counter.</div><button type="button" class="btn shop-buy-btn reroll-btn" id="shop-reroll-btn"'+(w?"":" disabled")+">"+ee(Do)+"</button></div>";for(const{it:S,i:E}of _){const b=!S.sold&&N.wallet>=S.price;n+='<div class="shop-item seal-item'+(S.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+Du(S)+'</div><div class="shop-seal-body"><span class="ikind">ODDITY</span><div class="iname">'+le(S.name)+'</div><div class="idesc">'+le(S.desc)+'</div></div><button type="button" class="btn shop-buy-btn" data-buy="'+E+'"'+(b?"":" disabled")+">"+(S.sold?"SOLD":ee(S.price))+"</button></div>"}n+="</div>",n+='<button type="button" class="btn" id="leave-shop-btn">START NIGHT '+(N.night+1)+"</button>",n+=$l()}else if(e==="lost"){if(t.classList.add("end-panel","receipt-panel","bad"),n+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+N.night+"</div>",n+="<h2>DAWN NEVER COMES</h2>",n+="<p>Your wallet holds "+ee(N.wallet)+", short of the "+ee(ea(N.night))+" debt.</p>",N.partFinishedThisRun>0&&(n+='<div class="booth-changed-note">Something in the booth has changed.</div>'),N.lastStampBreakdown){const f=N.lastStampBreakdown;n+='<div class="stamp-box"><strong>+'+f.total+" STAMPS EARNED</strong><span>"+f.rounds+" rounds won · "+f.nights+" nights cleared · Total: "+dt.stamps+"</span></div>"}n+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+dt.stamps+" STAMPS)</button>",n+='<button type="button" class="btn" id="again-btn">TRY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}else if(e==="won"){t.classList.add("end-panel","receipt-panel","good");const f=N.endingOutcome==="void";if(n+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+N.night+"</div>",n+="<h2>"+(f?"VOID THE DEBT":"PAID IN FULL")+"</h2>",f?n+="<p>Last Roll wiped the ledger. The terminal went dark and the back door unlocked.</p>":n+="<p>You paid "+le(ta)+"'s debt on all "+is+" nights. Cash left: "+ee(N.wallet)+".</p>",f&&dt.standDotPending&&(dt.standDotPending=!1,wn(dt)),N.partFinishedThisRun>0&&!f&&(n+='<div class="booth-changed-note">Something in the booth has changed.</div>'),N.lastStampBreakdown){const _=N.lastStampBreakdown;n+='<div class="stamp-box"><strong>+'+_.total+" STAMPS EARNED</strong><span>"+_.rounds+" rounds · "+_.nights+" nights · +"+_.winBonus+" win · Total: "+dt.stamps+"</span></div>"}n+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+dt.stamps+" STAMPS)</button>",n+='<button type="button" class="btn" id="again-btn">PLAY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}t.innerHTML=n,(l=gt("after-round-btn"))==null||l.addEventListener("click",()=>{vs();const f=vp(N,{assignMarked:da(),lastRollUnlocked:dt.lastRollUnlocked});(f==="lost"||f==="won")&&qc(),Ln(),Ee()}),(c=gt("shop-btn"))==null||c.addEventListener("click",()=>{vs(),_p(N,mS()),Jn(),Ee()}),t.querySelectorAll("[data-buy]").forEach(f=>f.addEventListener("click",()=>{const _=Number(f.dataset.buy);if(N.shop[_].kind==="upgrade"){N.pendingUpgrade=_,Ee();return}const S=zc(N,_);S.ok&&(Gt.playCashOut(),S.kind==="seal"?(dt.sealOwned=!0,wn(dt),En(),Tn("CLERK'S SEAL","Heavy stamped brass. Fits an old lock in the booth.","gold")):S.kind==="trinket"&&S.trinket&&(Rp(dt,S.trinket),wn(dt))),Ln(),Ee()})),t.querySelectorAll("[data-pick]").forEach(f=>f.addEventListener("click",()=>{zc(N,N.pendingUpgrade,Number(f.dataset.pick)).ok&&Gt.playCashOut(),Ln(),Ee()})),(d=gt("pick-cancel"))==null||d.addEventListener("click",()=>{N.pendingUpgrade=-1,Ee()}),(h=gt("shop-reroll-btn"))==null||h.addEventListener("click",()=>{Sp(N)&&(Gt.playRerollCrank(),Ln(),Ee())}),(u=gt("leave-shop-btn"))==null||u.addEventListener("click",()=>{vs(),Mp(N,{forceCheat:Pd(),assignMarked:da(),lastRollUnlocked:dt.lastRollUnlocked}),Ke==null||Ke.clearMasks(),Jn(),Ee()}),(p=gt("end-upg-btn"))==null||p.addEventListener("click",()=>{ia=!0,aa()}),(v=gt("again-btn"))==null||v.addEventListener("click",()=>zp()),(x=gt("menu-btn"))==null||x.addEventListener("click",()=>$c()),(m=gt("stand-up-btn"))==null||m.addEventListener("click",()=>Bp())}function wS(){const i=gt("top"),t=gt("bottom"),e=gt("stage");if(document.body.classList.contains("ps1-play")){e.style.top="",e.style.bottom="";return}const n=i.hidden?0:i.getBoundingClientRect().bottom;e.style.top=n+6+"px";const s=t.hidden?0:window.innerHeight-t.getBoundingClientRect().top;e.style.bottom=s+4+"px"}function Gu(i,t,e,n){N.shutdownTarget=i,dt.standDotPending=!0,Ln(),En(),Gt.playDeadbolt(),Gt.playRadioSquelch(),we=null,J==null||J.setStandingWall("window",!0),J==null||J.punchCamera(),on(),In={title:t,line:e,sub:n},Wo()}function Fp(){In&&(In=null,we=null,J==null||J.focusStandingObject(null),Wo(),on())}function Wo(){const i=gt("shutdown-overlay");if(i){if(!In){i.hidden=!0;return}i.hidden=!1,i.innerHTML='<div class="intercom-unit"><div class="ic-top"><span class="ic-led"></span><span class="ic-label">BOOTH INTERCOM · LIVE</span><span class="ic-grille"><span></span><span></span><span></span></span></div><div class="ic-status">'+le(In.title)+'</div><p class="ic-quote">"'+le(In.line)+'"</p><div class="ic-dismiss">TAP ANYWHERE</div></div>',i.onclick=()=>Fp()}}function Ao(){var a;const i=gt("ending-overlay");if(!i)return;if(document.body.classList.toggle("ending-open",!!(Li&&!Zn)),!Li||Zn){i.hidden=!0,J==null||J.setEndingMode("none");return}i.hidden=!1;const t=Li;J==null||J.setEndingMode(t);let e="",n="",s=[];t==="paid"?(n="PAID IN FULL",s=["You count out the last dollar. The steel drawer slides shut.","Miles down the wet highway, every sign repeats the same number.","EXIT 44 · BOOTH 02. The clock clicks to 3:00 AM. Next shift."],e='<img class="ending-bg-img" src="./ending-paid-highway.jpg" alt="" />'):t==="void"?(n="VOID THE DEBT",s=["Last Roll hits the tray. The ledger wipes and the terminal goes dark.","Outside the rain-streaked glass, nobody is standing there anymore.","Behind you, the steel back door swings open onto a highway leading away."]):(n="DAWN NEVER COMES",s=["Short on the debt. The pass-through drawer bolts from the outside.","The rain never lets up. The clock on the wall never moves past three.","The work jacket on the stool fits you now. Someone knocks at the glass."]),i.className="ending-overlay ending-"+t,i.innerHTML=e+'<div class="ending-vignette"></div><div class="ending-bottom"><h1>'+n+'</h1><div class="ending-lines">'+s.map(r=>"<p>"+r+"</p>").join("")+'</div><button type="button" class="btn worn-continue-btn" id="ending-continue-btn">CONTINUE</button></div>',(a=gt("ending-continue-btn"))==null||a.addEventListener("click",()=>{Li=null,J==null||J.setEndingMode("none"),Ao(),aa()})}function Bp(){if(Zn)return;const i=N.phase;i==="roundStart"||i==="scratching"||N.pendingCheatChoice||(Be=!0,we=null,Ji="",Zs="",Js="",dt.standDotPending&&(dt.standDotPending=!1,wn(dt)),En(),J==null||J.setStandingMode(!0),Ee(),RS())}function Zl(){Be&&(Be=!1,we=null,In=null,Wo(),oi&&(cancelAnimationFrame(oi),oi=0),J==null||J.setStandingMode(!1),Ee())}function Kc(i){we=i,Ji="",Zs="",Js="",i.id==="jacket"&&!dt.jacketRead&&(dt.jacketRead=!0,wn(dt),Ja(N,da()),Jn(),Gt.playReveal(0,"symbol"),En()),on()}function ho(i){return i==="window"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M21 5 C29 6 33 13 31 21 C29 29 22 33 14 31 C7 29 4 22 6 14 C8 8 15 4 23 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19 7 C26 8 30 14 29 20 C27 27 21 30 15 29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/></svg>':i==="shelf"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M19 5 C23 13 28 22 32 30 C23 30 14 31 5 30 C9 21 14 13 19 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14 C19 18 18 22 19 26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" opacity="0.62"/></svg>':'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M7 9 C14 15 22 22 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M31 7 C23 15 16 23 8 31" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M9 11 C15 17 21 23 28 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.5"/></svg>'}function ES(i){return'<div class="ledger-sketch-row">'+i.map((e,n)=>{const s=n===0?-2.2:n===1?1.4:-1.5,a=e?'<path d="M23 31 C22 24 23 17 21 11" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M18 11 C19 8 25 8 25 12 C25 15 19 15 18 11 Z" fill="#241a11"/><path d="M14 17 C17 13 19 10 22 7 C25 10 27 14 30 17" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>':'<path d="M21 15 C22 22 21 29 23 35" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M19 35 C20 32 26 32 26 36 C26 39 20 39 19 35 Z" fill="#241a11"/><path d="M14 29 C17 33 19 36 22 39 C25 36 27 32 30 29" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>';return'<div class="ledger-sw-col" style="transform:rotate('+s+'deg)"><svg class="ledger-sw-svg" viewBox="0 0 44 46" aria-hidden="true"><path d="M8 6 C17 4 28 5 36 6 C37 18 36 30 35 41 C25 42 15 41 7 40 C6 29 7 17 8 6 Z" fill="rgba(40,30,18,0.05)" stroke="#3a2d1e" stroke-width="1.6" stroke-linecap="round"/><path d="M11 23 C18 22 26 24 33 23" fill="none" stroke="rgba(58,45,30,0.4)" stroke-width="1.1" stroke-dasharray="3 2"/>'+a+'</svg><span class="ledger-sw-num">'+(n+1)+"</span></div>"}).join("")+"</div>"}function AS(i){const t=dt.receiptPinned&&dt.oldTicketsScratched[i],e=dt.safeDigits[i],n=dt.receiptPinned?t?'<div class="old-sq revealed"><span class="face"><span class="big">'+e+"</span></span></div>":'<div class="old-sq" data-scratch="old_'+i+'"><span class="face"><span class="big">'+e+'</span></span><canvas class="foil-layer" aria-hidden="true"></canvas></div>':'<div class="old-sq stuck"><span class="face"><span class="stuck-lbl">FOIL STUCK</span></span></div>',s=dt.receiptPinned?t?"FOIL SCRAPED CLEAN":"RUB SCUFFED FOIL":"CAKED SHUT · TOO WORN TO SCRATCH";return'<div class="old-ticket-closeup"><div class="otc-crease" aria-hidden="true"></div><div class="otc-head"><span class="otc-brand">CASH DROP · VOID</span><span class="otc-serial">NO. 0419-88</span></div><div class="otc-body">'+n+'<div class="otc-right"><div class="otc-mark-stamp" title="Scrawled ink mark">'+ho(i)+'</div><div class="otc-meta"><span>WIN UP TO $50</span><div class="otc-barcode" aria-hidden="true"></div></div></div></div><div class="otc-foot">'+s+"</div></div>"}function Ki(){var n,s,a,r;const i=gt("stand-action");if(!Be||!we){i.hidden=!0,i.innerHTML="";return}const t=we.id;let e="";if(t==="jacket")e=`<div class="stand-panel-card jacket-note-card"><div class="clerk-note-paper"><div class="cn-crease" aria-hidden="true"></div><p>"Don't pay him. Watch for the ticket that bleeds red."</p></div></div>`;else if(t==="breaker")dt.breakerFlipped?e='<div class="stand-panel-card"><div class="sp-status good">MAIN BREAKER: ON</div><div class="sp-desc">Power hums along the right wall.</div></div>':dt.markedScratched?e='<div class="stand-panel-card"><div class="sp-status">HANDLE LOOSE</div><div class="sp-desc">The steel throw handle shifts freely now.</div><button type="button" class="btn" id="flip-breaker-btn">FLIP BREAKER</button></div>':e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">The throw handle will not budge.</div></div>';else if(t==="drawer")dt.receiptInDrawer?e='<div class="stand-panel-card"><div class="sp-status">TORN RECEIPT IN TRAY</div><div class="sp-desc">A crumpled register slip sits in the steel tray.</div><button type="button" class="btn" id="take-receipt-btn">TAKE TORN RECEIPT</button></div>':e='<div class="stand-panel-card"><div class="sp-desc">Nothing sits in the steel tray right now.</div></div>';else if(t==="receipt_board")N.shutdownTarget==="receipt_board"?e='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+le(ta)+" barred the receipt board for the rest of this shift.</div></div>":dt.receiptPinned?e='<div class="stand-panel-card receipt-slip-card"><div class="torn-receipt-paper"><div class="tr-head">EXIT 44 · REG #2 · VOID SLIP</div><div class="tr-seq"><div class="tr-step">'+ho("window")+'<span>1</span></div><span class="tr-arrow">→</span><div class="tr-step">'+ho("shelf")+'<span>2</span></div><span class="tr-arrow">→</span><div class="tr-step">'+ho("door")+"<span>3</span></div></div></div></div>":dt.receiptTaken?e='<div class="stand-panel-card"><div class="sp-desc">An empty spot sits in the middle of the corkboard.</div><button type="button" class="btn" id="pin-receipt-btn">PIN TORN RECEIPT</button></div>':e='<div class="stand-panel-card"><div class="sp-desc">'+(dt.breakerFlipped?"Yellowed receipts with a blank space in the center.":"Too dim to make out the markings.")+"</div></div>";else if(t==="ticket_window"||t==="ticket_shelf"||t==="ticket_door"){const o=t.replace("ticket_","");e='<div class="stand-panel-card old-scratch-card">'+AS(o)+"</div>"}else t==="safe"?dt.safeUnlocked?e='<div class="stand-panel-card ledger-card"><div class="ledger-paper"><div class="ledger-head">SHIFT LEDGER · PAGE 14</div>'+ES(dt.terminalPattern)+'<div class="ledger-margin">"No key fits the terminal — only his old brass stamp, if it turns up between nights."</div></div></div>':e='<div class="stand-panel-card safe-pad-card"><div class="safe-screen">'+Ji.padEnd(3,"_").split("").join(" ")+"</div>"+(Zs?'<div class="safe-err">'+le(Zs)+"</div>":"")+'<div class="safe-grid">'+["1","2","3","4","5","6","7","8","9","CLR","0","OK"].map(o=>'<button type="button" class="kp-btn'+(o==="OK"?" ok":o==="CLR"?" clr":"")+'" data-kp="'+o+'">'+o+"</button>").join("")+"</div></div>":t==="terminal"?N.shutdownTarget==="terminal"?e='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+le(ta)+" cut the lottery terminal for the rest of this shift.</div></div>":dt.lastRollUnlocked?e='<div class="stand-panel-card"><div class="sp-status good">LAST ROLL PRINTED</div><div class="sp-desc">The black ticket will be in your hand on Night 3, Round 3.</div></div>':dt.safeUnlocked&&dt.sealOwned?e='<div class="stand-panel-card term-card"><div class="sp-status good">BRASS SEAL ENGAGED</div><div class="sw-row">'+[0,1,2].map(o=>'<button type="button" class="sw-btn'+(Yi[o]?" up":"")+'" data-sw="'+o+'"><span>SW '+(o+1)+"</span><strong>"+(Yi[o]?"UP":"DOWN")+"</strong></button>").join("")+"</div>"+(Js?'<div class="safe-err">'+le(Js)+"</div>":"")+'<button type="button" class="btn" id="print-roll-btn">PRINT LAST ROLL</button></div>':dt.safeUnlocked?e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">A brass-rimmed seal slot sits empty beside the three toggle switches.</div></div>':e='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">Three toggle switches and an empty brass-rimmed slot sit beside the CRT.</div></div>':t==="shift_log"&&(e='<div class="stand-panel-card shift-log-card"><div class="clip-hardware" aria-hidden="true"><span class="clip-base"></span><span class="clip-tongue"></span></div><div class="clip-paper"><div class="clip-paper-head"><span>EXIT 44 · SHIFT LOG</span><span>STAMPS: '+dt.stamps+'</span></div><div class="tab-row"><button type="button" class="tab-btn'+(Jr==="upgrades"?" active":"")+'" data-tab="upgrades">UPGRADES</button><button type="button" class="tab-btn'+(Jr==="checklist"?" active":"")+'" data-tab="checklist">100% CHECKLIST</button></div>'+(Jr==="upgrades"?Up(!1):TS())+"</div></div>");i.hidden=!e,i.innerHTML=e,(n=gt("flip-breaker-btn"))==null||n.addEventListener("click",()=>{dt.breakerFlipped=!0,dt.part=2,N.partFinishedThisRun=1,Gt.playSafeClunk(),Gt.playRelicSpark(),Gu("receipt_board","RECEIPT BOARD SHUT DOWN","Touching my wiring? Stay off that board until next shift.","The right-wall lamp is on, but the receipt board is locked until your next run.")}),(s=gt("take-receipt-btn"))==null||s.addEventListener("click",()=>{dt.receiptInDrawer=!1,dt.receiptTaken=!0,wn(dt),Gt.playReveal(0,"symbol"),En(),on()}),(a=gt("pin-receipt-btn"))==null||a.addEventListener("click",()=>{dt.receiptPinned=!0,wn(dt),Gt.playSafeClunk(),En(),on()}),i.querySelectorAll("[data-kp]").forEach(o=>o.addEventListener("click",()=>{const l=o.dataset.kp;if(Zs="",l==="CLR"){Ji="",Ki();return}if(l==="OK"){dt.receiptPinned&&Ji===Ep(dt)?(dt.safeUnlocked=!0,dt.part=3,N.partFinishedThisRun=2,Gt.playCashOut(),Gu("terminal","TERMINAL SHUT DOWN","Rifling through my safe? Terminal's dead until your next shift.","The safe is open. The terminal reopens next shift.")):(Gt.playVoidBust(),Zs=dt.receiptPinned?"Wrong code.":"Bolt won't budge.",Ji="",Ki());return}Ji.length<3&&(Ji+=l,Gt.playSafeClunk(),Ki())})),i.querySelectorAll("[data-sw]").forEach(o=>o.addEventListener("click",()=>{const l=Number(o.dataset.sw);Yi[l]=!Yi[l],Js="",Gt.playSafeClunk(),En(),Ki()})),(r=gt("print-roll-btn"))==null||r.addEventListener("click",()=>{if(!(Yi[0]===dt.terminalPattern[0]&&Yi[1]===dt.terminalPattern[1]&&Yi[2]===dt.terminalPattern[2])){Gt.playVoidBust(),Js="The rollers jam. Nothing prints.",Ki();return}dt.lastRollUnlocked=!0,dt.part=4,dt.standDotPending=!0,N.partFinishedThisRun=3,Uo(N,!0),Ln(),Gt.playThunder(),Gt.playRelicSpark(),En(),Tn("LAST ROLL PRINTED","The black ticket is yours on Night 3, Round 3 — on this run and every run after.","void"),on()}),i.querySelectorAll("[data-tab]").forEach(o=>o.addEventListener("click",()=>{Jr=o.dataset.tab,Ki()})),Op(i,()=>Ki()),lo==null||lo.paintAll()}function on(){const i=gt("stand-hud");if(i.hidden=!Be,!Be)return;const t=gt("stand-top"),e=gt("stand-title"),n=gt("stand-note"),s=gt("stand-clerk-hint"),a=gt("stand-back-btn"),r=gt("stand-left-btn"),o=gt("stand-right-btn");if(we){t.hidden=we.id==="shift_log",e.textContent=we.label.toUpperCase();let l=we.note;we.id==="receipt_board"&&dt.receiptPinned?l="A corkboard crowded with yellowed receipts. The torn slip is pinned in the center.":we.id==="breaker"&&dt.breakerFlipped?l="A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is thrown up.":we.id==="safe"&&dt.safeUnlocked&&(l="A heavy steel drop safe bolted to the workbench. The latch is open and the keypad glows green."),n.textContent=l,s.textContent="",s.hidden=!0,a.hidden=!1,r.hidden=!0,o.hidden=!0}else t.hidden=!0,a.hidden=!0,r.hidden=!1,o.hidden=!1,r.classList.remove("has-dot"),o.classList.remove("has-dot");Ki(),Gp()}function Gp(){const i=gt("stand-hotspots");if(!Be||we||!J){i.innerHTML="";return}const t=J.getStandingHotspots(),e=new Map;i.querySelectorAll("[data-spot]").forEach(s=>e.set(s.dataset.spot,s));const n=new Set;for(const s of t){if(!s.visible)continue;n.add(s.id);let a=e.get(s.id);a||(a=document.createElement("button"),a.type="button",a.className="stand-dot",a.dataset.spot=s.id,a.setAttribute("aria-label",s.label),a.innerHTML='<span class="stand-ring"></span>',a.addEventListener("click",r=>{r.stopPropagation();const o=(J==null?void 0:J.focusStandingObject(s.id))??null;o&&Kc(o)}),i.appendChild(a)),a.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px)"}for(const[s,a]of e)n.has(s)||a.remove()}function RS(){oi&&cancelAnimationFrame(oi);const i=()=>{if(!Be){oi=0;return}Gp(),oi=requestAnimationFrame(i)};oi=requestAnimationFrame(i)}function Ee(){var l;const i=!Zn,t=i&&!Be;gt("title-screen").hidden=i,gt("top").hidden=!t;const e=t&&!dt.cheatTipSeen&&N.night===1&&N.phase==="roundStart"&&N.current===-1&&!N.pendingCheatChoice&&!Li&&!In,n=document.getElementById("cheat-tip-note");n&&(n.hidden=!e),gt("stage").hidden=!t,t||(gt("bottom").hidden=!0),J==null||J.setTicketMeshVisible(!i);const s=N.phase;gt("stats").hidden=!(t&&(s==="roundStart"||s==="scratching"||s==="roundResult"));const a=t&&(s==="roundStart"||s==="scratching");document.body.classList.toggle("ps1-play",a),document.body.classList.toggle("ps1-hud",t&&(s==="roundStart"||s==="scratching"||s==="roundResult")),document.body.classList.toggle("ps1-scratch",a&&s==="scratching"&&!!un(N)),document.body.classList.toggle("has-played",a&&N.played.length>0&&N.current===-1),document.body.classList.toggle("ps1-stand",Be),t?(xS(),gS(),bS(),Np(),aa()):gt("panel-overlay").hidden=!0,on(),Xc(),Wo();const r=a&&!!((l=Fo(N))!=null&&l.tense),o=a&&wd(N)!=="none";document.body.classList.toggle("tense-mode",r),J==null||J.setCollectorLean(r),J==null||J.setCheatTell(o),!r&&!sa?Gt.setTenseDrop(!1):r&&Gt.setTenseDrop(!0),Be||J==null||J.setCounterCamera(a),wS(),t&&(Ke==null||Ke.paintAll())}function zp(){ia=!1,Un=!1,In=null,N=vd(void 0,{upgrades:dt.upgrades,forceCheat:Pd(),assignMarked:da(),lastRollUnlocked:dt.lastRollUnlocked}),Zn=!1,Ke==null||Ke.clearMasks(),En(),Ze(uS),N.introSaid=!0,Ln(),Ee()}function Hp(){const i=un(N);i&&i.safe==="revealed"&&i.risky==="revealed"&&ga(N)&&Bo(N)}function CS(){const i=Dp();i&&(ia=!1,Un=!1,In=null,N=i,Hp(),da()&&Ja(N,!0),dt.lastRollUnlocked&&Uo(N,!0),Zn=!1,Ke==null||Ke.clearMasks(),En(),Ze("Welcome back.",!1),Jn(),Ee())}function $c(){Vo(),Zn||(Hp(),N&&Jn()),Zn=!0,ia=!1,Un=!1,In=null,Be&&(Be=!1,we=null,oi&&(cancelAnimationFrame(oi),oi=0),J==null||J.setStandingMode(!1)),J==null||J.setTitleCamera(!0),PS(),gt("settings-modal").hidden=!0,Ee()}function PS(){const i=Dp(),t=gt("continue-btn");t.disabled=!i,gt("continue-note").textContent=i?"NIGHT "+i.night+" · WALLET "+ee(i.wallet):"NO SAVED RUN"}function zu(){gt("settings-sfx").textContent="SOUND: "+(Ii.sound?"ON":"OFF")}function LS(){gt("app").innerHTML=['<div id="gl-host" class="gl-host"></div>','<canvas id="ticket-canvas" class="ticket-source" width="8" height="8" aria-hidden="true"></canvas>','<div class="top" id="top" hidden>','<div class="brand-row"><div class="brand">VOID TICKET</div><button class="menu-link" id="to-menu-btn" type="button">MENU</button></div>','<div class="hud-row">','<div class="stats" id="stats">','<div class="stat"><span class="lbl">YOUR TOTAL</span><span class="val green" id="stat-you"></span><span class="sub" id="stat-his"></span></div>','<div class="stat"><span class="lbl">WALLET</span><span class="val amber" id="stat-wallet"></span><span class="sub" id="stat-debt"></span></div>','<div class="stat"><span class="lbl" id="stat-night"></span><span class="val cyan" id="stat-round"></span><span class="sub">OF 3</span></div>',"</div>",'<div class="intercom" id="intercom"><span class="intercom-lamp" aria-hidden="true"></span><span class="intercom-text" id="intercom-text"></span></div>',"</div></div>",'<div class="counter-cheat-note" id="cheat-tip-note" hidden><div class="ccn-row"><div><div class="ccn-head">COUNTER NOTE</div><div class="ccn-body">Watch for a drip of wet ink on his number or his hand twitching — then press CALL CHEAT.</div></div><button type="button" class="ccn-dismiss" id="cheat-tip-dismiss">GOT IT</button></div></div>','<div class="stage" id="stage" hidden></div>','<div class="punch-banner" id="punch-banner" hidden></div>','<div class="bottom" id="bottom" hidden>','<div class="hint" id="hint"></div>','<div class="second-look-row" id="second-look-row" hidden></div>','<div class="hand" id="hand"></div>','<div class="action-row"><button type="button" class="btn warn" id="call-btn"><span class="bl">CALL CHEAT</span><span class="bs">+$5 IF RIGHT<br>−$5 IF WRONG</span></button><button type="button" class="btn" id="lock-btn"><span class="bl">LOCK IN</span><span class="bs">END THE ROUND</span></button></div>',"</div>",'<div class="panel-overlay" id="panel-overlay" hidden><div class="panel" id="panel"></div></div>','<div class="panel-overlay shutdown-overlay" id="shutdown-overlay" hidden></div>','<div class="ending-overlay" id="ending-overlay" hidden></div>','<div class="title-screen" id="title-screen">','<div><h1 class="title-logo">VOID TICKET</h1><div class="title-sub">3:00 AM · GRAVEYARD SHIFT</div></div>','<div class="title-actions">','<button class="menu-btn primary" id="start-btn" type="button">START GAME</button>','<button class="menu-btn" id="continue-btn" type="button" disabled>CONTINUE GAME<span class="menu-note" id="continue-note">NO SAVED RUN</span></button>','<button class="menu-btn" id="settings-btn" type="button">SETTINGS</button>',"</div></div>",'<div class="stand-hud" id="stand-hud" hidden>','<div class="stand-drag" id="stand-drag"></div>','<div class="stand-hotspots" id="stand-hotspots"></div>','<div class="stand-top" id="stand-top" hidden><div class="stand-card"><div class="stand-title" id="stand-title"></div><div class="stand-note" id="stand-note"></div><div class="stand-clerk-hint" id="stand-clerk-hint" hidden></div></div></div>','<div class="stand-action" id="stand-action" hidden></div>','<div class="stand-bottom"><button type="button" class="stand-arrow left" id="stand-left-btn" aria-label="Turn Left"><span>‹</span><i class="arrow-dot" aria-hidden="true"></i></button><button type="button" class="stand-btn alt" id="stand-back-btn" hidden>BACK</button><button type="button" class="stand-btn" id="stand-sit-btn">SIT DOWN</button><button type="button" class="stand-arrow right" id="stand-right-btn" aria-label="Turn Right"><span>›</span><i class="arrow-dot" aria-hidden="true"></i></button></div>',"</div>",'<div class="settings-modal" id="settings-modal" hidden><div class="settings-panel" role="dialog" aria-modal="true" aria-label="Settings">','<div class="settings-head"><strong>SETTINGS</strong><button type="button" id="settings-close">CLOSE</button></div>','<button class="menu-btn" id="settings-sfx" type="button">SOUND: ON</button>',"</div></div>"].join("")}function IS(){var c,d;fS(),dt=Rd(),LS();const i=gt("ticket-canvas");J=new K_(gt("gl-host"),{ticketCanvas:i,ticketSize:()=>({w:8,h:8}),onThunder:()=>{Ii.sound&&Gt.playThunder()}}),J.setInputLocked(!0),J.setTitleCamera(!0),En(),vS(),window.addEventListener("pointerdown",()=>Gt.unlock(),{once:!0}),gt("start-btn").addEventListener("click",()=>{J==null||J.setTitleCamera(!0),zp()}),gt("continue-btn").addEventListener("click",()=>{J==null||J.setTitleCamera(!0),CS()}),gt("settings-btn").addEventListener("click",()=>{zu(),gt("settings-modal").hidden=!1}),gt("settings-close").addEventListener("click",()=>{gt("settings-modal").hidden=!0}),gt("settings-sfx").addEventListener("click",()=>{Ii.sound=!Ii.sound,Gt.setMuted(!Ii.sound),pS(),zu()}),gt("to-menu-btn").addEventListener("click",()=>{Jn(),$c()}),(c=gt("cheat-tip-dismiss"))==null||c.addEventListener("click",()=>{dt.cheatTipSeen=!0,wn(dt),Ee()}),gt("lock-btn").addEventListener("click",()=>{var h;Vo(),mp(N)&&((h=N.lastRound)!=null&&h.won&&Gt.playCashOut(),vs(),Jn(),Ee())}),gt("call-btn").addEventListener("click",()=>{const h=Pd(),u=N.wallet,p=gp(N,h);if(p&&!dt.cheatTipSeen&&(dt.cheatTipSeen=!0,wn(dt)),!!p){if(p==="caught")if(Gt.playCounterSlam(),J==null||J.triggerCounterSlam(),document.body.classList.remove("counter-slam"),document.body.offsetWidth,document.body.classList.add("counter-slam"),window.setTimeout(()=>document.body.classList.remove("counter-slam"),420),h)Gt.playRelicSpark(),Tn("COUNTER SLAMMED!","Cheat caught! He flinches back from the glass.","gold"),Ze("...You caught me. Name your price.",!0);else{Gt.playCashOut();const v=Za(N),x=Io+(N.trinkets.includes("bell")?2:0);Tn("COUNTER SLAMMED!","Cheat caught! −$"+x+" off his number · +$"+v+" cash.","gold"),Ze("...Tch. Fine. −$"+x+" off my number, and here's $"+v+".",!0)}else{Gt.playMockSting(),J==null||J.triggerCollectorMock();const v=ko(N),x=Math.min(u,v),m=v-x;if(m===0){const f=Ou[Uu%Ou.length](v);Uu++,Tn("FALSE CALL · −$"+v,"He laughs behind the glass.","red"),Ze(f,!0)}else x===0?(Tn("FALSE CALL · −$"+m+" OWED","Carried on your tab — deducted from your next cash.","red"),Ze("Empty pockets, clerk? That $"+m+" comes out of your next win.",!0)):(Tn("FALSE CALL · −$"+x+" (−$"+m+" OWED)","$"+m+" carried on your tab from your next cash.","red"),Ze("Short on cash? I'll take the other $"+m+" out of your next win.",!0))}Jn(),Ee()}});const t=()=>{const h=window.visualViewport?window.visualViewport.height:window.innerHeight;document.documentElement.style.setProperty("--app-h",Math.round(h)+"px")};t(),window.addEventListener("resize",()=>{t(),Ee()}),(d=window.visualViewport)==null||d.addEventListener("resize",()=>{t(),Ee()}),$c(),gt("stand-left-btn").addEventListener("click",()=>{!Be||we||(J==null||J.stepStandingWall(-1),on())}),gt("stand-right-btn").addEventListener("click",()=>{!Be||we||(J==null||J.stepStandingWall(1),on())});const e=gt("stand-drag");let n=null,s=0,a=0,r=0,o=!1;e.addEventListener("pointerdown",h=>{!Be||we||In||(n=h.pointerId,s=h.clientX,a=h.clientY,r=0,o=!1,e.setPointerCapture(h.pointerId))}),e.addEventListener("pointermove",h=>{if(!Be||we||n!==h.pointerId)return;const u=h.clientX-s,p=h.clientY-a;r=Math.max(r,Math.hypot(u,p)),!o&&Math.abs(u)>=38&&Math.abs(u)>Math.abs(p)*1.15&&(o=!0,J==null||J.stepStandingWall(u<0?1:-1),on())});const l=h=>{if(n===h.pointerId&&(n=null,Be&&!we&&!In&&!o&&r<12)){const u=(J==null?void 0:J.pickStandingObject(h.clientX,h.clientY))??null;u&&Kc(u)}};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),gt("stand-back-btn").addEventListener("click",()=>{Be&&(we=null,J==null||J.focusStandingObject(null),on())}),gt("stand-sit-btn").addEventListener("click",()=>Zl()),window.addEventListener("keydown",h=>{if(In&&(h.key==="Escape"||h.key==="Enter"||h.key===" ")){h.preventDefault(),Fp();return}!Be||In||(!we&&h.key==="ArrowLeft"?(h.preventDefault(),J==null||J.stepStandingWall(-1),on()):!we&&h.key==="ArrowRight"?(h.preventDefault(),J==null||J.stepStandingWall(1),on()):h.key==="Escape"&&(h.preventDefault(),we?(we=null,J==null||J.focusStandingObject(null),on()):Zl()))}),window.__duel={getState:()=>JSON.parse(Ed(N)),getMeta:()=>JSON.parse(JSON.stringify(dt)),setMeta:h=>{Object.assign(dt,h),wn(dt),En(),Ee()},coverage:h=>(Ke==null?void 0:Ke.coverageOf(h))??0,set:h=>{Object.assign(N,h),Ee()},clearLine:()=>{vs()},getEndingScene:()=>Li,dismissEndingScene:()=>{Li=null,Ao(),aa()},setLightning:h=>J==null?void 0:J.setLightningOverride(h),standUp:()=>Bp(),sitDown:()=>Zl(),getWall:()=>(J==null?void 0:J.getStandingWall())??"window",setWall:(h,u=!0)=>{J==null||J.setStandingWall(h,u),on()},stepWall:h=>{const u=J==null?void 0:J.stepStandingWall(h);return on(),u},setStandingLook:h=>{J==null||J.setStandingLook(h),on()},focusObject:h=>{const u=(J==null?void 0:J.focusStandingObject(h))??null;return u?Kc(u):(we=null,on()),we},isStanding:()=>Be,focusedObject:()=>we,hotspots:()=>(J==null?void 0:J.getStandingHotspots())??[],setRoomState:h=>J==null?void 0:J.setRoomState(h),engine:rS,metaApi:cS}}IS();
