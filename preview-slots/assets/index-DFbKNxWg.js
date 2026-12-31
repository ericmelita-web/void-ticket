var Bu=Object.defineProperty;var ku=(i,e,t)=>e in i?Bu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ve=(i,e,t)=>ku(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const va="188",zu=0,rl=1,Gu=2,ls=1,Hu=2,vr=3,qn=0,nn=1,xn=2,qi=0,Mr=1,sl=2,ol=3,al=4,Vu=5,Vi=100,Wu=101,Xu=102,$u=103,qu=104,Yu=200,Zu=201,Ku=202,Ju=203,vc=204,xc=205,Qu=206,ju=207,ed=208,td=209,nd=210,id=211,rd=212,sd=213,od=214,wo=0,To=1,Ao=2,wr=3,Co=4,Ro=5,Po=6,Lo=7,Sc=0,ad=1,ld=2,Xn=0,Mc=1,yc=2,bc=3,Ec=4,wc=5,Tc=6,Ac=7,Cc=300,ci=301,wi=302,cs=303,us=304,Hn=1e3,Vn=1001,Io=1002,Tt=1003,Hs=1004,ll=1005,tn=1006,cd=1007,Ji=1008,dn=1009,Rc=1010,Pc=1011,Tr=1012,xa=1013,In=1014,Sn=1015,Dn=1016,Sa=1017,Ma=1018,Qi=1020,Lc=35902,Ic=35899,Dc=1021,Nc=1022,Rn=1023,Yn=1026,zn=1027,Uc=1028,ya=1029,Ti=1030,ba=1031,Ea=1033,ds=33776,hs=33777,fs=33778,ps=33779,Do=35840,No=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,ko=37496,zo=37488,Go=37489,xs=37490,Ho=37491,Vo=37808,Wo=37809,Xo=37810,$o=37811,qo=37812,Yo=37813,Zo=37814,Ko=37815,Jo=37816,Qo=37817,jo=37818,ea=37819,ta=37820,na=37821,ia=36492,ra=36494,sa=36495,oa=36283,aa=36284,Ss=36285,la=36286,ud=3200,cl=0,dd=1,si="",on="srgb",Ms="srgb-linear",ys="linear",vt="srgb",Vs=7680,hd=519,fd=512,pd=513,md=514,Fc=515,gd=516,_d=517,Oc=518,Bc=519,vd=35044,ul="300 es",Mn=2e3,bs=2001;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=Es("canvas");return i.style.display="block",i}const dl={};function hl(...i){const e="THREE."+i.shift();console.log(e,...i)}function kc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=kc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=kc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){const e=i.join(" ");e in dl||(dl[e]=!0,et(...i))}function Md(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const yd={[wo]:wo,[Ao]:Po,[Co]:Co,[wr]:Ro,[To]:To,[Po]:Ao,[Lo]:Lo,[Ro]:wr};class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ws=Math.PI/180,ca=180/Math.PI;function rr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function Xs(i,e,t){return(1-t)*i+t*e}function ua(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=wa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Va=class Va{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Va.prototype.isVector2=!0;let ie=Va;class sr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],u=n[r+1],d=n[r+2],h=n[r+3],f=s[o+0],m=s[o+1],c=s[o+2],v=s[o+3];if(h!==v||l!==f||u!==m||d!==c){let p=l*f+u*m+d*c+h*v;p<0&&(f=-f,m=-m,c=-c,v=-v,p=-p);let g=1-a;if(p<.9995){const M=Math.acos(p),A=Math.sin(M);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A,l=l*g+f*a,u=u*g+m*a,d=d*g+c*a,h=h*g+v*a}else{l=l*g+f*a,u=u*g+m*a,d=d*g+c*a,h=h*g+v*a;const M=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=M,u*=M,d*=M,h*=M}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o],f=s[o+1],m=s[o+2],c=s[o+3];return e[t]=a*c+d*h+l*m-u*f,e[t+1]=l*c+d*f+u*h-a*m,e[t+2]=u*c+d*m+a*f-l*h,e[t+3]=d*c-a*h-l*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(n/2),d=a(r/2),h=a(s/2),f=l(n/2),m=l(r/2),c=l(s/2);switch(o){case"XYZ":this._x=f*d*h+u*m*c,this._y=u*m*h-f*d*c,this._z=u*d*c+f*m*h,this._w=u*d*h-f*m*c;break;case"YXZ":this._x=f*d*h+u*m*c,this._y=u*m*h-f*d*c,this._z=u*d*c-f*m*h,this._w=u*d*h+f*m*c;break;case"ZXY":this._x=f*d*h-u*m*c,this._y=u*m*h+f*d*c,this._z=u*d*c+f*m*h,this._w=u*d*h-f*m*c;break;case"ZYX":this._x=f*d*h-u*m*c,this._y=u*m*h+f*d*c,this._z=u*d*c-f*m*h,this._w=u*d*h+f*m*c;break;case"YZX":this._x=f*d*h+u*m*c,this._y=u*m*h+f*d*c,this._z=u*d*c-f*m*h,this._w=u*d*h-f*m*c;break;case"XZY":this._x=f*d*h-u*m*c,this._y=u*m*h-f*d*c,this._z=u*d*c+f*m*h,this._w=u*d*h+f*m*c;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],d=t[6],h=t[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(d-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,d=t._w;return this._x=n*d+o*a+r*u-s*l,this._y=r*d+o*l+s*a-n*u,this._z=s*d+o*u+n*l-r*a,this._w=o*d-n*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),d=Math.sin(u);l=Math.sin(l*u)/d,t=Math.sin(t*u)/d,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wa=class Wa{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*n),d=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*u+o*h-a*d,this.y=n+l*d+a*u-s*h,this.z=r+l*h+s*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $s.copy(this).projectOnVector(e),this.sub($s)}reflect(e){return this.sub($s.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wa.prototype.isVector3=!0;let U=Wa;const $s=new U,fl=new sr,Xa=class Xa{constructor(e,t,n,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,u)}set(e,t,n,r,s,o,a,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],d=n[4],h=n[7],f=n[2],m=n[5],c=n[8],v=r[0],p=r[3],g=r[6],M=r[1],A=r[4],b=r[7],P=r[2],E=r[5],_=r[8];return s[0]=o*v+a*M+l*P,s[3]=o*p+a*A+l*E,s[6]=o*g+a*b+l*_,s[1]=u*v+d*M+h*P,s[4]=u*p+d*A+h*E,s[7]=u*g+d*b+h*_,s[2]=f*v+m*M+c*P,s[5]=f*p+m*A+c*E,s[8]=f*g+m*b+c*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return t*o*d-t*a*u-n*s*d+n*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],h=d*o-a*u,f=a*l-d*s,m=u*s-o*l,c=t*h+n*f+r*m;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/c;return e[0]=h*v,e[1]=(r*u-d*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(d*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(n*l-u*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qs.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qs.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xa.prototype.isMatrix3=!0;let tt=Xa;const qs=new tt,pl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:ys,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const dt=Td();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class Ad{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Es("canvas")),Li.width=e.width,Li.height=e.height;const r=Li.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Es("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$n(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cd=0;class Ta{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ys(r[o].image)):s.push(Ys(r[o]))}else s=Ys(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ys(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ad.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let Rd=0;const Zs=new U;class qt extends Pi{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=Vn,r=Vn,s=tn,o=Ji,a=Rn,l=dn,u=qt.DEFAULT_ANISOTROPY,d=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=rr(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zs).x}get height(){return this.source.getSize(Zs).y}get depth(){return this.source.getSize(Zs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Cc;qt.DEFAULT_ANISOTROPY=1;const $a=class $a{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ot(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,u=l[0],d=l[4],h=l[8],f=l[1],m=l[5],c=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-v)<.01&&Math.abs(c-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+v)<.1&&Math.abs(c+p)<.1&&Math.abs(u+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(u+1)/2,b=(m+1)/2,P=(g+1)/2,E=(d+f)/4,_=(h+v)/4,y=(c+p)/4;return A>b&&A>P?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=E/n,s=_/n):b>P?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=y/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=_/s,r=y/s),this.set(n,r,s,t),this}let M=Math.sqrt((p-c)*(p-c)+(h-v)*(h-v)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(p-c)/M,this.y=(h-v)/M,this.z=(f-d)/M,this.w=Math.acos((u+m+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$a.prototype.isVector4=!0;let At=$a;class Pd extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){const a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Pd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zc extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ld extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ds=class Ds{constructor(e,t,n,r,s,o,a,l,u,d,h,f,m,c,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,u,d,h,f,m,c,v,p)}set(e,t,n,r,s,o,a,l,u,d,h,f,m,c,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=u,g[6]=d,g[10]=h,g[14]=f,g[3]=m,g[7]=c,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ds().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),o=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),u=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*d,m=o*h,c=a*d,v=a*h;t[0]=l*d,t[4]=-l*h,t[8]=u,t[1]=m+c*u,t[5]=f-v*u,t[9]=-a*l,t[2]=v-f*u,t[6]=c+m*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*d,m=l*h,c=u*d,v=u*h;t[0]=f+v*a,t[4]=c*a-m,t[8]=o*u,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=m*a-c,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*d,m=l*h,c=u*d,v=u*h;t[0]=f-v*a,t[4]=-o*h,t[8]=c+m*a,t[1]=m+c*a,t[5]=o*d,t[9]=v-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*d,m=o*h,c=a*d,v=a*h;t[0]=l*d,t[4]=c*u-m,t[8]=f*u+v,t[1]=l*h,t[5]=v*u+f,t[9]=m*u-c,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*u,c=a*l,v=a*u;t[0]=l*d,t[4]=v-f*h,t[8]=c*h+m,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-u*d,t[6]=m*h+c,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*l,m=o*u,c=a*l,v=a*u;t[0]=l*d,t[4]=-h,t[8]=u*d,t[1]=f*h+v,t[5]=o*d,t[9]=m*h-c,t[2]=c*h-m,t[6]=a*d,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Dd)}lookAt(e,t,n){const r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Qn.crossVectors(n,rn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Qn.crossVectors(n,rn)),Qn.normalize(),Ur.crossVectors(rn,Qn),r[0]=Qn.x,r[4]=Ur.x,r[8]=rn.x,r[1]=Qn.y,r[5]=Ur.y,r[9]=rn.y,r[2]=Qn.z,r[6]=Ur.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],d=n[1],h=n[5],f=n[9],m=n[13],c=n[2],v=n[6],p=n[10],g=n[14],M=n[3],A=n[7],b=n[11],P=n[15],E=r[0],_=r[4],y=r[8],F=r[12],L=r[1],R=r[5],O=r[9],D=r[13],k=r[2],z=r[6],$=r[10],B=r[14],Q=r[3],W=r[7],te=r[11],fe=r[15];return s[0]=o*E+a*L+l*k+u*Q,s[4]=o*_+a*R+l*z+u*W,s[8]=o*y+a*O+l*$+u*te,s[12]=o*F+a*D+l*B+u*fe,s[1]=d*E+h*L+f*k+m*Q,s[5]=d*_+h*R+f*z+m*W,s[9]=d*y+h*O+f*$+m*te,s[13]=d*F+h*D+f*B+m*fe,s[2]=c*E+v*L+p*k+g*Q,s[6]=c*_+v*R+p*z+g*W,s[10]=c*y+v*O+p*$+g*te,s[14]=c*F+v*D+p*B+g*fe,s[3]=M*E+A*L+b*k+P*Q,s[7]=M*_+A*R+b*z+P*W,s[11]=M*y+A*O+b*$+P*te,s[15]=M*F+A*D+b*B+P*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],d=e[2],h=e[6],f=e[10],m=e[14],c=e[3],v=e[7],p=e[11],g=e[15],M=l*m-u*f,A=a*m-u*h,b=a*f-l*h,P=o*m-u*d,E=o*f-l*d,_=o*h-a*d;return t*(v*M-p*A+g*b)-n*(c*M-p*P+g*E)+r*(c*A-v*P+g*_)-s*(c*b-v*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],d=e[10];return t*(o*d-a*u)-n*(s*d-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],h=e[9],f=e[10],m=e[11],c=e[12],v=e[13],p=e[14],g=e[15],M=t*a-n*o,A=t*l-r*o,b=t*u-s*o,P=n*l-r*a,E=n*u-s*a,_=r*u-s*l,y=d*v-h*c,F=d*p-f*c,L=d*g-m*c,R=h*p-f*v,O=h*g-m*v,D=f*g-m*p,k=M*D-A*O+b*R+P*L-E*F+_*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/k;return e[0]=(a*D-l*O+u*R)*z,e[1]=(r*O-n*D-s*R)*z,e[2]=(v*_-p*E+g*P)*z,e[3]=(f*E-h*_-m*P)*z,e[4]=(l*L-o*D-u*F)*z,e[5]=(t*D-r*L+s*F)*z,e[6]=(p*b-c*_-g*A)*z,e[7]=(d*_-f*b+m*A)*z,e[8]=(o*O-a*L+u*y)*z,e[9]=(n*L-t*O-s*y)*z,e[10]=(c*E-v*b+g*M)*z,e[11]=(h*b-d*E-m*M)*z,e[12]=(a*F-o*R-l*y)*z,e[13]=(t*R-n*F+r*y)*z,e[14]=(v*A-c*P-p*M)*z,e[15]=(d*P-h*A+f*M)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,u=s*o,d=s*a;return this.set(u*o+n,u*a-r*l,u*l+r*a,0,u*a+r*l,d*a+n,d*l-r*o,0,u*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,d=o+o,h=a+a,f=s*u,m=s*d,c=s*h,v=o*d,p=o*h,g=a*h,M=l*u,A=l*d,b=l*h,P=n.x,E=n.y,_=n.z;return r[0]=(1-(v+g))*P,r[1]=(m+b)*P,r[2]=(c-A)*P,r[3]=0,r[4]=(m-b)*E,r[5]=(1-(f+g))*E,r[6]=(p+M)*E,r[7]=0,r[8]=(c+A)*_,r[9]=(p-M)*_,r[10]=(1-(f+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ii.set(r[0],r[1],r[2]).length();const a=Ii.set(r[4],r[5],r[6]).length(),l=Ii.set(r[8],r[9],r[10]).length();s<0&&(o=-o),pn.copy(this);const u=1/o,d=1/a,h=1/l;return pn.elements[0]*=u,pn.elements[1]*=u,pn.elements[2]*=u,pn.elements[4]*=d,pn.elements[5]*=d,pn.elements[6]*=d,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Mn,l=!1){const u=this.elements,d=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),m=(n+r)/(n-r);let c,v;if(l)c=s/(o-s),v=o*s/(o-s);else if(a===Mn)c=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===bs)c=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=c,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Mn,l=!1){const u=this.elements,d=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),m=-(n+r)/(n-r);let c,v;if(l)c=1/(o-s),v=o/(o-s);else if(a===Mn)c=-2/(o-s),v=-(o+s)/(o-s);else if(a===bs)c=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=c,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ds.prototype.isMatrix4=!0;let Pt=Ds;const Ii=new U,pn=new Pt,Id=new U(0,0,0),Dd=new U(1,1,1),Qn=new U,Ur=new U,rn=new U,gl=new Pt,_l=new sr;class Ai{constructor(e=0,t=0,n=0,r=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],d=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nd=0;const vl=new U,Di=new sr,Un=new Pt,Fr=new U,ur=new U,Ud=new U,Fd=new sr,xl=new U(1,0,0),Sl=new U(0,1,0),Ml=new U(0,0,1),yl={type:"added"},Od={type:"removed"},Ni={type:"childadded",child:null},Ks={type:"childremoved",child:null};let Js=!0,Qs=!0;class Kn extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new U,t=new Ai,n=new sr,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new tt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Js,this.matrixWorldAutoUpdate=Qs,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(xl,e)}rotateY(e){return this.rotateOnAxis(Sl,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return vl.copy(e).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xl,e)}translateY(e){return this.translateOnAxis(Sl,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ur,Fr,this.up):Un.lookAt(Fr,ur,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),Di.setFromRotationMatrix(Un),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Ud),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),c=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),c.length>0&&(n.nodes=c)}return n.object=r,n;function o(a){const l=[];for(const u in a){const d=a[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Js}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Js=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qs=e}}Kn.DEFAULT_UP=new U(0,1,0);class mt extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bd={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(u,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=d.position.distanceTo(h.position),m=.02,c=.005;u.inputState.pinching&&f>m+c?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-c&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},fi={h:0,s:0,l:0};function eo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=bd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=eo(o,s,e+1/3),this.g=eo(o,s,e),this.b=eo(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const n=Hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return dt.workingToColorSpace(Ht.copy(this),e),Math.round(ot(Ht.r*255,0,255))*65536+Math.round(ot(Ht.g*255,0,255))*256+Math.round(ot(Ht.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,u;const d=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=on){dt.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,r=Ht.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(fi),mn.s===0&&(mn.h=fi.h),fi.s===0&&(fi.h=mn.h);const n=Xs(mn.h,fi.h,t),r=Xs(mn.s,fi.s,t),s=Xs(mn.l,fi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new ht;ht.NAMES=Hc;class da extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new U,Fn=new U,to=new U,On=new U,Ui=new U,Fi=new U,bl=new U,no=new U,io=new U,ro=new U,so=new At,oo=new At,ao=new At;class oi{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gn.subVectors(e,t),r.cross(gn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){gn.subVectors(r,t),Fn.subVectors(n,t),to.subVectors(e,t);const o=gn.dot(gn),a=gn.dot(Fn),l=gn.dot(to),u=Fn.dot(Fn),d=Fn.dot(to),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(u*l-a*d)*f,c=(o*d-a*l)*f;return s.set(1-m-c,c,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return so.setScalar(0),oo.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,n),ao.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(so,s.x),o.addScaledVector(oo,s.y),o.addScaledVector(ao,s.z),o}static isFrontFacing(e,t,n,r){return gn.subVectors(n,t),Fn.subVectors(e,t),gn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return oi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ui.subVectors(r,n),Fi.subVectors(s,n),no.subVectors(e,n);const l=Ui.dot(no),u=Fi.dot(no);if(l<=0&&u<=0)return t.copy(n);io.subVectors(e,r);const d=Ui.dot(io),h=Fi.dot(io);if(d>=0&&h<=d)return t.copy(r);const f=l*h-d*u;if(f<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Ui,o);ro.subVectors(e,s);const m=Ui.dot(ro),c=Fi.dot(ro);if(c>=0&&m<=c)return t.copy(s);const v=m*u-l*c;if(v<=0&&u>=0&&c<=0)return a=u/(u-c),t.copy(n).addScaledVector(Fi,a);const p=d*c-m*h;if(p<=0&&h-d>=0&&m-c>=0)return bl.subVectors(s,r),a=(h-d)/(h-d+(m-c)),t.copy(r).addScaledVector(bl,a);const g=1/(p+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Ui,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ci{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(s,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),Br.subVectors(this.max,dr),Oi.subVectors(e.a,dr),Bi.subVectors(e.b,dr),ki.subVectors(e.c,dr),!lo(kd,Oi,Bi,ki,Br)))return!1;jn.subVectors(Bi,Oi),ei.subVectors(ki,Bi),pi.subVectors(Oi,ki);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-pi.z,pi.y,jn.z,0,-jn.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return lo(t,Oi,Bi,ki,Br)?(kr.crossVectors(jn,ei),t=[kr.x,kr.y,kr.z],lo(t,Oi,Bi,ki,Br)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,Or=new Ci,Oi=new U,Bi=new U,ki=new U,jn=new U,ei=new U,pi=new U,dr=new U,Br=new U,kr=new U,mi=new U,kd=[1,0,0,0,1,0,0,0,1];function lo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mi.fromArray(i,s);const a=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),l=e.dot(mi),u=t.dot(mi),d=n.dot(mi);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}const Dt=new U,zr=new ie;let zd=0;class yi extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=e!==void 0?wa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.array)}}class Vc extends yi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wc extends yi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends yi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Gd=new Ci,hr=new U,co=new U;class Aa{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(co)),this.expandByPoint(hr.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hd=0;const un=new Pt,uo=new Kn,zi=new U,sn=new Ci,fr=new Ci,bn=new U,Gr=new U,Hr=new U;class cn extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?Wc:Vc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return uo.lookAt(e),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gr.addVectors(this.boundingBox.min,sn.min),Hr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(Hr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gr.addVectors(sn.min,fr.min),Hr.addVectors(sn.max,fr.max),sn.expandByPoint(Gr),sn.expandByPoint(Hr)):(sn.expandByPoint(fr.min),sn.expandByPoint(fr.max))}sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)bn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)bn.fromBufferAttribute(a,u),l&&(zi.fromBufferAttribute(e,u),bn.add(zi)),r=Math.max(r,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new U,l[F]=new U;const d=new U,h=new U,f=new U,m=new ie,c=new ie,v=new ie,p=new U,g=new U;function M(F,L,R){u[F]=u[L]=u[R]=1,d.fromBufferAttribute(n,F),h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),m.fromBufferAttribute(s,F),c.fromBufferAttribute(s,L),v.fromBufferAttribute(s,R),h.sub(d),f.sub(d),c.sub(m),v.sub(m);const O=1/(c.x*v.y-v.x*c.y);isFinite(O)&&(p.copy(h).multiplyScalar(v.y).addScaledVector(f,-c.y).multiplyScalar(O),g.copy(f).multiplyScalar(c.x).addScaledVector(h,-v.x).multiplyScalar(O),a[F].add(p),a[L].add(p),a[R].add(p),l[F].add(g),l[L].add(g),l[R].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,L=A.length;F<L;++F){const R=A[F],O=R.start,D=R.count;for(let k=O,z=Math.min(e.count,O+D);k<z;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const b=new U,P=new U,E=new U,_=new U;function y(F){E.fromBufferAttribute(r,F),_.copy(E);const L=a[F];b.copy(L),b.sub(E.multiplyScalar(E.dot(L))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),P.crossVectors(_,L);const O=P.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,O)}for(let F=0,L=n.count;F<L;++F)u[F]&&y(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,u=new U,d=new U,h=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){const c=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,c),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),a.fromBufferAttribute(n,c),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,p),a.add(d),l.add(d),u.add(d),n.setXYZ(c,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),d.subVectors(o,s),h.subVectors(r,s),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,l){const u=a.array,d=a.itemSize,h=a.normalized,f=new u.constructor(l.length*d);let m=0,c=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*d;for(let g=0;g<d;g++)f[c++]=u[m++]}return new yi(f,d,h)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,n);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let d=0,h=u.length;d<h;d++){const f=u[d],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let h=0,f=u.length;h<f;h++){const m=u[h];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const s=e.morphAttributes;for(const u in s){const d=[],h=s[u];for(let f=0,m=h.length;f<m;f++)d.push(h[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,d=o.length;u<d;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ho=new U,Vd=new U,Wd=new tt;class ii{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ho.subVectors(n,t).cross(Vd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ho),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Wd.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xd=0;class Ns extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Mr,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=xc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const kn=new U,fo=new U,Vr=new U,Wr=new U;class $d{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fo.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Wr.copy(this.origin).sub(fo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Vr),a=Wr.dot(this.direction),l=-Wr.dot(Vr),u=Wr.lengthSq(),d=Math.abs(1-o*o);let h,f,m,c;if(d>0)if(h=o*l-a,f=o*a-l,c=s*d,h>=0)if(f>=-c)if(f<=c){const v=1/d;h*=v,f*=v,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+u;else f<=-c?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+u):f<=c?(h=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(fo).addScaledVector(Vr,f),m}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),r=kn.dot(kn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,o=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,o=(e.min.y-f.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,d=a.z,h=e.x-o.x,f=e.y-o.y,m=e.z-o.z,c=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=n.x-o.x,M=n.y-o.y,A=n.z-o.z,b=Math.abs(l),P=Math.abs(u),E=Math.abs(d);let _,y,F,L,R,O,D,k,z,$,B,Q;if(b>=P&&b>=E?(F=l,O=h,z=c,Q=g,l>=0?(_=u,y=d,L=f,R=m,D=v,k=p,$=M,B=A):(_=d,y=u,L=m,R=f,D=p,k=v,$=A,B=M)):P>=E?(F=u,O=f,z=v,Q=M,u>=0?(_=d,y=l,L=m,R=h,D=p,k=c,$=A,B=g):(_=l,y=d,L=h,R=m,D=c,k=p,$=g,B=A)):(F=d,O=m,z=p,Q=A,d>=0?(_=l,y=u,L=h,R=f,D=c,k=v,$=g,B=M):(_=u,y=l,L=f,R=h,D=v,k=c,$=M,B=g)),F===0)return null;const W=_/F,te=y/F,fe=1/F,Re=L-W*O,Xe=R-te*O,Y=D-W*z,ye=k-te*z,De=$-W*Q,ke=B-te*Q,be=De*ye-ke*Y,ze=Re*ke-Xe*De,xt=Y*Xe-ye*Re;if(r){if(be<0||ze<0||xt<0)return null}else if((be<0||ze<0||xt<0)&&(be>0||ze>0||xt>0))return null;const Ge=be+ze+xt;if(Ge===0)return null;const nt=fe*(be*O+ze*z+xt*Q);return(Ge>0?nt<0:nt>0)?null:this.at(nt/Ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xc extends Ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const El=new Pt,gi=new $d,Xr=new Aa,wl=new U,$r=new U,qr=new U,Yr=new U,Tl=new U,Al=new U,Cl=new U,Zr=new ie,Kr=new ie,Jr=new ie,po=new At,Qr=new At,Rl=new U,jr=new U;class lt extends Kn{constructor(e=new cn,t=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(o&&l){Qr.setScalar(0);for(let u=0,d=o.length;u<d;u++){const h=l[u];h!==0&&(po.fromBufferAttribute(o[u],t),a?Qr.addScaledVector(po,h):Qr.addScaledVector(po.sub(n),h))}n.add(Qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(Xr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Xr,wl)===null||gi.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(El.copy(s).invert(),gi.copy(e.ray).applyMatrix4(El),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let c=0,v=f.length;c<v;c++){const p=f[c],g=o[p.materialIndex],M=Math.max(p.start,m.start),A=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=M,P=A;b<P;b+=3){const E=a.getX(b),_=a.getX(b+1),y=a.getX(b+2);r=es(this,g,e,n,u,d,h,E,_,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const c=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=c,g=v;p<g;p+=3){const M=a.getX(p),A=a.getX(p+1),b=a.getX(p+2);r=es(this,o,e,n,u,d,h,M,A,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let c=0,v=f.length;c<v;c++){const p=f[c],g=o[p.materialIndex],M=Math.max(p.start,m.start),A=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=M,P=A;b<P;b+=3){const E=b,_=b+1,y=b+2;r=es(this,g,e,n,u,d,h,E,_,y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const c=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=c,g=v;p<g;p+=3){const M=p,A=p+1,b=p+2;r=es(this,o,e,n,u,d,h,M,A,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function qd(i,e,t,n,r,s,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===qn,a),l===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(jr);return u<t.near||u>t.far?null:{distance:u,point:jr.clone(),object:i}}function es(i,e,t,n,r,s,o,a,l,u){i.getVertexAttribute("position",a,$r),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",u,Yr);const d=qd(i,e,t,n,$r,qr,Yr,Rl);if(d){const h=new U;oi.getBarycoord(Rl,$r,qr,Yr,h),r&&(i.getVertexAttribute("uv",a,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",u,Jr),d.uv=new ie().addScaledVector(Zr,h.x).addScaledVector(Kr,h.y).addScaledVector(Jr,h.z)),s&&(i.getVertexAttribute("uv1",a,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",u,Jr),d.uv1=new ie().addScaledVector(Zr,h.x).addScaledVector(Kr,h.y).addScaledVector(Jr,h.z)),o&&(i.getVertexAttribute("normal",a,Tl),i.getVertexAttribute("normal",l,Al),i.getVertexAttribute("normal",u,Cl),d.normal=new U().addScaledVector(Tl,h.x).addScaledVector(Al,h.y).addScaledVector(Cl,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new U,materialIndex:0};oi.getNormal($r,qr,Yr,f.normal),d.face=f,d.barycoord=h}return d}class Yd extends qt{constructor(e=null,t=1,n=1,r,s,o,a,l,u=Tt,d=Tt,h,f){super(null,o,a,l,u,d,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const _i=new Aa,Zd=new ie(.5,.5),ts=new U;class ws{constructor(e=new ii,t=new ii,n=new ii,r=new ii,s=new ii,o=new ii){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],d=s[4],h=s[5],f=s[6],m=s[7],c=s[8],v=s[9],p=s[10],g=s[11],M=s[12],A=s[13],b=s[14],P=s[15];if(r[0].setComponents(u-o,m-d,g-c,P-M).normalize(),r[1].setComponents(u+o,m+d,g+c,P+M).normalize(),r[2].setComponents(u+a,m+h,g+v,P+A).normalize(),r[3].setComponents(u-a,m-h,g-v,P-A).normalize(),n)r[4].setComponents(l,f,p,b).normalize(),r[5].setComponents(u-l,m-f,g-p,P-b).normalize();else if(r[4].setComponents(u-l,m-f,g-p,P-b).normalize(),t===Mn)r[5].setComponents(u+l,m+f,g+p,P+b).normalize();else if(t===bs)r[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){_i.center.set(0,0,0);const t=Zd.distanceTo(e.center);return _i.radius=.7071067811865476+t,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ts.x=r.normal.x>0?e.max.x:e.min.x,ts.y=r.normal.y>0?e.max.y:e.min.y,ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pl=new Pt;class Ca{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Pl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ws),n[r].setFromProjectionMatrix(Pl,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ws),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Ca().copy(this)}}class $c extends qt{constructor(e=[],t=ci,n,r,s,o,a,l,u,d){super(e,t,n,r,s,o,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kd extends qt{constructor(e,t,n,r,s,o,a,l,u){super(e,t,n,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends qt{constructor(e,t,n=In,r,s,o,a=Tt,l=Tt,u,d=Yn,h=1){if(d!==Yn&&d!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qc extends ji{constructor(e,t=In,n=ci,r,s,o=Tt,a=Tt,l,u=Yn){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yc extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qe extends cn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],d=[],h=[];let f=0,m=0;c("z","y","x",-1,-1,n,t,e,o,s,0),c("z","y","x",1,-1,n,t,-e,o,s,1),c("x","z","y",1,1,e,n,t,r,o,2),c("x","z","y",1,-1,e,n,-t,r,o,3),c("x","y","z",1,-1,e,t,n,r,s,4),c("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(h,2));function c(v,p,g,M,A,b,P,E,_,y,F){const L=b/_,R=P/y,O=b/2,D=P/2,k=E/2,z=_+1,$=y+1;let B=0,Q=0;const W=new U;for(let te=0;te<$;te++){const fe=te*R-D;for(let Re=0;Re<z;Re++){const Xe=Re*L-O;W[v]=Xe*M,W[p]=fe*A,W[g]=k,u.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[g]=E>0?1:-1,d.push(W.x,W.y,W.z),h.push(Re/_),h.push(1-te/y),B+=1}}for(let te=0;te<y;te++)for(let fe=0;fe<_;fe++){const Re=f+fe+z*te,Xe=f+fe+z*(te+1),Y=f+(fe+1)+z*(te+1),ye=f+(fe+1)+z*te;l.push(Re,Xe,ye),l.push(Xe,Y,ye),Q+=6}a.addGroup(m,Q,F),m+=Q,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ra extends cn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new U,d=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const m=n+h/t*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),o.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(o[f]/e+1)/2,d.y=(o[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ye extends cn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],m=[];let c=0;const v=[],p=n/2;let g=0;M(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(m,2));function M(){const b=new U,P=new U;let E=0;const _=(t-e)/n;for(let y=0;y<=s;y++){const F=[],L=y/s,R=L*(t-e)+e;for(let O=0;O<=r;O++){const D=O/r,k=D*l+a,z=Math.sin(k),$=Math.cos(k);P.x=R*z,P.y=-L*n+p,P.z=R*$,h.push(P.x,P.y,P.z),b.set(z,_,$).normalize(),f.push(b.x,b.y,b.z),m.push(D,1-L),F.push(c++)}v.push(F)}for(let y=0;y<r;y++)for(let F=0;F<s;F++){const L=v[F][y],R=v[F+1][y],O=v[F+1][y+1],D=v[F][y+1];(e>0||F!==0)&&(d.push(L,R,D),E+=3),(t>0||F!==s-1)&&(d.push(R,O,D),E+=3)}u.addGroup(g,E,0),g+=E}function A(b){const P=c,E=new ie,_=new U;let y=0;const F=b===!0?e:t,L=b===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,p*L,0),f.push(0,L,0),m.push(.5,.5),c++;const R=c;for(let O=0;O<=r;O++){const k=O/r*l+a,z=Math.cos(k),$=Math.sin(k);_.x=F*$,_.y=p*L,_.z=F*z,h.push(_.x,_.y,_.z),f.push(0,L,0),E.x=z*.5+.5,E.y=$*.5*L+.5,m.push(E.x,E.y),c++}for(let O=0;O<r;O++){const D=P+O,k=R+O;b===!0?d.push(k,k+1,D):d.push(k+1,k,D),y+=3}u.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn extends Ye{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=n[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const d=n[r],f=n[r+1]-d,m=(o-d)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ie:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,r=[],s=[],o=[],a=new U,l=new Pt;for(let m=0;m<=e;m++){const c=m/e;r[m]=this.getTangentAt(c,new U)}s[0]=new U,o[0]=new U;let u=Number.MAX_VALUE;const d=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);d<=u&&(u=d,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const c=Math.acos(ot(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,c))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ot(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let c=1;c<=e;c++)s[c].applyMatrix4(l.makeRotationAxis(r[c],m*c)),o[c].crossVectors(r[c],s[c])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Pa extends Nn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=u-this.aY;l=f*d-m*h+this.aX,u=f*h+m*d+this.aY}return n.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jd extends Pa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function La(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,d,h){let f=(o-s)/u-(a-s)/(u+d)+(a-o)/d,m=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,m*=d,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Ll=new U,Il=new U,mo=new La,go=new La,_o=new La;class Qd extends Nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,d;this.closed||a>0?u=r[(a-1)%s]:(Il.subVectors(r[0],r[1]).add(r[0]),u=Il);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ll.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let c=Math.pow(u.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(d),m);v<1e-4&&(v=1),c<1e-4&&(c=v),p<1e-4&&(p=v),mo.initNonuniformCatmullRom(u.x,h.x,f.x,d.x,c,v,p),go.initNonuniformCatmullRom(u.y,h.y,f.y,d.y,c,v,p),_o.initNonuniformCatmullRom(u.z,h.z,f.z,d.z,c,v,p)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(u.x,h.x,f.x,d.x,this.tension),go.initCatmullRom(u.y,h.y,f.y,d.y,this.tension),_o.initCatmullRom(u.z,h.z,f.z,d.z,this.tension));return n.set(mo.calc(l),go.calc(l),_o.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dl(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function jd(i,e){const t=1-i;return t*t*e}function eh(i,e){return 2*(1-i)*i*e}function th(i,e){return i*i*e}function yr(i,e,t,n){return jd(i,e)+eh(i,t)+th(i,n)}function nh(i,e){const t=1-i;return t*t*t*e}function ih(i,e){const t=1-i;return 3*t*t*i*e}function rh(i,e){return 3*(1-i)*i*i*e}function sh(i,e){return i*i*i*e}function br(i,e,t,n,r){return nh(i,e)+ih(i,t)+rh(i,n)+sh(i,r)}class Zc extends Nn{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(br(e,r.x,s.x,o.x,a.x),br(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class oh extends Nn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(br(e,r.x,s.x,o.x,a.x),br(e,r.y,s.y,o.y,a.y),br(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kc extends Nn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ah extends Nn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jc extends Nn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(yr(e,r.x,s.x,o.x),yr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lh extends Nn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(yr(e,r.x,s.x,o.x),yr(e,r.y,s.y,o.y),yr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qc extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],d=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Dl(a,l.x,u.x,d.x,h.x),Dl(a,l.y,u.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ie().fromArray(r))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:Jd,CatmullRomCurve3:Qd,CubicBezierCurve:Zc,CubicBezierCurve3:oh,EllipseCurve:Pa,LineCurve:Kc,LineCurve3:ah,QuadraticBezierCurve:Jc,QuadraticBezierCurve3:lh,SplineCurve:Qc});class ch extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const d=l[u];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ha[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Nl extends ch{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Kc(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Jc(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Zc(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+u,t+d,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const u=new Pa(e,t,n,r,s,o,a,l);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ms extends Nl{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Nl().fromJSON(r))}return this}}function uh(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=jc(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(n&&(s=mh(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let d=a,h=l;for(let f=t;f<r;f+=t){const m=i[f],c=i[f+1];m<a&&(a=m),c<l&&(l=c),m>d&&(d=m),c>h&&(h=c)}u=Math.max(d-a,h-l),u=u!==0?32767/u:0}return Ar(s,o,t,a,l,u,0),o}function jc(i,e,t,n,r){let s;if(r===Th(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ul(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ul(o/n|0,i[o],i[o+1],s);return s&&er(s,s.next)&&(Rr(s),s=s.next),s}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Sh(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,u=i.next;if(s?hh(i,n,r,s):dh(i)){e.push(l.i,i.i,u.i),Rr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=fh(Ri(i),e),Ar(i,e,t,n,r,s,2)):o===2&&ph(i,e,t,n,r,s):Ar(Ri(i),e,t,n,r,s,1);break}}}function dh(i){const e=i.prev,t=i,n=i.next;if(Ct(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,u=n.y,d=Math.min(r,s,o),h=Math.min(a,l,u),f=Math.max(r,s,o),m=Math.max(a,l,u);let c=n.next;for(;c!==e;){if(c.x>=d&&c.x<=f&&c.y>=h&&c.y<=m&&xr(r,a,s,l,o,u,c.x,c.y)&&Ct(c.prev,c,c.next)>=0)return!1;c=c.next}return!0}function hh(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Ct(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,d=r.y,h=s.y,f=o.y,m=Math.min(a,l,u),c=Math.min(d,h,f),v=Math.max(a,l,u),p=Math.max(d,h,f),g=fa(m,c,e,t,n),M=fa(v,p,e,t,n);let A=i.prevZ,b=i.nextZ;for(;A&&A.z>=g&&b&&b.z<=M;){if(A.x>=m&&A.x<=v&&A.y>=c&&A.y<=p&&A!==r&&A!==o&&xr(a,d,l,h,u,f,A.x,A.y)&&Ct(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=m&&b.x<=v&&b.y>=c&&b.y<=p&&b!==r&&b!==o&&xr(a,d,l,h,u,f,b.x,b.y)&&Ct(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=g;){if(A.x>=m&&A.x<=v&&A.y>=c&&A.y<=p&&A!==r&&A!==o&&xr(a,d,l,h,u,f,A.x,A.y)&&Ct(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=M;){if(b.x>=m&&b.x<=v&&b.y>=c&&b.y<=p&&b!==r&&b!==o&&xr(a,d,l,h,u,f,b.x,b.y)&&Ct(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function fh(i,e){let t=i;do{const n=t.prev,r=t.next.next;!er(n,r)&&tu(n,t,t.next,r)&&Cr(n,r)&&Cr(r,n)&&(e.push(n.i,t.i,r.i),Rr(t),Rr(t.next),t=i=r),t=t.next}while(t!==i);return Ri(t)}function ph(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bh(o,a)){let l=nu(o,a);o=Ri(o,o.next),l=Ri(l,l.next),Ar(o,e,t,n,r,s,0),Ar(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mh(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,u=jc(i,a,l,n,!1);u===u.next&&(u.steiner=!0),r.push(yh(u))}r.sort(gh);for(let s=0;s<r.length;s++)t=_h(r[s],t);return t}function gh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function _h(i,e){const t=vh(i,e);if(!t)return e;const n=nu(t,i);return Ri(n,n.next),Ri(t,t.next)}function vh(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&eu(r<u?n:s,r,l,u,r<u?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);Cr(t,i)&&(h<d||h===d&&(t.x>o.x||t.x===o.x&&xh(o,t)))&&(o=t,d=h)}t=t.next}while(t!==a);return o}function xh(i,e){return Ct(i.prev,i,e.prev)<0&&Ct(e.next,i,i.next)<0}function Sh(i,e,t,n){let r=i;do r.z===0&&(r.z=fa(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Mh(r)}function Mh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function fa(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eu(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function xr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&eu(i,e,t,n,r,s,o,a)}function bh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Eh(i,e)&&(Cr(i,e)&&Cr(e,i)&&wh(i,e)&&(Ct(i.prev,i,e.prev)||Ct(i,e.prev,e))||er(i,e)&&Ct(i.prev,i,i.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function tu(i,e,t,n){const r=is(Ct(i,e,t)),s=is(Ct(i,e,n)),o=is(Ct(t,n,i)),a=is(Ct(t,n,e));return!!(r!==s&&o!==a||r===0&&ns(i,t,e)||s===0&&ns(i,n,e)||o===0&&ns(t,i,n)||a===0&&ns(t,e,n))}function ns(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function is(i){return i>0?1:i<0?-1:0}function Eh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cr(i,e){return Ct(i.prev,i,i.next)<0?Ct(i,e,i.next)>=0&&Ct(i,i.prev,e)>=0:Ct(i,e,i.prev)<0||Ct(i,i.next,e)<0}function wh(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nu(i,e){const t=pa(i.i,i.x,i.y),n=pa(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ul(i,e,t,n){const r=pa(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pa(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Th(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ah{static triangulate(e,t,n=2){return uh(e,t,n)}}class $i{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return $i.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Fl(e),Ol(n,e);let o=e.length;t.forEach(Fl);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ol(n,t[l]);const a=Ah.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Fl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ol(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ts extends cn{constructor(e=new ms([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,c=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ch;let A,b=!1,P,E,_,y;if(g){A=g.getSpacedPoints(d),b=!0,f=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(d,ne),E=new U,_=new U,y=new U}f||(p=0,m=0,c=0,v=0);const F=a.extractPoints(u);let L=F.shape;const R=F.holes;!$i.isClockWise(L)&&(L=L.reverse());for(let ne=0,pe=R.length;ne<pe;ne++){const de=R[ne];$i.isClockWise(de)&&(R[ne]=de.reverse())}function D(ne){const de=10000000000000001e-36;let Ie=ne[0];for(let _e=1;_e<=ne.length;_e++){const Ke=_e%ne.length,T=ne[Ke],ee=T.x-Ie.x,ue=T.y-Ie.y,Le=ee*ee+ue*ue,C=Math.max(Math.abs(T.x),Math.abs(T.y),Math.abs(Ie.x),Math.abs(Ie.y)),me=de*C*C;if(Le<=me){ne.splice(Ke,1),_e--;continue}Ie=T}}D(L),R.forEach(D);const k=R.length,z=L;for(let ne=0;ne<k;ne++){const pe=R[ne];L=L.concat(pe)}function $(ne,pe,de){return pe||gt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,de)}const B=L.length;function Q(ne,pe,de){let Ie,_e,Ke;const T=ne.x-pe.x,ee=ne.y-pe.y,ue=de.x-ne.x,Le=de.y-ne.y,C=T*T+ee*ee,me=T*Le-ee*ue;if(Math.abs(me)>Number.EPSILON){const re=Math.sqrt(C),Ee=Math.sqrt(ue*ue+Le*Le),ce=pe.x-ee/re,bt=pe.y+T/re,We=de.x-Le/Ee,Je=de.y+ue/Ee,w=((We-ce)*Le-(Je-bt)*ue)/(T*Le-ee*ue);Ie=ce+T*w-ne.x,_e=bt+ee*w-ne.y;const x=Ie*Ie+_e*_e;if(x<=2)return new ie(Ie,_e);Ke=Math.sqrt(x/2)}else{let re=!1;T>Number.EPSILON?ue>Number.EPSILON&&(re=!0):T<-Number.EPSILON?ue<-Number.EPSILON&&(re=!0):Math.sign(ee)===Math.sign(Le)&&(re=!0),re?(Ie=-ee,_e=T,Ke=Math.sqrt(C)):(Ie=T,_e=ee,Ke=Math.sqrt(C/2))}return new ie(Ie/Ke,_e/Ke)}const W=[];for(let ne=0,pe=z.length,de=pe-1,Ie=ne+1;ne<pe;ne++,de++,Ie++)de===pe&&(de=0),Ie===pe&&(Ie=0),W[ne]=Q(z[ne],z[de],z[Ie]);const te=[];let fe,Re=W.concat();for(let ne=0,pe=k;ne<pe;ne++){const de=R[ne];fe=[];for(let Ie=0,_e=de.length,Ke=_e-1,T=Ie+1;Ie<_e;Ie++,Ke++,T++)Ke===_e&&(Ke=0),T===_e&&(T=0),fe[Ie]=Q(de[Ie],de[Ke],de[T]);te.push(fe),Re=Re.concat(fe)}let Xe;if(p===0)Xe=$i.triangulateShape(z,R);else{const ne=[],pe=[];for(let de=0;de<p;de++){const Ie=de/p,_e=m*Math.cos(Ie*Math.PI/2),Ke=c*Math.sin(Ie*Math.PI/2)+v;for(let T=0,ee=z.length;T<ee;T++){const ue=$(z[T],W[T],Ke);ze(ue.x,ue.y,-_e),Ie===0&&ne.push(ue)}for(let T=0,ee=k;T<ee;T++){const ue=R[T];fe=te[T];const Le=[];for(let C=0,me=ue.length;C<me;C++){const re=$(ue[C],fe[C],Ke);ze(re.x,re.y,-_e),Ie===0&&Le.push(re)}Ie===0&&pe.push(Le)}}Xe=$i.triangulateShape(ne,pe)}const Y=Xe.length,ye=c+v;for(let ne=0;ne<B;ne++){const pe=f?$(L[ne],Re[ne],ye):L[ne];b?(_.copy(P.normals[0]).multiplyScalar(pe.x),E.copy(P.binormals[0]).multiplyScalar(pe.y),y.copy(A[0]).add(_).add(E),ze(y.x,y.y,y.z)):ze(pe.x,pe.y,0)}for(let ne=1;ne<=d;ne++)for(let pe=0;pe<B;pe++){const de=f?$(L[pe],Re[pe],ye):L[pe];b?(_.copy(P.normals[ne]).multiplyScalar(de.x),E.copy(P.binormals[ne]).multiplyScalar(de.y),y.copy(A[ne]).add(_).add(E),ze(y.x,y.y,y.z)):ze(de.x,de.y,h/d*ne)}for(let ne=p-1;ne>=0;ne--){const pe=ne/p,de=m*Math.cos(pe*Math.PI/2),Ie=c*Math.sin(pe*Math.PI/2)+v;for(let _e=0,Ke=z.length;_e<Ke;_e++){const T=$(z[_e],W[_e],Ie);ze(T.x,T.y,h+de)}for(let _e=0,Ke=R.length;_e<Ke;_e++){const T=R[_e];fe=te[_e];for(let ee=0,ue=T.length;ee<ue;ee++){const Le=$(T[ee],fe[ee],Ie);b?ze(Le.x,Le.y+A[d-1].y,A[d-1].x+de):ze(Le.x,Le.y,h+de)}}}De(),ke();function De(){const ne=r.length/3;if(f){let pe=0,de=B*pe;for(let Ie=0;Ie<Y;Ie++){const _e=Xe[Ie];xt(_e[2]+de,_e[1]+de,_e[0]+de)}pe=d+p*2,de=B*pe;for(let Ie=0;Ie<Y;Ie++){const _e=Xe[Ie];xt(_e[0]+de,_e[1]+de,_e[2]+de)}}else{for(let pe=0;pe<Y;pe++){const de=Xe[pe];xt(de[2],de[1],de[0])}for(let pe=0;pe<Y;pe++){const de=Xe[pe];xt(de[0]+B*d,de[1]+B*d,de[2]+B*d)}}n.addGroup(ne,r.length/3-ne,0)}function ke(){const ne=r.length/3;let pe=0;be(z,pe),pe+=z.length;for(let de=0,Ie=R.length;de<Ie;de++){const _e=R[de];be(_e,pe),pe+=_e.length}n.addGroup(ne,r.length/3-ne,1)}function be(ne,pe){let de=ne.length;for(;--de>=0;){const Ie=de;let _e=de-1;_e<0&&(_e=ne.length-1);for(let Ke=0,T=d+p*2;Ke<T;Ke++){const ee=B*Ke,ue=B*(Ke+1),Le=pe+Ie+ee,C=pe+_e+ee,me=pe+_e+ue,re=pe+Ie+ue;Ge(Le,C,me,re)}}}function ze(ne,pe,de){l.push(ne),l.push(pe),l.push(de)}function xt(ne,pe,de){nt(ne),nt(pe),nt(de);const Ie=r.length/3,_e=M.generateTopUV(n,r,Ie-3,Ie-2,Ie-1);ct(_e[0]),ct(_e[1]),ct(_e[2])}function Ge(ne,pe,de,Ie){nt(ne),nt(pe),nt(Ie),nt(pe),nt(de),nt(Ie);const _e=r.length/3,Ke=M.generateSideWallUV(n,r,_e-6,_e-3,_e-2,_e-1);ct(Ke[0]),ct(Ke[1]),ct(Ke[3]),ct(Ke[1]),ct(Ke[2]),ct(Ke[3])}function nt(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function ct(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rh(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ha[r.type]().fromJSON(r)),new Ts(n,e.options)}}const Ch={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],u=e[r*3],d=e[r*3+1];return[new ie(s,o),new ie(a,l),new ie(u,d)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[n*3],d=e[n*3+1],h=e[n*3+2],f=e[r*3],m=e[r*3+1],c=e[r*3+2],v=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-d)<Math.abs(o-u)?[new ie(o,1-l),new ie(u,1-h),new ie(f,1-c),new ie(v,1-g)]:[new ie(a,1-l),new ie(d,1-h),new ie(m,1-c),new ie(p,1-g)]}};function Rh(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Mi extends cn{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],d=1/t,h=new U,f=new ie,m=new U,c=new U,v=new U;let p=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,m.x=g*1,m.y=-p,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,m.x=g*1,m.y=-p,m.z=g*0,c.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(c)}for(let M=0;M<=t;M++){const A=n+M*d*r,b=Math.sin(A),P=Math.cos(A);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*P,o.push(h.x,h.y,h.z),f.x=M/t,f.y=E/(e.length-1),a.push(f.x,f.y);const _=l[3*E+0]*b,y=l[3*E+1],F=l[3*E+0]*P;u.push(_,y,F)}}for(let M=0;M<t;M++)for(let A=0;A<e.length-1;A++){const b=A+M*e.length,P=b,E=b+e.length,_=b+e.length+1,y=b+1;s.push(P,E,y),s.push(_,y,E)}this.setIndex(s),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.points,e.segments,e.phiStart,e.phiLength)}}class or extends cn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),u=a+1,d=l+1,h=e/a,f=t/l,m=[],c=[],v=[],p=[];for(let g=0;g<d;g++){const M=g*f-o;for(let A=0;A<u;A++){const b=A*h-s;c.push(b,-M,0),v.push(0,0,1),p.push(A/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){const A=M+u*g,b=M+u*(g+1),P=M+1+u*(g+1),E=M+1+u*g;m.push(A,b,E),m.push(b,P,E)}this.setIndex(m),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xt extends cn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let u=0;const d=[],h=new U,f=new U,m=[],c=[],v=[],p=[];for(let g=0;g<=n;g++){const M=[],A=g/n,b=o+A*a,P=e*Math.cos(b),E=Math.sqrt(e*e-P*P);let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const F=y/t,L=r+F*s;h.x=-E*Math.cos(L),h.y=P,h.z=E*Math.sin(L),c.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),p.push(F+_,1-A),M.push(u++)}d.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const A=d[g][M+1],b=d[g][M],P=d[g+1][M],E=d[g+1][M+1];(g!==0||o>0)&&m.push(A,b,E),(g!==n-1||l<Math.PI)&&m.push(b,P,E)}this.setIndex(m),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jt extends cn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],u=[],d=[],h=[],f=new U,m=new U,c=new U;for(let v=0;v<=n;v++){const p=o+v/n*a;for(let g=0;g<=r;g++){const M=g/r*s;m.x=(e+t*Math.cos(p))*Math.cos(M),m.y=(e+t*Math.cos(p))*Math.sin(M),m.z=t*Math.sin(p),u.push(m.x,m.y,m.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),c.subVectors(m,f).normalize(),d.push(c.x,c.y,c.z),h.push(g/r),h.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=r;p++){const g=(r+1)*v+p-1,M=(r+1)*(v-1)+p-1,A=(r+1)*(v-1)+p,b=(r+1)*v+p;l.push(g,M,b),l.push(M,A,b)}this.setIndex(l),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(d,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function tr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Bl(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bl(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=tr(i[t]);for(const r in n)e[r]=n[r]}return e}function Bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ph(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Lh={clone:tr,merge:Zt};var Ih=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends Ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ih,this.fragmentShader=Dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(r.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(r.value);break;case"v3":this.uniforms[n].value=new U().fromArray(r.value);break;case"v4":this.uniforms[n].value=new At().fromArray(r.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Nh extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Uh extends Ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fh extends Ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rs=new U,ss=new sr,En=new U;class ru extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rs,ss,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rs,ss,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rs,ss,En.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ti=new U,kl=new ie,zl=new ie;class an extends ru{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,kl,zl),t.subVectors(zl,kl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/u,r*=o.width/l,n*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Oh extends ru{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gi=-90,Hi=1;class Ia extends Kn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(Gi,Hi,e,t);r.layers=this.layers,this.add(r);const s=new an(Gi,Hi,e,t);s.layers=this.layers,this.add(s);const o=new an(Gi,Hi,e,t);o.layers=this.layers,this.add(o);const a=new an(Gi,Hi,e,t);a.layers=this.layers,this.add(a);const l=new an(Gi,Hi,e,t);l.layers=this.layers,this.add(l);const u=new an(Gi,Hi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),c=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,f,m),e.xr.enabled=c,n.texture.needsPMREMUpdate=!0}}class Bh extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Gl(i,e,t,n){const r=kh(n);switch(t){case Dc:return i*e;case Uc:return i*e/r.components*r.byteLength;case ya:return i*e/r.components*r.byteLength;case Ti:return i*e*2/r.components*r.byteLength;case ba:return i*e*2/r.components*r.byteLength;case Nc:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case Ea:return i*e*4/r.components*r.byteLength;case ds:case hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fs:case ps:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:case Fo:return Math.max(i,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:case zo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case xs:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ia:case ra:case sa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oa:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ss:case la:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kh(i){switch(i){case dn:case Rc:return{byteLength:1,components:1};case Tr:case Pc:case Dn:return{byteLength:2,components:1};case Sa:case Ma:return{byteLength:2,components:4};case In:case xa:case Sn:return{byteLength:4,components:1};case Lc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:va}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=va);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function su(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zh(i){const e=new WeakMap;function t(l,u){const d=l.array,h=l.usage,f=d.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,d,h),l.onUploadCallback();let c;if(d instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)c=i.HALF_FLOAT;else if(d instanceof Uint16Array)c=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)c=i.SHORT;else if(d instanceof Uint32Array)c=i.UNSIGNED_INT;else if(d instanceof Int32Array)c=i.INT;else if(d instanceof Int8Array)c=i.BYTE;else if(d instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:c,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,d){const h=u.array,f=u.updateRanges;if(i.bindBuffer(d,l),f.length===0)i.bufferSubData(d,0,h);else{f.sort(r);let m=0;for(let c=1;c<f.length;c++){const v=f[m],p=f[c];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,f[m]=p)}f.length=m+1;for(let c=0,v=f.length;c<v;c++){const p=f[c];i.bufferSubData(d,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l,u){return l.start-u.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,u),d.version=l.version}}return{get:s,remove:o,update:a}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
#endif`,Kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,hf=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Df=`#ifdef USE_ANISOTROPY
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,kf=`uniform sampler2D dfgLUT;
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
}`,zf=`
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
#endif`,Gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform float backgroundBlurriness;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,Zp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,dm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,xm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Gh,alphahash_pars_fragment:Hh,alphamap_fragment:Vh,alphamap_pars_fragment:Wh,alphatest_fragment:Xh,alphatest_pars_fragment:$h,aomap_fragment:qh,aomap_pars_fragment:Yh,batching_pars_vertex:Zh,batching_vertex:Kh,begin_vertex:Jh,beginnormal_vertex:Qh,bsdfs:jh,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:sf,clipping_planes_vertex:of,color_fragment:af,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:uf,common:df,defaultnormal_vertex:hf,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:_f,colorspace_pars_fragment:vf,envmap_fragment:xf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:Mf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Df,envmap_vertex:bf,fog_vertex:Ef,fog_pars_vertex:wf,fog_fragment:Tf,fog_pars_fragment:Af,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Rf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Lf,lights_pars_begin:If,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:kf,lights_fragment_begin:zf,lights_fragment_maps:Gf,lights_fragment_end:Hf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:qf,map_fragment:Yf,map_pars_fragment:Zf,map_particle_fragment:Kf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:jf,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:rp,normal_fragment_begin:sp,normal_fragment_maps:op,normal_pars_fragment:ap,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:_p,project_vertex:vp,dithering_fragment:xp,dithering_pars_fragment:Sp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Ep,shadowmap_vertex:wp,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:Cp,skinning_vertex:Rp,skinnormal_vertex:Pp,specularmap_fragment:Lp,specularmap_pars_fragment:Ip,tonemapping_fragment:Dp,tonemapping_pars_fragment:Np,transmission_fragment:Up,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:kp,worldpos_vertex:zp,background_vert:Gp,background_frag:Hp,backgroundCube_vert:Vp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:$p,depth_vert:qp,depth_frag:Yp,distance_vert:Zp,distance_frag:Kp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:jp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:rm,meshmatcap_vert:sm,meshmatcap_frag:om,meshnormal_vert:am,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:um,meshphysical_vert:dm,meshphysical_frag:hm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:_m,shadow_frag:vm,sprite_vert:xm,sprite_frag:Sm};class Da extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qe(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:qi});s.uniforms.tEquirect.value=t;const o=new lt(r,s),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=tn),new Ia(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class ou{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new lt(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function As(i,e,t){return new Da(i,{minFilter:Ji,generateMipmaps:e,type:Dn,colorSpace:Ms,depthBuffer:t})}function ar(i,e,t){return new Zn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:nn,blending:qi,depthTest:!1,depthWrite:!1})}function Hl(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vl(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Mm=256,Wl=256,ym=512;class bm{constructor(e){this._cubeMapGenerator=new ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(ua(6/s),16),Mm),a=Math.min(2*o,Wl),l=2/a,u=2/o,d=Math.max(Math.sqrt(Math.max(s*s-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=As(o,!1,!1),n.texture.minFilter=tn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Em());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,r=e.mapping===ci||e.mapping===wi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ua(r),Wl),ym);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=As(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Em(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ce={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Cn={basic:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Zt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Zt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Zt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ht(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Zt([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Zt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Zt([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Zt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Zt([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Zt([Ce.common,Ce.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Zt([Ce.lights,Ce.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Cn.physical={uniforms:Zt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const os={r:0,b:0,g:0},wm=new Pt,au=new tt;au.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e,t,n,r,s){const o=new ht(0);let a=r===!0?0:1,l,u,d=null,h=0,f=null,m=new WeakMap,c=null;function v(P){let E=P.isScene===!0?P.background:null;if(E&&E.isTexture){const _=E.mapping;(_===ci||_===wi||_===cs||_===us)&&P.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(P):E=e.get(E)}return E}function p(P){const E=P.background;let _=m.get(P);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(P,_));const y=P.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==y){const F=E.image;if(!(F&&(E.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;c===null&&(c=new bm(i)),_.renderTarget=c.fromTexture(E,y,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function g(P){let E=!1;const _=v(P);_===null?A(o,a):_&&_.isColor&&(A(_,1),E=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(P,E){const _=v(E);_&&_.isCubeTexture?(u===void 0&&(u=new lt(new qe(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:tr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(au),u.material.toneMapped=dt.getTransfer(_.colorSpace)!==vt,(d!==_||h!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new lt(new or(2,2),new Zn({name:"BackgroundMaterial",uniforms:tr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function A(P,E){P.getRGB(os,iu(i)),t.buffers.color.setClear(os.r,os.g,os.b,E,s)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,c!==null&&(c.dispose(),c=null)}return{getClearColor:function(){return o},setClearColor:function(P,E=1){o.set(P),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,A(o,a)},render:g,addToRenderList:M,dispose:b}}function Am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(R,O,D,k,z){let $=!1;const B=h(R,k,D,O);s!==B&&(s=B,u(s.object)),$=m(R,k,D,z),$&&c(R,k,D,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(R,O,D,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function u(R){return i.bindVertexArray(R)}function d(R){return i.deleteVertexArray(R)}function h(R,O,D,k){const z=k.wireframe===!0;let $=n[O.id];$===void 0&&($={},n[O.id]=$);const B=R.isInstancedMesh===!0?R.id:0;let Q=$[B];Q===void 0&&(Q={},$[B]=Q);let W=Q[D.id];W===void 0&&(W={},Q[D.id]=W);let te=W[z];return te===void 0&&(te=f(l()),W[z]=te),te}function f(R){const O=[],D=[],k=[];for(let z=0;z<t;z++)O[z]=0,D[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:k,object:R,attributes:{},index:null}}function m(R,O,D,k){const z=s.attributes,$=O.attributes;let B=0;const Q=D.getAttributes();for(const W in Q)if(Q[W].location>=0){const fe=z[W];let Re=$[W];if(Re===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(Re=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(Re=R.instanceColor)),fe===void 0||fe.attribute!==Re||Re&&fe.data!==Re.data)return!0;B++}return s.attributesNum!==B||s.index!==k}function c(R,O,D,k){const z={},$=O.attributes;let B=0;const Q=D.getAttributes();for(const W in Q)if(Q[W].location>=0){let fe=$[W];fe===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor));const Re={};Re.attribute=fe,fe&&fe.data&&(Re.data=fe.data),z[W]=Re,B++}s.attributes=z,s.attributesNum=B,s.index=k}function v(){const R=s.newAttributes;for(let O=0,D=R.length;O<D;O++)R[O]=0}function p(R){g(R,0)}function g(R,O){const D=s.newAttributes,k=s.enabledAttributes,z=s.attributeDivisors;D[R]=1,k[R]===0&&(i.enableVertexAttribArray(R),k[R]=1),z[R]!==O&&(i.vertexAttribDivisor(R,O),z[R]=O)}function M(){const R=s.newAttributes,O=s.enabledAttributes;for(let D=0,k=O.length;D<k;D++)O[D]!==R[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function A(R,O,D,k,z,$,B){B===!0?i.vertexAttribIPointer(R,O,D,z,$):i.vertexAttribPointer(R,O,D,k,z,$)}function b(R,O,D,k){v();const z=k.attributes,$=D.getAttributes(),B=O.defaultAttributeValues;for(const Q in $){const W=$[Q];if(W.location>=0){let te=z[Q];if(te===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(te=R.instanceColor)),te!==void 0){const fe=te.normalized,Re=te.itemSize,Xe=e.get(te);if(Xe===void 0)continue;const Y=Xe.buffer,ye=Xe.type,De=Xe.bytesPerElement,ke=ye===i.INT||ye===i.UNSIGNED_INT||te.gpuType===xa;if(te.isInterleavedBufferAttribute){const be=te.data,ze=be.isInterleavedBuffer===!0?be.stride:be.itemSize,xt=te.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Ge=0;Ge<W.locationSize;Ge++)g(W.location+Ge,be.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)p(W.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ge=0;Ge<W.locationSize;Ge++)A(W.location+Ge,Re/W.locationSize,ye,fe,ze*De,(xt+Re/W.locationSize*Ge)*De,ke)}else{if(te.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)g(W.location+be,te.meshPerAttribute);R.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<W.locationSize;be++)p(W.location+be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let be=0;be<W.locationSize;be++)A(W.location+be,Re/W.locationSize,ye,fe,Re*De,Re/W.locationSize*be*De,ke)}}else if(B!==void 0){const fe=B[Q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}M()}function P(){F();for(const R in n){const O=n[R];for(const D in O){const k=O[D];for(const z in k){const $=k[z];for(const B in $)d($[B].object),delete $[B];delete k[z]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;const O=n[R.id];for(const D in O){const k=O[D];for(const z in k){const $=k[z];for(const B in $)d($[B].object),delete $[B];delete k[z]}}delete n[R.id]}function _(R){for(const O in n){const D=n[O];for(const k in D){const z=D[k];if(z[R.id]===void 0)continue;const $=z[R.id];for(const B in $)d($[B].object),delete $[B];delete z[R.id]}}}function y(R){for(const O in n){const D=n[O],k=R.isInstancedMesh===!0?R.id:0,z=D[k];if(z!==void 0){for(const $ in z){const B=z[$];for(const Q in B)d(B[Q].object),delete B[Q];delete z[$]}delete D[k],Object.keys(D).length===0&&delete n[O]}}}function F(){L(),o=!0,s!==r&&(s=r,u(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Cm(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Rm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==Rn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const y=_===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Sn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=l(u);d!==u&&(et("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:c,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:P,samples:E}}function Pm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new ii,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,m){const c=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!r||c===null||c.length===0||s&&!p)s?d(null):u();else{const M=s?0:n,A=M*4;let b=g.clippingState||null;l.value=b,b=d(c,f,A,m);for(let P=0;P!==A;++P)b[P]=t[P];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,m,c){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,c!==!0||p===null){const g=m+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,b=m;A!==v;++A,b+=4)o.copy(h[A]).applyMatrix4(M,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Xl=256,Lm=3,Im=20,lu=256,cu=16,Dm=3,Nm=new U,Um=new ht;class Cs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Nm}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,c=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Um));const p=new Ia(n,r,d);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=c,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xl,ua(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===wi?this._setSize(e.image.length===0?Xl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=As(e,!1,!1),n=Math.log2(e)-Lm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=As(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fm(),this._integrationMaterial=Om());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cu);for(let o=0;o<=n;o++){const a=Cs.lodToRoughness(o,n);if(o>n-Dm)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(lu*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bm());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Fm(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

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
	`)}function Om(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cu}},`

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
	`)}function Bm(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Im}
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
	`)}function km(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===cs||m===us)if(e.has(f)){const c=e.get(f).texture;return a(c,f.mapping)}else{const c=f.image;if(c&&c.height>0){const v=new Da(c.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",u),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,c=m===cs||m===us,v=m===ci||m===wi;if(c||v){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Cs(i)),p=c?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const M=f.image;return c&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Cs(i)),p=c?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",d),p.texture):null}}}return f}function a(f,m){return m===cs?f.mapping=ci:m===us&&(f.mapping=wi),f}function l(f){let m=0;const c=6;for(let v=0;v<c;v++)f[v]!==void 0&&m++;return m===c}function u(f){const m=f.target;m.removeEventListener("dispose",u);const c=e.get(m);c!==void 0&&(e.delete(m),c.dispose())}function d(f){const m=f.target;m.removeEventListener("dispose",d);const c=t.get(m);c!==void 0&&(t.delete(m),c.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function zm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Wn("WebGLRenderer: "+n+" extension not supported."),r}}}function Gm(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(c=>delete r[c]);function a(c){l(c.target)}function l(c){c.index!==null&&e.remove(c.index);for(const p in c.attributes)e.remove(c.attributes[p]);c.removeEventListener("dispose",a),delete r[c.id],o.unregister(c);const v=s.get(c);v&&(e.remove(v),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function u(c,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function d(c){const v=c.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function h(c){const v=c.index,p=c.attributes.position;let g=0;if(p===void 0)return;const M=v!==null?v.count:p.count-1,A=p.count>=65535?Wc:Vc,b=new A(Math.ceil(M/3)*6,1),P=b.array;if(v!==null){const _=v.array;g=v.version;for(let y=0,F=0;y<M;y+=3){const L=_[y+0],R=_[y+1],O=_[y+2];P[F++]=L,P[F++]=R,P[F++]=R,P[F++]=O,P[F++]=O,P[F++]=L}}else{g=p.version;for(let _=0,y=0;_<M;_+=3){const F=_+0,L=_+1,R=_+2;P[y++]=F,P[y++]=L,P[y++]=L,P[y++]=R,P[y++]=R,P[y++]=F}}b.version=g;const E=s.get(c);E&&e.remove(E),s.set(c,b)}function f(c){const v=s.get(c);if(v){const p=c.index;p!==null&&v.version<p.version&&h(c)}else h(c);return s.get(c)}function m(){for(const c in r){const v=r[c].deref();v!==void 0&&l(v)}}return{get:u,update:d,getWireframeAttribute:f,dispose:m}}function Hm(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),t.update(f,n,1)}function u(h,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,h*o,m),t.update(f,n,m))}function d(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,m);let v=0;for(let p=0;p<m;p++)v+=f[p];t.update(v,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function Vm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wm(i,e,t){const n=new WeakMap,r=new At;function s(o,a,l){const u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let L=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",L)};var m=L;f!==void 0&&f.texture.dispose();const c=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let b=0;c===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let P=a.attributes.position.count*b,E=1;P>e.maxTextureSize&&(E=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const _=new Float32Array(P*E*4*h),y=new zc(_,P,E,h);y.type=Sn,y.needsUpdate=!0;const F=b*4;for(let R=0;R<h;R++){const O=g[R],D=M[R],k=A[R],z=P*E*4*R;for(let $=0;$<O.count;$++){const B=$*F;c===!0&&(r.fromBufferAttribute(O,$),_[z+B+0]=r.x,_[z+B+1]=r.y,_[z+B+2]=r.z,_[z+B+3]=0),v===!0&&(r.fromBufferAttribute(D,$),_[z+B+4]=r.x,_[z+B+5]=r.y,_[z+B+6]=r.z,_[z+B+7]=0),p===!0&&(r.fromBufferAttribute(k,$),_[z+B+8]=r.x,_[z+B+9]=r.y,_[z+B+10]=r.z,_[z+B+11]=k.itemSize===4?r.w:1)}}f={count:h,texture:y,size:new ie(P,E)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let c=0;for(let p=0;p<u.length;p++)c+=u[p];const v=a.morphTargetsRelative?1:1-c;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Xm(i,e,t,n,r){let s=new WeakMap;function o(u){const d=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==d&&(m.update(),s.set(m,d))}return f}function a(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}const $m={[Mc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[bc]:"CINEON_TONE_MAPPING",[Ec]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ac]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function qm(i,e,t,n,r,s){const o=new Ln(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const d=new cn;d.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new yt([0,2,0,0,2,0],2));const h=new Nh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(d,h),m=new Oh(-1,1,1,-1,0,1);let c=null,v=null,p=!1,g,M=null,A=[],b=!1,P=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let y=0;y<A.length;y++){const F=A[y];F.setSize&&F.setSize(E,_)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;const _=o.width,y=o.height;A.length>0&&a===null&&(a=new Ln(_,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(_,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));const F=r===!0&&A.some(L=>L.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&u===null&&(u=new ji(_,y),s===!0&&(u.format=zn,u.type=Qi)),o.dispose(),o.depthTexture=F?u:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let L=0;L<A.length;L++){const R=A[L];R.setSize&&R.setSize(_,y),F&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,_){if(p||E.toneMapping===Xn&&A.length===0)return!1;if(M=_,_!==null){const y=_.width,F=_.height;(o.width!==y||o.height!==F)&&this.setSize(y,F)}return b===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Xn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,p=!0;const _=performance.now(),y=(_-P)/1e3;P=_;let F=o,L=a;for(let R=0;R<A.length;R++){const O=A[R];O.enabled!==!1&&(O.render(E,L,F,y),O.needsSwap!==!1&&(F=L,L=L===a?l:a))}if(c!==E.outputColorSpace||v!==E.toneMapping){c=E.outputColorSpace,v=E.toneMapping,h.defines={},dt.getTransfer(c)===vt&&(h.defines.SRGB_TRANSFER="");const R=$m[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=F.texture,E.setRenderTarget(M),E.render(f,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),d.dispose(),h.dispose()}}const uu=new qt,du=new ji(1,1),hu=new qc(1),fu=new zc,pu=new Ld,mu=new $c,$l=[],ql=[],Yl=new Float32Array(16),Zl=new Float32Array(9),Kl=new Float32Array(4);function lr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=$l[r];if(s===void 0&&(s=new Float32Array(r),$l[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Us(i,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Qm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Kl.set(n),i.uniformMatrix2fv(this.addr,!1,Kl),Ft(t,n)}}function jm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Zl.set(n),i.uniformMatrix3fv(this.addr,!1,Zl),Ft(t,n)}}function e0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Yl.set(n),i.uniformMatrix4fv(this.addr,!1,Yl),Ft(t,n)}}function t0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function r0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function s0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Fs(i){return i.version===0&&(i.compareFunction=Bc,i.needsUpdate=!0),i}function c0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Fs(du):s=uu,t.setTexture2D(e||s,r)}function u0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pu,r)}function d0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Fs(hu):s=mu,t.setTextureCube(e||s,r)}function h0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fu,r)}function f0(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Km;case 35666:return Jm;case 35674:return Qm;case 35675:return jm;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return r0;case 5125:return s0;case 36294:return o0;case 36295:return a0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return h0}}function p0(i,e){i.uniform1fv(this.addr,e)}function m0(i,e){const t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function g0(i,e){const t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function _0(i,e){const t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){const t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x0(i,e){const t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S0(i,e){const t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M0(i,e){i.uniform1iv(this.addr,e)}function y0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function E0(i,e){i.uniform4iv(this.addr,e)}function w0(i,e){i.uniform1uiv(this.addr,e)}function T0(i,e){i.uniform2uiv(this.addr,e)}function A0(i,e){i.uniform3uiv(this.addr,e)}function C0(i,e){i.uniform4uiv(this.addr,e)}function R0(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fs(du):o=uu;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function P0(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pu,s[o])}function L0(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fs(hu):o=mu;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function I0(i,e,t){const n=this.cache,r=e.length,s=Us(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),Ft(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fu,s[o])}function D0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return v0;case 35675:return x0;case 35676:return S0;case 5124:case 35670:return M0;case 35667:case 35671:return y0;case 35668:case 35672:return b0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return T0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f0(t.type)}}class U0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D0(t.type)}}class F0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function Jl(i,e){i.seq.push(e),i.map[e.id]=e}function O0(i,e,t){const n=i.name,r=n.length;for(vo.lastIndex=0;;){const s=vo.exec(n),o=vo.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Jl(t,u===void 0?new N0(a,i,e):new U0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new F0(a),Jl(t,h)),t=h}}}class gs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);O0(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Ql(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B0=37297;let k0=0;function z0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const jl=new tt;function G0(i){dt._getMatrix(jl,dt.workingColorSpace,i);const e=`mat3( ${jl.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+z0(i.getShaderSource(e),a)}else return s}function H0(i,e){const t=G0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const V0={[Mc]:"Linear",[yc]:"Reinhard",[bc]:"Cineon",[Ec]:"ACESFilmic",[Tc]:"AgX",[Ac]:"Neutral",[wc]:"Custom"};function W0(i,e){const t=V0[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const as=new U;function X0(){dt.getLuminanceCoefficients(as);const i=as.x.toFixed(4),e=as.y.toFixed(4),t=as.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function q0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Sr(i){return i!==""}function tc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(i){return i.replace(Z0,K0)}function K0(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ma(t)}const J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(i){return i.replace(J0,Q0)}function Q0(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const j0={[ls]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function eg(i){return j0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tg={[wi]:"ENVMAP_MODE_REFRACTION"};function ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ig={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ig[i.combine]||"ENVMAP_BLENDING_NONE"}function sg(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=eg(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ng(t),h=rg(t),f=$0(t),m=q0(s),c=r.createProgram();let v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(v=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?st.tonemapping_pars_fragment:"",t.toneMapping!==Xn?W0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,H0("linearToOutputTexel",t.outputColorSpace),X0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=ma(o),o=tc(o,t),o=nc(o,t),a=ma(a),a=tc(a,t),a=nc(a,t),o=ic(o),a=ic(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=g+v+o,A=g+p+a,b=Ql(r,r.VERTEX_SHADER,M),P=Ql(r,r.FRAGMENT_SHADER,A);r.attachShader(c,b),r.attachShader(c,P),t.index0AttributeName!==void 0?r.bindAttribLocation(c,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(c,0,"position"),r.linkProgram(c);function E(L){if(i.debug.checkShaderErrors){const R=r.getProgramInfoLog(c)||"",O=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(P)||"",k=R.trim(),z=O.trim(),$=D.trim();let B=!0,Q=!0;if(r.getProgramParameter(c,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,c,b,P);else{const W=ec(r,b,"vertex"),te=ec(r,P,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(c,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+W+`
`+te)}else k!==""?et("WebGLProgram: Program Info Log:",k):(z===""||$==="")&&(Q=!1);Q&&(L.diagnostics={runnable:B,programLog:k,vertexShader:{log:z,prefix:v},fragmentShader:{log:$,prefix:p}})}r.deleteShader(b),r.deleteShader(P),_=new gs(r,c),y=Y0(r,c)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(c,B0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(c),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k0++,this.cacheKey=e,this.usedTimes=1,this.program=c,this.vertexShader=b,this.fragmentShader=P,this}let og=0;class ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lg(e),t.set(e,n)),n}}class lg{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}}function cg(i){return i===Ti||i===xs||i===Ss}function ug(i,e,t,n,r,s){const o=new Gc,a=new ag,l=new Set,u=[],d=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function c(_,y,F,L,R,O){const D=L.fog,k=R.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||z,$),Q=f[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=te!==void 0?te.length:0;let Re=0;k.morphAttributes.position!==void 0&&(Re=1),k.morphAttributes.normal!==void 0&&(Re=2),k.morphAttributes.color!==void 0&&(Re=3);let Xe,Y,ye,De;if(Q){const Ae=Cn[Q];Xe=Ae.vertexShader,Y=Ae.fragmentShader}else{Xe=_.vertexShader,Y=_.fragmentShader;const Ae=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,Ae,rt),ye=Ae.id,De=rt.id}const ke=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),ze=R.isInstancedMesh===!0,xt=R.isBatchedMesh===!0,Ge=!!_.map,nt=!!_.matcap,ct=!!B,ne=ct&&B.isPMREMTexture===!0,pe=!!_.aoMap,de=!!_.lightMap,Ie=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,Ke=!!_.displacementMap,T=!!_.emissiveMap,ee=!!_.metalnessMap,ue=!!_.roughnessMap,Le=_.anisotropy>0,C=_.clearcoat>0,me=_.diffuseRoughness>0,re=_.dispersion>0,Ee=_.retroreflectivity>0,ce=_.iridescence>0,bt=_.sheen>0,We=_.transmission>0,Je=Le&&!!_.anisotropyMap,w=C&&!!_.clearcoatMap,x=C&&!!_.clearcoatNormalMap,G=C&&!!_.clearcoatRoughnessMap,oe=me&&!!_.diffuseRoughnessMap,j=ce&&!!_.iridescenceMap,ge=ce&&!!_.iridescenceThicknessMap,xe=bt&&!!_.sheenColorMap,K=bt&&!!_.sheenRoughnessMap,J=!!_.specularMap,ve=!!_.specularColorMap,Ne=!!_.specularIntensityMap,I=We&&!!_.transmissionMap,q=We&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,we=_.alphaTest>0,Te=!!_.alphaHash,$e=!!_.extensions;let le=Xn;_.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(le=i.toneMapping);const it=ne?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Be={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Xe,fragmentShader:Y,defines:_.defines,customVertexShaderID:ye,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:xt,batchingColor:xt&&R._colorsTexture!==null,instancing:ze,instancingColor:ze&&R.instanceColor!==null,instancingMorph:ze&&R.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:nt,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:ne,envMapMaxLod:ne?it.length-1:null,envMapSize:ne?it[0].width:null,aoMap:pe,lightMap:de,bumpMap:Ie,normalMap:_e,displacementMap:Ke,emissiveMap:T,normalMapObjectSpace:_e&&_.normalMapType===dd,normalMapTangentSpace:_e&&_.normalMapType===cl,packedNormalMap:_e&&_.normalMapType===cl&&cg(_.normalMap.format),metalnessMap:ee,roughnessMap:ue,anisotropy:Le,anisotropyMap:Je,clearcoat:C,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:me,diffuseRoughnessMap:oe,dispersion:re,retroreflection:Ee,iridescence:ce,iridescenceMap:j,iridescenceThicknessMap:ge,sheen:bt,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:J,specularColorMap:ve,specularIntensityMap:Ne,transmission:We,transmissionMap:I,thicknessMap:q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Mr&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:we,alphaHash:Te,combine:_.combine,mapUv:Ge&&m(_.map.channel),aoMapUv:pe&&m(_.aoMap.channel),lightMapUv:de&&m(_.lightMap.channel),bumpMapUv:Ie&&m(_.bumpMap.channel),normalMapUv:_e&&m(_.normalMap.channel),displacementMapUv:Ke&&m(_.displacementMap.channel),emissiveMapUv:T&&m(_.emissiveMap.channel),metalnessMapUv:ee&&m(_.metalnessMap.channel),roughnessMapUv:ue&&m(_.roughnessMap.channel),anisotropyMapUv:Je&&m(_.anisotropyMap.channel),clearcoatMapUv:w&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(_.sheenRoughnessMap.channel),specularMapUv:J&&m(_.specularMap.channel),specularColorMapUv:ve&&m(_.specularColorMap.channel),specularIntensityMapUv:Ne&&m(_.specularIntensityMap.channel),transmissionMapUv:I&&m(_.transmissionMap.channel),thicknessMapUv:q&&m(_.thicknessMap.channel),alphaMapUv:he&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||Le),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!k.attributes.uv&&(Ge||he),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Re,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:T&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)y.push(F),y.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(y,_),g(y,_)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){const y=f[_.type];let F;if(y){const L=Cn[y];F=Lh.clone(L.uniforms)}else F=_.uniforms;return F}function A(_,y){let F=d.get(y);return F!==void 0?++F.usedTimes:(F=new sg(i,y,_,r),u.push(F),d.set(y,F)),F}function b(_){if(--_.usedTimes===0){const y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),d.delete(_.cacheKey),_.destroy()}}function P(_){a.remove(_)}function E(){a.dispose()}return{getParameters:c,getProgramCacheKey:v,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:P,programs:u,dispose:E}}function dg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,c,v,p,g){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:m,material:c,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=c,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=p,M.group=g),e++,M}function l(f,m,c,v,p,g,M){M.reversedDepth===!0&&(p=-p);const A=a(f,m,c,v,p,g);c.transmission>0?n.push(A):c.transparent===!0?r.push(A):t.push(A)}function u(f,m,c,v,p,g){const M=a(f,m,c,v,p,g);c.transmission>0?n.unshift(M):c.transparent===!0?r.unshift(M):t.unshift(M)}function d(f,m){t.length>1&&t.sort(f||hg),n.length>1&&n.sort(m||sc),r.length>1&&r.sort(m||sc)}function h(){for(let f=e,m=i.length;f<m;f++){const c=i[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:u,finish:h,sort:d}}function fg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new oc,i.set(n,[o])):r>=s.length?(o=new oc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ht};break;case"SpotLight":t={position:new U,direction:new U,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function mg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let gg=0;function _g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vg(i){const e=new pg,t=mg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new Pt,o=new Pt;function a(u){let d=0,h=0,f=0,m=0,c=0,v=0,p=0,g=0,M=0,A=0,b=0,P=0,E=0,_=0,y=0,F=0;u.sort(_g);for(let R=0,O=u.length;R<O;R++){const D=u[R],k=D.color,z=D.intensity,$=D.distance;let B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ti?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=k.r*z,h+=k.g*z,f+=k.b*z;else if(D.isSunLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[c]=te,n.sunShadowMap[c]=B;const fe=W.getViewportCount();for(let Re=0;Re<fe;Re++)n.sunShadowMatrix[v+Re]=W.getMatrix(Re),n.sunShadowCascade[v+Re]=W._cascadeData[Re];v+=fe,c++}n.sun[m]=Q,m++}else if(D.isDirectionalLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=D.shadow.matrix,P++}n.directional[p]=Q,p++}else if(D.isSpotLight){const Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(k).multiplyScalar(z),Q.distance=$,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[M]=Q;const W=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,W.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[M]=W.matrix,D.castShadow){const te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,n.spotShadow[M]=te,n.spotShadowMap[M]=B,_++}M++}else if(D.isRectAreaLight){const Q=e.get(D);Q.color.copy(k).multiplyScalar(z),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=Q,A++}else if(D.isPointLight){const Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){const W=D.shadow,te=t.get(D);te.shadowIntensity=W.intensity,te.shadowBias=W.bias,te.shadowNormalBias=W.normalBias,te.shadowRadius=W.radius,te.shadowMapSize=W.mapSize,te.shadowCameraNear=W.camera.near,te.shadowCameraFar=W.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=Q,g++}else if(D.isHemisphereLight){const Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(z),Q.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[b]=Q,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const L=n.hash;(L.sunLength!==m||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==A||L.hemiLength!==b||L.numSunShadows!==c||L.numDirectionalShadows!==P||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=p,n.spot.length=M,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=c,n.sunShadowMap.length=c,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-F,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=F,L.sunLength=m,L.directionalLength=p,L.pointLength=g,L.spotLength=M,L.rectAreaLength=A,L.hemiLength=b,L.numSunShadows=c,L.numDirectionalShadows=P,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=y,n.version=gg++)}function l(u,d){let h=0,f=0,m=0,c=0,v=0,p=0;const g=d.matrixWorldInverse;for(let M=0,A=u.length;M<A;M++){const b=u[M];if(b.isSunLight){const P=n.sun[h];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(g),h++}else if(b.isDirectionalLight){const P=n.directional[f];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),f++}else if(b.isSpotLight){const P=n.spot[c];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),c++}else if(b.isRectAreaLight){const P=n.rectArea[v];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const P=n.point[m];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){const P=n.hemi[p];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function ac(i){const e=new vg(i),t=[],n=[],r=[];function s(h){d.camera=h,t.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function xg(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ac(i),e.set(r,[a])):s>=o.length?(a=new ac(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mg=`uniform sampler2D shadow_pass;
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
}`,yg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],bg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lc=new Pt,pr=new U,xo=new U;function Eg(i,e,t){let n=new ws;const r=new ie,s=new ie,o=new At,a=new Uh,l=new Fh,u={},d=t.maxTextureSize,h={[qn]:nn,[nn]:qn,[xn]:xn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Sg,fragmentShader:Mg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const c=new cn;c.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new lt(c,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let g=this.type;this.render=function(E,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Hu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);const F=i.getRenderTarget(),L=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(qi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=g!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(z=>z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,z=E.length;k<z;k++){const $=E[k],B=$.shadow;if(B===void 0){et("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Q=B.getFrameExtents();r.multiply(Q),s.copy(B.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/Q.x),r.x=s.x*Q.x,B.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/Q.y),r.y=s.y*Q.y,B.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===vr){if($.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ln(r.x,r.y,{format:Ti,type:Dn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new ji(r.x,r.y,Sn),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=Yn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt}else $.isPointLight?(B.map=new Da(r.x),B.map.depthTexture=new qc(r.x,In)):(B.map=new Ln(r.x,r.y),B.map.depthTexture=new ji(r.x,r.y,In)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=Yn,this.type===ls?(B.map.depthTexture.compareFunction=W?Oc:Fc,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const te=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,y);const fe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let Re=0;Re<te;Re++){const Xe=B.getCamera(Re);if($.isPointLight){const Y=B.camera,ye=B.matrix,De=$.distance||Y.far;De!==Y.far&&(Y.far=De,Y.updateProjectionMatrix()),pr.setFromMatrixPosition($.matrixWorld),Y.position.copy(pr),xo.copy(Y.position),xo.add(yg[Re]),Y.up.copy(bg[Re]),Y.lookAt(xo),Y.updateMatrixWorld(),ye.makeTranslation(-pr.x,-pr.y,-pr.z),lc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(lc,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(B.map),i.clear());const Y=B.getViewport(Re);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),O.viewport(o)}n=B.getFrustum(Re),b(_,y,Xe,$,fe,this.type)}B.isPointLightShadow!==!0&&this.type===vr&&M(B,y),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,L,R)};function M(E,_){const y=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(r.x,r.y,{format:Ti,type:Dn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,y,f,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,y,m,v,null)}function A(E,_,y,F){let L=null;const R=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)L=R;else if(L=y.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=L.uuid,D=_.uuid;let k=u[O];k===void 0&&(k={},u[O]=k);let z=k[D];z===void 0&&(z=L.clone(),k[D]=z,_.addEventListener("dispose",P)),L=z}if(L.visible=_.visible,L.wireframe=_.wireframe,F===vr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:h[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const O=i.properties.get(L);O.light=y}return L}function b(E,_,y,F,L,R){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===vr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const k=e.update(E),z=E.material;if(Array.isArray(z)){const $=k.groups;for(let B=0,Q=$.length;B<Q;B++){const W=$[B],te=z[W.materialIndex];if(te&&te.visible){const fe=A(E,te,F,R);E.onBeforeShadow(i,E,_,y,k,fe,W),i.renderBufferDirect(y,null,k,fe,E,W),E.onAfterShadow(i,E,_,y,k,fe,W)}}}else if(z.visible){const $=A(E,z,F,R);E.onBeforeShadow(i,E,_,y,k,$,null),i.renderBufferDirect(y,null,k,$,E,null),E.onAfterShadow(i,E,_,y,k,$,null)}}const D=E.children;for(let k=0,z=D.length;k<z;k++)b(D[k],_,y,F,L,R)}function P(E){E.target.removeEventListener("dispose",P);for(const y in u){const F=u[y],L=E.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function wg(i,e){function t(){let I=!1;const q=new At;let ae=null;const he=new At(0,0,0,0);return{setMask:function(we){ae!==we&&!I&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){I=we},setClear:function(we,Te,$e,le,it){it===!0&&(we*=le,Te*=le,$e*=le),q.set(we,Te,$e,le),he.equals(q)===!1&&(i.clearColor(we,Te,$e,le),he.copy(q))},reset:function(){I=!1,ae=null,he.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,ae=null,he=null,we=null;return{setReversed:function(Te){if(q!==Te){const $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),q=Te;const le=we;we=null,this.setClear(le)}},getReversed:function(){return q},setTest:function(Te){Te?be(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(Te){ae!==Te&&!I&&(i.depthMask(Te),ae=Te)},setFunc:function(Te){if(q&&(Te=yd[Te]),he!==Te){switch(Te){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Te}},setLocked:function(Te){I=Te},setClear:function(Te){we!==Te&&(we=Te,q&&(Te=1-Te),i.clearDepth(Te))},reset:function(){I=!1,ae=null,he=null,we=null,q=!1}}}function r(){let I=!1,q=null,ae=null,he=null,we=null,Te=null,$e=null,le=null,it=null;return{setTest:function(Be){I||(Be?be(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Be){q!==Be&&!I&&(i.stencilMask(Be),q=Be)},setFunc:function(Be,Ae,rt){(ae!==Be||he!==Ae||we!==rt)&&(i.stencilFunc(Be,Ae,rt),ae=Be,he=Ae,we=rt)},setOp:function(Be,Ae,rt){(Te!==Be||$e!==Ae||le!==rt)&&(i.stencilOp(Be,Ae,rt),Te=Be,$e=Ae,le=rt)},setLocked:function(Be){I=Be},setClear:function(Be){it!==Be&&(i.clearStencil(Be),it=Be)},reset:function(){I=!1,q=null,ae=null,he=null,we=null,Te=null,$e=null,le=null,it=null}}}const s=new t,o=new n,a=new r;let l={};const u=new WeakMap;let d={},h={},f={},m=new WeakMap,c=[],v=null,p=!1,g=null,M=null,A=null,b=null,P=null,E=null,_=null,y=new ht(0,0,0),F=0,L=!1,R=null,O=null,D=null,k=null,z=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Q>=2);let te=null,fe={};const Re=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),Y=new At().fromArray(Re),ye=new At().fromArray(Xe);function De(I,q,ae,he){const we=new Uint8Array(4),Te=i.createTexture();i.bindTexture(I,Te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<ae;$e++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(q+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Te}const ke={};ke[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(wr),_e(!1),Ke(rl),be(i.CULL_FACE),de(qi);function be(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function ze(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function xt(I,q){return I===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[I]===q?!1:(i.bindFramebuffer(I,q),f[I]=q,!0)}function Ge(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),f[I]||null}function nt(I,q){let ae=c,he=!1;if(I){ae=m.get(q),ae===void 0&&(ae=[],m.set(q,ae));const we=I.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,$e=we.length;Te<$e;Te++)ae[Te]=i.COLOR_ATTACHMENT0+Te;ae.length=we.length,he=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,he=!0);he&&i.drawBuffers(ae)}function ct(I){return v!==I?(i.useProgram(I),v=I,!0):!1}const ne={[Vi]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};ne[$u]=i.MIN,ne[qu]=i.MAX;const pe={[Yu]:i.ZERO,[Zu]:i.ONE,[Ku]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[xc]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function de(I,q,ae,he,we,Te,$e,le,it,Be){if(I===qi){p===!0&&(ze(i.BLEND),p=!1);return}if(p===!1&&(be(i.BLEND),p=!0),I!==Vu){if(I!==g||Be!==L){if((M!==Vi||P!==Vi)&&(i.blendEquation(i.FUNC_ADD),M=Vi,P=Vi),Be)switch(I){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",I);break}else switch(I){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case al:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",I);break}A=null,b=null,E=null,_=null,y.set(0,0,0),F=0,g=I,L=Be}return}we=we||q,Te=Te||ae,$e=$e||he,(q!==M||we!==P)&&(i.blendEquationSeparate(ne[q],ne[we]),M=q,P=we),(ae!==A||he!==b||Te!==E||$e!==_)&&(i.blendFuncSeparate(pe[ae],pe[he],pe[Te],pe[$e]),A=ae,b=he,E=Te,_=$e),(le.equals(y)===!1||it!==F)&&(i.blendColor(le.r,le.g,le.b,it),y.copy(le),F=it),g=I,L=!1}function Ie(I,q){I.side===xn?ze(i.CULL_FACE):be(i.CULL_FACE);let ae=I.side===nn;q&&(ae=!ae),_e(ae),I.blending===Mr&&I.transparent===!1?de(qi):de(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const he=I.stencilWrite;a.setTest(he),he&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function Ke(I){I!==zu?(be(i.CULL_FACE),I!==O&&(I===rl?i.cullFace(i.BACK):I===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),O=I}function T(I){I!==D&&(B&&i.lineWidth(I),D=I)}function ee(I,q,ae){I?(be(i.POLYGON_OFFSET_FILL),(k!==q||z!==ae)&&(k=q,z=ae,o.getReversed()&&(q=-q,ae=-ae),i.polygonOffset(q,ae))):ze(i.POLYGON_OFFSET_FILL)}function ue(I){I?be(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Le(I){I===void 0&&(I=i.TEXTURE0+$-1),te!==I&&(i.activeTexture(I),te=I)}function C(I,q,ae){ae===void 0&&(te===null?ae=i.TEXTURE0+$-1:ae=te);let he=fe[ae];he===void 0&&(he={type:void 0,texture:void 0},fe[ae]=he),(he.type!==I||he.texture!==q)&&(te!==ae&&(i.activeTexture(ae),te=ae),i.bindTexture(I,q||ke[I]),he.type=I,he.texture=q)}function me(){const I=fe[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function ce(){try{i.texSubImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function bt(){try{i.texSubImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function w(){try{i.texStorage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function G(){try{i.texImage2D(...arguments)}catch(I){gt("WebGLState:",I)}}function oe(){try{i.texImage3D(...arguments)}catch(I){gt("WebGLState:",I)}}function j(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function ge(I,q){h[I]!==q&&(i.pixelStorei(I,q),h[I]=q)}function xe(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function J(I,q){let ae=u.get(q);ae===void 0&&(ae=new WeakMap,u.set(q,ae));let he=ae.get(I);he===void 0&&(he=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,he,he),ae.set(I,he))}function ve(I,q,ae){const we=u.get(q).get(I);l[we]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ae),l[we]=ae)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},te=null,fe={},f={},l={},m=new WeakMap,c=[],v=null,p=!1,g=null,M=null,A=null,b=null,P=null,E=null,_=null,y=new ht(0,0,0),F=0,L=!1,R=null,O=null,D=null,k=null,z=null,Y.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:be,disable:ze,bindFramebuffer:xt,getBoundFramebuffer:Ge,drawBuffers:nt,useProgram:ct,setBlending:de,setMaterial:Ie,setFlipSided:_e,setCullFace:Ke,setLineWidth:T,setPolygonOffset:ee,setScissorTest:ue,activeTexture:Le,bindTexture:C,unbindTexture:me,compressedTexImage2D:re,compressedTexImage3D:Ee,texImage2D:G,texImage3D:oe,pixelStorei:ge,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ve,texStorage2D:w,texStorage3D:x,texSubImage2D:ce,texSubImage3D:bt,compressedTexSubImage2D:We,compressedTexSubImage3D:Je,scissor:xe,viewport:K,reset:Ne}}function Tg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ie,d=new WeakMap,h=new Set;let f;const m=new WeakMap,c=new Set,v=new FinalizationRegistry(w=>c.delete(w));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return p?new OffscreenCanvas(w,x):Es("canvas")}function M(w,x,G){let oe=1;const j=Je(w);if((j.width>G||j.height>G)&&(oe=G/Math.max(j.width,j.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ge=Math.floor(oe*j.width),xe=Math.floor(oe*j.height);f===void 0&&(f=g(ge,xe));const K=x?g(ge,xe):f;return K.width=ge,K.height=xe,K.getContext("2d").drawImage(w,0,0,ge,xe),et("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ge+"x"+xe+")."),K}else return"data"in w&&et("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function A(w){return w.type===Sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,G,oe,j,ge=!1){if(w!==null){if(i[w]!==void 0)return i[w];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),G===i.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),x===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),G===i.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),G===i.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){const J=ge?ys:dt.getTransfer(j);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=J===vt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),G===i.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(w,x){let G;return w?x===null||x===In||x===Qi?G=i.DEPTH24_STENCIL8:x===Sn?G=i.DEPTH32F_STENCIL8:x===Tr&&(G=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===In||x===Qi?G=i.DEPTH_COMPONENT24:x===Sn?G=i.DEPTH_COMPONENT32F:x===Tr&&(G=i.DEPTH_COMPONENT16),G}function y(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Tt&&w.minFilter!==tn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function F(w){const x=new WeakRef(w);n.get(w).__ref=x,c.add(x),v.register(w,x,x)}function L(w){const x=n.get(w).__ref;x!==void 0&&(c.delete(x),v.unregister(x))}function R(w){D(w.target)}function O(w){k(w.target)}function D(w){w.removeEventListener("dispose",R),L(w),$(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&h.delete(w)}function k(w){w.removeEventListener("dispose",O),L(w),Q(w)}function z(){for(const w of c){const x=w.deref();x!==void 0&&(x.isRenderTarget===!0?k(x):D(x))}c.clear(),h.clear()}function $(w){const x=n.get(w);if(x.__webglInit===void 0)return;const G=w.source,oe=m.get(G);if(oe){const j=oe[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(w),Object.keys(oe).length===0&&m.delete(G)}n.remove(w)}function B(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const G=w.source,oe=m.get(G);delete oe[x.__cacheKey],o.memory.textures--}function Q(w){const x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();const G=w.depthTexture;if(G&&G.renderTarget===w&&D(G),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let ge=0;ge<x.__webglFramebuffer[j].length;ge++)i.deleteFramebuffer(x.__webglFramebuffer[j][ge]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const oe=w.textures;for(let j=0,ge=oe.length;j<ge;j++){const xe=n.get(oe[j]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(oe[j])}n.remove(w)}let W=0;function te(){W=0}function fe(){return W}function Re(w){W=w}function Xe(){const w=W;return w>=r.maxTextures&&et("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,w}function Y(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ye(w,x){const G=n.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){const oe=w.image;if(oe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,w,x);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function De(w,x){const G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function ke(w,x){const G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function be(w,x){const G=n.get(w);if(w.version>0&&G.__version!==w.version){Ie(G,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}const ze={[Hn]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},xt={[Tt]:i.NEAREST,[Hs]:i.NEAREST_MIPMAP_NEAREST,[ll]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[cd]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Ge={[fd]:i.NEVER,[Bc]:i.ALWAYS,[pd]:i.LESS,[Fc]:i.LEQUAL,[md]:i.EQUAL,[Oc]:i.GEQUAL,[gd]:i.GREATER,[_d]:i.NOTEQUAL};function nt(w,x){let G=x.magFilter,oe=x.minFilter;if(x.type===Sn&&x.format!==Yn&&x.format!==zn&&e.has("OES_texture_float_linear")===!1&&((G!==Tt||oe!==Tt&&oe!==Hs)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Tt,oe=oe!==Tt&&oe!==tn&&x.mipmaps.length>0?Hs:Tt),i.texParameteri(w,i.TEXTURE_WRAP_S,ze[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ze[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ze[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,xt[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,xt[oe]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ge[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==ll&&x.minFilter!==Ji||x.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ct(w,x){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",R),F(x));const oe=x.source;let j=m.get(oe);j===void 0&&(j={},m.set(oe,j));const ge=Y(x);if(ge!==w.__cacheKey){j[ge]===void 0&&(j[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[ge].usedTimes++;const xe=j[w.__cacheKey];xe!==void 0&&(j[w.__cacheKey].usedTimes--,xe.usedTimes===0&&B(x)),w.__cacheKey=ge,w.__webglTexture=j[ge].texture}return G}function ne(w,x,G){return Math.floor(Math.floor(w/G)/x)}function pe(w,x,G,oe){const ge=w.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,oe,x.data);else{ge.sort((Ne,I)=>Ne.start-I.start);let xe=0;for(let Ne=1;Ne<ge.length;Ne++){const I=ge[xe],q=ge[Ne],ae=I.start+I.count,he=ne(q.start,x.width,4),we=ne(I.start,x.width,4);q.start<=ae+1&&he===we&&ne(q.start+q.count-1,x.width,4)===he?I.count=Math.max(I.count,q.start+q.count-I.start):(++xe,ge[xe]=q)}ge.length=xe+1;const K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ne=0,I=ge.length;Ne<I;Ne++){const q=ge[Ne],ae=Math.floor(q.start/4),he=Math.ceil(q.count/4),we=ae%x.width,Te=Math.floor(ae/x.width),$e=he,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,we,Te,$e,le,G,oe,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function de(w,x,G){let oe=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=i.TEXTURE_3D);const j=ct(w,x),ge=x.source;t.bindTexture(oe,w.__webglTexture,i.TEXTURE0+G);const xe=n.get(ge);if(ge.version!==xe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const le=dt.getPrimaries(dt.workingColorSpace),it=x.colorSpace===si?null:dt.getPrimaries(x.colorSpace),Be=x.colorSpace===si||le===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=M(x.image,!1,r.maxTextureSize);J=We(x,J);const ve=s.convert(x.format,x.colorSpace),Ne=s.convert(x.type);let I=E(x.internalFormat,ve,Ne,x.normalized,x.colorSpace,x.isVideoTexture);nt(oe,x);let q;const ae=x.mipmaps,he=x.isVideoTexture!==!0,we=xe.__version===void 0||j===!0,Te=ge.dataReady,$e=y(x,J);if(x.isDepthTexture)I=_(x.format===zn,x.type),we&&(he?t.texStorage2D(i.TEXTURE_2D,1,I,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ve,Ne,null));else if(x.isDataTexture)if(ae.length>0){he&&we&&t.texStorage2D(i.TEXTURE_2D,$e,I,ae[0].width,ae[0].height);for(let le=0,it=ae.length;le<it;le++)q=ae[le],he?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,q.width,q.height,ve,Ne,q.data):t.texImage2D(i.TEXTURE_2D,le,I,q.width,q.height,0,ve,Ne,q.data);x.generateMipmaps=!1}else he?(we&&t.texStorage2D(i.TEXTURE_2D,$e,I,J.width,J.height),Te&&pe(x,J,ve,Ne)):t.texImage2D(i.TEXTURE_2D,0,I,J.width,J.height,0,ve,Ne,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){he&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,I,ae[0].width,ae[0].height,J.depth);for(let le=0,it=ae.length;le<it;le++)if(q=ae[le],x.format!==Rn)if(ve!==null)if(he){if(Te)if(x.layerUpdates.size>0){const Be=Gl(q.width,q.height,x.format,x.type);for(const Ae of x.layerUpdates){const rt=q.data.subarray(Ae*Be/q.data.BYTES_PER_ELEMENT,(Ae+1)*Be/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,q.width,q.height,1,ve,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,J.depth,ve,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,q.width,q.height,J.depth,0,q.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,J.depth,ve,Ne,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,q.width,q.height,J.depth,0,ve,Ne,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{he&&we&&t.texStorage2D(i.TEXTURE_2D,$e,I,ae[0].width,ae[0].height);for(let le=0,it=ae.length;le<it;le++)q=ae[le],x.format!==Rn?ve!==null?he?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,q.width,q.height,ve,q.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,q.width,q.height,0,q.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,q.width,q.height,ve,Ne,q.data):t.texImage2D(i.TEXTURE_2D,le,I,q.width,q.height,0,ve,Ne,q.data)}else if(x.isDataArrayTexture)if(he){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,I,J.width,J.height,J.depth),Te)if(x.layerUpdates.size>0){const le=Gl(J.width,J.height,x.format,x.type);for(const it of x.layerUpdates){const Be=J.data.subarray(it*le/J.data.BYTES_PER_ELEMENT,(it+1)*le/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,J.width,J.height,1,ve,Ne,Be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ve,Ne,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,J.width,J.height,J.depth,0,ve,Ne,J.data);else if(x.isData3DTexture)he?(we&&t.texStorage3D(i.TEXTURE_3D,$e,I,J.width,J.height,J.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ve,Ne,J.data)):t.texImage3D(i.TEXTURE_3D,0,I,J.width,J.height,J.depth,0,ve,Ne,J.data);else if(x.isFramebufferTexture){if(we)if(he)t.texStorage2D(i.TEXTURE_2D,$e,I,J.width,J.height);else{let le=J.width,it=J.height;for(let Be=0;Be<$e;Be++)t.texImage2D(i.TEXTURE_2D,Be,I,le,it,0,ve,Ne,null),le>>=1,it>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==le){le.appendChild(J),h.add(x),le.onpaint=rt=>{const It=rt.changedElements;for(const hn of h)It.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let it;try{it=le.getElementImageDefaultSize(J)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;le.requestPaint();return}const Be=Math.ceil(it.width),Ae=Math.ceil(it.height);if(Be===0||Ae===0)return;(we||w.__width!==Be||w.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Be,w.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Be,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&we){const le=Je(ae[0]);t.texStorage2D(i.TEXTURE_2D,$e,I,le.width,le.height)}for(let le=0,it=ae.length;le<it;le++)q=ae[le],he?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,Ne,q):t.texImage2D(i.TEXTURE_2D,le,I,ve,Ne,q);x.generateMipmaps=!1}else if(he){if(we){const le=Je(J);t.texStorage2D(i.TEXTURE_2D,$e,I,le.width,le.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ne,J)}else t.texImage2D(i.TEXTURE_2D,0,I,ve,Ne,J);A(x)&&x.mipmapsAutoUpdate===!0&&b(oe),xe.__version=ge.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ie(w,x,G){if(x.image.length!==6)return;const oe=ct(w,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);const ge=n.get(j);if(j.version!==ge.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);const xe=dt.getPrimaries(dt.workingColorSpace),K=x.colorSpace===si?null:dt.getPrimaries(x.colorSpace),J=x.colorSpace===si||xe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ve=x.isCompressedTexture||x.image[0].isCompressedTexture,Ne=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Ae=0;Ae<6;Ae++)!ve&&!Ne?I[Ae]=M(x.image[Ae],!0,r.maxCubemapSize):I[Ae]=Ne?x.image[Ae].image:x.image[Ae],I[Ae]=We(x,I[Ae]);const q=I[0],ae=s.convert(x.format,x.colorSpace),he=s.convert(x.type);let we=E(x.internalFormat,ae,he,x.normalized,x.colorSpace);const Te=x.isVideoTexture!==!0,$e=ge.__version===void 0||oe===!0,le=j.dataReady;let it=y(x,q);nt(i.TEXTURE_CUBE_MAP,x);let Be;if(x.isDepthTexture){if(we=_(x.format===zn,x.type),$e)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,q.width,q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,q.width,q.height,0,ae,he,null)}else if(ve){Te&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,we,q.width,q.height);for(let Ae=0;Ae<6;Ae++){Be=I[Ae].mipmaps;for(let rt=0;rt<Be.length;rt++){const It=Be[rt];x.format!==Rn?ae!==null?Te?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,It.width,It.height,ae,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,we,It.width,It.height,0,It.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,0,0,It.width,It.height,ae,he,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt,we,It.width,It.height,0,ae,he,It.data)}}}else{if(Be=x.mipmaps,Te&&$e){Be.length>0&&it++;const Ae=Je(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,we,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ne){Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,I[Ae].width,I[Ae].height,ae,he,I[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,I[Ae].width,I[Ae].height,0,ae,he,I[Ae].data);for(let rt=0;rt<Be.length;rt++){const hn=Be[rt].image[Ae].image;Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,hn.width,hn.height,ae,he,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,we,hn.width,hn.height,0,ae,he,hn.data)}}else{Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae,he,I[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,ae,he,I[Ae]);for(let rt=0;rt<Be.length;rt++){const It=Be[rt];Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,0,0,ae,he,It.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,rt+1,we,ae,he,It.image[Ae])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ge.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function _e(w,x,G,oe,j,ge){const xe=s.convert(G.format,G.colorSpace),K=s.convert(G.type),J=E(G.internalFormat,xe,K,G.normalized,G.colorSpace),ve=n.get(x),Ne=n.get(G);if(Ne.__renderTarget=x,!ve.__hasExternalTextures){const I=Math.max(1,x.width>>ge),q=Math.max(1,x.height>>ge);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ge,J,I,q,x.depth,0,xe,K,null):t.texImage2D(j,ge,J,I,q,0,xe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,j,Ne.__webglTexture,0,Ee(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,j,Ne.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(w,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const oe=x.depthTexture,j=oe&&oe.isDepthTexture?oe.type:null,ge=_(x.stencilBuffer,j),xe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(x),ge,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(x),ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ge,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,w)}else{const oe=x.textures;for(let j=0;j<oe.length;j++){const ge=oe[j],xe=s.convert(ge.format,ge.colorSpace),K=s.convert(ge.type),J=E(ge.internalFormat,xe,K,ge.normalized,ge.colorSpace);ce(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(x),J,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function T(w,x,G){const oe=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(x.depthTexture);j.__renderTarget=x;const ge=oe?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||ge.width!==x.width||ge.height!==x.height)&&(ge.width=x.width,ge.height=x.height,x.depthTexture.needsUpdate=!0),oe?be(x.depthTexture,0):ye(x.depthTexture,0);const xe=j.__webglTexture,K=Ee(x),J=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ve=x.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Yn)ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,J,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ve,J,xe,0);else if(x.depthTexture.format===zn)ce(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,J,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ve,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(w){const x=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const oe=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",j)};oe.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=oe}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)T(x.__webglFramebuffer[oe],w,oe);else w.texture.mipmaps.length>0?T(x.__webglFramebuffer[0],w,0):T(x.__webglFramebuffer,w,0);else if(G){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=i.createRenderbuffer(),Ke(x.__webglDepthbuffer[oe],w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=x.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ge)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ke(x.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(w,x,G){const oe=n.get(w);x!==void 0&&_e(oe.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ee(w)}function Le(w){const x=w.texture,G=n.get(w),oe=n.get(x);w.addEventListener("dispose",O),F(w);const j=w.textures,ge=w.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=x.version,o.memory.textures++),ge){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let J=0;J<x.mipmaps.length;J++)G.__webglFramebuffer[K][J]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(xe)for(let K=0,J=j.length;K<J;K++){const ve=n.get(j[K]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ce(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const J=j[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const ve=s.convert(J.format,J.colorSpace),Ne=s.convert(J.type),I=E(J.internalFormat,ve,Ne,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),q=Ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),nt(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)_e(G.__webglFramebuffer[K][J],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else _e(G.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,J=j.length;K<J;K++){const ve=j[K],Ne=n.get(ve);let I=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ne.__webglTexture),nt(I,ve),_e(G.__webglFramebuffer,w,ve,i.COLOR_ATTACHMENT0+K,I,0),A(ve)&&b(I)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),nt(K,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)_e(G.__webglFramebuffer[J],w,x,i.COLOR_ATTACHMENT0,K,J);else _e(G.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,K,0);A(x)?b(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&ee(w)}function C(w){const x=w.textures;for(let G=0,oe=x.length;G<oe;G++){const j=x[G];if(A(j)&&j.mipmapsAutoUpdate===!0){const ge=P(w),xe=n.get(j).__webglTexture;t.bindTexture(ge,xe),b(ge),t.unbindTexture()}}}const me=[];function re(w){if(w.samples>0){if(ce(w)===!1){const x=w.textures,G=w.width,oe=w.height;let j=i.COLOR_BUFFER_BIT;const ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(w),K=x.length>1;if(K)for(let ve=0;ve<x.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ve=0;ve<x.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);const Ne=n.get(x[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,j,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&me.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ve=0;ve<x.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ve]);const Ne=n.get(x[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ee(w){return Math.min(r.maxSamples,w.samples)}function ce(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(w){const x=o.render.frame;d.get(w)!==x&&(d.set(w,x),w.update())}function We(w,x){const G=w.colorSpace,oe=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ms&&G!==si&&(dt.getTransfer(G)===vt?(oe!==Rn||j!==dn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",G)),x}function Je(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(u.width=w.naturalWidth||w.width,u.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(u.width=w.displayWidth,u.height=w.displayHeight):(u.width=w.width,u.height=w.height),u}this.allocateTextureUnit=Xe,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=Re,this.setTexture2D=ye,this.setTexture2DArray=De,this.setTexture3D=ke,this.setTextureCube=be,this.rebindTextures=ue,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ce,this.dispose=z}function Ag(i,e){function t(n,r=si){let s;const o=dt.getTransfer(r);if(n===dn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Pc)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Nc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ea)return i.RGBA_INTEGER;if(n===ds||n===hs||n===fs||n===ps)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===No||n===Uo||n===Fo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Do)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===ko||n===zo||n===Go||n===xs||n===Ho)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oo||n===Bo)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ko)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===zo)return s.COMPRESSED_R11_EAC;if(n===Go)return s.COMPRESSED_SIGNED_R11_EAC;if(n===xs)return s.COMPRESSED_RG11_EAC;if(n===Ho)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Wo||n===Xo||n===$o||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===Qo||n===jo||n===ea||n===ta||n===na)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ea)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ta)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===na)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===ra||n===sa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ia)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oa||n===aa||n===Ss||n===la)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===oa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===aa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ss)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===la)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zn({vertexShader:Cg,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Pi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,d=null,h=null,f=null,m=null,c=null;const v=typeof XRWebGLBinding<"u",p=new Pg,g={},M=t.getContextAttributes();let A=null,b=null;const P=[],E=[],_=new ie;let y=null,F=null;const L=new an;L.viewport=new At;const R=new an;R.viewport=new At;const O=[L,R],D=new Bh;let k=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ye=P[Y];return ye===void 0&&(ye=new js,P[Y]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Y){let ye=P[Y];return ye===void 0&&(ye=new js,P[Y]=ye),ye.getGripSpace()},this.getHand=function(Y){let ye=P[Y];return ye===void 0&&(ye=new js,P[Y]=ye),ye.getHandSpace()};function $(Y){const ye=E.indexOf(Y.inputSource);if(ye===-1)return;const De=P[ye];De!==void 0&&(De.update(Y.inputSource,Y.frame,u||o),De.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<P.length;Y++){const ye=E[Y];ye!==null&&(E[Y]=null,P[Y].disconnect(ye))}k=null,z=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(A),m=null,f=null,h=null,r=null,b=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),F!==null){const Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Y){u=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return c},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ke=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?zn:Yn,ke=M.stencil?Qi:In);const ze={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ln(f.textureWidth,f.textureHeight,{format:Rn,type:dn,depthTexture:new ji(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,De),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ln(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Y){for(let ye=0;ye<Y.removed.length;ye++){const De=Y.removed[ye],ke=E.indexOf(De);ke>=0&&(E[ke]=null,P[ke].disconnect(De))}for(let ye=0;ye<Y.added.length;ye++){const De=Y.added[ye];let ke=E.indexOf(De);if(ke===-1){for(let ze=0;ze<P.length;ze++)if(ze>=E.length){E.push(De),ke=ze;break}else if(E[ze]===null){E[ze]=De,ke=ze;break}if(ke===-1)break}const be=P[ke];be&&be.connect(De)}}function W(Y,ye){ye===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ye.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ye=Y.near,De=Y.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(De=p.depthFar)),D.near=R.near=L.near=ye,D.far=R.far=L.far=De,(k!==D.near||z!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,z=D.far),D.layers.mask=Y.layers.mask|6,L.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;const ke=Y.parent,be=D.cameras;W(D,ke);for(let ze=0;ze<be.length;ze++)W(be[ze],ke);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),te(Y,D,ke)};function te(Y,ye,De){De===null?Y.matrix.copy(ye.matrixWorld):(Y.matrix.copy(De.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ye.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ye.projectionMatrix),Y.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ca*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return g[Y]};let fe=null;function Re(Y,ye){if(d=ye.getViewerPose(u||o),c=ye,d!==null){const De=d.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ke=!1;De.length!==D.cameras.length&&(D.cameras.length=0,ke=!0);for(let Ge=0;Ge<De.length;Ge++){const nt=De[Ge];let ct=null;if(m!==null)ct=m.getViewport(nt);else{const pe=h.getViewSubImage(f,nt);ct=pe.viewport,Ge===0&&(e.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(b))}let ne=O[Ge];ne===void 0&&(ne=new an,ne.layers.enable(Ge),ne.viewport=new At,O[Ge]=ne),ne.matrix.fromArray(nt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(nt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ct.x,ct.y,ct.width,ct.height),Ge===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ke===!0&&D.cameras.push(ne)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const Ge=h.getDepthInformation(De[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,r.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ge=0;Ge<De.length;Ge++){const nt=De[Ge].camera;if(nt){let ct=g[nt];ct||(ct=new Yc,g[nt]=ct);const ne=h.getCameraImage(nt);ct.sourceTexture=ne}}}}for(let De=0;De<P.length;De++){const ke=E[De],be=P[De];ke!==null&&be!==void 0&&be.update(ke,ye,u||o)}fe&&fe(Y,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),c=null}const Xe=new su;Xe.setAnimationLoop(Re),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}}const Ig=new Pt,gu=new tt;gu.set(-1,0,0,0,1,0,0,0,1);function Dg(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,iu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,M,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,b)):g.isMeshMatcapMaterial?(s(p,g),c(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),v(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,A):g.isSpriteMaterial?u(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=e.get(g),A=M.envMap,b=M.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function c(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ng(i,e,t,n){let r={},s={};function o(M,A){const b=A.program;n.uniformBlockBinding(M,b,r[M.id])}function a(M,A){let b=r[M.id];b===void 0&&(c(M),b=l(M),r[M.id]=b,M.addEventListener("dispose",p));const P=A.program;n.updateUBOMapping(M,P);const E=e.render.frame;s[M.id]!==E&&(u(M),s[M.id]=E)}function l(M){const A=i.createBuffer(),b=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function u(M){const A=r[M.id],b=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=b.length;E<_;E++){const y=b[E];if(Array.isArray(y))for(let F=0,L=y.length;F<L;F++)d(y[F],E,F,P);else d(y,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,A,b,P){if(f(M,A,b,P)===!0){const E=M.__offset,_=M.value;if(Array.isArray(_)){let y=0;for(let F=0;F<_.length;F++){const L=_[F],R=v(L,!0);h(L,M.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function h(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function f(M,A,b,P){const E=M.value,_=A+"_"+b;if(Array.isArray(E)){P[_]===void 0&&(P[_]=[]);const y=P[_];let F=!1;for(let L=0;L<E.length;L++)m(E[L],y,L)===!0&&(F=!0);return F}return m(E,P,_)}function m(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{const P=A[b];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function c(M){const A=M.uniforms;let b=0;const P=16;for(let _=0,y=A.length;_<y;_++){const F=Array.isArray(A[_])?A[_]:[A[_]];for(let L=0,R=F.length;L<R;L++){const O=F[L],D=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(A[_])||Array.isArray(O.value);let z=b;for(let B=0,Q=D.length;B<Q;B++){const W=D[B],te=v(W,k),fe=b%P,Re=fe%te.boundary,Xe=fe+Re;b+=Re,Xe!==0&&P-Xe<te.storage&&(b+=P-Xe),B===0&&(z=b),b+=te.storage}const $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=z}}const E=b%P;return E>0&&(b+=P-E),M.__size=b,M.__cache={},this}function v(M,A){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){const A=M.target;A.removeEventListener("dispose",p),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(const M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:g}}const Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wn=null;function Fg(){return wn===null&&(wn=new Yd(Ug,16,16,Ti,Dn),wn.name="DFG_LUT",wn.minFilter=tn,wn.magFilter=tn,wn.wrapS=Vn,wn.wrapT=Vn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}class _u{constructor(e={}){const{canvas:t=Sd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=dn}=e;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=o;const v=m,p=new Set([Ea,ba,ya]),g=new Set([dn,In,Tr,Qi,Sa,Ma]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,E=null;const _=[],y=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let R=!1,O=null,D=null,k=null,z=null;this._outputColorSpace=on;let $=0,B=0,Q=null,W=-1,te=null;const fe=new At,Re=new At;let Xe=null;const Y=new ht(0);let ye=0,De=t.width,ke=t.height,be=1,ze=null,xt=null;const Ge=new At(0,0,De,ke),nt=new At(0,0,De,ke);let ct=!1;const ne=new ws,pe=new Ca;let de=!1,Ie=!1;const _e=new Pt,Ke=new U,T=new At,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function Le(){return Q===null?be:1}let C=n;function me(S,N){return t.getContext(S,N)}let re,Ee,ce,bt,We,Je,w,x,G,oe,j,ge,xe,K,J,ve,Ne,I,q,ae,he,we,Te;try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${va}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),C===null){const N="webgl2";if(C=me(N,S),C===null)throw me(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(S){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),gt("WebGLRenderer: "+S.message),S}function $e(){re=new zm(C),re.init(),he=new Ag(C,re),Ee=new Rm(C,re,e,he),ce=new wg(C,re),Ee.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),D=C.createFramebuffer(),k=C.createFramebuffer(),z=C.createFramebuffer(),bt=new Vm(C),We=new dg,Je=new Tg(C,re,ce,We,Ee,he,bt),w=new km(L),x=new zh(C),we=new Am(C,x),G=new Gm(C,x,bt,we),oe=new Xm(C,G,x,we,bt),I=new Wm(C,Ee,Je),J=new Pm(We),j=new ug(L,w,re,Ee,we,J),ge=new Dg(L,We),xe=new fg,K=new xg(re),Ne=new Tm(L,w,ce,oe,c,l),ve=new Eg(L,oe,Ee),Te=new Ng(C,bt,Ee,ce),q=new Cm(C,re,bt),ae=new Hm(C,re,bt),bt.programs=j.programs,L.capabilities=Ee,L.extensions=re,L.properties=We,L.renderLists=xe,L.shadowMap=ve,L.state=ce,L.info=bt}v!==dn&&(F=new qm(v,t.width,t.height,a,r,s));const le=new Lg(L,C);this.xr=le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(S){S===void 0||S===be||(be=S,this.setSize(De,ke,!1))},this.getSize=function(S){return S.set(De,ke)},this.setSize=function(S,N,X=!0){if(le.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}De=S,ke=N,t.width=Math.floor(S*be),t.height=Math.floor(N*be),X===!0&&(t.style.width=S+"px",t.style.height=N+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(De*be,ke*be).floor()},this.setDrawingBufferSize=function(S,N,X){De=S,ke=N,be=X,t.width=Math.floor(S*X),t.height=Math.floor(N*X),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===dn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(fe)},this.getViewport=function(S){return S.copy(Ge)},this.setViewport=function(S,N,X,H){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,N,X,H),ce.viewport(fe.copy(Ge).multiplyScalar(Le()).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,N,X,H){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,N,X,H),ce.scissor(Re.copy(nt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){ce.setScissorTest(ct=S)},this.setOpaqueSort=function(S){ze=S},this.setTransparentSort=function(S){xt=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,X=!0){let H=0;if(S){let V=!1;if(Q!==null){const Se=Q.texture.format;V=p.has(Se)}if(V){const Se=Q.texture.type,Ue=g.has(Se),Me=Ne.getClearColor(),Pe=Ne.getClearAlpha(),He=Me.r,Ze=Me.g,ut=Me.b;Ue?(M[0]=He,M[1]=Ze,M[2]=ut,M[3]=Pe,C.clearBufferuiv(C.COLOR,0,M)):(A[0]=He,A[1]=Ze,A[2]=ut,A[3]=Pe,C.clearBufferiv(C.COLOR,0,A))}else H|=C.COLOR_BUFFER_BIT}N&&(H|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F!==null&&F.dispose(),Ne.dispose(),xe.dispose(),K.dispose(),Je.dispose(),We.dispose(),w.dispose(),oe.dispose(),G.dispose(),we.dispose(),Te.dispose(),j.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ya),le.removeEventListener("sessionend",Za),ui.stop()};function it(S){S.preventDefault(),hl("WebGLRenderer: Context Lost."),R=!0}function Be(){hl("WebGLRenderer: Context Restored."),R=!1;const S=bt.autoReset,N=ve.enabled,X=ve.autoUpdate,H=ve.needsUpdate,V=ve.type;$e(),bt.autoReset=S,ve.enabled=N,ve.autoUpdate=X,ve.needsUpdate=H,ve.type=V}function Ae(S){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function rt(S){const N=S.target;N.removeEventListener("dispose",rt),It(N)}function It(S){hn(S),We.remove(S)}function hn(S){const N=We.get(S).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,X,H,V,Se){N===null&&(N=ee);const Ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,Me=Uu(S,N,X,H,V);ce.setMaterial(H,Ue);let Pe=X.index,He=1;if(H.wireframe===!0){if(Pe=G.getWireframeAttribute(X),Pe===void 0)return;He=2}const Ze=X.drawRange,ut=X.attributes.position;let Oe=Ze.start*He,at=(Ze.start+Ze.count)*He;Se!==null&&(Oe=Math.max(Oe,Se.start*He),at=Math.min(at,(Se.start+Se.count)*He)),Pe!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Pe.count)):ut!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,ut.count));const Rt=at-Oe;if(Rt<0||Rt===1/0)return;we.setup(V,H,Me,X,Pe);let Mt,St=q;if(Pe!==null&&(Mt=x.get(Pe),St=ae,St.setIndex(Mt)),V.isMesh)H.wireframe===!0?(ce.setLineWidth(H.wireframeLinewidth*Le()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(V.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),ce.setLineWidth(kt*Le()),V.isLineSegments?St.setMode(C.LINES):V.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else V.isPoints?St.setMode(C.POINTS):V.isSprite&&St.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(re.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const kt=V._multiDrawStarts,Fe=V._multiDrawCounts,Yt=V._multiDrawCount,_t=Pe?x.get(Pe).bytesPerElement:1,di=We.get(H).currentProgram.getUniforms();for(let zt=0;zt<Yt;zt++)di.setValue(C,"_gl_DrawID",zt),St.render(kt[zt]/_t,Fe[zt])}else if(V.isInstancedMesh)St.renderInstances(Oe,Rt,V.count);else if(X.isInstancedBufferGeometry){const kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Fe=Math.min(X.instanceCount,kt);St.renderInstances(Oe,Rt,Fe)}else St.render(Oe,Rt)};function qa(S,N,X,H){O!==null&&S.isNodeMaterial&&O.setObject(H,S),de===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,cr(S,N,H),S.side=qn,S.needsUpdate=!0,cr(S,N,H),S.side=xn):cr(S,N,H)}this.compile=function(S,N,X=null){X===null&&(X=S),O!==null&&O.renderStart(S,N,X),E=K.get(X),E.init(N),y.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),S!==X&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),Ie=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ie),de===!0&&J.setGlobalState(this.clippingPlanes,N),O!==null&&ve.render(E.state.shadowsArray,X,N);const H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Se=V.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){const Me=Se[Ue];qa(Me,X,N,V),H.add(Me)}else qa(Se,X,N,V),H.add(Se)}),E=y.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(S,N,X=null){const H=this.compile(S,N,X);return new Promise(V=>{function Se(){if(H.forEach(function(Ue){const Pe=We.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&H.delete(Ue)}),H.size===0){V(S);return}setTimeout(Se,10)}re.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let zs=null;function Du(S){zs&&zs(S)}function Ya(){ui.stop()}function Za(){ui.start()}const ui=new su;ui.setAnimationLoop(Du),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(S){zs=S,le.setAnimationLoop(S),S===null?ui.stop():ui.start()},le.addEventListener("sessionstart",Ya),le.addEventListener("sessionend",Za),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(S,N);const X=le.enabled===!0&&le.isPresenting===!0,H=F!==null&&(Q===null||X)&&F.begin(L,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),S.isScene===!0&&S.onBeforeRender(L,S,N,Q),E=K.get(S,y.length),E.init(N),E.state.textureUnits=Je.getTextureUnits(),y.push(E),_e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pe.setFromArrayCamera(N):ne.setFromProjectionMatrix(_e,Mn,N.reversedDepth),Ie=this.localClippingEnabled,de=J.init(this.clippingPlanes,Ie),P=xe.get(S,_.length),P.init(),_.push(P),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ue=L.xr.getDepthSensingMesh();Ue!==null&&Gs(Ue,N,-1/0,L.sortObjects)}Gs(S,N,0,L.sortObjects),P.finish(),O!==null&&O.updateLights(E.state.lightsArray),L.sortObjects===!0&&P.sort(ze,xt),ue=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ue&&Ne.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),de===!0&&J.beginShadows();const V=E.state.shadowsArray;if(ve.render(V,S,N),de===!0&&J.endShadows(),(H&&F.hasRenderPass())===!1){const Ue=P.opaque,Me=P.transmissive;if(E.setupLights(),N.isArrayCamera){const Pe=N.cameras;if(Me.length>0)for(let He=0,Ze=Pe.length;He<Ze;He++){const ut=Pe[He];Ja(Ue,Me,S,ut)}ue&&Ne.render(S);for(let He=0,Ze=Pe.length;He<Ze;He++){const ut=Pe[He];Ka(P,S,ut,ut.viewport)}}else Me.length>0&&Ja(Ue,Me,S,N),ue&&Ne.render(S),Ka(P,S,N)}Q!==null&&B===0&&(Je.updateMultisampleRenderTarget(Q),Je.updateRenderTargetMipmap(Q)),H&&F.end(L),S.isScene===!0&&S.onAfterRender(L,S,N),we.resetDefaultState(),W=-1,te=null,y.pop(),y.length>0?(E=y[y.length-1],Je.setTextureUnits(E.state.textureUnits),de===!0&&J.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?P=_[_.length-1]:P=null,O!==null&&O.renderEnd()};function Gs(S,N,X,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){const Ue=N.isArrayCamera?pe:ne;if(!S.frustumCulled||S.intersectsFrustum(Ue)){H&&T.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);const Me=oe.update(S),Pe=S.material;Pe.visible&&P.push(S,Me,Pe,X,T.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const Ue=N.isArrayCamera?pe:ne;if(!S.frustumCulled||S.intersectsFrustum(Ue)){const Me=oe.update(S),Pe=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),T.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),T.copy(Me.boundingSphere.center)),T.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(Pe)){const He=Me.groups;for(let Ze=0,ut=He.length;Ze<ut;Ze++){const Oe=He[Ze],at=Pe[Oe.materialIndex];at&&at.visible&&P.push(S,Me,at,X,T.z,Oe,N)}}else Pe.visible&&P.push(S,Me,Pe,X,T.z,null,N)}}}const Se=S.children;for(let Ue=0,Me=Se.length;Ue<Me;Ue++)Gs(Se[Ue],N,X,H)}function Ka(S,N,X,H){const{opaque:V,transmissive:Se,transparent:Ue}=S;E.setupLightsView(X),de===!0&&J.setGlobalState(L.clippingPlanes,X),H&&ce.viewport(fe.copy(H)),V.length>0&&Dr(V,N,X),Se.length>0&&Dr(Se,N,X),Ue.length>0&&Dr(Ue,N,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ja(S,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const Oe=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Ln(1,1,{generateMipmaps:!0,type:Oe?Dn:dn,minFilter:Ji,samples:Math.max(4,Ee.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Se=E.state.transmissionRenderTarget[H.id],Ue=H.viewport||fe;Se.setSize(Ue.z*L.transmissionResolutionScale,Ue.w*L.transmissionResolutionScale);const Me=L.getRenderTarget(),Pe=L.getActiveCubeFace(),He=L.getActiveMipmapLevel();L.setRenderTarget(Se),L.getClearColor(Y),ye=L.getClearAlpha(),ye<1&&L.setClearColor(16777215,.5),L.clear(),ue&&Ne.render(X);const Ze=L.toneMapping;L.toneMapping=Xn;const ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),de===!0&&J.setGlobalState(L.clippingPlanes,H),Dr(S,X,H),Je.updateMultisampleRenderTarget(Se),Je.updateRenderTargetMipmap(Se),re.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Rt=N.length;at<Rt;at++){const Mt=N[at],{object:St,geometry:kt,material:Fe,group:Yt}=Mt;if(Fe.side===xn&&St.layers.test(H.layers)){const _t=Fe.side;Fe.side=nn,Fe.needsUpdate=!0,Qa(St,X,H,kt,Fe,Yt),Fe.side=_t,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Je.updateMultisampleRenderTarget(Se),Je.updateRenderTargetMipmap(Se))}L.setRenderTarget(Me,Pe,He),L.setClearColor(Y,ye),ut!==void 0&&(H.viewport=ut),L.toneMapping=Ze}function Dr(S,N,X){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,Se=S.length;V<Se;V++){const Ue=S[V],{object:Me,geometry:Pe,group:He}=Ue;let Ze=Ue.material;Ze.allowOverride===!0&&H!==null&&(Ze=H),Me.layers.test(X.layers)&&Qa(Me,N,X,Pe,Ze,He)}}function Qa(S,N,X,H,V,Se){O!==null&&V.isNodeMaterial&&O.setObject(S,V),S.onBeforeRender(L,N,X,H,V,Se),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(L,N,X,H,S,Se),V.transparent===!0&&V.side===xn&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,L.renderBufferDirect(X,N,H,V,S,Se),V.side=qn,V.needsUpdate=!0,L.renderBufferDirect(X,N,H,V,S,Se),V.side=xn):L.renderBufferDirect(X,N,H,V,S,Se),S.onAfterRender(L,N,X,H,V,Se)}function ja(S){let N=0;for(const X of S)X.texture!==null&&N++;return N}function cr(S,N,X){N.isScene!==!0&&(N=ee);const H=We.get(S),V=E.state.lights,Se=E.state.shadowsArray,Ue=V.state.version,Me=j.getParameters(S,V.state,Se,N,X,E.state.lightProbeGridArray),Pe=j.getProgramCacheKey(Me);let He=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ze=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=w.get(S.envMap||H.environment,Ze),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",rt),He=new Map,H.programs=He,H.programVariants=new Map);let ut=He.get(Pe);if(ut!==void 0){if(H.currentProgram===ut&&H.lightsStateVersion===Ue)return tl(S,Me),ut}else Me.uniforms=j.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,X,Me),S.onBeforeCompile(Me,L),ut=j.acquireProgram(Me,Pe),He.set(Pe,ut),H.uniforms=Me.uniforms;const Oe=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Oe.clippingPlanes=J.uniform),tl(S,Me),H.needsLights=Ou(S),H.lightsStateVersion=Ue,H.needsLights&&(Oe.ambientLightColor.value=V.state.ambient,Oe.sunLights.value=V.state.sun,Oe.sunLightShadows.value=V.state.sunShadow,Oe.directionalLights.value=V.state.directional,Oe.directionalLightShadows.value=V.state.directionalShadow,Oe.spotLights.value=V.state.spot,Oe.spotLightShadows.value=V.state.spotShadow,Oe.rectAreaLights.value=V.state.rectArea,Oe.ltc_1.value=V.state.rectAreaLTC1,Oe.ltc_2.value=V.state.rectAreaLTC2,Oe.pointLights.value=V.state.point,Oe.pointLightShadows.value=V.state.pointShadow,Oe.hemisphereLights.value=V.state.hemi,Oe.sunShadowMatrix.value=V.state.sunShadowMatrix,Oe.sunShadowCascade.value=V.state.sunShadowCascade,Oe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Oe.spotLightMatrix.value=V.state.spotLightMatrix,Oe.spotLightMap.value=V.state.spotLightMap,Oe.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ja(E.state.lightProbeGridArray),H.currentProgram=ut,H.uniformsList=null,ut}function Nu(S,N,X,H,V){const Se=We.get(S),Ue=Se.currentProgram.id+","+H+","+V;let Me=Se.programVariants.get(Ue);return Me===void 0?(Me=cr(S,N,X),Se.programVariants.set(Ue,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=H,Se.toneMapping=V),Me}function el(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=gs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function tl(S,N){const X=We.get(S);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Uu(S,N,X,H,V){N.isScene!==!0&&(N=ee),Je.resetTextureUnits();const Se=N.fog,Ue=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,Me=Q===null?L.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,He=w.get(H.envMap||Ue,Pe),Ze=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!X.morphAttributes.position,at=!!X.morphAttributes.normal,Rt=!!X.morphAttributes.color;let Mt=Xn;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Mt=L.toneMapping);const St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,kt=St!==void 0?St.length:0,Fe=We.get(H),Yt=E.state.lights;if(de===!0&&(Ie===!0||S!==te)){const Et=S===te&&H.id===W;J.setState(H,S,Et)}let _t=!1,di=!1;H.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Yt.state.version||V.isBatchedMesh&&Fe.batching===!1||!V.isBatchedMesh&&Fe.batching===!0||V.isBatchedMesh&&Fe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Fe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Fe.instancing===!1||!V.isInstancedMesh&&Fe.instancing===!0||V.isSkinnedMesh&&Fe.skinning===!1||!V.isSkinnedMesh&&Fe.skinning===!0||V.isInstancedMesh&&Fe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Fe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Fe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Fe.instancingMorph===!1&&V.morphTexture!==null||Fe.envMap!==He||H.fog===!0&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==J.numPlanes||Fe.numIntersection!==J.numIntersection)||Fe.vertexAlphas!==Ze||Fe.vertexTangents!==ut||Fe.morphTargets!==Oe||Fe.morphNormals!==at||Fe.morphColors!==Rt||Fe.morphTargetsCount!==kt||Fe.numLightProbeGrids!==ja(E.state.lightProbeGridArray)?_t=!0:(Fe.outputColorSpace!==Me||Fe.toneMapping!==Mt)&&(di=!0):(_t=!0,Fe.__version=H.version);let zt=Fe.currentProgram;(_t===!0||di===!0)&&(zt=di===!0?Nu(H,N,V,Me,Mt):cr(H,N,V),O&&H.isNodeMaterial&&O.onUpdateProgram(H,zt,Fe));let Nr=!1,Jn=!1,hi=!1;const ft=zt.getUniforms(),Ot=Fe.uniforms;if(ce.useProgram(zt.program)&&(Nr=!0,Jn=!0,hi=!0),H.id!==W&&(W=H.id,Jn=!0),Nr||te!==S){ce.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ft.setValue(C,"projectionMatrix",S.projectionMatrix),ft.setValue(C,"viewMatrix",S.matrixWorldInverse);const Nt=ft.map.cameraPosition;Nt!==void 0&&Nt.setValue(C,Ke.setFromMatrixPosition(S.matrixWorld)),Ee.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,Jn=!0,hi=!0)}if(Fe.needsLights&&(Yt.state.sunShadowMap.length>0&&ft.setValue(C,"sunShadowMap",Yt.state.sunShadowMap,Je),Yt.state.directionalShadowMap.length>0&&ft.setValue(C,"directionalShadowMap",Yt.state.directionalShadowMap,Je),Yt.state.spotShadowMap.length>0&&ft.setValue(C,"spotShadowMap",Yt.state.spotShadowMap,Je),Yt.state.pointShadowMap.length>0&&ft.setValue(C,"pointShadowMap",Yt.state.pointShadowMap,Je)),V.isSkinnedMesh){ft.setOptional(C,V,"bindMatrix"),ft.setOptional(C,V,"bindMatrixInverse");const Et=V.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ft.setValue(C,"boneTexture",Et.boneTexture,Je))}V.isBatchedMesh&&(ft.setOptional(C,V,"batchingTexture"),ft.setValue(C,"batchingTexture",V._matricesTexture,Je),ft.setOptional(C,V,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",V._indirectTexture,Je),ft.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",V._colorsTexture,Je));const fn=X.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&I.update(V,X,zt),(Jn||Fe.receiveShadow!==V.receiveShadow)&&(Fe.receiveShadow=V.receiveShadow,ft.setValue(C,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ot.envMapIntensity.value=N.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Fg()),Jn){if(ft.setValue(C,"toneMappingExposure",L.toneMappingExposure),Fe.needsLights&&Fu(Ot,hi),Se&&H.fog===!0&&ge.refreshFogUniforms(Ot,Se),ge.refreshMaterialUniforms(Ot,H,be,ke,E.state.transmissionRenderTarget[S.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Et=b;let Nt=0;for(const yn of E.state.lightProbeGridArray)yn.texture!==null&&(Et.textures[Nt]=yn.texture,Et.min[Nt]=yn.boundingBox.min,Et.max[Nt]=yn.boundingBox.max,Et.resolution[Nt]=yn.resolution,Et.intensity[Nt]=yn.intensity,Nt++);for(const yn in Et)Et[yn].length=Nt;Ot.probesSH.value=Et.textures,Ot.probesMin.value=Et.min,Ot.probesMax.value=Et.max,Ot.probesResolution.value=Et.resolution,Ot.probesIntensity.value=Et.intensity}gs.upload(C,el(Fe),Ot,Je)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gs.upload(C,el(Fe),Ot,Je),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(C,"center",V.center),ft.setValue(C,"modelViewMatrix",V.modelViewMatrix),ft.setValue(C,"normalMatrix",V.normalMatrix),ft.setValue(C,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Et=H.uniformsGroups;for(let Nt=0,yn=Et.length;Nt<yn;Nt++){const il=Et[Nt];Te.update(il,zt),Te.bind(il,zt)}}return zt}function Fu(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Ou(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,X){const H=We.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),We.get(S.texture).__webglTexture=N,We.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const X=We.get(S);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,X=0){Q=S,$=N,B=X;let H=null,V=!1,Se=!1;if(S){const Me=We.get(S);if(Me.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(C.FRAMEBUFFER,Me.__webglFramebuffer),fe.copy(S.viewport),Re.copy(S.scissor),Xe=S.scissorTest,ce.viewport(fe),ce.scissor(Re),ce.setScissorTest(Xe),W=-1;return}else if(Me.__webglFramebuffer===void 0)Je.setupRenderTarget(S);else if(Me.__hasExternalTextures)Je.rebindTextures(S,We.get(S.texture).__webglTexture,We.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ze=S.depthTexture;if(Me.__boundDepthTexture!==Ze){if(Ze!==null&&We.has(Ze)&&(S.width!==Ze.image.width||S.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(S)}}const Pe=S.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=!0);const He=We.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[N])?H=He[N][X]:H=He[N],V=!0):S.samples>0&&Je.useMultisampledRTT(S)===!1?H=We.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?H=He[X]:H=He,fe.copy(S.viewport),Re.copy(S.scissor),Xe=S.scissorTest}else fe.copy(Ge).multiplyScalar(be).round(),Re.copy(nt).multiplyScalar(be).round(),Xe=ct;if(X!==0&&(H=D),ce.bindFramebuffer(C.FRAMEBUFFER,H)&&ce.drawBuffers(S,H),ce.viewport(fe),ce.scissor(Re),ce.setScissorTest(Xe),V){const Me=We.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,X)}else if(Se){const Me=N;for(let Pe=0;Pe<S.textures.length;Pe++){const He=We.get(S.textures[Pe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Pe,He.__webglTexture,X,Me)}}else if(S!==null&&X!==0){const Me=We.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Me.__webglTexture,X)}W=-1};function nl(S){const N=We.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Ee.textureFormatReadable(S.format),N.__typeReadable=Ee.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,X,H,V,Se,Ue,Me=0){if(!(S&&S.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){const He=ce.getBoundFramebuffer(C.READ_FRAMEBUFFER);ce.bindFramebuffer(C.READ_FRAMEBUFFER,Pe);try{const Ze=S.textures[Me],ut=Ze.format,Oe=Ze.type;S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Me);const at=nl(Ze);if(at.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&X>=0&&X<=S.height-V&&C.readPixels(N,X,H,V,he.convert(ut),he.convert(Oe),Se)}finally{ce.bindFramebuffer(C.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,N,X,H,V,Se,Ue,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=We.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(N>=0&&N<=S.width-H&&X>=0&&X<=S.height-V){const He=ce.getBoundFramebuffer(C.READ_FRAMEBUFFER);ce.bindFramebuffer(C.READ_FRAMEBUFFER,Pe);const Ze=S.textures[Me],ut=Ze.format,Oe=Ze.type;S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Me);const at=nl(Ze);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Rt),C.bufferData(C.PIXEL_PACK_BUFFER,Se.byteLength,C.STREAM_READ),C.readPixels(N,X,H,V,he.convert(ut),he.convert(Oe),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(C.READ_FRAMEBUFFER,He);const Mt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Md(C,Mt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Rt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Se),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Rt),C.deleteSync(Mt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,X=0){const H=Math.pow(2,-X),V=Math.floor(S.image.width*H),Se=Math.floor(S.image.height*H),Ue=N!==null?N.x:0,Me=N!==null?N.y:0;Je.setTexture2D(S,0),ce.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,Ue,Me,V,Se),ce.unbindTexture()},this.copyTextureToTexture=function(S,N,X=null,H=null,V=0,Se=0){let Ue,Me,Pe,He,Ze,ut,Oe,at,Rt;const Mt=S.isCompressedTexture?S.mipmaps[Se]:S.image;if(X!==null)Ue=X.max.x-X.min.x,Me=X.max.y-X.min.y,Pe=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,Ze=X.min.y,ut=X.isBox3?X.min.z:0;else{const ft=Math.pow(2,-V);Ue=Math.floor(S.width*ft),Me=Math.floor(S.height*ft),S.isDataArrayTexture?Pe=Mt.depth:S.isData3DTexture?Pe=Math.floor(Mt.depth*ft):Pe=1,He=0,Ze=0,ut=0}H!==null?(Oe=H.x,at=H.y,Rt=H.z):(Oe=0,at=0,Rt=0);const St=he.convert(N.format),kt=he.convert(N.type);let Fe;N.isData3DTexture?(Je.setTexture3D(N,0),Fe=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Je.setTexture2DArray(N,0),Fe=C.TEXTURE_2D_ARRAY):(Je.setTexture2D(N,0),Fe=C.TEXTURE_2D),ce.activeTexture(C.TEXTURE0),ce.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),ce.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ce.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const Yt=ce.getParameter(C.UNPACK_ROW_LENGTH),_t=ce.getParameter(C.UNPACK_IMAGE_HEIGHT),di=ce.getParameter(C.UNPACK_SKIP_PIXELS),zt=ce.getParameter(C.UNPACK_SKIP_ROWS),Nr=ce.getParameter(C.UNPACK_SKIP_IMAGES);ce.pixelStorei(C.UNPACK_ROW_LENGTH,Mt.width),ce.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Mt.height),ce.pixelStorei(C.UNPACK_SKIP_PIXELS,He),ce.pixelStorei(C.UNPACK_SKIP_ROWS,Ze),ce.pixelStorei(C.UNPACK_SKIP_IMAGES,ut);const Jn=S.isDataArrayTexture||S.isData3DTexture,hi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const ft=We.get(S),Ot=We.get(N),fn=We.get(ft.__renderTarget),Et=We.get(Ot.__renderTarget);ce.bindFramebuffer(C.READ_FRAMEBUFFER,fn.__webglFramebuffer),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Nt=0;Nt<Pe;Nt++)Jn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.get(S).__webglTexture,V,ut+Nt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,We.get(N).__webglTexture,Se,Rt+Nt)),C.blitFramebuffer(He,Ze,He+Ue,Ze+Me,Oe,at,Oe+Ue,at+Me,C.DEPTH_BUFFER_BIT,C.NEAREST);ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||We.has(S)){const ft=We.get(S),Ot=We.get(N);ce.bindFramebuffer(C.READ_FRAMEBUFFER,k),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let fn=0;fn<Pe;fn++)Jn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ft.__webglTexture,V,ut+fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,V),hi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ot.__webglTexture,Se,Rt+fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ot.__webglTexture,Se),V!==0?C.blitFramebuffer(He,Ze,He+Ue,Ze+Me,Oe,at,Oe+Ue,at+Me,C.COLOR_BUFFER_BIT,C.NEAREST):hi?C.copyTexSubImage3D(Fe,Se,Oe,at,Rt+fn,He,Ze,Ue,Me):C.copyTexSubImage2D(Fe,Se,Oe,at,He,Ze,Ue,Me);ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else hi?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Fe,Se,Oe,at,Rt,Ue,Me,Pe,St,kt,Mt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Fe,Se,Oe,at,Rt,Mt.width,Mt.height,Pe,St,Mt.data):C.texSubImage3D(Fe,Se,Oe,at,Rt,Ue,Me,Pe,St,kt,Mt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Se,Oe,at,Ue,Me,St,kt,Mt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Se,Oe,at,Mt.width,Mt.height,St,Mt.data):C.texSubImage2D(C.TEXTURE_2D,Se,Oe,at,Ue,Me,St,kt,Mt);ce.pixelStorei(C.UNPACK_ROW_LENGTH,Yt),ce.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_t),ce.pixelStorei(C.UNPACK_SKIP_PIXELS,di),ce.pixelStorei(C.UNPACK_SKIP_ROWS,zt),ce.pixelStorei(C.UNPACK_SKIP_IMAGES,Nr),Se===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&C.generateMipmap(Fe),ce.unbindTexture()},this.initRenderTarget=function(S){We.get(S).__webglFramebuffer===void 0&&Je.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Je.setTextureCube(S,0):S.isData3DTexture?Je.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Je.setTexture2DArray(S,0):Je.setTexture2D(S,0),ce.unbindTexture()},this.resetState=function(){$=0,B=0,Q=null,ce.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Rs={common:"LOOSE",uncommon:"WORN",rare:"BACKROOM",cursed:"BAD INK"},So={common:.453,uncommon:.28,rare:.167},Og={common:8,uncommon:14,rare:24,cursed:16},Bg={common:5,uncommon:9,rare:15,cursed:9},vu=6,kg=26,mr=[30,50,135,240,385,575,825,1150],zg=1.4,gr=[["slug","slug","coin_roll","receipt","ticket_stub","match_book","domino","ledger"],["slug","slug","coin_roll","match_book","flare","domino","domino","receipt"],["slug","slug","tip_jar","ticket_stub","ticket_stub","rubber_stamp","ledger","receipt"]],Qe={slug:{id:"slug",name:"Slug",rarity:"common",art:"./art/slots/slug.webp",tooltip:"Pays $1. He takes them anyway.",basePay:1,offerWeight:6,removable:!0,synergyWith:["coin_roll"]},coin_roll:{id:"coin_roll",name:"Coin Roll",rarity:"common",art:"./art/slots/coin_roll.webp",tooltip:"+$1 for each Slug beside it.",basePay:1,offerWeight:8,removable:!0,synergyWith:["slug","tip_jar"],params:{perAdjSlug:1}},tip_jar:{id:"tip_jar",name:"Tip Jar",rarity:"common",art:"./art/slots/tip_jar.webp",tooltip:"+$4 beside a Coin Roll.",basePay:0,offerWeight:8,removable:!0,synergyWith:["coin_roll"],params:{tipBesideCoinRollBonus:4}},receipt:{id:"receipt",name:"Receipt",rarity:"common",art:"./art/slots/receipt.webp",tooltip:"Pays $2. Smudges easily.",basePay:2,offerWeight:9,removable:!0,synergyWith:["ink_pot"]},ink_pot:{id:"ink_pot",name:"Ink Pot",rarity:"uncommon",art:"./art/slots/ink_pot.webp",tooltip:"Turns receipts beside it into $5.",basePay:1,offerWeight:9,removable:!0,synergyWith:["receipt"],params:{receiptOverridePay:5}},pickpocket:{id:"pickpocket",name:"Pickpocket",rarity:"common",art:"./art/slots/pickpocket.webp",tooltip:"Takes $1 from each neighbor. Pays $3.",basePay:3,offerWeight:7,removable:!0,params:{stealPerNeighbor:1}},loaded_die:{id:"loaded_die",name:"Loaded Die",rarity:"uncommon",art:"./art/slots/loaded_die.webp",tooltip:"Doubles a neighbor. 1 in 4 it's gone.",basePay:1,offerWeight:10,removable:!0,synergyWith:["ledger","flare","pawn_slip"],params:{doubleNeighbor:!0,vanishChance:.25}},dead_watch:{id:"dead_watch",name:"Dead Watch",rarity:"uncommon",art:"./art/slots/dead_watch.webp",tooltip:"Pays $1 more every deal it survives.",basePay:0,offerWeight:8,removable:!0,params:{watchGrowPerDeal:1,watchMaxPay:7}},void_mark:{id:"void_mark",name:"VOID",rarity:"cursed",art:"./art/slots/void_mark.webp",tooltip:"Pays $0. Only TEAR OFF removes it.",basePay:0,offerWeight:0,removable:!1},match_book:{id:"match_book",name:"Match Book",rarity:"common",art:"./art/slots/match_book.webp",tooltip:"$1. Lights Flares and Kerosene beside it.",basePay:1,offerWeight:11,removable:!0,synergyWith:["flare","kerosene"]},flare:{id:"flare",name:"Flare",rarity:"uncommon",art:"./art/slots/flare.webp",tooltip:"Pays $4. $12 beside a Match Book.",basePay:4,offerWeight:11,removable:!0,synergyWith:["match_book","fuse"],params:{flareLitMultiplier:3}},kerosene:{id:"kerosene",name:"Kerosene",rarity:"rare",art:"./art/slots/kerosene.webp",tooltip:"$2. Lit: adds $4 to its row. Used up.",basePay:2,offerWeight:11,removable:!0,synergyWith:["match_book","pawn_slip","ledger"],params:{keroseneRowBonus:4}},pawn_slip:{id:"pawn_slip",name:"Pawn Slip",rarity:"uncommon",art:"./art/slots/pawn_slip.webp",tooltip:"Pays $10 for each symbol burned this deal.",basePay:1,offerWeight:9,removable:!0,synergyWith:["kerosene","loaded_die","sealed_letter","coffee_can"],params:{pawnSlipPerBurned:10}},ticket_stub:{id:"ticket_stub",name:"Ticket Stub",rarity:"common",art:"./art/slots/ticket_stub.webp",tooltip:"Pays $1. He keeps the other half.",basePay:1,offerWeight:9,removable:!0,synergyWith:["hole_punch"]},hole_punch:{id:"hole_punch",name:"Hole Punch",rarity:"uncommon",art:"./art/slots/hole_punch.webp",tooltip:"$1, +$3 per Stub beside. Gaps get new Stubs.",basePay:1,offerWeight:10,removable:!0,synergyWith:["ticket_stub"],params:{punchPerStubBonus:3}},rubber_stamp:{id:"rubber_stamp",name:"Rubber Stamp",rarity:"uncommon",art:"./art/slots/rubber_stamp.webp",tooltip:"Pays $3. Ledgers beside it gain $2 each deal.",basePay:3,offerWeight:11,removable:!0,synergyWith:["ledger"],params:{stampLedgerGrowth:2}},ledger:{id:"ledger",name:"Ledger",rarity:"rare",art:"./art/slots/ledger.webp",tooltip:"Pays $2, plus everything stamped on it.",basePay:2,offerWeight:11,removable:!0,synergyWith:["rubber_stamp","blood_pen"]},sealed_letter:{id:"sealed_letter",name:"Sealed Letter",rarity:"uncommon",art:"./art/slots/sealed_letter.webp",tooltip:"$2. Opens in 3 deals: a secret, one veto.",basePay:2,offerWeight:9,removable:!0,synergyWith:["pawn_slip"],params:{sealedLetterDeals:3}},fuse:{id:"fuse",name:"Fuse",rarity:"uncommon",art:"./art/slots/fuse.webp",tooltip:"Its right neighbor pays again, doubled.",basePay:1,offerWeight:11,removable:!0,synergyWith:["ledger","flare","pawn_tag"]},domino:{id:"domino",name:"Domino",rarity:"common",art:"./art/slots/domino.webp",tooltip:"Pays $2, plus $3 per Domino lined up behind.",basePay:2,offerWeight:11,removable:!0,synergyWith:["domino"],params:{dominoPerBehind:3}},coffee_can:{id:"coffee_can",name:"Coffee Can",rarity:"rare",art:"./art/slots/coffee_can.webp",tooltip:"Saves half of neighbor pay. x3 in 5, min $10.",basePay:0,offerWeight:9,removable:!0,synergyWith:["ledger","flare","pawn_tag"],params:{coffeeCanDeals:5,coffeeCanMultiplier:3}},echo_bell:{id:"echo_bell",name:"Echo Bell",rarity:"rare",art:"./art/slots/echo_bell.webp",tooltip:"Repeats the biggest pop of the deal.",basePay:1,offerWeight:11,removable:!0,synergyWith:["ledger","kerosene","flare","coffee_can"]},loan_shark:{id:"loan_shark",name:"Loan Shark",rarity:"cursed",art:"./art/slots/loan_shark.webp",tooltip:"Pays $20 now. Costs $5 every deal after.",basePay:0,offerWeight:9,removable:!0,params:{loanSharkFirstPay:20,loanSharkDrain:5}},blood_pen:{id:"blood_pen",name:"Blood Pen",rarity:"cursed",art:"./art/slots/blood_pen.webp",tooltip:"$8. Ledgers beside +$3. 1 in 4: adds a VOID.",basePay:8,offerWeight:10,removable:!0,synergyWith:["ledger"],params:{bloodPenGrowth:3,bloodPenVoidChance:.25}},pawn_tag:{id:"pawn_tag",name:"Pawn Tag",rarity:"cursed",art:"./art/slots/pawn_tag.webp",tooltip:"Pays $18. Takes $3 from each neighbor.",basePay:18,offerWeight:10,removable:!0,synergyWith:["echo_bell","fuse"],params:{pawnTagDrain:3}},cracked_safe:{id:"cracked_safe",name:"Cracked Safe",rarity:"cursed",art:"./art/slots/cracked_safe.webp",tooltip:"Pays $16. Turns to VOID after 3 deals.",basePay:16,offerWeight:10,removable:!0,synergyWith:["echo_bell","fuse"],params:{crackedSafeDeals:3}},carbon_paper:{id:"carbon_paper",name:"Carbon Paper",rarity:"uncommon",art:"./art/slots/carbon_paper.webp",tooltip:"$2. Copies the pay of the symbol above it.",unlockPoints:40,basePay:2,offerWeight:11,removable:!0,synergyWith:["ledger","pawn_tag","flare"]},hatpin:{id:"hatpin",name:"Hatpin",rarity:"uncommon",art:"./art/slots/hatpin.webp",tooltip:"$2. +$4 per BACKROOM or BAD INK beside it.",unlockPoints:95,basePay:2,offerWeight:10,removable:!0,synergyWith:["echo_bell","coffee_can","blood_pen","pawn_tag"],params:{hatpinBonus:4}},ink_blotter:{id:"ink_blotter",name:"Ink Blotter",rarity:"common",art:"./art/slots/ink_blotter.webp",tooltip:"$2. +$3 per Receipt, Ledger or Letter beside.",unlockPoints:165,basePay:2,offerWeight:11,removable:!0,synergyWith:["receipt","ledger","sealed_letter"],params:{inkBlotterBonus:3}},tally_stick:{id:"tally_stick",name:"Tally Stick",rarity:"rare",art:"./art/slots/tally_stick.webp",tooltip:"$3. +$2 per different symbol beside it.",placeholderCopy:!0,unlockPoints:260,basePay:3,offerWeight:9,removable:!0,synergyWith:["receipt","ledger","domino","coin_roll"],params:{tallyStickPerUnique:2}},night_stamp:{id:"night_stamp",name:"Night Stamp",rarity:"rare",art:"./art/slots/night_stamp.webp",tooltip:"$4. Symbols beside it gain $1 for good.",unlockPoints:380,basePay:4,offerWeight:9,removable:!0,synergyWith:["ledger","fuse","echo_bell"],params:{nightStampGrowth:1}},red_ledger:{id:"red_ledger",name:"Red Ledger",rarity:"cursed",art:"./art/slots/red_ledger.webp",tooltip:"$6. +$4 per VOID in bag. 1 in 3: adds a VOID.",unlockPoints:520,basePay:6,offerWeight:10,removable:!0,synergyWith:["blood_pen","cracked_safe"],params:{redLedgerPerVoid:4,redLedgerVoidChance:.33}}},Os=Object.values(Qe).filter(i=>typeof i.unlockPoints=="number").sort((i,e)=>(i.unlockPoints??0)-(e.unlockPoints??0)).map(i=>({id:i.id,threshold:i.unlockPoints})),Gg=Object.keys(Qe),Hg=Gg.filter(i=>Qe[i].offerWeight>0),nr={spare_void:{id:"spare_void",name:"Spare VOID",effect:"One more VOID goes in your bag.",announce:"One more for your bag.",backfire:"The VOID burns. His next due drops $10.",cheatPreview:"No VOID. Due -$10"},cold_spot:{id:"cold_spot",name:"Cold Spot",effect:"One symbol stops paying for 5 deals.",announce:"That one rests for five deals.",backfire:"It thaws. His next due drops $10.",cheatPreview:"No freeze. Due -$10"},house_cut:{id:"house_cut",name:"House Cut",effect:"He takes 25% of your next 3 deals.",announce:"I'll take a quarter. Three deals.",backfire:"His cut flips. +20% on your next 3 deals.",cheatPreview:"+20% for 3 deals"},slugged:{id:"slugged",name:"Slugged",effect:"Your best symbol turns into a Slug.",announce:"Your favorite. Not anymore.",backfire:"Your best stays. He pays you $10.",cheatPreview:"Keep it. +$10"},lights_out:{id:"lights_out",name:"Lights Out",effect:"Your top 3 symbols pay $0 for 3 deals.",announce:"Three go dark. Three deals.",backfire:"His lamp dies first. Next due drops $20.",cheatPreview:"No blackout. Due -$20",isBoss:!0},full_ledger:{id:"full_ledger",name:"Full Ledger",effect:"Two VOIDs go into your bag.",announce:"Two more pages for the bag.",backfire:"Both VOIDs burn. Next due drops $20.",cheatPreview:"No VOIDs. Due -$20",isBoss:!0},long_arm:{id:"long_arm",name:"Long Arm",effect:"He takes 50% of your next 2 deals.",announce:"Half of the next two. Hand it over.",backfire:"His arm pulls short. +30% on your next 2 deals.",cheatPreview:"+30% for 2 deals",isBoss:!0}},je={title:"VOID TICKET",subtitle:"Deal the ticket. Feed the bag. Pay the booth.",startBtn:"START",dealBtn:"DEAL",dealsLeftLabel:"DEALS LEFT",dueWarning:i=>`He collects in ${i}.`,heavyDueBanner:"HEAVY DUE",heavyDueWarning:(i,e)=>`HEAVY DUE · ${i}: ${e}`,paidLine:"Paid. Next time it's more.",cantPayLine:"Short. The booth goes dark.",playAgainBtn:"SIT AGAIN",nextUnlockLabel:"NEXT UNLOCK",allUnlockedLabel:"ALL BOOTH SYMBOLS UNLOCKED",unlockToast:i=>`New in the booth: ${i}.`,introLines:["Deal. Everything in your bag pays.","Neighbors light, chain and multiply.","Every sixth deal, he collects."],flinchLines:["He sets the pen down.","That one stung.","He counts it twice.","His chair creaks back."],grinLines:["He likes that one.","The ink dries fast.","He writes it down slowly.","Thank you for that."],collectorSecrets:["The ledger has more pages than the booth.","Every slug in the jar was a coin once.","The light over the booth has never gone off."],meddle:{bribeBtn:"BRIBE",cheatBtn:"CHEAT",vetoBtn:"VETO",takeBtn:"TAKE IT",bribePrice:i=>`Bribe: $${i}`,tokenSingular:"Marked Card",tokenPlural:"Marked Cards",tokenEarned:"Paid with room to spare. Marked Card.",tokenTooltip:"Spend one to turn his curse back on him.",tokenEarnHint:"Pay a due with half to spare. Earn one.",afterBribe:"He pockets it. Nothing happens. This time.",afterVeto:"The letter speaks. He puts the curse away.",afterTake:"He applies it slowly."},counter:{title:"HIS TALLY",subtitle:"Every cent you've handed over.",limitsNote:"1 buy. 1 trade for credit. 1 TEAR OFF.",buyBtn:"BUY",tradeBtn:"TRADE",tearOffBtn:"TEAR OFF",redealBtn:i=>`REDEAL $${i}`,leaveBtn:"LEAVE"}},Lt=5,Pr=3,pt=Lt*Pr,cc=["spare_void","cold_spot","house_cut","slugged"],uc=["lights_out","full_ledger","long_arm"];function xu(i){return(i+1)%3===0}function Na(i){const e=Math.floor(i/3);return uc[e%uc.length]}const Bs=50,Ua=4;function Fa(i,e){if(i===1&&typeof e=="number")return e;if(i<mr.length)return mr[i];let t=mr[mr.length-1];for(let n=mr.length;n<=i;n++)t=Math.round(t*zg/10)*10;return t}function Vg(i){const e=i+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,[((t^t>>>14)>>>0)/4294967296,e]}function en(i){const[e,t]=Vg(i.rngState);return i.rngState=t,e}function dc(i,e){for(let t=i.length-1;t>0;t--){const n=Math.floor(en(e)*(t+1)),r=i[t];i[t]=i[n],i[n]=r}return i}function vi(i){const e=Math.floor(i/Lt),t=i%Lt,n=[];for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++){if(r===0&&s===0)continue;const o=e+r,a=t+s;o>=0&&o<Pr&&a>=0&&a<Lt&&n.push(o*Lt+a)}return n}function bi(i,e){return{uid:i.nextUid++,symbolId:e,dealsSurvived:0,totalEarned:0,frozenDeals:0,growthBonus:0,savedCoins:0}}function ks(i=Date.now()>>>0,e={}){const t=e.unlockedIds?[...e.unlockedIds]:[],n=typeof e.openingIndex=="number"?(e.openingIndex%gr.length+gr.length)%gr.length:(i>>>0)%gr.length,r={seed:i,rngState:i>>>0,nextUid:1,coins:0,dealNumber:0,dealsUntilDue:vu,collectionIndex:0,currentDue:Fa(0,e.due2Override),collectionsPaid:0,markedCards:0,freeVetoes:0,houseCutDeals:0,bonusCutDeals:0,heavyCutDeals:0,heavyBonusDeals:0,unlockedIds:t,due2Override:e.due2Override,freeFirstLoose:e.freeFirstLoose,bestDealPayout:0,openingIndex:n,bag:[],grid:new Array(pt).fill(null),lastDeal:null,pendingMeddle:null,counter:null,lastOutcomeLine:"",phase:"deal",lastDuePaid:0};for(const s of gr[n])r.bag.push(bi(r,s));return r}function Wg(i){const e=en(i);let t=So.common;return e<t?"common":(t+=So.uncommon,e<t?"uncommon":(t+=So.rare,e<t?"rare":"cursed"))}const hc=new Set(["match_book","flare","kerosene","rubber_stamp","ledger","blood_pen","hole_punch","ticket_stub","fuse","echo_bell","coffee_can","domino","carbon_paper","tally_stick","night_stamp","red_ledger"]);function Xg(i){const e=new Set(i.unlockedIds),t=new Set(Os.map(n=>n.id));return Hg.filter(n=>!t.has(n)||e.has(n))}function Mo(i,e){const t=new Set(i.bag.map(n=>n.symbolId));return e.filter(n=>{var s,o;if((s=Qe[n].synergyWith)!=null&&s.some(a=>t.has(a)))return!0;for(const a of t)if((o=Qe[a].synergyWith)!=null&&o.includes(n))return!0;return!1})}function Oa(i,e){return i.counter?e.symbolId==="void_mark"?i.counter.voidTearOffCost:i.counter.tearOffCost:10}function $g(i){const e=[8,12,16,18,16,14],t=Math.max(0,i-1);return t<e.length?e[t]:14}function Su(i,e=Ua){const t=Xg(i),n=[],r=new Set,s=Mo(i,t);if(s.length>0){const a=s.reduce((d,h)=>d+Qe[h].offerWeight,0);let l=en(i)*a,u=s[0];for(const d of s)if(l-=Qe[d].offerWeight,l<=0){u=d;break}n.push(u),r.add(u)}for(let a=n.length;a<e;a++){const l=Wg(i);let u=t.filter(m=>Qe[m].rarity===l&&!r.has(m));if(u.length===0&&(u=t.filter(m=>!r.has(m))),u.length===0)break;const d=u.reduce((m,c)=>m+Qe[c].offerWeight,0);let h=en(i)*d,f=u[0];for(const m of u)if(h-=Qe[m].offerWeight,h<=0){f=m;break}n.push(f),r.add(f)}if(!n.some(a=>hc.has(a)&&Mo(i,[a]).length>0)){const a=t.filter(d=>hc.has(d)&&!r.has(d)),l=Mo(i,a),u=l.length>0?l:a;if(u.length>0&&n.length>0){const d=n.length-1,h=u[Math.floor(en(i)*u.length)];r.delete(n[d]),n[d]=h,r.add(h)}}if(i.freeFirstLoose&&i.collectionsPaid===1&&!n.some(a=>Qe[a].rarity==="common")){const a=t.filter(l=>Qe[l].rarity==="common"&&!r.has(l));a.length>0&&n.length>0&&(n[n.length-1]=a[Math.floor(en(i)*a.length)])}return n}function qg(i,e){const t=Qe[i];if(!t.synergyWith||t.synergyWith.length===0)return[];const n=new Set(e.map(s=>s.symbolId)),r=[];for(const s of t.synergyWith)n.has(s)&&r.push(Qe[s].name);return r}function Mu(i,e){const t=Og[Qe[i].rarity],n=1+Math.min(4,Math.max(0,e-1))*.14;return Math.round(t*n/2)*2}function yu(i,e){const t=Bg[Qe[e.symbolId].rarity];return Math.max(0,i.price-t)}function Yg(i){return{offers:Su(i,Ua).map(t=>({symbolId:t,price:Mu(t,i.collectionsPaid),sold:!1})),boughtThisVisit:!1,tradedThisVisit:!1,tornOffThisVisit:!1,tearOffCost:$g(i.collectionsPaid),voidTearOffCost:20,redealCost:6,redealCount:0,freeLooseAvailable:!!(i.freeFirstLoose&&i.collectionsPaid===1)}}function Zg(i,e){if(i.phase!=="counter"||!i.counter)throw new Error(`Cannot buy in phase ${i.phase}`);if(i.counter.boughtThisVisit)throw new Error("Already bought a symbol at HIS TALLY this visit");const t=i.counter.offers[e];if(!t||t.sold)throw new Error("Offer unavailable");const n=i.counter.freeLooseAvailable&&Qe[t.symbolId].rarity==="common",r=n?0:t.price;if(i.coins<r)throw new Error("Not enough coins to buy");return i.coins-=r,t.sold=!0,n?i.counter.freeLooseAvailable=!1:i.counter.boughtThisVisit=!0,i.bag.push(bi(i,t.symbolId)),t.symbolId}function Kg(i,e,t){if(i.phase!=="counter"||!i.counter)throw new Error(`Cannot trade in phase ${i.phase}`);if(i.counter.tradedThisVisit)throw new Error("Already traded at HIS TALLY this visit");const n=i.counter.offers[e];if(!n||n.sold)throw new Error("Offer unavailable");const r=i.bag.findIndex(a=>a.uid===t);if(r<0)throw new Error("Bag item not found");const s=i.bag[r];if(s.symbolId==="void_mark")throw new Error("Cannot trade VOID — use TEAR OFF");const o=yu(n,s);if(i.coins<o)throw new Error("Not enough coins to trade");return i.coins-=o,i.bag.splice(r,1),i.bag.push(bi(i,n.symbolId)),n.sold=!0,i.counter.tradedThisVisit=!0,n.symbolId}function Jg(i,e){if(i.phase!=="counter"||!i.counter)throw new Error(`Cannot tear off in phase ${i.phase}`);if(i.counter.tornOffThisVisit)throw new Error("Already tore off a symbol this visit");if(i.bag.length<=3)throw new Error("Must keep at least 3 symbols in your bag");const t=i.bag.findIndex(s=>s.uid===e);if(t<0)throw new Error("Bag item not found");const n=Oa(i,i.bag[t]);if(i.coins<n)throw new Error("Not enough coins to tear off");const[r]=i.bag.splice(t,1);return i.coins-=n,i.counter.tornOffThisVisit=!0,r.symbolId}function Qg(i){if(i.phase!=="counter"||!i.counter)throw new Error(`Cannot redeal in phase ${i.phase}`);if(i.coins<i.counter.redealCost)throw new Error("Not enough coins to redeal");i.coins-=i.counter.redealCost,i.counter.redealCount+=1,i.counter.redealCost+=6;const e=Su(i,Ua);return i.counter.offers=e.map(t=>({symbolId:t,price:Mu(t,i.collectionsPaid),sold:!1})),i.counter.offers}function jg(i){if(i.phase!=="counter")throw new Error(`Cannot leave counter in phase ${i.phase}`);i.counter=null,i.phase="deal"}function bu(i,e){var R,O,D,k,z,$,B,Q,W,te,fe,Re,Xe,Y,ye,De,ke,be,ze,xt,Ge,nt,ct,ne,pe,de,Ie,_e,Ke;const t=new Array(pt).fill(0),n=new Array(pt).fill(void 0),r=Array.from({length:pt},()=>[]),s=new Array(pt).fill(!1),o=new Array(pt).fill(!1),a=new Array(pt).fill(!1),l=new Array(pt).fill(0),u=[];let d=0,h,f=!1;const m=T=>{d+=1,l[T]===0&&(l[T]=d)};for(let T=0;T<pt;T++){const ee=i[T];if(!ee)continue;if(ee.frozenDeals>0){a[T]=!0,t[T]=0,n[T]="COLD";continue}const ue=Qe[ee.symbolId],Le=vi(T);if(ee.symbolId==="dead_watch"){const C=((R=ue.params)==null?void 0:R.watchGrowPerDeal)??1,me=((O=ue.params)==null?void 0:O.watchMaxPay)??7;t[T]=Math.min(me,ue.basePay+ee.dealsSurvived*C)}else if(ee.symbolId==="ledger")t[T]=ue.basePay+ee.growthBonus,ee.growthBonus>0&&(n[T]=`+${ee.growthBonus}`);else if(ee.symbolId==="loan_shark")ee.dealsSurvived===0?(t[T]=((D=ue.params)==null?void 0:D.loanSharkFirstPay)??20,n[T]="LOAN"):(t[T]=-(((k=ue.params)==null?void 0:k.loanSharkDrain)??5),n[T]="VIG");else if(ee.symbolId==="cracked_safe"){t[T]=ue.basePay;const C=((z=ue.params)==null?void 0:z.crackedSafeDeals)??3;ee.dealsSurvived+1>=C&&(ee.symbolId="void_mark",n[T]="BROKE->VOID")}else if(ee.symbolId==="sealed_letter"){t[T]=ue.basePay;const C=(($=ue.params)==null?void 0:$.sealedLetterDeals)??3;if(ee.dealsSurvived+1>=C){s[T]=!0,f=!0;const me=je.collectorSecrets;h=me[Math.floor(en(e)*me.length)],n[T]="OPENED +VETO",m(T)}}else if(ee.symbolId==="domino"){const C=Math.floor(T/Lt),me=T%Lt;let re=0;for(let ce=me-1;ce>=0;ce--){const bt=C*Lt+ce;if(((B=i[bt])==null?void 0:B.symbolId)==="domino"&&!a[bt])re+=1;else break}const Ee=((Q=ue.params)==null?void 0:Q.dominoPerBehind)??3;t[T]=ue.basePay+re*Ee,re>0&&(n[T]=`ROW x${re+1}`,r[T].push({fromCell:T-1,toCell:T,kind:"chain"}),m(T))}else if(ee.symbolId==="receipt"){const C=Le.find(me=>{var re;return((re=i[me])==null?void 0:re.symbolId)==="ink_pot"&&!a[me]});C!==void 0?(t[T]=((W=Qe.ink_pot.params)==null?void 0:W.receiptOverridePay)??5,n[T]="INKED",r[T].push({fromCell:C,toCell:T,kind:"ink"}),m(T)):t[T]=ue.basePay}else if(ee.symbolId==="flare"){const C=Le.find(me=>{var re;return((re=i[me])==null?void 0:re.symbolId)==="match_book"&&!a[me]});C!==void 0?(t[T]=ue.basePay*(((te=ue.params)==null?void 0:te.flareLitMultiplier)??3),n[T]="LIT x3",r[T].push({fromCell:C,toCell:T,kind:"blast"}),m(T)):t[T]=ue.basePay}else t[T]=ue.basePay}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T])continue;const ue=Qe[ee.symbolId],Le=vi(T);if(ee.symbolId==="coin_roll"){const C=((fe=ue.params)==null?void 0:fe.perAdjSlug)??1,me=Le.filter(re=>{var Ee;return((Ee=i[re])==null?void 0:Ee.symbolId)==="slug"});if(me.length>0){t[T]+=me.length*C,n[T]=`+${me.length*C}`;for(const re of me)r[T].push({fromCell:re,toCell:T,kind:"boost"});m(T)}}else if(ee.symbolId==="tip_jar"){const C=((Re=ue.params)==null?void 0:Re.tipBesideCoinRollBonus)??4,me=Le.filter(re=>{var Ee;return((Ee=i[re])==null?void 0:Ee.symbolId)==="coin_roll"});me.length>0&&(t[T]+=C,n[T]="TIP",r[T].push({fromCell:me[0],toCell:T,kind:"boost"}),m(T))}else if(ee.symbolId==="hole_punch"){const C=((Xe=ue.params)==null?void 0:Xe.punchPerStubBonus)??3,me=Le.filter(Ee=>{var ce;return((ce=i[Ee])==null?void 0:ce.symbolId)==="ticket_stub"});if(me.length>0){t[T]+=me.length*C,n[T]=`+${me.length*C}`;for(const Ee of me)r[T].push({fromCell:Ee,toCell:T,kind:"boost"});m(T)}Le.find(Ee=>i[Ee]===null)!==void 0&&e.bag.length+u.length<kg&&(u.push("ticket_stub"),n[T]=n[T]?`${n[T]} +STUB`:"+STUB")}else if(ee.symbolId==="rubber_stamp"){const C=((Y=ue.params)==null?void 0:Y.stampLedgerGrowth)??2,me=Le.filter(re=>{var Ee;return((Ee=i[re])==null?void 0:Ee.symbolId)==="ledger"&&!a[re]});if(me.length>0){for(const re of me)i[re].growthBonus+=C,t[re]+=C,n[re]=`+${i[re].growthBonus}`,r[re].push({fromCell:T,toCell:re,kind:"boost"});n[T]="STAMPED",m(T)}}else if(ee.symbolId==="blood_pen"){const C=((ye=ue.params)==null?void 0:ye.bloodPenGrowth)??3,me=Le.filter(Ee=>{var ce;return((ce=i[Ee])==null?void 0:ce.symbolId)==="ledger"&&!a[Ee]});if(me.length>0){for(const Ee of me)i[Ee].growthBonus+=C,t[Ee]+=C,n[Ee]=`+${i[Ee].growthBonus}`,r[Ee].push({fromCell:T,toCell:Ee,kind:"ink"});n[T]="INKED +3",m(T)}const re=((De=ue.params)==null?void 0:De.bloodPenVoidChance)??.25;en(e)<re&&(u.push("void_mark"),n[T]="+VOID")}else if(ee.symbolId==="hatpin"){const C=((ke=ue.params)==null?void 0:ke.hatpinBonus)??4,me=Le.filter(re=>{const Ee=i[re];if(!Ee||s[re])return!1;const ce=Qe[Ee.symbolId].rarity;return ce==="rare"||ce==="cursed"});if(me.length>0){t[T]+=me.length*C,n[T]=`+${me.length*C}`;for(const re of me)r[T].push({fromCell:re,toCell:T,kind:"boost"});m(T)}}else if(ee.symbolId==="ink_blotter"){const C=((be=ue.params)==null?void 0:be.inkBlotterBonus)??3,me=Le.filter(re=>{const Ee=i[re];return Ee&&!s[re]&&(Ee.symbolId==="receipt"||Ee.symbolId==="ledger"||Ee.symbolId==="sealed_letter")});if(me.length>0){t[T]+=me.length*C,n[T]=`+${me.length*C}`;for(const re of me)r[T].push({fromCell:re,toCell:T,kind:"ink"});m(T)}}else if(ee.symbolId==="night_stamp"){const C=((ze=ue.params)==null?void 0:ze.nightStampGrowth)??1,me=Le.filter(re=>i[re]&&!s[re]&&!a[re]&&i[re].symbolId!=="void_mark");if(me.length>0){for(const re of me)i[re].growthBonus+=C,t[re]+=C,n[re]=`+${i[re].growthBonus}`,r[re].push({fromCell:T,toCell:re,kind:"boost"});n[T]="STAMPED",m(T)}}else if(ee.symbolId==="red_ledger"){const C=((xt=ue.params)==null?void 0:xt.redLedgerPerVoid)??4,me=e.bag.filter(Ee=>Ee.symbolId==="void_mark").length;me>0&&(t[T]+=me*C,n[T]=`+${me*C}`,m(T));const re=((Ge=ue.params)==null?void 0:Ge.redLedgerVoidChance)??.33;en(e)<re&&(u.push("void_mark"),n[T]="+VOID")}}for(let T=0;T<pt;T++){const ee=i[T];if(!(!ee||s[T]||a[T])&&(ee.symbolId==="pickpocket"||ee.symbolId==="pawn_tag")){const ue=ee.symbolId==="pawn_tag"?((nt=Qe.pawn_tag.params)==null?void 0:nt.pawnTagDrain)??3:((ct=Qe.pickpocket.params)==null?void 0:ct.stealPerNeighbor)??1,Le=vi(T);for(const C of Le)if(i[C]&&!s[C]&&t[C]>0){const me=Math.min(ue,t[C]);t[C]-=me,r[T].push({fromCell:C,toCell:T,kind:"steal"})}}}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T]||ee.symbolId!=="loaded_die")continue;const ue=vi(T).filter(C=>i[C]&&!s[C]&&t[C]>0);if(ue.length>0){let C=ue[0];for(const me of ue)t[me]>t[C]&&(C=me);t[C]*=2,n[C]="x2",r[T].push({fromCell:T,toCell:C,kind:"double"}),m(C)}const Le=((ne=Qe.loaded_die.params)==null?void 0:ne.vanishChance)??.25;en(e)<Le&&(o[T]=!0,n[T]="GONE")}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T]||ee.symbolId!=="fuse")continue;if(T%Lt<Lt-1){const Le=T+1;i[Le]&&!a[Le]&&t[Le]>0&&(t[Le]*=2,n[Le]="x2",n[T]="LIT",r[Le].push({fromCell:T,toCell:Le,kind:"chain"}),m(Le))}}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T]||ee.symbolId!=="kerosene")continue;const Le=vi(T).find(C=>{var me;return((me=i[C])==null?void 0:me.symbolId)==="match_book"&&!a[C]&&!s[C]});if(Le!==void 0){const C=((pe=Qe.kerosene.params)==null?void 0:pe.keroseneRowBonus)??4,me=Math.floor(T/Lt);s[T]=!0,n[T]="ROW +4",r[T].push({fromCell:Le,toCell:T,kind:"blast"});for(let re=0;re<Lt;re++){const Ee=me*Lt+re;if(Ee===T)continue;const ce=i[Ee];ce&&!s[Ee]&&!a[Ee]&&ce.symbolId!=="void_mark"&&(t[Ee]+=C,n[Ee]=`+${C}`,r[Ee].push({fromCell:T,toCell:Ee,kind:"boost"}),m(Ee))}m(T)}}for(let T=0;T<pt;T++){const ee=i[T];if(!(!ee||s[T]||a[T]||ee.symbolId!=="carbon_paper")&&Math.floor(T/Lt)>0){const ue=T-Lt;i[ue]&&!a[ue]&&t[ue]>0&&(t[T]+=t[ue],n[T]="COPY",r[T].push({fromCell:ue,toCell:T,kind:"chain"}),m(T))}}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T]||ee.symbolId!=="tally_stick")continue;const ue=((de=Qe.tally_stick.params)==null?void 0:de.tallyStickPerUnique)??2,Le=vi(T),C=new Set,me=[];for(const re of Le){const Ee=i[re];Ee&&!s[re]&&!C.has(Ee.symbolId)&&(C.add(Ee.symbolId),me.push(re))}if(C.size>0){const re=C.size*ue;t[T]+=re,n[T]=`+${re}`;for(const Ee of me)r[T].push({fromCell:Ee,toCell:T,kind:"boost"});m(T)}}for(let T=0;T<pt;T++){const ee=i[T];if(!ee||s[T]||a[T]||ee.symbolId!=="coffee_can")continue;const ue=vi(T);let Le=0;for(const re of ue)i[re]&&t[re]>0&&(Le+=Math.floor(t[re]*.5));ee.savedCoins+=Le;const C=((Ie=Qe.coffee_can.params)==null?void 0:Ie.coffeeCanDeals)??5,me=((_e=Qe.coffee_can.params)==null?void 0:_e.coffeeCanMultiplier)??3;ee.dealsSurvived+1>=C?(t[T]=Math.max(10,ee.savedCoins*me),s[T]=!0,n[T]=`BUST x${me}`,m(T)):n[T]=`SAVED $${ee.savedCoins}`}let c=0;for(let T=0;T<pt;T++)i[T]&&(s[T]||o[T])&&(c+=1);if(c>0){const T=((Ke=Qe.pawn_slip.params)==null?void 0:Ke.pawnSlipPerBurned)??10;for(let ee=0;ee<pt;ee++){const ue=i[ee];if(!ue||s[ee]||a[ee]||ue.symbolId!=="pawn_slip")continue;const Le=c*T;t[ee]+=Le,n[ee]=`+${Le} (${c})`,m(ee)}}let v=0,p=-1;for(let T=0;T<pt;T++)i[T]&&i[T].symbolId!=="echo_bell"&&t[T]>v&&(v=t[T],p=T);if(v>0&&p>=0)for(let T=0;T<pt;T++){const ee=i[T];!ee||s[T]||a[T]||ee.symbolId!=="echo_bell"||(t[T]+=v,n[T]=`ECHO +$${v}`,r[T].push({fromCell:p,toCell:T,kind:"chain"}),m(T))}const g=[],M=[];let A=0;for(let T=0;T<pt;T++){const ee=i[T];if(!ee)continue;const ue=t[T];A+=ue,ee.totalEarned+=ue,(s[T]||o[T])&&M.push(ee.uid),g.push({cellIndex:T,uid:ee.uid,symbolId:ee.symbolId,payout:ue,tag:n[T],consumed:s[T],vanished:o[T],frozen:a[T],chainStep:l[T]>0?l[T]:void 0,links:r[T]})}g.sort((T,ee)=>{const ue=T.chainStep??0,Le=ee.chainStep??0;return ue!==Le?ue-Le:T.cellIndex-ee.cellIndex});let b=0,P=0;const E=Math.max(0,A);e.houseCutDeals>0&&(b=Math.floor(E*.25)),e.bonusCutDeals>0&&(P=Math.ceil(E*.2));const _=Math.max(0,E-b+P),y=Math.max(6,Math.ceil(e.currentDue*.05));let F="none",L="";if(h)L=h;else if(_>=Bs){F="flinch";const T=je.flinchLines;L=T[Math.floor(en(e)*T.length)]}else if(_<y){F="grin";const T=je.grinLines;L=T[Math.floor(en(e)*T.length)]}return{grid:i,events:g,grossPayout:A,houseCutTaken:b,bonusCutGained:P,totalPayout:_,removedUids:M,spawnedSymbols:u,chainCount:d,burnedCount:c,secretRevealed:h,vetoEarned:f,reaction:F,reactionLine:L}}function e_(i){const e=i.filter(t=>t.symbolId!=="void_mark"&&t.symbolId!=="slug");if(e.length!==0)return[...e].sort((t,n)=>n.totalEarned!==t.totalEarned?n.totalEarned-t.totalEarned:Qe[n.symbolId].basePay-Qe[t.symbolId].basePay)[0]}function t_(i,e){return[...i.filter(t=>t.symbolId!=="void_mark"&&t.symbolId!=="slug")].sort((t,n)=>n.totalEarned!==t.totalEarned?n.totalEarned-t.totalEarned:Qe[n.symbolId].basePay-Qe[t.symbolId].basePay).slice(0,e)}function n_(i,e,t,n,r){const s=r?!!nr[r].isBoss:xu(e),o=r??(s?Na(e):cc[Math.floor(en(i)*cc.length)]),a=o==="spare_void"||o==="cold_spot",l=Math.min(s?45:a?15:35,Math.max(s?15:5,Math.round(t*(s?.22:a?.1:.18)/5)*5));let u,d;if(o==="cold_spot"){const h=i.bag.filter(f=>f.symbolId!=="void_mark");h.length>0&&(u=h[Math.floor(en(i)*h.length)])}else if(o==="slugged")u=e_(i.bag);else if(o==="lights_out"){const h=t_(i.bag,3);d=h.map(f=>f.uid),u=h[0]}return{curseId:o,isBoss:s,bribeCost:l,cheatPreview:nr[o].cheatPreview,targetUid:u==null?void 0:u.uid,targetSymbolId:u==null?void 0:u.symbolId,targetUids:d,earnedMarkedCard:n,paidAmount:t}}function Eu(i,e){if(i.phase!=="deal")throw new Error(`Cannot deal in phase ${i.phase}`);const t=[...i.bag];dc(t,i);const n=t.slice(0,pt),r=Array.from({length:pt},(a,l)=>l);dc(r,i);const s=new Array(pt).fill(null);for(let a=0;a<n.length;a++)s[r[a]]=n[a];const o=bu(s,i);if(i.grid=s,i.lastDeal=o,i.coins+=o.totalPayout,i.bestDealPayout=Math.max(i.bestDealPayout,o.totalPayout),i.dealNumber+=1,i.dealsUntilDue-=1,i.lastOutcomeLine=o.reactionLine,o.vetoEarned&&(i.freeVetoes+=1),i.heavyCutDeals>0?i.heavyCutDeals-=1:i.houseCutDeals>0&&(i.houseCutDeals-=1),i.heavyBonusDeals>0?i.heavyBonusDeals-=1:i.bonusCutDeals>0&&(i.bonusCutDeals-=1),o.removedUids.length>0){const a=new Set(o.removedUids);i.bag=i.bag.filter(l=>!a.has(l.uid))}for(const a of i.bag)a.dealsSurvived+=1,a.frozenDeals>0&&(a.frozenDeals-=1);for(const a of o.spawnedSymbols)i.bag.push(bi(i,a));if(i.dealsUntilDue<=0)if(i.coins>=i.currentDue){const a=i.currentDue,l=i.coins-a>=Math.ceil(a*.5);l&&(i.markedCards+=1);const u=i.collectionIndex;i.lastDuePaid=a,i.coins-=a,i.collectionsPaid+=1,i.collectionIndex+=1,i.currentDue=Fa(i.collectionIndex,i.due2Override),i.dealsUntilDue=vu,i.pendingMeddle=n_(i,u,a,l,e),i.phase="meddle"}else i.phase="game_over",i.pendingMeddle=null,i.counter=null;else i.phase="deal";return o}function i_(i,e){if(i.phase!=="meddle"||!i.pendingMeddle)throw new Error(`No active meddle in phase ${i.phase}`);const t=i.pendingMeddle;let n="";if(e==="veto"){if(i.freeVetoes<1)throw new Error("No Sealed Letter veto available");i.freeVetoes-=1,n=je.meddle.afterVeto}else if(e==="bribe"){if(i.coins<t.bribeCost)throw new Error("Not enough coins to bribe");i.coins-=t.bribeCost,n=je.meddle.afterBribe}else if(e==="cheat"){if(i.markedCards<1)throw new Error("No Marked Card to cheat");i.markedCards-=1,n=nr[t.curseId].backfire,t.curseId==="spare_void"||t.curseId==="cold_spot"?i.currentDue=Math.max(15,i.currentDue-10):t.curseId==="house_cut"?i.bonusCutDeals+=3:t.curseId==="slugged"?i.coins+=10:t.curseId==="lights_out"||t.curseId==="full_ledger"?i.currentDue=Math.max(15,i.currentDue-20):t.curseId==="long_arm"&&(i.heavyBonusDeals+=2)}else if(n=je.meddle.afterTake,t.curseId==="spare_void")i.bag.push(bi(i,"void_mark"));else if(t.curseId==="cold_spot"&&t.targetUid!==void 0){const r=i.bag.find(s=>s.uid===t.targetUid);r&&(r.frozenDeals=5)}else if(t.curseId==="house_cut")i.houseCutDeals+=3;else if(t.curseId==="slugged"&&t.targetUid!==void 0){const r=i.bag.find(s=>s.uid===t.targetUid);r&&(r.symbolId="slug")}else if(t.curseId==="lights_out"){const r=new Set(t.targetUids??[]);for(const s of i.bag)r.has(s.uid)&&(s.frozenDeals=Math.max(s.frozenDeals,3))}else t.curseId==="full_ledger"?(i.bag.push(bi(i,"void_mark")),i.bag.push(bi(i,"void_mark"))):t.curseId==="long_arm"&&(i.heavyCutDeals+=2);return i.pendingMeddle=null,i.lastOutcomeLine=n,i.counter=Yg(i),i.phase="counter",n}function ai(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d");r.imageSmoothingEnabled=!1,t(r,i,e);const s=new Kd(n);return s.magFilter=Tt,s.minFilter=Tt,s.generateMipmaps=!1,s.colorSpace=on,s.needsUpdate=!0,s}const Ps=new Map;function Tn(i,e,t,n){let r=Ps.get(i);return r||(r=ai(e,t,n),Ps.set(i,r)),r}function r_(){for(const i of Ps.values())i.dispose();Ps.clear()}function se(i,e,t,n,r,s,o){e.push(n);const a=new lt(t,n);return r&&a.position.set(r[0],r[1],r[2]),s&&a.rotation.set(s[0],s[1],s[2]),o&&a.scale.set(o[0],o[1],o[2]),i.add(a),a}function fc(i,e){const t=new mt,n=[],r=()=>Tn("die",32,32,c=>{c.fillStyle="#efe4c8",c.fillRect(0,0,32,32),c.strokeStyle="#5a4630",c.lineWidth=2,c.strokeRect(1,1,30,30),c.fillStyle="#8a1616";const v=[[8,8],[24,8],[8,16],[24,16],[8,24],[24,24]];for(const[p,g]of v)c.beginPath(),c.arc(p,g,2.7,0,Math.PI*2),c.fill()}),s=()=>Tn("domino",32,64,c=>{c.fillStyle="#f2e8d0",c.fillRect(0,0,32,64),c.strokeStyle="#2b2016",c.lineWidth=3,c.strokeRect(1.5,1.5,29,61),c.fillStyle="#1c140e",c.fillRect(3,30,26,4);const v=[[9,10],[23,10],[9,22],[23,22],[9,41],[23,41],[16,48],[9,55],[23,55]];for(const[p,g]of v)c.beginPath(),c.arc(p,g,2.8,0,Math.PI*2),c.fill()}),o=()=>Tn("watch",48,48,c=>{c.fillStyle="#e6dcc2",c.fillRect(0,0,48,48),c.strokeStyle="#24190f",c.lineWidth=3,c.beginPath(),c.arc(24,24,20,0,Math.PI*2),c.stroke();for(let v=0;v<12;v++){const p=v/12*Math.PI*2;c.beginPath(),c.moveTo(24+Math.cos(p)*14,24+Math.sin(p)*14),c.lineTo(24+Math.cos(p)*18,24+Math.sin(p)*18),c.stroke()}c.lineWidth=3,c.beginPath(),c.moveTo(24,24),c.lineTo(24,11),c.moveTo(24,24),c.lineTo(35,29),c.stroke(),c.strokeStyle="#5c1b12",c.lineWidth=2,c.beginPath(),c.moveTo(9,12),c.lineTo(22,23),c.lineTo(37,36),c.stroke()}),a=()=>Tn("receipt",32,48,c=>{c.fillStyle="#f7f5f0",c.fillRect(0,0,32,48),c.fillStyle="#4d3c2b";for(let v=6;v<=40;v+=6){const p=v%12===0?18:24;c.fillRect(4,v,p,2)}c.fillStyle="#8c241b",c.fillRect(4,38,24,3)}),l=()=>Tn("stub",48,32,c=>{c.fillStyle="#ebb0c0",c.fillRect(0,0,48,32),c.fillStyle="#a62448",c.fillRect(0,0,48,7),c.fillStyle="#3a1722",c.fillRect(6,12,22,3),c.fillRect(6,19,16,3),c.fillStyle="#180b0e",c.beginPath(),c.arc(38,18,5,0,Math.PI*2),c.fill(),c.strokeStyle="#5c2032",c.lineWidth=2,c.strokeRect(1,1,46,30)}),u=()=>Tn("coffee",64,32,c=>{c.fillStyle="#275866",c.fillRect(0,0,64,32),c.fillStyle="#e8d5ac",c.fillRect(0,7,64,18),c.fillStyle="#8c2818",c.fillRect(0,7,64,3),c.fillRect(0,22,64,3),c.fillStyle="#3a2210",c.fillRect(8,13,48,5)}),d=()=>Tn("kero",64,32,c=>{c.fillStyle="#6e4b2b",c.fillRect(0,0,64,32),c.fillStyle="#d99d26",c.fillRect(0,8,64,16),c.fillStyle="#8e1c14";for(let v=0;v<64;v+=16)c.fillRect(v,8,8,4),c.fillRect(v+8,20,8,4);c.fillStyle="#1c120a",c.fillRect(10,14,44,4)}),h=()=>Tn("coinroll",64,32,c=>{c.fillStyle="#c89f65",c.fillRect(0,0,64,32),c.fillStyle="#8a2216",c.fillRect(0,4,64,4),c.fillRect(0,24,64,4),c.fillStyle="#3b2412",c.fillRect(10,13,44,6)}),f=()=>Tn("safe",48,48,c=>{c.fillStyle="#3f464c",c.fillRect(0,0,48,48),c.strokeStyle="#1e2226",c.lineWidth=4,c.strokeRect(3,3,42,42),c.strokeStyle="#f2b830",c.lineWidth=3,c.beginPath(),c.moveTo(6,8),c.lineTo(18,22),c.lineTo(13,32),c.lineTo(26,44),c.stroke(),c.strokeStyle="#110c08",c.lineWidth=1.5,c.stroke()}),m=()=>Tn("pawnslip",48,48,c=>{c.fillStyle="#edd36b",c.fillRect(0,0,48,48),c.fillStyle="#4d3808",c.fillRect(5,8,38,3),c.fillRect(5,16,26,3),c.fillStyle="#bd1c16",c.beginPath(),c.arc(30,32,10,0,Math.PI*2),c.fill(),c.strokeStyle="#6e5210",c.lineWidth=2,c.strokeRect(1,1,46,46)});switch(i){case"slug":{const c=[new ie(.14,0),new ie(.41,0),new ie(.43,.05),new ie(.43,.14),new ie(.4,.18),new ie(.14,.18),new ie(.13,.09),new ie(.14,0)];se(t,n,new Mi(c,12),e({baseColor:12107976}),[0,.02,0]),se(t,n,new Jt(.14,.03,6,10),e({baseColor:4935766}),[0,.16,0],[Math.PI/2,0,0]),t.rotation.x=.28;break}case"coin_roll":{const c=new mt;se(c,n,new Ye(.24,.24,.78,10),e({map:h(),baseColor:16777215}),[0,.24,0],[0,0,Math.PI/2]),se(c,n,new Ye(.21,.21,.84,10),e({baseColor:15119420}),[0,.24,0],[0,0,Math.PI/2]),c.rotation.y=.28,t.add(c);break}case"tip_jar":{se(t,n,new Ye(.3,.32,.44,9),e({baseColor:9021602}),[0,.23,0]),se(t,n,new Ye(.24,.25,.22,8),e({baseColor:15777340}),[0,.15,.02]),se(t,n,new Ye(.26,.28,.1,9),e({baseColor:11898188}),[0,.48,0]),se(t,n,new qe(.36,.15,.05),e({baseColor:15720894}),[0,.28,.31]);break}case"receipt":{const c=new ms;c.moveTo(-.28,0),c.lineTo(.28,0),c.lineTo(.28,.07),c.lineTo(-.28,.07),c.closePath(),se(t,n,new qe(.5,.06,.76),e({map:a(),baseColor:16777215}),[0,.2,0],[.46,-.08,0]),se(t,n,new Ye(.09,.09,.5,8),e({baseColor:16250352}),[0,.4,-.29],[0,0,Math.PI/2]);break}case"ink_pot":{se(t,n,new Ye(.28,.36,.34,8),e({baseColor:1975608}),[0,.18,0]),se(t,n,new Ye(.16,.22,.14,8),e({baseColor:3885155}),[0,.4,0]),se(t,n,new Ye(.17,.15,.12,8),e({baseColor:9067830}),[0,.51,0]),se(t,n,new qe(.28,.16,.05),e({baseColor:15261122}),[0,.19,.32]);break}case"pickpocket":{se(t,n,new Xt(.34,9,7),e({baseColor:5058592}),[0,.26,0],void 0,[1,.85,.92]),se(t,n,new Ye(.18,.12,.16,8),e({baseColor:6241320}),[0,.54,0]),se(t,n,new Jt(.16,.035,6,8),e({baseColor:13212746}),[0,.47,0],[Math.PI/2,0,0]),se(t,n,new Ye(.13,.13,.04,8),e({baseColor:16107586}),[.06,.62,.05],[.4,.2,.3]);break}case"loaded_die":{se(t,n,new qe(.56,.56,.56),e({map:r(),baseColor:16777215}),[0,.31,0],[.18,.42,.14]);break}case"dead_watch":{const c=new mt;se(c,n,new Ye(.38,.38,.14,12),e({baseColor:13080892}),[0,.09,0]),se(c,n,new Ye(.32,.32,.16,12),e({map:o(),baseColor:16777215}),[0,.095,0]),se(c,n,new Ye(.06,.06,.14,6),e({baseColor:14264900}),[0,.1,-.4],[Math.PI/2,0,0]),se(c,n,new Jt(.1,.03,6,8),e({baseColor:14264900}),[0,.1,-.5],[Math.PI/2,0,0]),c.rotation.x=.34,c.position.y=.12,t.add(c);break}case"void_mark":{se(t,n,new Ye(.38,.4,.12,12),e({baseColor:262662}),[0,.07,0]),se(t,n,new Jt(.36,.045,6,12),e({baseColor:7289e3}),[0,.14,0],[Math.PI/2,0,0]),se(t,n,new Jt(.2,.032,6,10),e({baseColor:2495034}),[0,.14,0],[Math.PI/2,0,0]);break}case"match_book":{const c=new mt;se(c,n,new qe(.62,.16,.56),e({baseColor:10888734}),[0,.12,0]),se(c,n,new qe(.63,.07,.14),e({baseColor:3679257}),[0,.15,.22]),se(c,n,new qe(.56,.12,.46),e({baseColor:15128244}),[0,.2,-.02]);for(let v=-1.5;v<=1.5;v+=1)se(c,n,new qe(.06,.05,.28),e({baseColor:14468245}),[v*.13,.28,-.06]),se(c,n,new Xt(.055,6,5),e({baseColor:14235166}),[v*.13,.3,-.2]);c.rotation.x=.28,c.rotation.y=-.14,t.add(c);break}case"flare":{const c=new mt;se(c,n,new Ye(.14,.14,.78,8),e({baseColor:13182234}),[0,.22,0],[0,0,Math.PI/2-.35]),se(c,n,new Ye(.16,.16,.14,8),e({baseColor:13935160}),[.34,.34,0],[0,0,Math.PI/2-.35]),se(c,n,new Xt(.16,7,6),e({baseColor:16754724}),[-.36,.1,0]),c.rotation.y=-.22,t.add(c);break}case"kerosene":{se(t,n,new Ye(.3,.32,.48,10),e({map:d(),baseColor:16777215}),[0,.25,0]),se(t,n,new Ye(.31,.31,.05,10),e({baseColor:8883860}),[0,.49,0]),se(t,n,new Gn(.09,.22,7),e({baseColor:14264380}),[.12,.6,0],[0,0,-.25]),se(t,n,new Ye(.07,.07,.08,6),e({baseColor:12202014}),[-.12,.54,0]);break}case"pawn_slip":{se(t,n,new qe(.68,.1,.66),e({map:m(),baseColor:16777215}),[0,.16,0],[.34,.1,0]),se(t,n,new Ye(.1,.11,.06,8),e({baseColor:10886423}),[.16,.25,.14],[.34,0,0]);break}case"ticket_stub":{se(t,n,new qe(.74,.09,.52),e({map:l(),baseColor:16777215}),[0,.16,0],[.36,-.14,0]);break}case"hole_punch":{const c=new mt;se(c,n,new qe(.12,.1,.56),e({baseColor:10888734}),[-.14,.14,.1],[0,.28,0]),se(c,n,new qe(.12,.1,.56),e({baseColor:10888734}),[.14,.14,.1],[0,-.28,0]),se(c,n,new qe(.32,.14,.3),e({baseColor:10134701}),[0,.16,-.2]),se(c,n,new Ye(.07,.07,.18,8),e({baseColor:14264900}),[0,.17,-.06]),c.rotation.x=.28,t.add(c);break}case"rubber_stamp":{const c=[new ie(0,.16),new ie(.11,.16),new ie(.09,.32),new ie(.18,.44),new ie(.16,.58),new ie(0,.62)];se(t,n,new Mi(c,9),e({baseColor:9394220}),[0,.04,0]),se(t,n,new qe(.68,.12,.48),e({baseColor:7554080}),[0,.15,0]),se(t,n,new qe(.66,.08,.46),e({baseColor:12070436}),[0,.06,0]),t.rotation.y=.18;break}case"ledger":{const c=new mt;se(c,n,new qe(.62,.24,.68),e({baseColor:7028252}),[0,.16,0]),se(c,n,new qe(.58,.18,.66),e({baseColor:15458242}),[.05,.16,.04]),se(c,n,new qe(.1,.26,.74),e({baseColor:12751672}),[-.29,.16,0]),se(c,n,new qe(.32,.04,.18),e({baseColor:14266962}),[.04,.29,-.08]),c.rotation.x=.26,c.rotation.y=-.15,t.add(c);break}case"sealed_letter":{const c=new mt;se(c,n,new qe(.76,.11,.56),e({baseColor:15589570}),[0,.14,0]),se(c,n,new qe(.68,.04,.24),e({baseColor:14272419}),[0,.2,-.12]),se(c,n,new Ye(.15,.17,.08,9),e({baseColor:11738648}),[0,.22,.04]),c.rotation.x=.34,t.add(c);break}case"fuse":{se(t,n,new Jt(.28,.085,7,12),e({baseColor:6048567}),[0,.14,0],[Math.PI/2,0,0]),se(t,n,new Jt(.18,.075,6,10),e({baseColor:7560774}),[0,.24,0],[Math.PI/2,0,0]),se(t,n,new Xt(.13,7,6),e({baseColor:16754212}),[.24,.36,.1]),se(t,n,new Xt(.08,6,5),e({baseColor:16773286}),[.27,.42,.12]);break}case"domino":{se(t,n,new qe(.46,.16,.78),e({map:s(),baseColor:16777215}),[0,.2,0],[.36,.14,0]);break}case"coffee_can":{se(t,n,new Ye(.32,.32,.54,11),e({map:u(),baseColor:16777215}),[0,.28,0]),se(t,n,new Ye(.34,.34,.06,11),e({baseColor:10660784}),[0,.54,0]),se(t,n,new Ye(.33,.33,.05,11),e({baseColor:8094602}),[0,.04,0]);break}case"echo_bell":{const c=[new ie(.4,0),new ie(.4,.08),new ie(.36,.14),new ie(.33,.28),new ie(.22,.4),new ie(.08,.46),new ie(0,.47)];se(t,n,new Mi(c,12),e({baseColor:14922043}),[0,.04,0]),se(t,n,new Ye(.42,.43,.07,12),e({baseColor:2826264}),[0,.04,0]),se(t,n,new Ye(.09,.07,.11,8),e({baseColor:16241258}),[0,.54,0]);break}case"loan_shark":{const c=new ms;c.moveTo(-.34,0),c.quadraticCurveTo(-.18,.48,.26,.58),c.quadraticCurveTo(.1,.26,.3,0),c.closePath();const v=new Ts(c,{depth:.16,bevelEnabled:!1});v.translate(0,0,-.08),se(t,n,v,e({baseColor:6056824}),[0,.08,0],[0,-.25,0]),se(t,n,new Ye(.38,.4,.1,10),e({baseColor:9379096}),[0,.06,0]);break}case"blood_pen":{const c=new mt;se(c,n,new Ye(.085,.095,.72,8),e({baseColor:2365210}),[.06,.24,0],[0,0,Math.PI/2-.32]),se(c,n,new Ye(.105,.105,.1,8),e({baseColor:15119680}),[.16,.27,0],[0,0,Math.PI/2-.32]),se(c,n,new Gn(.09,.24,6),e({baseColor:14264384}),[-.34,.11,0],[0,0,Math.PI/2-.32]),se(c,n,new Xt(.1,7,6),e({baseColor:13179414}),[-.4,.08,.04]),c.rotation.y=-.3,t.add(c);break}case"pawn_tag":{const c=new ms;c.moveTo(-.28,-.36),c.lineTo(.28,-.36),c.lineTo(.28,.2),c.lineTo(.14,.36),c.lineTo(-.14,.36),c.lineTo(-.28,.2),c.closePath();const v=new Ts(c,{depth:.09,bevelEnabled:!1});v.rotateX(-Math.PI/2),se(t,n,v,e({baseColor:15257755}),[0,.12,.05],[.34,.08,0]),se(t,n,new qe(.5,.03,.14),e({baseColor:10887192}),[0,.21,.14],[.34,.08,0]),se(t,n,new Jt(.07,.025,6,8),e({baseColor:13211188}),[0,.27,-.18],[Math.PI/2+.34,0,0]),se(t,n,new Jt(.16,.025,6,10),e({baseColor:13219213}),[0,.32,-.32],[Math.PI/2+.34,0,0]);break}case"cracked_safe":{se(t,n,new qe(.68,.56,.58),e({map:f(),baseColor:16777215}),[0,.29,0],[0,-.22,0]),se(t,n,new Ye(.14,.15,.08,10),e({baseColor:14922043}),[.1,.3,.3],[Math.PI/2,0,0]),se(t,n,new qe(.08,.22,.08),e({baseColor:11911111}),[-.18,.3,.31]);break}case"carbon_paper":{se(t,n,new qe(.62,.04,.6),e({baseColor:15459016}),[.04,.09,.04],[.28,.04,0]),se(t,n,new qe(.62,.06,.6),e({baseColor:1055805}),[-.03,.17,-.02],[.32,-.06,.04]),se(t,n,new Ye(.08,.08,.34,7),e({baseColor:2242675}),[.2,.22,.2],[.2,.8,Math.PI/2]);break}case"hatpin":{const c=new mt;se(c,n,new Ye(.032,.012,.86,6),e({baseColor:13687264}),[-.06,.22,0],[0,0,Math.PI/2-.36]),se(c,n,new Xt(.19,9,7),e({baseColor:12067370}),[.3,.36,0]),se(c,n,new Jt(.12,.035,6,8),e({baseColor:14922816}),[.18,.31,0],[0,Math.PI/2,.36]),c.rotation.y=-.25,t.add(c);break}case"ink_blotter":{const c=new mt;se(c,n,new Ye(.36,.36,.64,10,1,!1,Math.PI*.65,Math.PI*.7),e({baseColor:8013346}),[0,.38,0],[0,0,Math.PI/2]),se(c,n,new qe(.66,.14,.48),e({baseColor:15260088}),[0,.12,0]),se(c,n,new qe(.68,.12,.44),e({baseColor:7027227}),[0,.24,0]),se(c,n,new Ye(.08,.06,.16,8),e({baseColor:14264380}),[0,.38,0]),se(c,n,new Xt(.13,8,6),e({baseColor:14922816}),[0,.48,0]),c.rotation.y=.22,t.add(c);break}case"tally_stick":{const c=new mt;se(c,n,new qe(.82,.16,.26),e({baseColor:11896396}),[0,.16,0],[.22,-.22,.14]);for(let v=-2;v<=2;v++)se(c,n,new qe(.05,.06,.28),e({baseColor:2824203}),[v*.13,.25+v*.018,0],[.22,-.22,.14]);se(c,n,new qe(.14,.2,.3),e({baseColor:10233884}),[-.28,.13,.06],[.22,-.22,.14]),t.add(c);break}case"night_stamp":{const c=[new ie(0,.2),new ie(.11,.2),new ie(.09,.42),new ie(.17,.56),new ie(.14,.68),new ie(0,.72)];se(t,n,new Mi(c,9),e({baseColor:1580068}),[0,.04,0]),se(t,n,new Ye(.16,.16,.08,9),e({baseColor:13687523}),[0,.38,0]),se(t,n,new qe(.64,.14,.46),e({baseColor:13161180}),[0,.16,0]),se(t,n,new qe(.62,.08,.44),e({baseColor:1580068}),[0,.06,0]),se(t,n,new Jt(.1,.03,6,10,Math.PI*1.25),e({baseColor:16773296}),[0,.52,.15],[0,0,.6]),t.rotation.y=-.14;break}case"red_ledger":{const c=new mt;se(c,n,new qe(.62,.26,.68),e({baseColor:13705242}),[0,.17,0]),se(c,n,new qe(.6,.19,.68),e({baseColor:15786950}),[.05,.17,.04]),se(c,n,new qe(.11,.28,.76),e({baseColor:14922043}),[-.3,.17,0]),se(c,n,new qe(.2,.18,.18),e({baseColor:16765516}),[.32,.18,0]),se(c,n,new qe(.3,.05,.22),e({baseColor:16765516}),[.04,.31,-.04]),c.rotation.x=.26,c.rotation.y=.14,t.add(c);break}}return{group:t,materials:n}}const s_=`
  uniform vec2 uSnapRes;
  uniform float uAffineStrength;
  uniform vec3 uLampPos;
  uniform vec3 uCandlePos;
  uniform float uGlow;
  uniform vec3 uTint;

  varying vec2 vUvPersp;
  varying vec2 vUvAffine;
  varying float vW;
  varying vec3 vLight;
  varying float vDepth;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec3 worldNormal = normalize(mat3(modelMatrix) * normal);

    // Gouraud per-vertex lighting matched to the Collector's warm overhead lamp & left candle
    vec3 toLamp = normalize(uLampPos - worldPos.xyz);
    float diffLamp = max(dot(worldNormal, toLamp), 0.0);

    vec3 toCandle = normalize(uCandlePos - worldPos.xyz);
    float candleDist = length(uCandlePos - worldPos.xyz);
    float candleAtten = 1.0 / (1.0 + 0.12 * candleDist * candleDist);
    float diffCandle = max(dot(worldNormal, toCandle), 0.0) * candleAtten;

    vec3 ambient = vec3(0.46, 0.45, 0.42);
    vec3 lampCol = vec3(0.74, 0.72, 0.66) * diffLamp;
    vec3 candleCol = vec3(0.86, 0.58, 0.30) * diffCandle * 0.34;
    vec3 glowCol = vec3(1.0, 0.82, 0.34) * uGlow * 0.95;

    vLight = (ambient + lampCol + candleCol) * uTint + glowCol;

    vec4 mvPos = viewMatrix * worldPos;
    vDepth = -mvPos.z;
    vec4 clip = projectionMatrix * mvPos;

    // Subtle PS1 vertex snapping to low-res screen grid
    vec2 snapped = floor((clip.xy / clip.w) * uSnapRes + 0.5) / uSnapRes;
    clip.xy = snapped * clip.w;

    vUvPersp = uv;
    vW = max(clip.w, 0.001);
    vUvAffine = uv * vW;

    gl_Position = clip;
  }
`,o_=`
  precision mediump float;

  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3 uBaseColor;
  uniform float uAffineStrength;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;

  varying vec2 vUvPersp;
  varying vec2 vUvAffine;
  varying float vW;
  varying vec3 vLight;
  varying float vDepth;

  // Classic 4x4 Bayer ordered dither matrix
  float bayer4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int idx = y * 4 + x;
    float m = 0.0;
    if (idx == 0) m = 0.0;
    else if (idx == 1) m = 8.0;
    else if (idx == 2) m = 2.0;
    else if (idx == 3) m = 10.0;
    else if (idx == 4) m = 12.0;
    else if (idx == 5) m = 4.0;
    else if (idx == 6) m = 14.0;
    else if (idx == 7) m = 6.0;
    else if (idx == 8) m = 3.0;
    else if (idx == 9) m = 11.0;
    else if (idx == 10) m = 1.0;
    else if (idx == 11) m = 9.0;
    else if (idx == 12) m = 15.0;
    else if (idx == 13) m = 7.0;
    else if (idx == 14) m = 13.0;
    else m = 5.0;
    return (m / 16.0) - 0.5;
  }

  void main() {
    vec2 affineUv = vUvAffine / max(vW, 0.001);
    vec2 uv = mix(vUvPersp, affineUv, uAffineStrength);

    vec4 tex = uHasMap > 0.5 ? texture2D(uMap, uv) : vec4(1.0);
    vec3 col = tex.rgb * uBaseColor * vLight;

    // Subtle dark noir booth fog around outer counter edges
    float fogFactor = clamp((vDepth - uFogNear) / max(uFogFar - uFogNear, 0.001), 0.0, 1.0);
    col = mix(col, uFogColor, fogFactor * 0.78);

    // PS1 15-bit (32-level) palette quantization + 4x4 ordered dithering
    float d = bayer4(gl_FragCoord.xy) / 30.0;
    col = clamp(floor((col + d) * 30.0 + 0.5) / 30.0, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;function _r(i){return new Zn({vertexShader:s_,fragmentShader:o_,side:i.doubleSide?xn:qn,uniforms:{uSnapRes:{value:new ie(216,138)},uAffineStrength:{value:i.affine??.22},uLampPos:{value:new U(0,5.6,1.2)},uCandlePos:{value:new U(-4,2,1.6)},uGlow:{value:0},uTint:{value:new U(1,1,1)},uMap:{value:i.map??null},uHasMap:{value:i.map?1:0},uBaseColor:{value:new ht(i.baseColor??16777215)},uFogColor:{value:new ht(1116935)},uFogNear:{value:6.4},uFogFar:{value:14.2}}})}function a_(){const i=ai(64,64,e=>{e.fillStyle="#120a05",e.fillRect(0,0,64,64);for(let t=0;t<64;t++){const n=t%16===0;e.fillStyle=n?"#070301":t%4===0?"#1d1108":"#120a05",e.fillRect(0,t,64,1);for(let r=0;r<64;r+=4){const s=r*29+t*13&15;!n&&s<3?(e.fillStyle="#26170c",e.fillRect(r,t,3,1)):!n&&s===7&&(e.fillStyle="#140d08",e.fillRect(r,t,2,1))}}});return i.wrapS=Hn,i.wrapT=Hn,i.repeat.set(4,3),i}function l_(){return ai(160,96,(i,e,t)=>{i.fillStyle="#b8ad97",i.fillRect(0,0,e,t);for(let n=0;n<t;n+=2)for(let r=0;r<e;r+=2){const s=r*73+n*41+(r^n)*17&31;Math.min(r,e-1-r,n,t-1-n)<5?(i.fillStyle="rgba(62, 44, 24, 0.24)",i.fillRect(r,n,2,2)):s<3?(i.fillStyle="rgba(68, 52, 32, 0.18)",i.fillRect(r,n,2,2)):s===15&&(i.fillStyle="rgba(245, 236, 214, 0.16)",i.fillRect(r,n,2,2))}i.strokeStyle="rgba(68, 50, 32, 0.58)",i.lineWidth=1.5,i.strokeRect(4,4,e-8,t-8),i.strokeStyle="rgba(74, 54, 34, 0.42)",i.lineWidth=1;for(let n=1;n<Lt;n++){const r=Math.round(4+(e-8)*n/Lt)+.5;i.beginPath(),i.moveTo(r,4),i.lineTo(r,t-4),i.stroke()}for(let n=1;n<Pr;n++){const r=Math.round(4+(t-8)*n/Pr)+.5;i.beginPath(),i.moveTo(4,r),i.lineTo(e-4,r),i.stroke()}})}const Wi=1.02,Xi=.96,xi=.05;function pc(i){const e=Math.floor(i/Lt),n=(i%Lt-(Lt-1)/2)*Wi,r=(e-(Pr-1)/2)*Xi;return new U(n,xi,r)}class Ba{constructor(e,t,n){Ve(this,"canvas");Ve(this,"renderer");Ve(this,"scene");Ve(this,"camera");Ve(this,"cells",new Array(pt).fill(null));Ve(this,"iconUrlCache",new Map);Ve(this,"shadowGeo",new Ra(.43,10));Ve(this,"shadowMat",new Xc({color:722692,transparent:!0,opacity:.44,depthWrite:!1}));Ve(this,"rafId",null);Ve(this,"dealAnimStartMs",0);Ve(this,"dealAnimDurationMs",0);Ve(this,"frameTimes",[]);Ve(this,"framesRendered",0);Ve(this,"cssWidth",360);Ve(this,"cssHeight",230);Ve(this,"internalWidth",360);Ve(this,"internalHeight",230);Ve(this,"disposed",!1);Ve(this,"tick",e=>{this.rafId=null,this.renderNow(e)&&(this.rafId=requestAnimationFrame(this.tick))});this.canvas=t,this.renderer=new _u({canvas:t,context:n,antialias:!1,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setClearColor(1445641,1),this.scene=new da,this.camera=new an(31,360/230,.1,25);const r=a_(),s=new or(16,12),o=_r({map:r,baseColor:8150594,affine:.2}),a=new lt(s,o);a.rotation.x=-Math.PI/2,a.position.y=-.05,this.scene.add(a);const l=l_(),u=new qe(5.32,.1,3.12),d=_r({baseColor:8153678,affine:.18}),h=_r({map:l,baseColor:14077888,affine:.18}),f=new lt(u,[d,d,h,d,d,d]);f.position.set(0,0,0),this.scene.add(f),this.shadowGeo.rotateX(-Math.PI/2),e.prepend(t),this.resize(e)}static tryCreate(e){try{if(typeof window<"u"&&new URLSearchParams(window.location.search).get("nowebgl")==="1")return null;const t=document.createElement("canvas");t.className="slots-ps1-canvas",t.setAttribute("data-ps1-canvas","");const n=t.getContext("webgl2",{antialias:!1,alpha:!0,preserveDrawingBuffer:!0})||t.getContext("webgl",{antialias:!1,alpha:!0,preserveDrawingBuffer:!0});return n?new Ba(e,t,n):null}catch{return null}}getSymbolIconUrl(e){const t=this.iconUrlCache.get(e);if(t)return t;if(this.disposed)return"";const n=new da,{group:r,materials:s}=fc(e,_r),o=new Ci().setFromObject(r),a=new U;o.getCenter(a),r.position.sub(a),n.add(r);const l=new an(34,1,.1,10);l.position.set(0,1.32,1.25),l.lookAt(0,0,0);const u=this.internalWidth,d=this.internalHeight;this.renderer.setSize(64,64,!1),this.renderer.setClearColor(0,0),this.renderer.clear(),this.renderer.render(n,l);const h=this.canvas.toDataURL("image/png");r.traverse(f=>{f.isMesh&&f.geometry.dispose()});for(const f of s)f.dispose();return this.renderer.setClearColor(1445641,1),this.renderer.setSize(u,d,!1),this.renderNow(performance.now()),this.iconUrlCache.set(e,h),h}resize(e){const t=e.getBoundingClientRect(),n=Math.max(200,Math.round(t.width||360)),r=Math.max(140,Math.round(t.height||230));this.cssWidth=n,this.cssHeight=r,this.internalWidth=360,this.internalHeight=Math.max(140,Math.round(360*r/n)),this.renderer.setSize(this.internalWidth,this.internalHeight,!1),this.camera.aspect=n/r;const s=n/r,o=s<1.38?1.44:s<1.55?1.36:1.26;this.camera.position.set(0,4.98*o,2.66*o),this.camera.lookAt(0,.06,.4),this.camera.updateProjectionMatrix(),this.renderNow(performance.now())}createCellNode(e,t){const{group:n,materials:r}=fc(t.symbolId,_r);n.scale.setScalar(.98);const s=new mt,o=pc(e);s.position.set(o.x,xi,o.z);const a=new lt(this.shadowGeo,this.shadowMat);return a.position.set(.03,.008,.05),s.add(a),s.add(n),this.scene.add(s),{root:s,modelGroup:n,materials:r,shadowMesh:a,symbolId:t.symbolId,baseY:xi,popStartMs:0,popDurationMs:380,consumed:!1,frozen:t.frozenDeals>0,selected:!1}}removeCellNode(e){const t=this.cells[e];if(t){this.scene.remove(t.root),t.modelGroup.traverse(n=>{n.isMesh&&n.geometry.dispose()});for(const n of t.materials)n.dispose();this.cells[e]=null}}syncGrid(e,t,n){if(this.disposed)return;const r=performance.now();n&&(this.dealAnimStartMs=r,this.dealAnimDurationMs=260);for(let s=0;s<pt;s++){const o=e[s]??null,a=this.cells[s];if(!o){a&&this.removeCellNode(s);continue}let l=a;(!l||l.symbolId!==o.symbolId)&&(l&&this.removeCellNode(s),l=this.createCellNode(s,o),this.cells[s]=l),l.frozen=o.frozenDeals>0,l.selected=t===s,n&&(l.consumed=!1,l.popStartMs=0);const[u,d,h]=l.consumed?[.55,.45,.42]:l.frozen?[.68,.8,.98]:l.selected?[1.18,1.1,.86]:[1,1,1],f=l.selected?.35:0;for(const m of l.materials)m.uniforms.uTint.value.set(u,d,h),m.uniforms.uGlow.value=f}this.renderNow(r),this.requestRender()}triggerCellPop(e,t){const n=this.cells[e];n&&(n.popStartMs=performance.now(),n.popDurationMs=380,n.consumed=t,this.requestRender())}requestRender(){this.disposed||this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))}renderNow(e){if(this.disposed)return!1;let t=!1;const n=this.dealAnimStartMs>0?Math.min(1,(e-this.dealAnimStartMs)/Math.max(1,this.dealAnimDurationMs)):1;n<1&&(t=!0);for(let o=0;o<pt;o++){const a=this.cells[o];if(!a)continue;let l=0,u=a.selected?.35:0,d=a.consumed?.82:1;if(n<1){const h=Math.max(0,Math.min(1,(n-o%Lt*.06)/.7)),f=1-Math.pow(1-h,3);l+=(1-f)*.55}if(a.popStartMs>0){const h=Math.min(1,(e-a.popStartMs)/a.popDurationMs);h<1&&(t=!0,l+=Math.sin(h*Math.PI)*.3,u=Math.max(u,Math.sin(h*Math.PI)*.9),d=(a.consumed?.82:1)*(1+Math.sin(h*Math.PI)*.1))}a.root.position.y=a.baseY+l,a.root.scale.setScalar(d);for(const h of a.materials)h.uniforms.uGlow.value=u}const r=performance.now();this.renderer.render(this.scene,this.camera);const s=Math.max(.2,performance.now()-r);return this.frameTimes.push(s),this.frameTimes.length>60&&this.frameTimes.shift(),this.framesRendered+=1,t}getMetrics(){const e=this.frameTimes.length>0?this.frameTimes.reduce((s,o)=>s+o,0)/this.frameTimes.length:0,t=e>0?Math.min(120,Math.round(1e3/Math.max(e,8.33))):0;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const n=[],r=s=>{const o=s.clone().project(this.camera);return{x:(o.x*.5+.5)*this.cssWidth,y:(-o.y*.5+.5)*this.cssHeight}};for(let s=0;s<pt;s++){const o=this.cells[s];if(!o)continue;const a=pc(s),l=[new U(a.x-Wi/2,xi,a.z-Xi/2),new U(a.x+Wi/2,xi,a.z-Xi/2),new U(a.x-Wi/2,xi,a.z+Xi/2),new U(a.x+Wi/2,xi,a.z+Xi/2)].map(r),u=Math.min(...l.map(y=>y.x)),d=Math.max(...l.map(y=>y.x)),h=Math.min(...l.map(y=>y.y)),f=Math.max(...l.map(y=>y.y)),m=Math.max(1,(d-u)*(f-h)),c=new Ci().setFromObject(o.modelGroup),v=[new U(c.min.x,c.min.y,c.min.z),new U(c.max.x,c.min.y,c.min.z),new U(c.min.x,c.max.y,c.min.z),new U(c.max.x,c.max.y,c.min.z),new U(c.min.x,c.min.y,c.max.z),new U(c.max.x,c.min.y,c.max.z),new U(c.min.x,c.max.y,c.max.z),new U(c.max.x,c.max.y,c.max.z)].map(r),p=Math.min(...v.map(y=>y.x)),g=Math.max(...v.map(y=>y.x)),M=Math.min(...v.map(y=>y.y)),A=Math.max(...v.map(y=>y.y)),b=Math.max(0,(g-p)*(A-M)),P=Wi*.5+.06,E=Xi*.5+.06,_=c.min.x>=a.x-P&&c.max.x<=a.x+P&&c.min.z>=a.z-E&&c.max.z<=a.z+E;n.push({cellIndex:s,symbolId:o.symbolId,objPxArea:Math.round(b),cellPxArea:Math.round(m),coverageRatio:Number((b/m).toFixed(3)),minX:Number(p.toFixed(1)),maxX:Number(g.toFixed(1)),minY:Number(M.toFixed(1)),maxY:Number(A.toFixed(1)),withinCell:_})}return{webglActive:!0,cssWidth:this.cssWidth,cssHeight:this.cssHeight,internalWidth:this.internalWidth,internalHeight:this.internalHeight,avgFrameMs:Number(e.toFixed(2)),fps:t,framesRendered:this.framesRendered,cellCoverage:n}}dispose(){this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId);for(let e=0;e<pt;e++)this.removeCellNode(e);r_(),this.shadowGeo.dispose(),this.shadowMat.dispose(),this.renderer.dispose()}}const c_=`
  uniform vec2 uSnapRes;
  uniform float uAffineStrength;
  uniform vec3 uLampPos;
  uniform vec3 uCandlePos;
  uniform float uCandlePower;
  uniform float uUnlit;

  varying vec2 vUvPersp;
  varying vec2 vUvAffine;
  varying float vW;
  varying vec3 vLight;
  varying float vDepth;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec3 worldNormal = normalize(mat3(modelMatrix) * normal);

    vec3 toLamp = normalize(uLampPos - worldPos.xyz);
    float lampDist = length(uLampPos - worldPos.xyz);
    float lampAtten = 1.0 / (1.0 + 0.06 * lampDist * lampDist);
    float diffLamp = max(dot(worldNormal, toLamp), 0.0) * lampAtten;

    vec3 toCandle = normalize(uCandlePos - worldPos.xyz);
    float candleDist = length(uCandlePos - worldPos.xyz);
    float candleAtten = 1.0 / (1.0 + 0.24 * candleDist * candleDist);
    float diffCandle = max(dot(worldNormal, toCandle), 0.0) * candleAtten * uCandlePower;

    // Subtle cool rim from room bounce + warm overhead lamp + amber candle
    vec3 ambient = vec3(0.36, 0.39, 0.36);
    vec3 lampCol = vec3(1.00, 0.94, 0.80) * diffLamp * 1.65;
    vec3 candleCol = vec3(1.00, 0.64, 0.26) * diffCandle * 1.25;

    vLight = mix(ambient + lampCol + candleCol, vec3(1.0), uUnlit);

    vec4 mvPos = viewMatrix * worldPos;
    vDepth = -mvPos.z;
    vec4 clip = projectionMatrix * mvPos;

    vec2 snapped = floor((clip.xy / clip.w) * uSnapRes + 0.5) / uSnapRes;
    clip.xy = snapped * clip.w;

    vUvPersp = uv;
    vW = max(clip.w, 0.001);
    vUvAffine = uv * vW;

    gl_Position = clip;
  }
`,u_=`
  precision mediump float;

  uniform sampler2D uMap;
  uniform float uHasMap;
  uniform vec3 uBaseColor;
  uniform float uAffineStrength;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uOpacity;

  varying vec2 vUvPersp;
  varying vec2 vUvAffine;
  varying float vW;
  varying vec3 vLight;
  varying float vDepth;

  float bayer4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int idx = y * 4 + x;
    float m = 0.0;
    if (idx == 0) m = 0.0;
    else if (idx == 1) m = 8.0;
    else if (idx == 2) m = 2.0;
    else if (idx == 3) m = 10.0;
    else if (idx == 4) m = 12.0;
    else if (idx == 5) m = 4.0;
    else if (idx == 6) m = 14.0;
    else if (idx == 7) m = 6.0;
    else if (idx == 8) m = 3.0;
    else if (idx == 9) m = 11.0;
    else if (idx == 10) m = 1.0;
    else if (idx == 11) m = 9.0;
    else if (idx == 12) m = 15.0;
    else if (idx == 13) m = 7.0;
    else if (idx == 14) m = 13.0;
    else m = 5.0;
    return (m / 16.0) - 0.5;
  }

  void main() {
    vec2 affineUv = vUvAffine / max(vW, 0.001);
    vec2 uv = mix(vUvPersp, affineUv, uAffineStrength);

    vec4 tex = uHasMap > 0.5 ? texture2D(uMap, uv) : vec4(1.0);
    vec3 col = tex.rgb * uBaseColor * vLight;

    float fogFactor = clamp((vDepth - uFogNear) / max(uFogFar - uFogNear, 0.001), 0.0, 1.0);
    col = mix(col, uFogColor, fogFactor * 0.85);

    float d = bayer4(gl_FragCoord.xy) / 30.0;
    col = clamp(floor((col + d) * 30.0 + 0.5) / 30.0, 0.0, 1.0);

    gl_FragColor = vec4(col, tex.a * uOpacity);
  }
`,yo={rest:{torsoY:0,torsoZ:0,torsoPitch:.05,headPitch:.06,headYaw:0,headRoll:0,lShoulderX:-.58,lShoulderY:.42,lShoulderZ:-.18,lElbowX:-1.18,lWristX:.25,lWristY:.35,rShoulderX:-.56,rShoulderY:-.44,rShoulderZ:.18,rElbowX:-1.2,rWristX:.25,rWristY:-.35,fingerCurl:.42},reach:{torsoY:-.02,torsoZ:.14,torsoPitch:.14,headPitch:.1,headYaw:-.06,headRoll:-.03,lShoulderX:-.5,lShoulderY:.34,lShoulderZ:-.18,lElbowX:-1.1,lWristX:.18,lWristY:.22,rShoulderX:-.96,rShoulderY:-.16,rShoulderZ:.1,rElbowX:-.52,rWristX:.15,rWristY:-.08,fingerCurl:.26},tap:{torsoY:0,torsoZ:.06,torsoPitch:.08,headPitch:.08,headYaw:.05,headRoll:.04,lShoulderX:-.56,lShoulderY:.38,lShoulderZ:-.18,lElbowX:-1.16,lWristX:.22,lWristY:.3,rShoulderX:-.78,rShoulderY:-.22,rShoulderZ:.12,rElbowX:-.84,rWristX:.12,rWristY:-.12,fingerCurl:.36},threat:{torsoY:-.04,torsoZ:.28,torsoPitch:.24,headPitch:.14,headYaw:0,headRoll:0,lShoulderX:-.84,lShoulderY:.14,lShoulderZ:-.32,lElbowX:-.72,lWristX:.35,lWristY:.1,rShoulderX:-.84,rShoulderY:-.14,rShoulderZ:.32,rElbowX:-.72,rWristX:.35,rWristY:-.1,fingerCurl:.55},flinch:{torsoY:.04,torsoZ:-.2,torsoPitch:-.12,headPitch:-.08,headYaw:.06,headRoll:-.06,lShoulderX:-.4,lShoulderY:.18,lShoulderZ:-.34,lElbowX:-1.42,lWristX:-.18,lWristY:.15,rShoulderX:-.46,rShoulderY:-.22,rShoulderZ:.36,rElbowX:-1.48,rWristX:-.22,rWristY:-.15,fingerCurl:.22},grin:{torsoY:.01,torsoZ:.08,torsoPitch:.08,headPitch:.04,headYaw:.1,headRoll:.16,lShoulderX:-.76,lShoulderY:.52,lShoulderZ:-.14,lElbowX:-1.36,lWristX:-.1,lWristY:.45,rShoulderX:-.76,rShoulderY:-.52,rShoulderZ:.14,rElbowX:-1.36,rWristX:-.1,rWristY:-.45,fingerCurl:.14}};function d_(i,e,t){return i+(e-i)*t}function h_(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function bo(i){return{...i}}class ka{constructor(e,t,n){Ve(this,"canvas");Ve(this,"renderer");Ve(this,"scene");Ve(this,"camera");Ve(this,"trackedMaterials",[]);Ve(this,"collectorRoot",new mt);Ve(this,"torsoGroup",new mt);Ve(this,"headGroup",new mt);Ve(this,"lShoulder",new mt);Ve(this,"lElbow",new mt);Ve(this,"lWrist",new mt);Ve(this,"rShoulder",new mt);Ve(this,"rElbow",new mt);Ve(this,"rWrist",new mt);Ve(this,"lFingerPivots",[]);Ve(this,"rFingerPivots",[]);Ve(this,"rIndexPivot",null);Ve(this,"flameOuter");Ve(this,"flameInner");Ve(this,"lampCone");Ve(this,"currentPose","rest");Ve(this,"fromRig",bo(yo.rest));Ve(this,"liveRig",bo(yo.rest));Ve(this,"poseStartMs",0);Ve(this,"poseDurationMs",450);Ve(this,"rafId",null);Ve(this,"frameTimes",[]);Ve(this,"framesRendered",0);Ve(this,"internalWidth",320);Ve(this,"internalHeight",160);Ve(this,"disposed",!1);Ve(this,"lastIdleRenderMs",0);Ve(this,"tick",e=>{if(this.rafId=null,this.disposed)return;(this.poseStartMs>0&&e-this.poseStartMs<this.poseDurationMs+50||e-this.lastIdleRenderMs>=50)&&(this.lastIdleRenderMs=e,this.renderNow(e)),this.scheduleNext()});this.canvas=t,this.renderer=new _u({canvas:t,context:n,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setClearColor(724235,1),this.scene=new da,this.camera=new an(34,2,.1,20),this.buildRoom(),this.buildCollector(),e.prepend(t),this.resize(e),this.applyRig(this.liveRig,performance.now()),this.renderNow(performance.now()),this.scheduleNext()}static tryCreate(e){try{if(typeof window<"u"&&new URLSearchParams(window.location.search).get("nowebgl")==="1")return null;const t=document.createElement("canvas");t.className="slots-ps1-booth-canvas",t.setAttribute("data-ps1-booth-canvas","");const n=t.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0})||t.getContext("webgl",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0});return n?new ka(e,t,n):null}catch{return null}}makeMat(e){const t=new Zn({vertexShader:c_,fragmentShader:u_,transparent:!!e.transparent,depthWrite:e.depthWrite??!0,side:e.doubleSide?xn:qn,uniforms:{uSnapRes:{value:new ie(180,110)},uAffineStrength:{value:e.affine??.24},uLampPos:{value:new U(0,2.45,1.95)},uCandlePos:{value:new U(-1.42,.48,.72)},uCandlePower:{value:1},uUnlit:{value:e.unlit??0},uMap:{value:e.map??null},uHasMap:{value:e.map?1:0},uBaseColor:{value:new ht(e.baseColor??16777215)},uFogColor:{value:new ht(724235)},uFogNear:{value:4.5},uFogFar:{value:9.8},uOpacity:{value:e.opacity??1}}});return this.trackedMaterials.push(t),t}buildRoom(){const e=ai(64,64,v=>{v.fillStyle="#252e28",v.fillRect(0,0,64,64);for(let p=0;p<64;p+=2)for(let g=0;g<64;g+=2){const M=g*43+p*19+(g^p)*11&15;M<3?(v.fillStyle="#131814",v.fillRect(g,p,2,2)):M===8&&(v.fillStyle="#262f28",v.fillRect(g,p,2,2))}v.fillStyle="rgba(10, 12, 10, 0.38)",v.fillRect(10,0,5,64),v.fillRect(46,0,7,64)});e.wrapS=Hn,e.wrapT=Hn,e.repeat.set(3,2);const t=new lt(new or(8,4.4),this.makeMat({map:e,baseColor:10135194,affine:.2}));t.position.set(0,1.15,-1.55),this.scene.add(t);const n=ai(64,64,v=>{v.fillStyle="#1c1109",v.fillRect(0,0,64,64);for(let p=0;p<64;p++){const g=p%16===0;v.fillStyle=g?"#0b0603":p%4===0?"#26170d":"#180f08",v.fillRect(0,p,64,1);for(let M=0;M<64;M+=4){const A=M*31+p*17&15;!g&&A<2&&(v.fillStyle="#2f1d10",v.fillRect(M,p,3,1))}}});n.wrapS=Hn,n.wrapT=Hn,n.repeat.set(3,2);const r=new lt(new qe(5.6,.26,2.2),this.makeMat({map:n,baseColor:9401432,affine:.24}));r.position.set(0,-.13,.65),this.scene.add(r);const s=new lt(new Ye(.025,.025,.7,6),this.makeMat({baseColor:1710616}));s.position.set(0,2.45,.15),this.scene.add(s);const o=new lt(new Gn(.55,.24,10,1,!0),this.makeMat({baseColor:2764586,doubleSide:!0}));o.position.set(0,2.12,.15),this.scene.add(o);const a=new lt(new Xt(.11,8,6),this.makeMat({baseColor:16771250,unlit:1}));a.position.set(0,2.02,.15),this.scene.add(a);const l=ai(16,32,(v,p,g)=>{const M=v.createLinearGradient(0,0,0,g);M.addColorStop(0,"rgba(255, 232, 170, 0.42)"),M.addColorStop(.55,"rgba(245, 214, 140, 0.14)"),M.addColorStop(1,"rgba(245, 214, 140, 0.0)"),v.fillStyle=M,v.fillRect(0,0,p,g)});this.lampCone=new lt(new Gn(1.75,2.35,12,1,!0),this.makeMat({map:l,baseColor:16770730,unlit:1,opacity:.11,transparent:!0,depthWrite:!1,doubleSide:!0})),this.lampCone.position.set(0,.94,.15),this.scene.add(this.lampCone);const u=new mt;u.position.set(-1.38,0,.68);const d=new lt(new Ye(.16,.13,.03,9),this.makeMat({baseColor:4537137}));d.position.y=.015,u.add(d);const h=new lt(new Ye(.085,.1,.3,8),this.makeMat({baseColor:14075038}));h.position.y=.17,u.add(h),this.flameOuter=new lt(new Gn(.055,.16,7),this.makeMat({baseColor:16747038,unlit:1})),this.flameOuter.position.y=.39,u.add(this.flameOuter),this.flameInner=new lt(new Gn(.028,.09,6),this.makeMat({baseColor:16774592,unlit:1})),this.flameInner.position.y=.37,u.add(this.flameInner),this.scene.add(u);const f=new mt;f.position.set(1.32,0,.68);const m=this.makeMat({baseColor:12429704}),c=this.makeMat({baseColor:8219471});for(let v=0;v<6;v++){const p=new lt(new qe(.46,.032,.32),[c,c,m,c,c,c]);p.position.set((v%3-1)*.015,.018+v*.033,(v%2-.5)*.012),p.rotation.y=-.22+(v*19%7-3)*.04,f.add(p)}this.scene.add(f)}buildGlovedHand(e){const t=this.makeMat({baseColor:6708050}),n=this.makeMat({baseColor:8418152}),r=new mt,s=new lt(new Xt(.115,8,7),t);s.scale.set(1.05,.58,1.15),s.position.set(0,0,.08),r.add(s);const o=[],a=[-.072,-.024,.024,.068],l=[.095,.112,.106,.086];let u;for(let f=0;f<4;f++){const m=new mt;m.position.set(a[f]*e,.005,.17);const c=new lt(new Ye(.023,.026,l[f],6),n);c.rotation.x=Math.PI/2,c.position.z=l[f]*.5,m.add(c);const v=new mt;v.position.z=l[f],v.rotation.x=.35;const p=new lt(new Ye(.017,.022,l[f]*.72,6),t);p.rotation.x=Math.PI/2,p.position.z=l[f]*.36,v.add(p),m.add(v),r.add(m),o.push(m),f===0&&(u=m)}const d=new mt;d.position.set(-.095*e,-.01,.09),d.rotation.y=-.55*e;const h=new lt(new Ye(.022,.028,.11,6),t);return h.rotation.x=Math.PI/2,h.position.z=.055,d.add(h),r.add(d),{hand:r,fingerPivots:o,indexPivot:u}}buildCollector(){const e=ai(64,64,p=>{p.fillStyle="#566159",p.fillRect(0,0,64,64);for(let g=0;g<64;g+=2)for(let M=0;M<64;M+=2){const A=M*29+g*53&15;A<3?(p.fillStyle="#3f4842",p.fillRect(M,g,2,2)):A===10&&(p.fillStyle="#6e7a71",p.fillRect(M,g,2,2))}}),t=this.makeMat({map:e,baseColor:14410716,affine:.24}),n=this.makeMat({map:e,baseColor:9410960,affine:.24}),r=ai(64,64,(p,g,M)=>{p.fillStyle="#080a08",p.fillRect(0,0,g,M);const A=p.createRadialGradient(g*.5,M*.5,4,g*.5,M*.5,g*.48);A.addColorStop(0,"#010101"),A.addColorStop(.55,"#020302"),A.addColorStop(.82,"#0d100e"),A.addColorStop(1,"#1d221e"),p.fillStyle=A,p.fillRect(0,0,g,M)}),s=this.makeMat({map:r,baseColor:16777215,unlit:1});this.collectorRoot.position.set(0,0,-.3),this.scene.add(this.collectorRoot),this.torsoGroup.position.set(0,.15,0),this.collectorRoot.add(this.torsoGroup);const o=[new ie(.58,-.35),new ie(.62,.08),new ie(.68,.52),new ie(.6,.84),new ie(.32,.96),new ie(0,.98)],a=new lt(new Mi(o,12),t);a.scale.set(1.18,1,.68),this.torsoGroup.add(a);const l=new lt(new qe(.36,.72,.14),n);l.position.set(0,.48,.36),this.torsoGroup.add(l);for(const p of[-1,1]){const g=new lt(new qe(.24,.68,.12),t);g.position.set(p*.24,.54,.39),g.rotation.z=p*.22,g.rotation.y=-p*.26,this.torsoGroup.add(g);const M=new lt(new Xt(.3,10,8),t);M.scale.set(1.12,.86,.92),M.position.set(p*.68,.76,.04),this.torsoGroup.add(M)}this.headGroup.position.set(0,.98,.06),this.torsoGroup.add(this.headGroup);const u=new lt(new Xt(.46,12,10),t);u.scale.set(.96,1.18,1.06),u.position.set(0,.34,-.14),this.headGroup.add(u);const d=new lt(new Gn(.42,.48,10),t);d.position.set(0,.72,-.08),d.rotation.x=-.22,this.headGroup.add(d);const h=new lt(new Jt(.34,.095,8,12),t);h.scale.set(.92,1.18,1),h.position.set(0,.32,.36),this.headGroup.add(h);const f=new lt(new Xt(.33,10,8),s);f.scale.set(.84,1.1,.36),f.position.set(0,.31,.34),this.headGroup.add(f);const m=(p,g,M,A)=>{g.position.set(p*.72,.72,.06),this.torsoGroup.add(g);const b=new lt(new Ye(.17,.145,.56,9),t);b.position.y=-.28,g.add(b);const P=new lt(new Xt(.145,8,6),n);P.position.y=-.56,g.add(P),M.position.set(0,-.56,0),g.add(M);const E=new lt(new Ye(.14,.115,.54,9),t);E.position.y=-.27,M.add(E);const _=new lt(new Ye(.125,.125,.08,9),n);_.position.y=-.52,M.add(_),A.position.set(0,-.55,0),M.add(A);const{hand:y,fingerPivots:F,indexPivot:L}=this.buildGlovedHand(p);return y.rotation.x=Math.PI/2,A.add(y),{fingerPivots:F,indexPivot:L}},c=m(-1,this.lShoulder,this.lElbow,this.lWrist);this.lFingerPivots=c.fingerPivots;const v=m(1,this.rShoulder,this.rElbow,this.rWrist);this.rFingerPivots=v.fingerPivots,this.rIndexPivot=v.indexPivot}resize(e){const t=e.getBoundingClientRect(),n=Math.max(200,Math.round(t.width||360)),r=Math.max(68,Math.round(t.height||170));this.internalWidth=320,this.internalHeight=Math.max(68,Math.round(320*r/n)),this.renderer.setSize(this.internalWidth,this.internalHeight,!1);const s=n/r;this.camera.aspect=s,s>3.2?(this.camera.fov=28,this.camera.position.set(0,1.4,2.55),this.camera.lookAt(0,1.18,-.18)):(this.camera.fov=35,this.camera.position.set(0,1.18,3.28),this.camera.lookAt(0,.84,-.15)),this.camera.updateProjectionMatrix(),this.renderNow(performance.now())}setPose(e){e!==this.currentPose&&(this.fromRig=bo(this.liveRig),this.currentPose=e,this.poseStartMs=performance.now(),this.poseDurationMs=e==="flinch"?320:480)}applyRig(e,t){const n=t*.001,r=Math.sin(n*Math.PI*2*.4),s=Math.sin(n*Math.PI*2*.23);this.torsoGroup.position.y=.15+e.torsoY+r*.018,this.torsoGroup.position.z=e.torsoZ,this.torsoGroup.rotation.x=e.torsoPitch+r*.012,this.torsoGroup.rotation.z=s*.015,this.headGroup.rotation.x=e.headPitch-r*.012,this.headGroup.rotation.y=e.headYaw+s*.03,this.headGroup.rotation.z=e.headRoll+s*.018,this.lShoulder.rotation.set(e.lShoulderX,e.lShoulderY,e.lShoulderZ),this.lElbow.rotation.set(e.lElbowX,0,0),this.lWrist.rotation.set(e.lWristX,e.lWristY,0);const o=this.currentPose==="tap"?Math.max(0,Math.sin(n*Math.PI*2*1.3)):0;this.rShoulder.rotation.set(e.rShoulderX,e.rShoulderY,e.rShoulderZ),this.rElbow.rotation.set(e.rElbowX,0,0),this.rWrist.rotation.set(e.rWristX-o*.1,e.rWristY,0);for(const l of this.lFingerPivots)l.rotation.x=e.fingerCurl;for(const l of this.rFingerPivots)l.rotation.x=e.fingerCurl;this.rIndexPivot&&this.currentPose==="tap"&&(this.rIndexPivot.rotation.x=e.fingerCurl-o*.28);const a=.94+.08*Math.sin(n*Math.PI*2*1.7)+.04*Math.sin(n*Math.PI*2*2.4);this.flameOuter.scale.set(.95+(a-.94)*.4,a,.95+(a-.94)*.4),this.flameInner.scale.set(1,a*.96,1);for(const l of this.trackedMaterials)l.uniforms.uCandlePower.value=a}renderNow(e){if(this.disposed)return;const t=yo[this.currentPose],n=this.poseStartMs>0?Math.min(1,(e-this.poseStartMs)/Math.max(1,this.poseDurationMs)):1,r=h_(n),s=Object.keys(t);for(const l of s)this.liveRig[l]=d_(this.fromRig[l],t[l],r);this.applyRig(this.liveRig,e);const o=performance.now();this.renderer.render(this.scene,this.camera);const a=Math.max(.2,performance.now()-o);this.frameTimes.push(a),this.frameTimes.length>60&&this.frameTimes.shift(),this.framesRendered+=1}scheduleNext(){this.disposed||this.rafId!==null||(this.rafId=requestAnimationFrame(this.tick))}getMetrics(){const e=this.frameTimes.length>0?this.frameTimes.reduce((n,r)=>n+r,0)/this.frameTimes.length:0,t=e>0?Math.min(120,Math.round(1e3/Math.max(e,8.33))):0;return{webglActive:!0,pose:this.currentPose,internalWidth:this.internalWidth,internalHeight:this.internalHeight,avgFrameMs:Number(e.toFixed(2)),fps:t,framesRendered:this.framesRendered}}dispose(){this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.scene.traverse(e=>{e.isMesh&&e.geometry.dispose()});for(const e of this.trackedMaterials)e.dispose();this.trackedMaterials=[],this.renderer.dispose()}}const wu="void_ticket_slots_meta_v1";function Eo(){return{points:0,bankedPoints:0,runsPlayed:0,bestDuesPaid:0,bestDeal:0,introSeen:!1,unlockedIds:[]}}function Tu(){try{if(typeof globalThis<"u"&&"localStorage"in globalThis&&globalThis.localStorage)return globalThis.localStorage}catch{}return null}function Au(){const i=Tu();if(!i)return Eo();try{const e=i.getItem(wu);if(!e)return Eo();const t=JSON.parse(e),n=typeof t.points=="number"&&Number.isFinite(t.points)?Math.max(0,Math.floor(t.points)):0,r=typeof t.bankedPoints=="number"&&Number.isFinite(t.bankedPoints)?Math.max(0,Math.floor(t.bankedPoints)):0,s=Ga(n);return{points:n,bankedPoints:r,runsPlayed:typeof t.runsPlayed=="number"?Math.max(0,Math.floor(t.runsPlayed)):0,bestDuesPaid:typeof t.bestDuesPaid=="number"?Math.max(0,Math.floor(t.bestDuesPaid)):0,bestDeal:typeof t.bestDeal=="number"?Math.max(0,Math.floor(t.bestDeal)):0,introSeen:!!t.introSeen,unlockedIds:s}}catch{return Eo()}}function za(i){const e=Tu();if(e)try{e.setItem(wu,JSON.stringify(i))}catch{}}function Ga(i){return Os.filter(e=>i>=e.threshold).map(e=>e.id)}function f_(i,e,t){const n=i*20+Math.floor(e*.4)+Math.min(15,Math.max(0,t));return Math.max(5,n)}function p_(i){let e=0;for(const t of Os){if(i<t.threshold)return{nextUnlockId:t.id,nextUnlockThreshold:t.threshold,prevThreshold:e};e=t.threshold}return{nextUnlockId:null,nextUnlockThreshold:null,prevThreshold:e}}function m_(i,e,t,n){const r=i.points,s=i.bankedPoints??0,o=new Set(i.unlockedIds),a=f_(e,t,n),l=r+a+s;let u=l,d=0;const h=Os.filter(p=>p.threshold>r);if(h.length>=2){const p=h[1].threshold;l>=p&&(u=p-1,d=l-u)}const f=Math.max(0,u-r),m=Ga(u),c=m.filter(p=>!o.has(p));i.points=u,i.bankedPoints=d,i.runsPlayed+=1,i.bestDuesPaid=Math.max(i.bestDuesPaid,e),i.bestDeal=Math.max(i.bestDeal,t),i.unlockedIds=m,za(i);const v=p_(u);return{earnedPoints:f,bankedPoints:d,prevPoints:r,nextPoints:u,newlyUnlocked:c,...v}}function g_(i){i.introSeen||(i.introSeen=!0,za(i))}let ni=null,Er=!1;function vn(i,e,t="triangle",n=.08,r=0){if(!Er)try{const s=window.AudioContext||window.webkitAudioContext;if(!s)return;ni||(ni=new s),ni.state==="suspended"&&ni.resume();const o=ni.currentTime+r,a=ni.createOscillator(),l=ni.createGain();a.type=t,a.frequency.setValueAtTime(i,o),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(.001,o+e),a.connect(l),l.connect(ni.destination),a.start(o),a.stop(o+e)}catch{}}const Wt={dealFlip:()=>{vn(145,.09,"triangle",.07,0),vn(215,.08,"triangle",.05,.06)},pop:i=>vn(340+Math.min(i,12)*32,.08,"triangle",.06),bigWin:()=>{vn(520,.14,"triangle",.09,0),vn(660,.16,"triangle",.09,.09),vn(880,.24,"sine",.09,.18)},coinClink:()=>{vn(1180,.07,"sine",.045,0),vn(1640,.08,"sine",.035,.03)},meddle:()=>vn(120,.24,"sawtooth",.08),dark:()=>vn(88,.36,"sawtooth",.1),pick:()=>vn(410,.09,"sine",.06)},__=150,v_=280;let Cu="title",Kt=null,mc=!1,ri=null,gc=!1,Lr=null,jt=Au(),_s=null,vs=!1,Z=ks(Ru(),{unlockedIds:jt.unlockedIds}),An=null,Si=!1,Bt=!1,Qt=!1,Zi=!1,Pn=0,ir=!1,ln="none",Vt=null,li=new Map,Ls=[],$t=0,ga=[],Ki=[],Ei=[];function Ru(){const e=new URLSearchParams(window.location.search).get("seed");return e&&/^\d+$/.test(e)?Number(e)>>>0:Date.now()>>>0}function Ha(){var i;return((i=window.matchMedia)==null?void 0:i.call(window,"(prefers-reduced-motion: reduce)").matches)??!1}function Ir(){for(const i of Ki)window.clearTimeout(i);Ki=[];for(const i of Ei)cancelAnimationFrame(i);Ei=[],document.querySelectorAll(".slots-fly-coin, .slots-shower-coin").forEach(i=>i.remove())}function Pu(i){return(Kt==null?void 0:Kt.getSymbolIconUrl(i))||Qe[i].art}function Lu(){return Z.phase==="game_over"||Z.phase==="meddle"?"threat":ln==="flinch"?"flinch":ln==="grin"?"grin":Z.phase==="counter"?"reach":Na(Z.collectionIndex)&&Z.dealsUntilDue<=1?"threat":Z.dealsUntilDue<=2?"tap":"rest"}function x_(){return Z.phase==="game_over"?"./art/collector/threat.webp":Z.phase==="meddle"||Z.dealsUntilDue<=1?"./art/collector/reach.webp":Z.phase==="counter"||ln==="flinch"?"./art/collector/tap.webp":ln==="grin"?"./art/collector/reach.webp":"./art/collector/rest.webp"}const _a=new Map;for(const i of["./art/collector/rest.webp","./art/collector/reach.webp","./art/collector/tap.webp","./art/collector/threat.webp","./art/ui/card-common.webp","./art/ui/card-uncommon.webp","./art/ui/card-rare.webp","./art/ui/card-cursed.webp",...Object.values(Qe).map(e=>e.art)]){const e=new Image;e.decoding="sync",e.src=i,_a.set(i,e),e.decode().catch(()=>{})}function S_(){return Qt||Bt?je.dueWarning(Z.dealsUntilDue):Z.phase==="game_over"?je.cantPayLine:Z.phase==="meddle"&&Z.pendingMeddle?nr[Z.pendingMeddle.curseId].announce:Z.phase==="counter"?Z.lastOutcomeLine||je.counter.subtitle:Z.lastOutcomeLine?Z.lastOutcomeLine:je.dueWarning(Z.dealsUntilDue)}function M_(i,e){const t=document.querySelector("[data-coin-target]");if(!i||!t||Ha()){e();return}const n=i.getBoundingClientRect(),r=t.getBoundingClientRect(),s=n.left+n.width/2-8,o=n.top+n.height/2-8,a=r.left+r.width/2-8,l=r.top+r.height/2-8,u=(s+a)/2+(s<a?-34:34),d=Math.min(o,l)-42,h=document.createElement("div");h.className="slots-fly-coin",h.style.left=`${s}px`,h.style.top=`${o}px`,document.body.appendChild(h);const f=280,m=performance.now(),c=v=>{const p=Math.min(1,(v-m)/f),g=1-p,M=g*g*s+2*g*p*u+p*p*a,A=g*g*o+2*g*p*d+p*p*l;h.style.left=`${M}px`,h.style.top=`${A}px`,h.style.transform=`scale(${1-.3*p})`,p<1?Ei.push(requestAnimationFrame(c)):(h.remove(),e())};Ei.push(requestAnimationFrame(c))}function y_(){document.querySelectorAll(".slots-shower-coin").forEach(i=>i.remove())}function b_(){if(Ha()||Z.phase!=="deal")return;const i=document.querySelector(".slots-ticket");if(!i)return;const e=i.getBoundingClientRect(),t=i.querySelector(".slots-result"),n=t?Math.max(48,t.getBoundingClientRect().top-e.top-18):Math.max(48,e.height-64),r=12;for(let s=0;s<r;s++){const o=document.createElement("div");o.className="slots-shower-coin";const a=s%2===0,l=a?3+s*3%8:Math.max(16,e.width-18-s*3%8),u=4+s*11%18,d=(a?1:-1)*(2+s%4),h=Math.max(36,n-u),f=760+s%4*90,m=s%6*45;o.style.left=`${l}px`,o.style.top=`${u}px`,o.style.opacity="0",i.appendChild(o);const c=performance.now()+m,v=p=>{if(p<c){Ei.push(requestAnimationFrame(v));return}const g=Math.min(1,(p-c)/f),M=l+d*g,A=u+h*g*g;o.style.left=`${M}px`,o.style.top=`${A}px`,o.style.opacity=g<.78?"1":String((1-g)/.22),g<1?Ei.push(requestAnimationFrame(v)):o.remove()};Ei.push(requestAnimationFrame(v))}}function E_(){const i=document.querySelector("[data-link-svg]"),e=document.querySelector("[data-grid]");if(!i||!e)return;const t=e.getBoundingClientRect();i.setAttribute("viewBox",`0 0 ${t.width} ${t.height}`),i.innerHTML="";for(const n of Ls){const r=e.querySelector(`[data-cell-index="${n.fromCell}"]`),s=e.querySelector(`[data-cell-index="${n.toCell}"]`);if(!r||!s)continue;const o=r.getBoundingClientRect(),a=s.getBoundingClientRect(),l=o.left+o.width/2-t.left,u=o.top+o.height/2-t.top,d=a.left+a.width/2-t.left,h=a.top+a.height/2-t.top,f=(l+d)/2,m=(u+h)/2-14,c=document.createElementNS("http://www.w3.org/2000/svg","path");c.setAttribute("d",`M ${l} ${u} Q ${f} ${m} ${d} ${h}`);const v=n.kind==="boost"?"is-boost":n.kind==="double"?"is-double":n.kind==="blast"?"is-blast":n.kind==="chain"?"is-chain":"";c.setAttribute("class",`slots-link-path ${v}`),i.appendChild(c)}}function w_(){if(!Z.lastDeal||Z.lastDeal.totalPayout<Bs)return;ir=!0,Wt.bigWin(),b_();const i=window.setTimeout(()=>{var e;ir=!1,(e=document.querySelector(".slots-frame"))==null||e.classList.remove("is-big-shake")},420);Ki.push(i)}function Is(){var i;if(Ir(),Bt=!1,Qt=!1,Ls=[],Z.lastDeal){Pn=Z.lastDeal.chainCount,ln=Z.lastDeal.reaction;for(const e of Z.lastDeal.events)(e.payout!==0||e.consumed||e.vanished||e.frozen)&&li.set(e.cellIndex,e)}$t=Z.coins,Zi=!0,Z.phase==="meddle"&&Wt.meddle(),Z.phase==="game_over"&&Wt.dark(),wt(),Z.lastDeal&&Z.lastDeal.totalPayout>=Bs&&(w_(),(i=document.querySelector(".slots-frame"))==null||i.classList.add("is-big-shake"))}function T_(i){if(Qt||Bt){Is();return}if(Z.phase!=="deal")return;An=null,Si=!1,Zi=!1,Pn=0,ir=!1,ln="none",Ir(),li.clear(),Ls=[],ga=[];const e=Z.coins,t=Eu(Z,i);$t=e,Bt=!0,Qt=!0,Wt.dealFlip(),wt();const n=t.events.filter(h=>h.payout!==0),r=t.totalPayout>=Bs,s=Ha()?40:v_,o=r?__:Math.max(55,Math.min(105,Math.floor(620/Math.max(1,n.length)))),a=window.setTimeout(()=>{var h;Bt=!1,(h=document.querySelector(".slots-ticket"))==null||h.classList.remove("is-flipping")},s);Ki.push(a);let l=0;n.forEach((h,f)=>{const m=window.setTimeout(()=>{var v;ga.push(performance.now()),li.set(h.cellIndex,h),Ls=h.links,Wt.pop(f),h.chainStep&&h.chainStep>l&&(l=h.chainStep,Pn=l,A_());const c=document.querySelector(`[data-cell-index="${h.cellIndex}"]`);c&&(c.classList.remove("is-popping"),c.offsetWidth,c.classList.add("is-popping"),C_(h)),document.querySelectorAll(".is-source-glow").forEach(p=>p.classList.remove("is-source-glow"));for(const p of h.links)(v=document.querySelector(`[data-cell-index="${p.fromCell}"]`))==null||v.classList.add("is-source-glow");E_(),h.payout>0?M_(c,()=>{$t+=h.payout,Wt.coinClink(),_c()}):($t=Math.max(0,$t+h.payout),_c())},s+f*o);Ki.push(m)});const u=s+Math.max(1,n.length)*o+(r?220:120),d=window.setTimeout(()=>{Is()},u);Ki.push(d)}function _c(){const i=document.querySelector("[data-coin-value]");i&&(i.textContent=`$${$t}`)}function A_(){const i=document.querySelector("[data-booth]");if(!i)return;let e=i.querySelector("[data-chain-badge]");Pn>=2&&Z.phase==="deal"?(e||(e=document.createElement("div"),e.className="slots-chain-badge",e.setAttribute("data-chain-badge",""),i.appendChild(e)),e.textContent=`CHAIN x${Pn}`):e&&e.remove()}function Iu(i){const e=i.tag&&i.tag.length<=6?i.tag:"";if(i.payout>0){const t=`+${i.payout}`;return e&&t.length+e.length+1<=9?`${t} ${e}`:t}return i.payout<0?`-${Math.abs(i.payout)}`:e||i.tag||"$0"}function C_(i){var r;const e=document.querySelector(`[data-cell-index="${i.cellIndex}"]`);if(!e)return;(r=e.querySelector(".slots-pop"))==null||r.remove();const t=document.createElement("div"),n=i.payout>=15?"slots-pop is-big":i.payout>0?"slots-pop":"slots-pop is-zero";t.className=n,t.textContent=Iu(i),e.appendChild(t),(i.consumed||i.vanished)&&e.classList.add("is-consumed"),Kt==null||Kt.triggerCellPop(i.cellIndex,!!(i.consumed||i.vanished))}function R_(){if(!Z.lastDeal)return"";const i=new Map;for(const a of Z.lastDeal.events){if(a.payout===0)continue;const l=Qe[a.symbolId].name;i.set(l,(i.get(l)??0)+a.payout)}const e=[...i.entries()].sort((a,l)=>Math.abs(l[1])-Math.abs(a[1]));if(e.length===0)return"";const t=e.slice(0,4),r=e.slice(4).reduce((a,[,l])=>a+l,0);return`<div class="slots-breakdown-list" data-deal-breakdown>${(r!==0?[...t,["Other",r]]:t).map(([a,l])=>{const u=l>=0?`+$${l}`:`-$${Math.abs(l)}`;return`<span class="slots-breakdown-item ${l<0?"is-neg":""}">${a} ${u}</span>`}).join("")}</div>`}function P_(i){var e;i.innerHTML=`
    <div class="slots-frame">
      <div class="slots-title-screen">
        <img class="slots-title-bg" src="./art/collector-rest.jpg" alt="The Collector behind the dark booth" />
        <div class="slots-title-vignette"></div>
        <div class="slots-title-card">
          <h1 class="slots-title-h1">${je.title}</h1>
          <p class="slots-title-sub">${je.subtitle}</p>
          <button type="button" class="slots-brass-btn" data-action="start">${je.startBtn}</button>
        </div>
      </div>
    </div>
  `,(e=i.querySelector("[data-action='start']"))==null||e.addEventListener("click",()=>{Ir(),jt=Au(),vs=!1,_s=null,Lr=null,Bt=!1,Qt=!1,Zi=!1,Pn=0,ir=!1,ln="none",Vt=null,An=null,Si=!1,li.clear(),Z=ks(Ru(),{unlockedIds:jt.unlockedIds}),$t=Z.coins,Cu="play",Wt.pick(),wt()})}function L_(){const i=Z.counter,e=i.offers.map((s,o)=>{const a=Qe[s.symbolId],l=Rs[a.rarity],u=qg(s.symbolId,Z.bag),d=u.length>0?`<span class="slots-synergy-note" data-synergy-hint>+ with ${u.slice(0,2).join(", ")}</span>`:"",h=!s.sold&&!i.boughtThisVisit&&Z.coins>=s.price,f=Z.bag.some(c=>c.symbolId!=="void_mark"),m=!s.sold&&!i.tradedThisVisit&&f;return`
        <div class="slots-counter-card is-${a.rarity} ${s.sold?"is-sold":""} ${Lr===o?"is-expanded":""}" data-counter-card="${o}" data-rarity="${a.rarity}">
          <img class="slots-counter-icon" decoding="sync" src="${Pu(s.symbolId)}" alt="${a.name}" />
          <div class="slots-counter-info" data-counter-expand="${o}" role="button" tabindex="0">
            <div class="slots-counter-top">
              <span class="slots-counter-name">${a.name}</span>
              <span class="slots-rarity-tag is-${a.rarity}">${l}</span>
              <span class="slots-expand-caret" aria-hidden="true">${Lr===o?"▴":"▾"}</span>
            </div>
            <span class="slots-counter-desc">${a.tooltip}</span>
            ${d}
          </div>
          <div class="slots-counter-btns">
            <button type="button" class="slots-counter-act" data-counter-buy="${o}" ${h?"":"disabled"}>
              ${s.sold?"SOLD":`${je.counter.buyBtn} $${s.price}`}
            </button>
            <button type="button" class="slots-counter-act" data-counter-trade="${o}" ${m?"":"disabled"}>
              ${je.counter.tradeBtn}
            </button>
          </div>
        </div>
      `}).join(""),t=Z.bag.reduce((s,o)=>Math.min(s,Oa(Z,o)),1/0),n=!i.tornOffThisVisit&&Z.bag.length>3&&Z.coins>=t,r=Z.coins>=i.redealCost;return`
    <main class="slots-counter-stage" data-counter-stage>
      <div class="slots-counter-head">
        <div class="slots-counter-head-left">
          <h2 class="slots-counter-title">${je.counter.title}</h2>
          <span class="slots-counter-subtitle">${je.counter.subtitle}</span>
        </div>
        <span class="slots-counter-sub">Bag: ${Z.bag.length}</span>
      </div>
      <p class="slots-counter-note" data-counter-limits>${je.counter.limitsNote}</p>
      <div class="slots-counter-grid">
        ${e}
      </div>
      <div class="slots-counter-footer">
        <button type="button" class="slots-tab-btn" data-counter-tear ${n?"":"disabled"}>
          ${je.counter.tearOffBtn} $${i.tearOffCost}
        </button>
        <button type="button" class="slots-tab-btn" data-counter-redeal ${r?"":"disabled"}>
          ${je.counter.redealBtn(i.redealCost)}
        </button>
        <button type="button" class="slots-brass-btn" data-counter-leave>
          ${je.counter.leaveBtn}
        </button>
      </div>
    </main>
  `}function I_(){if(!Vt||!Z.counter)return"";if(Vt.mode==="tear"){const n=Z.bag.map(r=>{const s=Qe[r.symbolId],o=Oa(Z,r),a=Z.coins>=o;return`
          <button type="button" class="slots-bag-row" data-tear-uid="${r.uid}" ${a?"":"disabled"}>
            <img src="${s.art}" alt="${s.name}" />
            <span>${s.name} (${Rs[s.rarity]})</span>
            <span class="slots-bag-row-cost">-$${o}</span>
          </button>
        `}).join("");return`
      <div class="slots-overlay" data-overlay="counter-modal">
        <div class="slots-ledger-card">
          <h2 class="slots-ledger-title">TEAR OFF ($${Z.counter.tearOffCost} / VOID $${Z.counter.voidTearOffCost})</h2>
          <p class="slots-ledger-line">Pick one symbol to remove from your bag.</p>
          <div class="slots-bag-picker">${n}</div>
          <button type="button" class="slots-tab-btn" data-modal-close>CANCEL</button>
        </div>
      </div>
    `}const i=Z.counter.offers[Vt.offerIndex];if(!i)return"";const e=Qe[i.symbolId],t=Z.bag.filter(n=>n.symbolId!=="void_mark").map(n=>{const r=Qe[n.symbolId],s=yu(i,n),o=Z.coins>=s;return`
        <button type="button" class="slots-bag-row" data-trade-uid="${n.uid}" ${o?"":"disabled"}>
          <img src="${r.art}" alt="${r.name}" />
          <span>${r.name}</span>
          <span class="slots-bag-row-cost">${s===0?"FREE":`-$${s}`}</span>
        </button>
      `}).join("");return`
    <div class="slots-overlay" data-overlay="counter-modal">
      <div class="slots-ledger-card">
        <h2 class="slots-ledger-title">TRADE FOR ${e.name.toUpperCase()}</h2>
        <p class="slots-ledger-line">Pick one bag symbol to swap out.</p>
        <div class="slots-bag-picker">${t}</div>
        <button type="button" class="slots-tab-btn" data-modal-close>CANCEL</button>
      </div>
    </div>
  `}function D_(i){var g,M,A,b,P,E,_,y,F,L;const e=i.querySelector("[data-collector-img]"),t=e&&e.complete&&e.naturalWidth>0?e.getAttribute("src"):null,n=!jt.introSeen&&Z.dealNumber===0&&!Qt&&!Bt,r=An!==null?Z.grid[An]:null,s=r?Qe[r.symbolId]:null,o=Z.dealsUntilDue<=1,a=ln==="flinch"?"is-flinch":ln==="grin"?"is-grin":"";let l="";if(Z.phase==="counter"&&Z.counter&&!Qt&&!Bt)l=L_();else{const R=Array.from({length:pt},(k,z)=>{const $=Z.grid[z],B=An===z;if(!$)return`<div class="slots-cell is-empty" data-cell-index="${z}"></div>`;const Q=Qe[$.symbolId],W=li.get(z),te=(W==null?void 0:W.consumed)||(W==null?void 0:W.vanished),fe=(W==null?void 0:W.frozen)||$.frozenDeals>0,Re=W&&W.payout>=15?"slots-pop is-big":W&&W.payout>0?"slots-pop":"slots-pop is-zero",Xe=W?`<div class="${Re}">${Iu(W)}</div>`:"";return`
        <button
          type="button"
          class="slots-cell ${B?"is-selected":""} ${te?"is-consumed":""} ${fe?"is-frozen":""}"
          data-cell-index="${z}"
          data-symbol-id="${$.symbolId}"
          aria-label="${Q.name}: ${Q.tooltip}"
        >
          <img class="slots-symbol-img" src="${Q.art}" alt="${Q.name}" />
          ${Xe}
        </button>
      `}).join("");let O="";if(Si)O=`<div class="slots-status-slip" data-tooltip>${je.meddle.tokenPlural}: ${je.meddle.tokenTooltip} ${je.meddle.tokenEarnHint}</div>`;else if(s){const k=r&&r.growthBonus>0?` (Stamped +$${r.growthBonus})`:r&&r.savedCoins>0?` (Saved $${r.savedCoins})`:"";O=`<div class="slots-status-slip" data-tooltip><strong>${s.name} [${Rs[s.rarity]}]:</strong> ${s.tooltip}${k}</div>`}else if(n)O=`
        <div class="slots-status-slip" data-intro>
          <p>${je.introLines[0]}</p>
          <p>${je.introLines[1]}</p>
          <p>${je.introLines[2]}</p>
        </div>
      `;else if(Zi&&Z.lastDeal){const k=Z.lastDeal.houseCutTaken>0?` (House Cut -$${Z.lastDeal.houseCutTaken})`:Z.lastDeal.bonusCutGained>0?` (Backfire +$${Z.lastDeal.bonusCutGained})`:"";O=`<div class="slots-status-slip" data-deal-total><span class="slots-deal-total">+$${Z.lastDeal.totalPayout} this deal</span>${k}${R_()}</div>`}const D=Z.phase==="meddle"||Z.phase==="game_over";l=`
      <main class="slots-ticket-wrap" data-ticket-wrap>
        <div class="slots-ticket ${Bt?"is-flipping":""}" data-ticket>
          <div class="slots-grid" data-grid>
            ${R}
            <svg class="slots-link-svg" data-link-svg aria-hidden="true"></svg>
          </div>
        </div>
      </main>

      <footer class="slots-lower" data-lower>
        ${O}
        <div class="slots-action-row">
          <button
            type="button"
            class="slots-brass-btn"
            data-action="deal"
            ${D?"disabled":""}
          >${je.dealBtn}</button>
        </div>
      </footer>
    `}!Qt&&!Bt&&Z.phase!=="deal"&&y_();let u="";if(!Qt&&!Bt&&Z.phase==="meddle"&&Z.pendingMeddle){const R=Z.pendingMeddle,O=nr[R.curseId],D=R.targetSymbolId?Qe[R.targetSymbolId]:null,k=Z.coins>=R.bribeCost,z=Z.markedCards>=1,$=Z.freeVetoes>=1;u=`
      <div class="slots-overlay" data-overlay="meddle">
        <div class="slots-ledger-card ${R.isBoss?"is-boss-card":""}">
          ${R.isBoss?`<div class="slots-boss-banner" data-boss-banner>${je.heavyDueBanner}</div>`:""}
          <h2 class="slots-ledger-title">${je.paidLine}</h2>
          <p class="slots-ledger-line">Paid $${R.paidAmount}. Next due: $${Z.currentDue}.</p>
          ${R.earnedMarkedCard?`<p class="slots-ledger-line"><strong>${je.meddle.tokenEarned}</strong></p>`:""}
          <p class="slots-ledger-curse">${O.name}: ${O.effect}</p>
          ${D?`<div class="slots-ledger-target">
                  <img src="${D.art}" alt="${D.name}" />
                  <span>Target: ${D.name}</span>
                </div>`:""}
          <div class="slots-meddle-btns ${$?"has-veto":""}">
            <button type="button" class="slots-tab-btn" data-meddle="bribe" ${k?"":"disabled"}>
              ${je.meddle.bribeBtn}<br/>${je.meddle.bribePrice(R.bribeCost)}
            </button>
            <button type="button" class="slots-tab-btn" data-meddle="cheat" ${z?"":"disabled"}>
              ${je.meddle.cheatBtn} (1 ★)<span class="slots-cheat-preview" data-cheat-preview>${R.cheatPreview}</span>
            </button>
            ${$?`<button type="button" class="slots-tab-btn" data-meddle="veto">
                    ${je.meddle.vetoBtn}<br/>(Letter)
                  </button>`:""}
            <button type="button" class="slots-tab-btn" data-meddle="take">
              ${je.meddle.takeBtn}
            </button>
          </div>
          <p class="slots-marked-hint" data-marked-hint>${je.meddle.tokenEarnHint}</p>
        </div>
      </div>
    `}else if(!Qt&&!Bt&&Z.phase==="counter"&&Vt)u=I_();else if(!Qt&&!Bt&&Z.phase==="game_over"){vs||(vs=!0,_s=m_(jt,Z.collectionsPaid,Z.bestDealPayout,Z.dealNumber));const R=_s,O=R&&R.newlyUnlocked.length>0?R.newlyUnlocked.map(k=>`<div class="slots-unlock-toast" data-unlock-toast>${je.unlockToast(Qe[k].name)}<span class="slots-unlock-toast-desc">${Qe[k].tooltip}</span></div>`).join(""):"";let D="";if(R&&R.nextUnlockId&&R.nextUnlockThreshold!==null){const k=Qe[R.nextUnlockId],z=Math.max(1,R.nextUnlockThreshold-R.prevThreshold),$=Math.max(4,Math.min(100,Math.round((R.nextPoints-R.prevThreshold)/z*100)));D=`
        <div class="slots-unlock-box" data-unlock-bar>
          <div class="slots-unlock-head">
            <span>${je.nextUnlockLabel}</span>
            <span>+${R.earnedPoints} pts (${R.nextPoints}/${R.nextUnlockThreshold})${R.bankedPoints>0?` · +${R.bankedPoints} banked.`:""}</span>
          </div>
          <div class="slots-unlock-track"><div class="slots-unlock-fill" style="width:${$}%"></div></div>
          <div class="slots-unlock-next">
            <img src="${Pu(R.nextUnlockId)}" alt="${k.name}" />
            <div class="slots-unlock-next-text">
              <span>${k.name} (${Rs[k.rarity]})</span>
              <span class="slots-unlock-next-desc">${k.tooltip}</span>
            </div>
          </div>
        </div>
      `}else R&&(D=`
        <div class="slots-unlock-box" data-unlock-bar>
          <div class="slots-unlock-head">
            <span>${je.allUnlockedLabel}</span>
            <span>+${R.earnedPoints} pts</span>
          </div>
          <div class="slots-unlock-track"><div class="slots-unlock-fill" style="width:100%"></div></div>
        </div>
      `);u=`
      <div class="slots-overlay" data-overlay="gameover">
        <div class="slots-ledger-card">
          <h2 class="slots-ledger-title">${je.cantPayLine}</h2>
          <p class="slots-ledger-line">Needed $${Z.currentDue}. You had $${Z.coins}.</p>
          <p class="slots-ledger-line">Dues paid: ${Z.collectionsPaid} · Best deal: $${Z.bestDealPayout}</p>
          ${O}
          ${D}
          <button type="button" class="slots-brass-btn" data-action="restart">${je.playAgainBtn}</button>
        </div>
      </div>
    `}const d=Pn>=2&&Z.phase==="deal"?`<div class="slots-chain-badge" data-chain-badge>CHAIN x${Pn}</div>`:"",f=xu(Z.collectionIndex)&&Z.phase!=="game_over"?nr[Na(Z.collectionIndex)]:null,m=f?`<div class="slots-heavy-due-warning" data-heavy-due-warning>${je.heavyDueWarning(f.name,f.effect)}</div>`:"";i.innerHTML=`
    <div class="slots-frame ${ir?"is-big-shake":""} ${Z.phase==="counter"?"is-counter-phase":""}">
      <header class="slots-booth" data-booth>
        ${d}
        ${m}
        <img class="slots-collector-img ${a}" decoding="sync" src="${x_()}" alt="The Collector" data-collector-img data-reaction="${ln}" />
        <div class="slots-booth-vignette"></div>
        <img class="slots-prop-candle" src="./art/duel/candle-lit.webp" alt="" aria-hidden="true" />
        <img class="slots-prop-pile" src="./art/duel/ticket-pile.webp" alt="" aria-hidden="true" />
        <button type="button" class="slots-mute-btn" data-action="mute" aria-label="Toggle sound">${Er?"MUTED":"SFX"}</button>
        <p class="slots-caption" data-caption>${S_()}</p>
      </header>

      <section class="slots-readouts" aria-label="Booth readouts">
        <div class="slots-readout-slip" data-readout="coins" data-coin-target>
          <div class="slots-slip-col">
            <span class="slots-slip-label">COINS</span>
            <span class="slots-slip-val">
              <img class="slots-coin-mini" src="./art/quarter.png" alt="" aria-hidden="true" />
              <span data-coin-value>$${$t}</span>
            </span>
          </div>
          <button
            type="button"
            class="slots-marked-btn"
            data-action="token-tip"
            aria-label="${je.meddle.tokenPlural}: ${Z.markedCards}"
            title="${je.meddle.tokenTooltip}"
          >★ ${Z.markedCards}</button>
        </div>

        <div class="slots-readout-slip" data-readout="due-receipt">
          <div class="slots-slip-col">
            <span class="slots-slip-label">DUE</span>
            <span class="slots-slip-val is-due">$${Z.currentDue}</span>
          </div>
          <div class="slots-slip-col is-right">
            <span class="slots-slip-label">${je.dealsLeftLabel}</span>
            <span class="slots-slip-val ${o?"is-urgent":""}">${Z.dealsUntilDue}</span>
          </div>
        </div>
      </section>

      ${l}
      ${u}
    </div>
  `;const c=i.querySelector("[data-booth]");c&&(gc||(gc=!0,ri=ka.tryCreate(c)),ri?(c.classList.add("is-ps1-booth"),c.setAttribute("data-booth-mode","ps1"),ri.canvas.parentElement!==c&&c.prepend(ri.canvas),ri.resize(c),ri.setPose(Lu())):c.setAttribute("data-booth-mode","2d"));const v=i.querySelector("[data-ticket]");if(v)if(mc||(mc=!0,Kt=Ba.tryCreate(v)),Kt){v.classList.add("is-ps1-mode"),v.setAttribute("data-board-mode","ps1"),Kt.canvas.parentElement!==v&&v.prepend(Kt.canvas),Kt.resize(v),Kt.syncGrid(Z.grid,An,Bt);for(const[R,O]of li.entries())(O.consumed||O.vanished)&&Kt.triggerCellPop(R,!0)}else v.setAttribute("data-board-mode","2d");const p=i.querySelector("[data-collector-img]");if(p&&e){const R=p.getAttribute("src");if(t===R)e.className=p.className,e.dataset.reaction=ln,p.replaceWith(e);else if(!((g=_a.get(R))!=null&&g.complete)&&t){p.src=t;const O=_a.get(R);O&&O.decode().then(()=>{p.isConnected&&(p.src=R)}).catch(()=>{})}}(M=i.querySelector("[data-action='mute']"))==null||M.addEventListener("click",()=>{Er=!Er,wt()}),(A=i.querySelector("[data-action='token-tip']"))==null||A.addEventListener("click",()=>{Si=!Si,An=null,wt()}),(b=i.querySelector("[data-action='deal']"))==null||b.addEventListener("click",()=>T_()),(P=i.querySelector("[data-ticket]"))==null||P.addEventListener("click",R=>{(Qt||Bt)&&(R.stopPropagation(),Is())}),i.querySelectorAll("[data-cell-index][data-symbol-id]").forEach(R=>{R.addEventListener("click",()=>{if(Qt||Bt){Is();return}const O=Number(R.dataset.cellIndex);An=An===O?null:O,Si=!1,wt()})}),i.querySelectorAll("[data-meddle]").forEach(R=>{R.addEventListener("click",()=>{Ir();const O=R.dataset.meddle;i_(Z,O),$t=Z.coins,Vt=null,Wt.pick(),wt()})}),i.querySelectorAll("[data-counter-expand]").forEach(R=>{R.addEventListener("click",()=>{const O=Number(R.dataset.counterExpand);Lr=Lr===O?null:O,wt()})}),i.querySelectorAll("[data-counter-buy]").forEach(R=>{R.addEventListener("click",()=>{const O=Number(R.dataset.counterBuy);Zg(Z,O),$t=Z.coins,Wt.pick(),wt()})}),i.querySelectorAll("[data-counter-trade]").forEach(R=>{R.addEventListener("click",()=>{Vt={mode:"trade",offerIndex:Number(R.dataset.counterTrade)},Wt.pick(),wt()})}),(E=i.querySelector("[data-counter-tear]"))==null||E.addEventListener("click",()=>{Vt={mode:"tear"},Wt.pick(),wt()}),(_=i.querySelector("[data-counter-redeal]"))==null||_.addEventListener("click",()=>{Qg(Z),$t=Z.coins,Wt.dealFlip(),wt()}),(y=i.querySelector("[data-counter-leave]"))==null||y.addEventListener("click",()=>{jg(Z),Vt=null,Zi=!1,li.clear(),Pn=0,ln="none",Wt.pick(),wt()}),(F=i.querySelector("[data-modal-close]"))==null||F.addEventListener("click",()=>{Vt=null,wt()}),i.querySelectorAll("[data-tear-uid]").forEach(R=>{R.addEventListener("click",()=>{Jg(Z,Number(R.dataset.tearUid)),$t=Z.coins,Vt=null,Wt.pick(),wt()})}),i.querySelectorAll("[data-trade-uid]").forEach(R=>{R.addEventListener("click",()=>{Vt&&Vt.mode==="trade"&&(Kg(Z,Vt.offerIndex,Number(R.dataset.tradeUid)),$t=Z.coins,Vt=null,Wt.pick(),wt())})}),(L=i.querySelector("[data-action='restart']"))==null||L.addEventListener("click",()=>{g_(jt),Ir(),Bt=!1,Qt=!1,Zi=!1,Pn=0,ir=!1,ln="none",Vt=null,vs=!1,_s=null,Z=ks(Date.now()>>>0,{unlockedIds:jt.unlockedIds}),$t=Z.coins,An=null,Si=!1,li.clear(),Wt.pick(),wt()})}function wt(){const i=document.getElementById("app");i&&(Cu==="title"?P_(i):D_(i))}window.__SLOTS_DEBUG__={getState:()=>Z,isMuted:()=>Er,getPopTimestamps:()=>[...ga],resolveFixedGrid:(i,e=42,t={})=>{const n=ks(e,{unlockedIds:jt.unlockedIds});n.bag=Z.bag.map(s=>({...s}));const r=new Array(pt).fill(null);for(let s=0;s<Math.min(i.length,pt);s++){const o=i[s];o&&(r[s]={uid:1e3+s,symbolId:o,dealsSurvived:t.dealsSurvived??0,totalEarned:t.totalEarned??0,frozenDeals:t.frozenDeals??0,growthBonus:t.growthBonus??0,savedCoins:t.savedCoins??0})}return bu(r,n)},setCoinsAndDeals:(i,e,t)=>{Z.coins=i,$t=i,Z.dealsUntilDue=e,typeof t=="number"&&(Z.markedCards=t),wt()},setBag:i=>{Z.bag=i.map((e,t)=>({uid:500+t,symbolId:e,dealsSurvived:0,totalEarned:0,frozenDeals:0,growthBonus:0,savedCoins:0})),wt()},dealWithCurse:i=>{Z.dealsUntilDue=1,Z.coins=Math.max(Z.coins,Z.currentDue),Eu(Z,i),$t=Z.coins,wt()},forceRender:()=>{wt()},getMeta:()=>jt,setMetaPoints:i=>{jt.points=Math.max(0,Math.floor(i)),jt.unlockedIds=Ga(jt.points),za(jt),Z.unlockedIds=[...jt.unlockedIds],wt()},setCollectionIndex:i=>{Z.collectionIndex=Math.max(0,Math.floor(i)),Z.currentDue=Fa(Z.collectionIndex,Z.due2Override),wt()},getSymbolTooltip:i=>Qe[i].tooltip,measureRafFps:(i=3e3)=>new Promise(e=>{let t=0;const n=performance.now(),r=s=>{if(t++,s-n>=i){const o=Math.max(1,s-n);e({frames:t,durationMs:Math.round(o),fps:Number((t*1e3/o).toFixed(1)),avgIntervalMs:Number((o/Math.max(1,t)).toFixed(2))});return}requestAnimationFrame(r)};requestAnimationFrame(r)}),getBoothMetrics:()=>ri?ri.getMetrics():{webglActive:!1,pose:Lu(),internalWidth:0,internalHeight:0,avgFrameMs:0,fps:0,framesRendered:0},getBoardMetrics:()=>Kt?Kt.getMetrics():{webglActive:!1,cssWidth:0,cssHeight:0,internalWidth:0,internalHeight:0,avgFrameMs:0,fps:0,framesRendered:0,cellCoverage:[]}};wt();
