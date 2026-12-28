var Cm=Object.defineProperty;var km=(n,e,t)=>e in n?Cm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var $=(n,e,t)=>km(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ch="188",Lm=0,Hu=1,Pm=2,Im=0,qo=1,Dm=2,vr=3,$s=0,Yn=1,Nn=2,ka=0,yr=1,Vu=2,Wu=3,qu=4,Nm=5,Ea=100,Um=101,Om=102,Fm=103,Bm=104,Gm=200,zm=201,Hm=202,Vm=203,hp=204,up=205,Wm=206,qm=207,Xm=208,Ym=209,Km=210,$m=211,Zm=212,Jm=213,Qm=214,nd=0,id=1,sd=2,Cr=3,ad=4,rd=5,od=6,ld=7,fp=0,jm=1,eg=2,ss=0,pp=1,mp=2,gp=3,vp=4,xp=5,_p=6,Sp=7,yp=300,Ps=301,Zs=302,Xo=303,Yo=304,es=1e3,Mi=1001,cd=1002,st=1003,vc=1004,Xu=1005,wn=1006,tg=1007,Oa=1008,ei=1009,bp=1010,Mp=1011,kr=1012,dh=1013,Bi=1014,yi=1015,Gi=1016,hh=1017,uh=1018,Fa=1020,wp=35902,Tp=35899,Ep=1021,Ap=1022,Fi=1023,ls=1026,ji=1027,Rp=1028,fh=1029,Js=1030,ph=1031,mh=1033,Ko=33776,$o=33777,Zo=33778,Jo=33779,dd=35840,hd=35841,ud=35842,fd=35843,pd=36196,md=37492,gd=37496,vd=37488,xd=37489,cl=37490,_d=37491,Sd=37808,yd=37809,bd=37810,Md=37811,wd=37812,Td=37813,Ed=37814,Ad=37815,Rd=37816,Cd=37817,kd=37818,Ld=37819,Pd=37820,Id=37821,Dd=36492,Nd=36494,Ud=36495,Od=36283,Fd=36284,dl=36285,Bd=36286,ng=3200,Gd=0,ig=1,Rs="",Je="srgb",hl="srgb-linear",ul="linear",Ot="srgb",xc=7680,sg=519,ag=512,rg=513,og=514,Cp=515,lg=516,cg=517,kp=518,Lp=519,dg=35044,Yu="300 es",wi=2e3,Lr=2001;function hg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){const n=Pr("canvas");return n.style.display="block",n}const Ku={};function $u(...n){const e="THREE."+n.shift();console.log(e,...n)}function Pp(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Pp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Rt(...n){n=Pp(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ts(...n){const e=n.join(" ");e in Ku||(Ku[e]=!0,Qe(...n))}function fg(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const pg={[nd]:nd,[sd]:od,[ad]:ad,[Cr]:rd,[id]:id,[od]:sd,[ld]:ld,[rd]:Cr};class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_c=Math.PI/180,fl=180/Math.PI;function Or(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function mg(n,e){return(n%e+e)%e}function Sc(n,e,t){return(1-t)*n+t*e}function zd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;let Fe=eu;class Xa{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=a[r+0],f=a[r+1],v=a[r+2],x=a[r+3];if(h!==x||l!==u||c!==f||d!==v){let m=l*u+c*f+d*v+h*x;m<0&&(u=-u,f=-f,v=-v,x=-x,m=-m);let p=1-o;if(m<.9995){const y=Math.acos(m),A=Math.sin(y);p=Math.sin(p*y)/A,o=Math.sin(o*y)/A,l=l*p+u*o,c=c*p+f*o,d=d*p+v*o,h=h*p+x*o}else{l=l*p+u*o,c=c*p+f*o,d=d*p+v*o,h=h*p+x*o;const y=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=y,c*=y,d*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=a[r],u=a[r+1],f=a[r+2],v=a[r+3];return e[t]=o*v+d*h+l*f-c*u,e[t+1]=l*v+d*u+c*h-o*f,e[t+2]=c*v+d*f+o*u-l*h,e[t+3]=d*v-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(a/2),u=l(i/2),f=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"YXZ":this._x=u*d*h+c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"ZXY":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h-u*f*v;break;case"ZYX":this._x=u*d*h-c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h+u*f*v;break;case"YZX":this._x=u*d*h+c*f*v,this._y=c*f*h+u*d*v,this._z=c*d*v-u*f*h,this._w=c*d*h-u*f*v;break;case"XZY":this._x=u*d*h-c*f*v,this._y=c*f*h-u*d*v,this._z=c*d*v+u*f*h,this._w=c*d*h+u*f*v;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tu=class tu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*d,this.y=i+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;let C=tu;const yc=new C,Zu=new Xa,nu=class nu{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],v=i[8],x=s[0],m=s[3],p=s[6],y=s[1],A=s[4],T=s[7],b=s[2],_=s[5],g=s[8];return a[0]=r*x+o*y+l*b,a[3]=r*m+o*A+l*_,a[6]=r*p+o*T+l*g,a[1]=c*x+d*y+h*b,a[4]=c*m+d*A+h*_,a[7]=c*p+d*T+h*g,a[2]=u*x+f*y+v*b,a[5]=u*m+f*A+v*_,a[8]=u*p+f*T+v*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,v=t*h+i*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return e[0]=h*x,e[1]=(s*c-d*i)*x,e[2]=(o*i-s*r)*x,e[3]=u*x,e[4]=(d*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;let at=nu;const bc=new at,Ju=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){const n={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ot&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ot&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hl]:{primaries:e,whitePoint:i,transfer:ul,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:Ju,fromXYZ:Qu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}const Tt=xg();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ha;class _g{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ha===void 0&&(ha=Pr("canvas")),ha.width=e.width,ha.height=e.height;const s=ha.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ha}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=as(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(as(t[i]/255)*255):t[i]=as(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sg=0;class vh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Mc(s[r].image)):a.push(Mc(s[r]))}else a=Mc(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_g.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let yg=0;const wc=new C;class Rn extends js{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,i=Mi,s=Mi,a=wn,r=Oa,o=Fi,l=ei,c=Rn.DEFAULT_ANISOTROPY,d=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Or(),this.name="",this.source=new vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=yp;Rn.DEFAULT_ANISOTROPY=1;const iu=class iu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=xt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],v=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,T=(f+1)/2,b=(p+1)/2,_=(d+u)/4,g=(h+x)/4,S=(v+m)/4;return A>T&&A>b?A<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(A),s=_/i,a=g/i):T>b?T<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(T),i=_/s,a=S/s):b<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(b),i=g/a,s=S/a),this.set(i,s,a,t),this}let y=Math.sqrt((m-v)*(m-v)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(h-x)/y,this.z=(u-d)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;let Zt=iu;class bg extends js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Rn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new vh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends bg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ip extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=st,this.minFilter=st,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mg extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=st,this.minFilter=st,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const wl=class wl{constructor(e,t,i,s,a,r,o,l,c,d,h,u,f,v,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,d,h,u,f,v,x,m)}set(e,t,i,s,a,r,o,l,c,d,h,u,f,v,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=v,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/ua.setFromMatrixColumn(e,0).length(),a=1/ua.setFromMatrixColumn(e,1).length(),r=1/ua.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,v=o*d,x=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+v*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=v+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,v=c*d,x=c*h;t[0]=u+x*o,t[4]=v*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-v,t[6]=x+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,v=c*d,x=c*h;t[0]=u-x*o,t[4]=-r*h,t[8]=v+f*o,t[1]=f+v*o,t[5]=r*d,t[9]=x-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*d,f=r*h,v=o*d,x=o*h;t[0]=l*d,t[4]=v*c-f,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,v=o*l,x=o*c;t[0]=l*d,t[4]=x-u*h,t[8]=v*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+v,t[10]=u-x*h}else if(e.order==="XZY"){const u=r*l,f=r*c,v=o*l,x=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+x,t[5]=r*d,t[9]=f*h-v,t[2]=v*h-f,t[6]=o*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Tg)}lookAt(e,t,i){const s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),gs.crossVectors(i,Jn),gs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),gs.crossVectors(i,Jn)),gs.normalize(),po.crossVectors(Jn,gs),s[0]=gs.x,s[4]=po.x,s[8]=Jn.x,s[1]=gs.y,s[5]=po.y,s[9]=Jn.y,s[2]=gs.z,s[6]=po.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],v=i[2],x=i[6],m=i[10],p=i[14],y=i[3],A=i[7],T=i[11],b=i[15],_=s[0],g=s[4],S=s[8],L=s[12],R=s[1],U=s[5],O=s[9],I=s[13],V=s[2],X=s[6],te=s[10],W=s[14],re=s[3],B=s[7],se=s[11],ae=s[15];return a[0]=r*_+o*R+l*V+c*re,a[4]=r*g+o*U+l*X+c*B,a[8]=r*S+o*O+l*te+c*se,a[12]=r*L+o*I+l*W+c*ae,a[1]=d*_+h*R+u*V+f*re,a[5]=d*g+h*U+u*X+f*B,a[9]=d*S+h*O+u*te+f*se,a[13]=d*L+h*I+u*W+f*ae,a[2]=v*_+x*R+m*V+p*re,a[6]=v*g+x*U+m*X+p*B,a[10]=v*S+x*O+m*te+p*se,a[14]=v*L+x*I+m*W+p*ae,a[3]=y*_+A*R+T*V+b*re,a[7]=y*g+A*U+T*X+b*B,a[11]=y*S+A*O+T*te+b*se,a[15]=y*L+A*I+T*W+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],v=e[3],x=e[7],m=e[11],p=e[15],y=l*f-c*u,A=o*f-c*h,T=o*u-l*h,b=r*f-c*d,_=r*u-l*d,g=r*h-o*d;return t*(x*y-m*A+p*T)-i*(v*y-m*b+p*_)+s*(v*A-x*b+p*g)-a*(v*T-x*_+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],v=e[12],x=e[13],m=e[14],p=e[15],y=t*o-i*r,A=t*l-s*r,T=t*c-a*r,b=i*l-s*o,_=i*c-a*o,g=s*c-a*l,S=d*x-h*v,L=d*m-u*v,R=d*p-f*v,U=h*m-u*x,O=h*p-f*x,I=u*p-f*m,V=y*I-A*O+T*U+b*R-_*L+g*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/V;return e[0]=(o*I-l*O+c*U)*X,e[1]=(s*O-i*I-a*U)*X,e[2]=(x*g-m*_+p*b)*X,e[3]=(u*_-h*g-f*b)*X,e[4]=(l*R-r*I-c*L)*X,e[5]=(t*I-s*R+a*L)*X,e[6]=(m*T-v*g-p*A)*X,e[7]=(d*g-u*T+f*A)*X,e[8]=(r*O-o*R+c*S)*X,e[9]=(i*R-t*O-a*S)*X,e[10]=(v*_-x*T+p*y)*X,e[11]=(h*T-d*_-f*y)*X,e[12]=(o*L-r*U-l*S)*X,e[13]=(t*U-i*L+s*S)*X,e[14]=(x*A-v*b-m*y)*X,e[15]=(d*b-h*A+u*y)*X,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,v=a*h,x=r*d,m=r*h,p=o*h,y=l*c,A=l*d,T=l*h,b=i.x,_=i.y,g=i.z;return s[0]=(1-(x+p))*b,s[1]=(f+T)*b,s[2]=(v-A)*b,s[3]=0,s[4]=(f-T)*_,s[5]=(1-(u+p))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(v+A)*g,s[9]=(m-y)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=ua.set(s[0],s[1],s[2]).length();const o=ua.set(s[4],s[5],s[6]).length(),l=ua.set(s[8],s[9],s[10]).length();a<0&&(r=-r),vi.copy(this);const c=1/r,d=1/o,h=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=d,vi.elements[5]*=d,vi.elements[6]*=d,vi.elements[8]*=h,vi.elements[9]*=h,vi.elements[10]*=h,t.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=wi,l=!1){const c=this.elements,d=2*a/(t-e),h=2*a/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let v,x;if(l)v=a/(r-a),x=r*a/(r-a);else if(o===wi)v=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Lr)v=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=wi,l=!1){const c=this.elements,d=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s);let v,x;if(l)v=1/(r-a),x=r/(r-a);else if(o===wi)v=-2/(r-a),x=-(r+a)/(r-a);else if(o===Lr)v=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wl.prototype.isMatrix4=!0;let Yt=wl;const ua=new C,vi=new Yt,wg=new C(0,0,0),Tg=new C(1,1,1),gs=new C,po=new C,Jn=new C,ju=new Yt,ef=new Xa;class Is{constructor(e=0,t=0,i=0,s=Is.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Is.DEFAULT_ORDER="XYZ";class xh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Eg=0;const tf=new C,fa=new Xa,Ki=new Yt,mo=new C,cr=new C,Ag=new C,Rg=new Xa,nf=new C(1,0,0),sf=new C(0,1,0),af=new C(0,0,1),rf={type:"added"},Cg={type:"removed"},pa={type:"childadded",child:null},Tc={type:"childremoved",child:null};let Ec=!0,Ac=!0;class Kn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new C,t=new Is,i=new Xa,s=new C(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new at}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Ec,this.matrixWorldAutoUpdate=Ac,this.matrixWorldNeedsUpdate=!1,this.layers=new xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(cr,mo,this.up):Ki.lookAt(mo,cr,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),fa.setFromRotationMatrix(Ki),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),pa.child=e,this.dispatchEvent(pa),pa.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),v=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ec=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ac=e}}Kn.DEFAULT_UP=new C(0,1,0);class mt extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kg={type:"move"};class Rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,v=.005;c.inputState.pinching&&u>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class _t{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=mg(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Cc(r,a,e+1/3),this.g=Cc(r,a,e),this.b=Cc(r,a,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Je){function i(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){const i=Dp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Tt.workingToColorSpace(In.copy(this),e),Math.round(xt(In.r*255,0,255))*65536+Math.round(xt(In.g*255,0,255))*256+Math.round(xt(In.b*255,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(In.copy(this),t);const i=In.r,s=In.g,a=In.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Je){Tt.workingToColorSpace(In.copy(this),e);const t=In.r,i=In.g,s=In.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Gs),xi.s===0&&(xi.h=Gs.h),Gs.s===0&&(Gs.h=xi.h);const i=Sc(xi.h,Gs.h,t),s=Sc(xi.s,Gs.s,t),a=Sc(xi.l,Gs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new _t;_t.NAMES=Dp;class _h{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new _t(e),this.near=t,this.far=i}clone(){return new _h(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class of extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new C,$i=new C,kc=new C,Zi=new C,ma=new C,ga=new C,lf=new C,Lc=new C,Pc=new C,Ic=new C,Dc=new Zt,Nc=new Zt,Uc=new Zt;class Cs{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_i.subVectors(e,t),s.cross(_i);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){_i.subVectors(s,t),$i.subVectors(i,t),kc.subVectors(e,t);const r=_i.dot(_i),o=_i.dot($i),l=_i.dot(kc),c=$i.dot($i),d=$i.dot(kc),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,v=(r*d-o*l)*u;return a.set(1-f-v,v,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zi.x),l.addScaledVector(r,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Dc.setScalar(0),Nc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,i),Uc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Dc,a.x),r.addScaledVector(Nc,a.y),r.addScaledVector(Uc,a.z),r}static isFrontFacing(e,t,i,s){return _i.subVectors(i,t),$i.subVectors(e,t),_i.cross($i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cs.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Cs.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Cs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;ma.subVectors(s,i),ga.subVectors(a,i),Lc.subVectors(e,i);const l=ma.dot(Lc),c=ga.dot(Lc);if(l<=0&&c<=0)return t.copy(i);Pc.subVectors(e,s);const d=ma.dot(Pc),h=ga.dot(Pc);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),t.copy(i).addScaledVector(ma,r);Ic.subVectors(e,a);const f=ma.dot(Ic),v=ga.dot(Ic);if(v>=0&&f<=v)return t.copy(a);const x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(ga,o);const m=d*v-f*h;if(m<=0&&h-d>=0&&f-v>=0)return lf.subVectors(a,s),o=(h-d)/(h-d+(f-v)),t.copy(s).addScaledVector(lf,o);const p=1/(m+x+u);return r=x*p,o=u*p,t.copy(i).addScaledVector(ma,r).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fr{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Si):Si.fromBufferAttribute(a,r),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(dr),vo.subVectors(this.max,dr),va.subVectors(e.a,dr),xa.subVectors(e.b,dr),_a.subVectors(e.c,dr),!Oc(Lg,va,xa,_a,vo)))return!1;vs.subVectors(xa,va),xs.subVectors(_a,xa),zs.subVectors(va,_a);let t=[0,-vs.z,vs.y,0,-xs.z,xs.y,0,-zs.z,zs.y,vs.z,0,-vs.x,xs.z,0,-xs.x,zs.z,0,-zs.x,-vs.y,vs.x,0,-xs.y,xs.x,0,-zs.y,zs.x,0];return Oc(t,va,xa,_a,vo)?(xo.crossVectors(vs,xs),t=[xo.x,xo.y,xo.z],Oc(t,va,xa,_a,vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new C,new C,new C,new C,new C,new C,new C,new C],Si=new C,go=new Fr,va=new C,xa=new C,_a=new C,vs=new C,xs=new C,zs=new C,dr=new C,vo=new C,xo=new C,Hs=new C,Lg=[1,0,0,0,1,0,0,0,1];function Oc(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Hs.fromArray(n,a);const o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),d=i.dot(Hs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const hn=new C,_o=new Fe;let Pg=0;class rs extends js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dg,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gg(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vg(e,this.array)}}class Np extends rs{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Up extends rs{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends rs{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ig=new Fr,hr=new C,Fc=new C;class Tl{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ig.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Fc)),this.expandByPoint(hr.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Dg=0;const li=new Yt,Bc=new Kn,Sa=new C,Qn=new Fr,ur=new Fr,Pi=new C,So=new C,yo=new C;class un extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hg(e)?Up:Np)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new at().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];Qn.setFromBufferAttribute(a),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,Qn.min),yo.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(So.addVectors(Qn.min,ur.min),yo.addVectors(Qn.max,ur.max),Qn.expandByPoint(So),Qn.expandByPoint(yo)):(Qn.expandByPoint(ur.min),Qn.expandByPoint(ur.max))}Qn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Pi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Pi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Pi.fromBufferAttribute(o,c),l&&(Sa.fromBufferAttribute(e,c),Pi.add(Sa)),s=Math.max(s,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new rs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new C,l[L]=new C;const d=new C,h=new C,u=new C,f=new Fe,v=new Fe,x=new Fe,m=new C,p=new C;function y(L,R,U){c[L]=c[R]=c[U]=1,d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),f.fromBufferAttribute(a,L),v.fromBufferAttribute(a,R),x.fromBufferAttribute(a,U),h.sub(d),u.sub(d),v.sub(f),x.sub(f);const O=1/(v.x*x.y-x.x*v.y);isFinite(O)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(O),p.copy(u).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(O),o[L].add(m),o[R].add(m),o[U].add(m),l[L].add(p),l[R].add(p),l[U].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){const U=A[L],O=U.start,I=U.count;for(let V=O,X=Math.min(e.count,O+I);V<X;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const T=new C,b=new C,_=new C,g=new C;function S(L){_.fromBufferAttribute(s,L),g.copy(_);const R=o[L];T.copy(R),T.sub(_.multiplyScalar(_.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),b.crossVectors(g,R);const O=b.dot(l[L])<0?-1:1;r.setXYZW(L,T.x,T.y,T.z,O)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rs(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new C,a=new C,r=new C,o=new C,l=new C,c=new C,d=new C,h=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const v=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,v=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let p=0;p<d;p++)u[v++]=c[f++]}return new rs(u,d,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new C,Ng=new C,Ug=new at;class Ms{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Gc.subVectors(i,t).cross(Ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Gc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Og=0;class Ya extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=yr,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hp,this.blendDst=up,this.blendEquation=Ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ms().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new C,zc=new C,bo=new C,Mo=new C;class Sh{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(zc);const a=e.distanceTo(t)*.5,r=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),d=Math.abs(1-r*r);let h,u,f,v;if(d>0)if(h=r*l-o,u=r*o-l,v=a*d,h>=0)if(u>=-v)if(u<=v){const x=1/d;h*=x,u*=x,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zc).addScaledVector(bo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-r.x,u=e.y-r.y,f=e.z-r.z,v=t.x-r.x,x=t.y-r.y,m=t.z-r.z,p=i.x-r.x,y=i.y-r.y,A=i.z-r.z,T=Math.abs(l),b=Math.abs(c),_=Math.abs(d);let g,S,L,R,U,O,I,V,X,te,W,re;if(T>=b&&T>=_?(L=l,O=h,X=v,re=p,l>=0?(g=c,S=d,R=u,U=f,I=x,V=m,te=y,W=A):(g=d,S=c,R=f,U=u,I=m,V=x,te=A,W=y)):b>=_?(L=c,O=u,X=x,re=y,c>=0?(g=d,S=l,R=f,U=h,I=m,V=v,te=A,W=p):(g=l,S=d,R=h,U=f,I=v,V=m,te=p,W=A)):(L=d,O=f,X=m,re=A,d>=0?(g=l,S=c,R=h,U=u,I=v,V=x,te=p,W=y):(g=c,S=l,R=u,U=h,I=x,V=v,te=y,W=p)),L===0)return null;const B=g/L,se=S/L,ae=1/L,Te=R-B*O,Pe=U-se*O,Q=I-B*X,ge=V-se*X,ye=te-B*re,ze=W-se*re,be=ye*ge-ze*Q,Ze=Te*ze-Pe*ye,Wt=Q*Pe-ge*Te;if(s){if(be<0||Ze<0||Wt<0)return null}else if((be<0||Ze<0||Wt<0)&&(be>0||Ze>0||Wt>0))return null;const Oe=be+Ze+Wt;if(Oe===0)return null;const gt=ae*(be*O+Ze*X+Wt*re);return(Oe>0?gt<0:gt>0)?null:this.at(gt/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn extends Ya{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const cf=new Yt,Vs=new Sh,wo=new Tl,df=new C,To=new C,Eo=new C,Ao=new C,hf=new C,uf=new C,ff=new C,Ro=new Fe,Co=new Fe,ko=new Fe,Hc=new Zt,Lo=new Zt,pf=new C,Po=new C;class N extends Kn{constructor(e=new un,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){Lo.setScalar(0);for(let c=0,d=r.length;c<d;c++){const h=l[c];h!==0&&(Hc.fromBufferAttribute(r[c],t),o?Lo.addScaledVector(Hc,h):Lo.addScaledVector(Hc.sub(i),h))}i.add(Lo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(a),Vs.copy(e.ray).recast(e.near),!(wo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(wo,df)===null||Vs.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(cf.copy(a).invert(),Vs.copy(e.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){const m=u[v],p=r[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=y,b=A;T<b;T+=3){const _=o.getX(T),g=o.getX(T+1),S=o.getX(T+2);s=Io(this,p,e,i,c,d,h,_,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=v,p=x;m<p;m+=3){const y=o.getX(m),A=o.getX(m+1),T=o.getX(m+2);s=Io(this,r,e,i,c,d,h,y,A,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,x=u.length;v<x;v++){const m=u[v],p=r[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=y,b=A;T<b;T+=3){const _=T,g=T+1,S=T+2;s=Io(this,p,e,i,c,d,h,_,g,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=v,p=x;m<p;m+=3){const y=m,A=m+1,T=m+2;s=Io(this,r,e,i,c,d,h,y,A,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Fg(n,e,t,i,s,a,r,o){let l;if(e.side===Yn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===$s,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Po);return c<t.near||c>t.far?null:{distance:c,point:Po.clone(),object:n}}function Io(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,To),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,Ao);const d=Fg(n,e,t,i,To,Eo,Ao,pf);if(d){const h=new C;Cs.getBarycoord(pf,To,Eo,Ao,h),s&&(n.getVertexAttribute("uv",o,Ro),n.getVertexAttribute("uv",l,Co),n.getVertexAttribute("uv",c,ko),d.uv=new Fe().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(ko,h.z)),a&&(n.getVertexAttribute("uv1",o,Ro),n.getVertexAttribute("uv1",l,Co),n.getVertexAttribute("uv1",c,ko),d.uv1=new Fe().addScaledVector(Ro,h.x).addScaledVector(Co,h.y).addScaledVector(ko,h.z)),r&&(n.getVertexAttribute("normal",o,hf),n.getVertexAttribute("normal",l,uf),n.getVertexAttribute("normal",c,ff),d.normal=new C().addScaledVector(hf,h.x).addScaledVector(uf,h.y).addScaledVector(ff,h.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};Cs.getNormal(To,Eo,Ao,u.normal),d.face=u,d.barycoord=h}return d}class Bg extends Rn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=st,d=st,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ws=new Tl,Gg=new Fe(.5,.5),Do=new C;class Ir{constructor(e=new Ms,t=new Ms,i=new Ms,s=new Ms,a=new Ms,r=new Ms){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wi,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],f=a[7],v=a[8],x=a[9],m=a[10],p=a[11],y=a[12],A=a[13],T=a[14],b=a[15];if(s[0].setComponents(c-r,f-d,p-v,b-y).normalize(),s[1].setComponents(c+r,f+d,p+v,b+y).normalize(),s[2].setComponents(c+o,f+h,p+x,b+A).normalize(),s[3].setComponents(c-o,f-h,p-x,b-A).normalize(),i)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(c-l,f-u,p-m,b-T).normalize();else if(s[4].setComponents(c-l,f-u,p-m,b-T).normalize(),t===wi)s[5].setComponents(c+l,f+u,p+m,b+T).normalize();else if(t===Lr)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);const t=Gg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mf=new Yt;class yh{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];mf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ir),i[s].setFromProjectionMatrix(mf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ir),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new yh().copy(this)}}class Op extends Ya{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pl=new C,ml=new C,gf=new Yt,fr=new Sh,No=new Tl,Vc=new C,vf=new C;class zg extends Kn{constructor(e=new un,t=new Op){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)pl.fromBufferAttribute(t,s-1),ml.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=pl.distanceTo(ml);e.setAttribute("lineDistance",new St(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(s),No.radius+=a,e.ray.intersectsSphere(No)===!1)return;gf.copy(s).invert(),fr.copy(e.ray).applyMatrix4(gf);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let x=f,m=v-1;x<m;x+=c){const p=d.getX(x),y=d.getX(x+1),A=Uo(this,e,fr,l,p,y,x);A&&t.push(A)}if(this.isLineLoop){const x=d.getX(v-1),m=d.getX(f),p=Uo(this,e,fr,l,x,m,v-1);p&&t.push(p)}}else{const f=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let x=f,m=v-1;x<m;x+=c){const p=Uo(this,e,fr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Uo(this,e,fr,l,v-1,f,v-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Uo(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(pl.fromBufferAttribute(o,s),ml.fromBufferAttribute(o,a),t.distanceSqToSegment(pl,ml,Vc,vf)>i)return;Vc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:vf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const xf=new C,_f=new C;class Hg extends zg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)xf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+xf.distanceTo(_f);e.setAttribute("lineDistance",new St(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fp extends Rn{constructor(e=[],t=Ps,i,s,a,r,o,l,c,d){super(e,t,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wt extends Rn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ba extends Rn{constructor(e,t,i=Bi,s,a,r,o=st,l=st,c,d=ls,h=1){if(d!==ls&&d!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bp extends Ba{constructor(e,t=Bi,i=Ps,s,a,r=st,o=st,l,c=ls){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gp extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class je extends un{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;v("z","y","x",-1,-1,i,t,e,r,a,0),v("z","y","x",1,-1,i,t,-e,r,a,1),v("x","z","y",1,1,e,i,t,s,r,2),v("x","z","y",1,-1,e,i,-t,s,r,3),v("x","y","z",1,-1,e,t,i,s,a,4),v("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2));function v(x,m,p,y,A,T,b,_,g,S,L){const R=T/g,U=b/S,O=T/2,I=b/2,V=_/2,X=g+1,te=S+1;let W=0,re=0;const B=new C;for(let se=0;se<te;se++){const ae=se*U-I;for(let Te=0;Te<X;Te++){const Pe=Te*R-O;B[x]=Pe*y,B[m]=ae*A,B[p]=V,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=_>0?1:-1,d.push(B.x,B.y,B.z),h.push(Te/g),h.push(1-se/S),W+=1}}for(let se=0;se<S;se++)for(let ae=0;ae<g;ae++){const Te=u+ae+X*se,Pe=u+ae+X*(se+1),Q=u+(ae+1)+X*(se+1),ge=u+(ae+1)+X*se;l.push(Te,Pe,ge),l.push(Pe,Q,ge),re+=6}o.addGroup(f,re,L),f+=re,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ws extends un{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new C,d=new Fe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/e+1)/2,d.y=(r[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class De extends un{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let v=0;const x=[],m=i/2;let p=0;y(),r===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function y(){const T=new C,b=new C;let _=0;const g=(t-e)/i;for(let S=0;S<=a;S++){const L=[],R=S/a,U=R*(t-e)+e;for(let O=0;O<=s;O++){const I=O/s,V=I*l+o,X=Math.sin(V),te=Math.cos(V);b.x=U*X,b.y=-R*i+m,b.z=U*te,h.push(b.x,b.y,b.z),T.set(X,g,te).normalize(),u.push(T.x,T.y,T.z),f.push(I,1-R),L.push(v++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<a;L++){const R=x[L][S],U=x[L+1][S],O=x[L+1][S+1],I=x[L][S+1];(e>0||L!==0)&&(d.push(R,U,I),_+=3),(t>0||L!==a-1)&&(d.push(U,O,I),_+=3)}c.addGroup(p,_,0),p+=_}function A(T){const b=v,_=new Fe,g=new C;let S=0;const L=T===!0?e:t,R=T===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),v++;const U=v;for(let O=0;O<=s;O++){const V=O/s*l+o,X=Math.cos(V),te=Math.sin(V);g.x=L*te,g.y=m*R,g.z=L*X,h.push(g.x,g.y,g.z),u.push(0,R,0),_.x=X*.5+.5,_.y=te*.5*R+.5,f.push(_.x,_.y),v++}for(let O=0;O<s;O++){const I=b+O,V=U+O;T===!0?d.push(V,V+1,I):d.push(V+1,V,I),S+=3}c.addGroup(p,S,T===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ys extends De{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ys(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bh extends un{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(a.slice(),3)),this.setAttribute("uv",new St(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const A=new C,T=new C,b=new C;for(let _=0;_<t.length;_+=3)f(t[_+0],A),f(t[_+1],T),f(t[_+2],b),l(A,T,b,y)}function l(y,A,T,b){const _=b+1,g=[];for(let S=0;S<=_;S++){g[S]=[];const L=y.clone().lerp(T,S/_),R=A.clone().lerp(T,S/_),U=_-S;for(let O=0;O<=U;O++)O===0&&S===_?g[S][O]=L:g[S][O]=L.clone().lerp(R,O/U)}for(let S=0;S<_;S++)for(let L=0;L<2*(_-S)-1;L++){const R=Math.floor(L/2);L%2===0?(u(g[S][R+1]),u(g[S+1][R]),u(g[S][R])):(u(g[S][R+1]),u(g[S+1][R+1]),u(g[S+1][R]))}}function c(y){const A=new C;for(let T=0;T<a.length;T+=3)A.x=a[T+0],A.y=a[T+1],A.z=a[T+2],A.normalize().multiplyScalar(y),a[T+0]=A.x,a[T+1]=A.y,a[T+2]=A.z}function d(){const y=new C;for(let A=0;A<a.length;A+=3){y.x=a[A+0],y.y=a[A+1],y.z=a[A+2];const T=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;r.push(T,1-b)}v(),h()}function h(){for(let y=0;y<r.length;y+=6){const A=r[y+0],T=r[y+2],b=r[y+4],_=Math.max(A,T,b),g=Math.min(A,T,b);_>.9&&g<.1&&(A<.2&&(r[y+0]+=1),T<.2&&(r[y+2]+=1),b<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,A){const T=y*3;A.x=e[T+0],A.y=e[T+1],A.z=e[T+2]}function v(){const y=new C,A=new C,T=new C,b=new C,_=new Fe,g=new Fe,S=new Fe;for(let L=0,R=0;L<a.length;L+=9,R+=6){y.set(a[L+0],a[L+1],a[L+2]),A.set(a[L+3],a[L+4],a[L+5]),T.set(a[L+6],a[L+7],a[L+8]),_.set(r[R+0],r[R+1]),g.set(r[R+2],r[R+3]),S.set(r[R+4],r[R+5]),b.copy(y).add(A).add(T).divideScalar(3);const U=m(b);x(_,R+0,y,U),x(g,R+2,A,U),x(S,R+4,T,U)}}function x(y,A,T,b){b<0&&y.x===1&&(r[A]=y.x-1),T.x===0&&T.z===0&&(r[A]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bh(e.vertices,e.indices,e.radius,e.detail)}}class hs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const d=i[s],u=i[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Fe:new C);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new C,s=[],a=[],r=[],o=new C,l=new Yt;for(let f=0;f<=e;f++){const v=f/e;s[f]=this.getTangentAt(v,new C)}a[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(xt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,v))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(xt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let v=1;v<=e;v++)a[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),r[v].crossVectors(s[v],a[v])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class zp extends hs{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vg extends zp{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const Sf=new C,yf=new C,Wc=new Mh,qc=new Mh,Xc=new Mh;class Ss extends hs{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(yf.subVectors(s[0],s[1]).add(s[0]),c=yf);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(Sf.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Sf),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),Wc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,v,x,m),qc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,v,x,m),Xc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,v,x,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),qc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Xc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(Wc.calc(l),qc.calc(l),Xc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bf(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Wg(n,e){const t=1-n;return t*t*e}function qg(n,e){return 2*(1-n)*n*e}function Xg(n,e){return n*n*e}function br(n,e,t,i){return Wg(n,e)+qg(n,t)+Xg(n,i)}function Yg(n,e){const t=1-n;return t*t*t*e}function Kg(n,e){const t=1-n;return 3*t*t*n*e}function $g(n,e){return 3*(1-n)*n*n*e}function Zg(n,e){return n*n*n*e}function Mr(n,e,t,i,s){return Yg(n,e)+Kg(n,t)+$g(n,i)+Zg(n,s)}class Jg extends hs{constructor(e=new Fe,t=new Fe,i=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Fe){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Mr(e,s.x,a.x,r.x,o.x),Mr(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qg extends hs{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Mr(e,s.x,a.x,r.x,o.x),Mr(e,s.y,a.y,r.y,o.y),Mr(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jg extends hs{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ev extends hs{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tv extends hs{constructor(e=new Fe,t=new Fe,i=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Fe){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(br(e,s.x,a.x,r.x),br(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends hs{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(br(e,s.x,a.x,r.x),br(e,s.y,a.y,r.y),br(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nv extends hs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(bf(o,l.x,c.x,d.x,h.x),bf(o,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}}var iv=Object.freeze({__proto__:null,ArcCurve:Vg,CatmullRomCurve3:Ss,CubicBezierCurve:Jg,CubicBezierCurve3:Qg,EllipseCurve:zp,LineCurve:jg,LineCurve3:ev,QuadraticBezierCurve:tv,QuadraticBezierCurve3:Hp,SplineCurve:nv});class gl extends bh{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gl(e.radius,e.detail)}}class Et extends un{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],v=[],x=[],m=[];for(let p=0;p<d;p++){const y=p*u-r;for(let A=0;A<c;A++){const T=A*h-a;v.push(T,-y,0),x.push(0,0,1),m.push(A/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const A=y+c*p,T=y+c*(p+1),b=y+1+c*(p+1),_=y+1+c*p;f.push(A,T,_),f.push(T,b,_)}this.setIndex(f),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.width,e.height,e.widthSegments,e.heightSegments)}}class wh extends un{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/s,f=new C,v=new Fe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=a+m/i*r;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/t+1)/2,v.y=(f.y/t+1)/2,d.push(v.x,v.y)}h+=u}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const y=p+m,A=y,T=y+i+1,b=y+i+2,_=y+1;o.push(A,T,_),o.push(T,b,_)}}this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class en extends un{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new C,u=new C,f=[],v=[],x=[],m=[];for(let p=0;p<=i;p++){const y=[],A=p/i,T=r+A*o,b=e*Math.cos(T),_=Math.sqrt(e*e-b*b);let g=0;p===0&&r===0?g=.5/t:p===i&&l===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){const L=S/t,R=s+L*a;h.x=-_*Math.cos(R),h.y=b,h.z=_*Math.sin(R),v.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(L+g,1-A),y.push(c++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const A=d[p][y+1],T=d[p][y],b=d[p+1][y],_=d[p+1][y+1];(p!==0||r>0)&&f.push(A,T,_),(p!==i-1||l<Math.PI)&&f.push(T,b,_)}this.setIndex(f),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dn extends un{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new C,f=new C,v=new C;for(let x=0;x<=i;x++){const m=r+x/i*o;for(let p=0;p<=s;p++){const y=p/s*a;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),v.subVectors(f,u).normalize(),d.push(v.x,v.y,v.z),h.push(p/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){const p=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,T=(s+1)*x+m;l.push(p,y,T),l.push(y,A,T)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ts extends un{constructor(e=new Hp(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new C,l=new C,c=new Fe;let d=new C;const h=[],u=[],f=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function x(){for(let A=0;A<t;A++)m(A);m(a===!1?t:0),y(),p()}function m(A){d=e.getPointAt(A/t,d);const T=r.normals[A],b=r.binormals[A];for(let _=0;_<=s;_++){const g=_/s*Math.PI*2,S=Math.sin(g),L=-Math.cos(g);l.x=L*T.x+S*b.x,l.y=L*T.y+S*b.y,l.z=L*T.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let A=1;A<=t;A++)for(let T=1;T<=s;T++){const b=(s+1)*(A-1)+(T-1),_=(s+1)*A+(T-1),g=(s+1)*A+T,S=(s+1)*(A-1)+T;v.push(b,_,S),v.push(_,g,S)}}function y(){for(let A=0;A<=t;A++)for(let T=0;T<=s;T++)c.x=A/t,c.y=T/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ts(new iv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ga(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Mf(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=Ga(n[t]);for(const s in i)e[s]=i[s]}return e}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const av={clone:Ga,merge:Gn};var rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends Ya{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ga(e.uniforms),this.uniformsGroups=sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new _t().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lv extends Ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ut extends Ya{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cv extends Ya{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dv extends Ya{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(wf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!wf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function wf(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class hv{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],v=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const uv=new hv;class Th{constructor(e){this.manager=e!==void 0?e:uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Th.DEFAULT_MATERIAL_NAME="__DEFAULT";const ya=new WeakMap;class fv extends Th{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Yc.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let h=ya.get(r);h===void 0&&(h=[],ya.set(r,h)),h.push({onLoad:t,onError:s})}return r}const o=Pr("img");function l(){d(),t&&t(this);const h=ya.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}ya.delete(this),a.manager.itemEnd(e)}function c(h){d(),s&&s(h),Yc.remove(`image:${e}`);const u=ya.get(this)||[];for(let f=0;f<u.length;f++){const v=u[f];v.onError&&v.onError(h)}ya.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yc.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class pv extends Th{constructor(e){super(e)}load(e,t,i,s){const a=new Rn,r=new fv(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class Eh extends Kn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mv extends Eh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Kc=new Yt,Tf=new C,Ef=new C;class Wp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ef),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Oo=new C,Fo=new Xa,Ii=new C;class qp extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Fo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Fo,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Oo,Fo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Fo,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const _s=new C,Af=new Fe,Rf=new Fe;class jn extends qp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_c*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gv extends Wp{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=fl*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Cf extends Eh{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new gv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class vv extends Wp{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Lt extends Eh{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Xp extends qp{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ba=-90,Ma=1;class Ah extends Kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(ba,Ma,e,t);s.layers=this.layers,this.add(s);const a=new jn(ba,Ma,e,t);a.layers=this.layers,this.add(a);const r=new jn(ba,Ma,e,t);r.layers=this.layers,this.add(r);const o=new jn(ba,Ma,e,t);o.layers=this.layers,this.add(o);const l=new jn(ba,Ma,e,t);l.layers=this.layers,this.add(l);const c=new jn(ba,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class xv extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const kf=new Yt;class _v{constructor(e,t,i=0,s=1/0){this.ray=new Sh(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new xh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(e,t=!0,i=[]){return Hd(e,this,i,t),i.sort(Lf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Hd(e[s],this,i,t);return i.sort(Lf),i}}function Lf(n,e){return n.distance-e.distance}function Hd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Hd(a[r],e,t,!0)}}class Sv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Pf(n,e,t,i){const s=yv(i);switch(t){case Ep:return n*e;case Rp:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case Js:return n*e*2/s.components*s.byteLength;case ph:return n*e*2/s.components*s.byteLength;case Ap:return n*e*3/s.components*s.byteLength;case Fi:return n*e*4/s.components*s.byteLength;case mh:return n*e*4/s.components*s.byteLength;case Ko:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hd:case fd:return Math.max(n,16)*Math.max(e,8)/4;case dd:case ud:return Math.max(n,8)*Math.max(e,8)/2;case pd:case md:case vd:case xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gd:case cl:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Md:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Td:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Nd:case Ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Od:case Fd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dl:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(n){switch(n){case ei:case bp:return{byteLength:1,components:1};case kr:case Mp:case Gi:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case Bi:case dh:case yi:return{byteLength:4,components:1};case wp:case Tp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ch}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ch);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function bv(n){const e=new WeakMap;function t(l,c){const d=l.array,h=l.usage,u=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,h),l.onUploadCallback();let v;if(d instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=n.HALF_FLOAT;else if(d instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=n.SHORT;else if(d instanceof Uint32Array)v=n.UNSIGNED_INT;else if(d instanceof Int32Array)v=n.INT;else if(d instanceof Int8Array)v=n.BYTE;else if(d instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){const h=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,h);else{u.sort(s);let f=0;for(let v=1;v<u.length;v++){const x=u[f],m=u[v];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let v=0,x=u.length;v<x;v++){const m=u[v];n.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var Mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xv=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p1=`#ifdef USE_ANISOTROPY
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,S1=`uniform sampler2D dfgLUT;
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
}`,y1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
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
#endif`,O1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform float backgroundBlurriness;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Bx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Kx=`#define TOON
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
}`,$x=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Mv,alphahash_pars_fragment:wv,alphamap_fragment:Tv,alphamap_pars_fragment:Ev,alphatest_fragment:Av,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:kv,batching_pars_vertex:Lv,batching_vertex:Pv,begin_vertex:Iv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:Bv,clipping_planes_pars_vertex:Gv,clipping_planes_vertex:zv,color_fragment:Hv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:qv,common:Xv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Kv,displacementmap_vertex:$v,emissivemap_fragment:Zv,emissivemap_pars_fragment:Jv,colorspace_fragment:Qv,colorspace_pars_fragment:jv,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:a1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:l1,gradientmap_pars_fragment:c1,lightmap_pars_fragment:d1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:u1,lights_pars_begin:f1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:v1,lights_phong_pars_fragment:x1,lights_physical_fragment:_1,lights_physical_pars_fragment:S1,lights_fragment_begin:y1,lights_fragment_maps:b1,lights_fragment_end:M1,lightprobes_pars_fragment:w1,logdepthbuf_fragment:T1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:R1,map_fragment:C1,map_pars_fragment:k1,map_particle_fragment:L1,map_particle_pars_fragment:P1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:D1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:O1,morphtarget_pars_vertex:F1,morphtarget_vertex:B1,normal_fragment_begin:G1,normal_fragment_maps:z1,normal_pars_fragment:H1,normal_pars_vertex:V1,normal_vertex:W1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:$1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:Q1,project_vertex:j1,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:ax,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:dx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:vx,uv_pars_fragment:xx,uv_pars_vertex:_x,uv_vertex:Sx,worldpos_vertex:yx,background_vert:bx,background_frag:Mx,backgroundCube_vert:wx,backgroundCube_frag:Tx,cube_vert:Ex,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:kx,distance_frag:Lx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:Ox,meshlambert_vert:Fx,meshlambert_frag:Bx,meshmatcap_vert:Gx,meshmatcap_frag:zx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:qx,meshphysical_vert:Xx,meshphysical_frag:Yx,meshtoon_vert:Kx,meshtoon_frag:$x,points_vert:Zx,points_frag:Jx,shadow_vert:Qx,shadow_frag:jx,sprite_vert:e_,sprite_frag:t_};class Rh extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),a=new Ds({name:"CubemapFromEquirect",uniforms:Ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:ka});a.uniforms.tEquirect.value=t;const r=new N(s,a),o=t.minFilter;return t.minFilter===Oa&&(t.minFilter=wn),new Ah(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Kp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ah(1,10,null),this._boxMesh=new N(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ps||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function vl(n,e,t){return new Rh(n,{minFilter:Oa,generateMipmaps:e,type:Gi,colorSpace:hl,depthBuffer:t})}function Ka(n,e,t){return new Ds({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Yn,blending:ka,depthTest:!1,depthWrite:!1})}function If(n){return Ka(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(n){return Ka(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const n_=256,Nf=256,i_=512;class s_{constructor(e){this._cubeMapGenerator=new Kp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(zd(6/a),16),n_),o=Math.min(2*r,Nf),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=vl(r,!1,!1),i.texture.minFilter=wn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a_());const u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ps||e.mapping===Zs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(zd(s),Nf),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function a_(){return Ka("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ae={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ui={basic:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new _t(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Gn([Ae.points,Ae.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Gn([Ae.common,Ae.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Gn([Ae.sprite,Ae.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Gn([Ae.lights,Ae.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ui.physical={uniforms:Gn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Bo={r:0,b:0,g:0},r_=new Yt,$p=new at;$p.set(-1,0,0,0,1,0,0,0,1);function o_(n,e,t,i,s,a){const r=new _t(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null,f=new WeakMap,v=null;function x(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){const g=_.mapping;(g===Ps||g===Zs||g===Xo||g===Yo)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(b):_=e.get(_)}return _}function m(b){const _=b.background;let g=f.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(b,g));const S=b.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){const L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new s_(n)),g.renderTarget=v.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function p(b){let _=!1;const g=x(b);g===null?A(r,o):g&&g.isColor&&(A(g,1),_=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,_){const g=x(_);g&&g.isCubeTexture?(c===void 0&&(c=new N(new je(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:Ga(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=Tt.getTransfer(g.colorSpace)!==Ot,(d!==g||h!==g.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=g,h=g.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new N(new Et(2,2),new Ds({name:"BackgroundMaterial",uniforms:Ga(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(g.colorSpace)!==Ot,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||h!==g.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=g,h=g.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,_){b.getRGB(Bo,Vp(n)),t.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,a)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(b,_=1){r.set(b),o=_,A(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(r,o)},render:p,addToRenderList:y,dispose:T}}function l_(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(U,O,I,V,X){let te=!1;const W=h(U,V,I,O);a!==W&&(a=W,c(a.object)),te=f(U,V,I,X),te&&v(U,V,I,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(te||r)&&(r=!1,T(U,O,I,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function h(U,O,I,V){const X=V.wireframe===!0;let te=i[O.id];te===void 0&&(te={},i[O.id]=te);const W=U.isInstancedMesh===!0?U.id:0;let re=te[W];re===void 0&&(re={},te[W]=re);let B=re[I.id];B===void 0&&(B={},re[I.id]=B);let se=B[X];return se===void 0&&(se=u(l()),B[X]=se),se}function u(U){const O=[],I=[],V=[];for(let X=0;X<t;X++)O[X]=0,I[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,O,I,V){const X=a.attributes,te=O.attributes;let W=0;const re=I.getAttributes();for(const B in re)if(re[B].location>=0){const ae=X[B];let Te=te[B];if(Te===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Te=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Te=U.instanceColor)),ae===void 0||ae.attribute!==Te||Te&&ae.data!==Te.data)return!0;W++}return a.attributesNum!==W||a.index!==V}function v(U,O,I,V){const X={},te=O.attributes;let W=0;const re=I.getAttributes();for(const B in re)if(re[B].location>=0){let ae=te[B];ae===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(ae=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(ae=U.instanceColor));const Te={};Te.attribute=ae,ae&&ae.data&&(Te.data=ae.data),X[B]=Te,W++}a.attributes=X,a.attributesNum=W,a.index=V}function x(){const U=a.newAttributes;for(let O=0,I=U.length;O<I;O++)U[O]=0}function m(U){p(U,0)}function p(U,O){const I=a.newAttributes,V=a.enabledAttributes,X=a.attributeDivisors;I[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),X[U]!==O&&(n.vertexAttribDivisor(U,O),X[U]=O)}function y(){const U=a.newAttributes,O=a.enabledAttributes;for(let I=0,V=O.length;I<V;I++)O[I]!==U[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function A(U,O,I,V,X,te,W){W===!0?n.vertexAttribIPointer(U,O,I,X,te):n.vertexAttribPointer(U,O,I,V,X,te)}function T(U,O,I,V){x();const X=V.attributes,te=I.getAttributes(),W=O.defaultAttributeValues;for(const re in te){const B=te[re];if(B.location>=0){let se=X[re];if(se===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(se=U.instanceColor)),se!==void 0){const ae=se.normalized,Te=se.itemSize,Pe=e.get(se);if(Pe===void 0)continue;const Q=Pe.buffer,ge=Pe.type,ye=Pe.bytesPerElement,ze=ge===n.INT||ge===n.UNSIGNED_INT||se.gpuType===dh;if(se.isInterleavedBufferAttribute){const be=se.data,Ze=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Wt=se.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Oe=0;Oe<B.locationSize;Oe++)p(B.location+Oe,be.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Oe=0;Oe<B.locationSize;Oe++)m(B.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Oe=0;Oe<B.locationSize;Oe++)A(B.location+Oe,Te/B.locationSize,ge,ae,Ze*ye,(Wt+Te/B.locationSize*Oe)*ye,ze)}else{if(se.isInstancedBufferAttribute){for(let be=0;be<B.locationSize;be++)p(B.location+be,se.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let be=0;be<B.locationSize;be++)m(B.location+be);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let be=0;be<B.locationSize;be++)A(B.location+be,Te/B.locationSize,ge,ae,Te*ye,Te/B.locationSize*be*ye,ze)}}else if(W!==void 0){const ae=W[re];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(B.location,ae);break;case 3:n.vertexAttrib3fv(B.location,ae);break;case 4:n.vertexAttrib4fv(B.location,ae);break;default:n.vertexAttrib1fv(B.location,ae)}}}}y()}function b(){L();for(const U in i){const O=i[U];for(const I in O){const V=O[I];for(const X in V){const te=V[X];for(const W in te)d(te[W].object),delete te[W];delete V[X]}}delete i[U]}}function _(U){if(i[U.id]===void 0)return;const O=i[U.id];for(const I in O){const V=O[I];for(const X in V){const te=V[X];for(const W in te)d(te[W].object),delete te[W];delete V[X]}}delete i[U.id]}function g(U){for(const O in i){const I=i[O];for(const V in I){const X=I[V];if(X[U.id]===void 0)continue;const te=X[U.id];for(const W in te)d(te[W].object),delete te[W];delete X[U.id]}}}function S(U){for(const O in i){const I=i[O],V=U.isInstancedMesh===!0?U.id:0,X=I[V];if(X!==void 0){for(const te in X){const W=X[te];for(const re in W)d(W[re].object),delete W[re];delete X[te]}delete I[V],Object.keys(I).length===0&&delete i[O]}}}function L(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function c_(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function d_(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(g){return!(g!==Fi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ei&&g!==yi&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Qe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:T,maxSamples:b,samples:_}}function h_(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Ms,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const v=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||v===null||v.length===0||a&&!m)a?d(null):c();else{const y=a?0:i,A=y*4;let T=p.clippingState||null;l.value=T,T=d(v,u,A,f);for(let b=0;b!==A;++b)T[b]=t[b];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,v){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const p=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,T=f;A!==x;++A,T+=4)r.copy(h[A]).applyMatrix4(y,o),r.normal.toArray(m,T),m[T+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Uf=256,u_=3,f_=20,Zp=256,Jp=16,p_=3,m_=new C,g_=new _t;class xl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=m_}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(g_));const m=new Ah(i,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=v,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,zd(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===Zs?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=vl(e,!1,!1),i=Math.log2(e)-u_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v_(),this._integrationMaterial=x_());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Jp);for(let r=0;r<=i;r++){const o=xl.lodToRoughness(r,i);if(r>i-p_)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=__());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function v_(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function x_(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function __(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function S_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===Xo||f===Yo)if(e.has(u)){const v=e.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const x=new Rh(v.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,v=f===Xo||f===Yo,x=f===Ps||f===Zs;if(v||x){let m=t.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new xl(n)),m=v?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return v&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new xl(n)),m=v?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,f){return f===Xo?u.mapping=Ps:f===Yo&&(u.mapping=Zs),u}function l(u){let f=0;const v=6;for(let x=0;x<v;x++)u[x]!==void 0&&f++;return f===v}function c(u){const f=u.target;f.removeEventListener("dispose",c);const v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function y_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ts("WebGLRenderer: "+i+" extension not supported."),s}}}function b_(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);const x=a.get(v);x&&(e.remove(x),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function d(v){const x=v.attributes;for(const m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(v){const x=v.index,m=v.attributes.position;let p=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,A=m.count>=65535?Up:Np,T=new A(Math.ceil(y/3)*6,1),b=T.array;if(x!==null){const g=x.array;p=x.version;for(let S=0,L=0;S<y;S+=3){const R=g[S+0],U=g[S+1],O=g[S+2];b[L++]=R,b[L++]=U,b[L++]=U,b[L++]=O,b[L++]=O,b[L++]=R}}else{p=m.version;for(let g=0,S=0;g<y;g+=3){const L=g+0,R=g+1,U=g+2;b[S++]=L,b[S++]=R,b[S++]=R,b[S++]=U,b[S++]=U,b[S++]=L}}T.version=p;const _=a.get(v);_&&e.remove(_),a.set(v,T)}function u(v){const x=a.get(v);if(x){const m=v.index;m!==null&&x.version<m.version&&h(v)}else h(v);return a.get(v)}function f(){for(const v in s){const x=s[v].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function M_(n,e,t){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,a,h*r),t.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,h*r,f),t.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function w_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Rt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function T_(n,e,t){const i=new WeakMap,s=new Zt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let R=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var f=R;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let T=0;v===!0&&(T=1),x===!0&&(T=2),m===!0&&(T=3);let b=o.attributes.position.count*T,_=1;b>e.maxTextureSize&&(_=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const g=new Float32Array(b*_*4*h),S=new Ip(g,b,_,h);S.type=yi,S.needsUpdate=!0;const L=T*4;for(let U=0;U<h;U++){const O=p[U],I=y[U],V=A[U],X=b*_*4*U;for(let te=0;te<O.count;te++){const W=te*L;v===!0&&(s.fromBufferAttribute(O,te),g[X+W+0]=s.x,g[X+W+1]=s.y,g[X+W+2]=s.z,g[X+W+3]=0),x===!0&&(s.fromBufferAttribute(I,te),g[X+W+4]=s.x,g[X+W+5]=s.y,g[X+W+6]=s.z,g[X+W+7]=0),m===!0&&(s.fromBufferAttribute(V,te),g[X+W+8]=s.x,g[X+W+9]=s.y,g[X+W+10]=s.z,g[X+W+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:S,size:new Fe(b,_)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const x=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function E_(n,e,t,i,s){let a=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=e.get(c,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const A_={[pp]:"LINEAR_TONE_MAPPING",[mp]:"REINHARD_TONE_MAPPING",[gp]:"CINEON_TONE_MAPPING",[vp]:"ACES_FILMIC_TONE_MAPPING",[_p]:"AGX_TONE_MAPPING",[Sp]:"NEUTRAL_TONE_MAPPING",[xp]:"CUSTOM_TONE_MAPPING"};function R_(n,e,t,i,s,a){const r=new Ti(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new un;d.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new St([0,2,0,0,2,0],2));const h=new lv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new N(d,h),f=new Xp(-1,1,1,-1,0,1);let v=null,x=null,m=!1,p,y=null,A=[],T=!1,b=performance.now();this.setSize=function(_,g){r.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let S=0;S<A.length;S++){const L=A[S];L.setSize&&L.setSize(_,g)}},this.setEffects=function(_){A=_,T=A.length>0&&A[0].isRenderPass===!0;const g=r.width,S=r.height;A.length>0&&o===null&&(o=new Ti(g,S,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(g,S,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&A.some(R=>R.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ba(g,S),a===!0&&(c.format=ji,c.type=Fa)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let R=0;R<A.length;R++){const U=A[R];U.setSize&&U.setSize(g,S),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===ss&&A.length===0)return!1;if(y=g,g!==null){const S=g.width,L=g.height;(r.width!==S||r.height!==L)&&this.setSize(S,L)}return T===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=ss,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=p,m=!0;const g=performance.now(),S=(g-b)/1e3;b=g;let L=r,R=o;for(let U=0;U<A.length;U++){const O=A[U];O.enabled!==!1&&(O.render(_,R,L,S),O.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(v!==_.outputColorSpace||x!==_.toneMapping){v=_.outputColorSpace,x=_.toneMapping,h.defines={},Tt.getTransfer(v)===Ot&&(h.defines.SRGB_TRANSFER="");const U=A_[x];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(y),_.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Qp=new Rn,jp=new Ba(1,1),e0=new Bp(1),t0=new Ip,n0=new Mg,i0=new Fp,Of=[],Ff=[],Bf=new Float32Array(16),Gf=new Float32Array(9),zf=new Float32Array(4);function $a(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=Of[s];if(a===void 0&&(a=new Float32Array(s),Of[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function El(n,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function L_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function P_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function I_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),Sn(t,i)}}function D_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),Sn(t,i)}}function N_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(_n(t,i))return;Bf.set(i),n.uniformMatrix4fv(this.addr,!1,Bf),Sn(t,i)}}function U_(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function F_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function B_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function G_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function H_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function V_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function Al(n){return n.version===0&&(n.compareFunction=Lp,n.needsUpdate=!0),n}function W_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Al(jp):a=Qp,t.setTexture2D(e||a,s)}function q_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||n0,s)}function X_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Al(e0):a=i0,t.setTextureCube(e||a,s)}function Y_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||t0,s)}function K_(n){switch(n){case 5126:return C_;case 35664:return k_;case 35665:return L_;case 35666:return P_;case 35674:return I_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return O_;case 35668:case 35672:return F_;case 35669:case 35673:return B_;case 5125:return G_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return Y_}}function $_(n,e){n.uniform1fv(this.addr,e)}function Z_(n,e){const t=$a(e,this.size,2);n.uniform2fv(this.addr,t)}function J_(n,e){const t=$a(e,this.size,3);n.uniform3fv(this.addr,t)}function Q_(n,e){const t=$a(e,this.size,4);n.uniform4fv(this.addr,t)}function j_(n,e){const t=$a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eS(n,e){const t=$a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tS(n,e){const t=$a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nS(n,e){n.uniform1iv(this.addr,e)}function iS(n,e){n.uniform2iv(this.addr,e)}function sS(n,e){n.uniform3iv(this.addr,e)}function aS(n,e){n.uniform4iv(this.addr,e)}function rS(n,e){n.uniform1uiv(this.addr,e)}function oS(n,e){n.uniform2uiv(this.addr,e)}function lS(n,e){n.uniform3uiv(this.addr,e)}function cS(n,e){n.uniform4uiv(this.addr,e)}function dS(n,e,t){const i=this.cache,s=e.length,a=El(t,s);_n(i,a)||(n.uniform1iv(this.addr,a),Sn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Al(jp):r=Qp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function hS(n,e,t){const i=this.cache,s=e.length,a=El(t,s);_n(i,a)||(n.uniform1iv(this.addr,a),Sn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||n0,a[r])}function uS(n,e,t){const i=this.cache,s=e.length,a=El(t,s);_n(i,a)||(n.uniform1iv(this.addr,a),Sn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Al(e0):r=i0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function fS(n,e,t){const i=this.cache,s=e.length,a=El(t,s);_n(i,a)||(n.uniform1iv(this.addr,a),Sn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||t0,a[r])}function pS(n){switch(n){case 5126:return $_;case 35664:return Z_;case 35665:return J_;case 35666:return Q_;case 35674:return j_;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return aS;case 5125:return rS;case 36294:return oS;case 36295:return lS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return hS;case 35680:case 36300:case 36308:case 36293:return uS;case 36289:case 36303:case 36311:case 36292:return fS}}class mS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=K_(t.type)}}class gS{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}}class vS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const $c=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function xS(n,e,t){const i=n.name,s=i.length;for($c.lastIndex=0;;){const a=$c.exec(i),r=$c.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Hf(t,c===void 0?new mS(o,n,e):new gS(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new vS(o),Hf(t,h)),t=h}}}class Qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);xS(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Vf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const _S=37297;let SS=0;function yS(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Wf=new at;function bS(n){Tt._getMatrix(Wf,Tt.workingColorSpace,n);const e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case ul:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+yS(n.getShaderSource(e),o)}else return a}function MS(n,e){const t=bS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const wS={[pp]:"Linear",[mp]:"Reinhard",[gp]:"Cineon",[vp]:"ACESFilmic",[_p]:"AgX",[Sp]:"Neutral",[xp]:"Custom"};function TS(n,e){const t=wS[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Go=new C;function ES(){Tt.getLuminanceCoefficients(Go);const n=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function RS(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CS(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function xr(n){return n!==""}function Xf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(n){return n.replace(kS,LS)}function LS(n,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vd(t)}const PS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(n){return n.replace(PS,IS)}function IS(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function $f(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const DS={[qo]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function NS(n){return DS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const US={[Zs]:"ENVMAP_MODE_REFRACTION"};function OS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":US[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const FS={[fp]:"ENVMAP_BLENDING_MULTIPLY",[jm]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};function BS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":FS[n.combine]||"ENVMAP_BLENDING_NONE"}function GS(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=NS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=OS(t),h=BS(t),u=AS(t),f=RS(a),v=s.createProgram();let x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xr).join(`
`),m.length>0&&(m+=`
`)):(x=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),m=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?pt.tonemapping_pars_fragment:"",t.toneMapping!==ss?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,MS("linearToOutputTexel",t.outputColorSpace),ES(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),r=Vd(r),r=Xf(r,t),r=Yf(r,t),o=Vd(o),o=Xf(o,t),o=Yf(o,t),r=Kf(r),o=Kf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=p+x+r,A=p+m+o,T=Vf(s,s.VERTEX_SHADER,y),b=Vf(s,s.FRAGMENT_SHADER,A);s.attachShader(v,T),s.attachShader(v,b),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(R){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(b)||"",V=U.trim(),X=O.trim(),te=I.trim();let W=!0,re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,b);else{const B=qf(s,T,"vertex"),se=qf(s,b,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+B+`
`+se)}else V!==""?Qe("WebGLProgram: Program Info Log:",V):(X===""||te==="")&&(re=!1);re&&(R.diagnostics={runnable:W,programLog:V,vertexShader:{log:X,prefix:x},fragmentShader:{log:te,prefix:m}})}s.deleteShader(T),s.deleteShader(b),g=new Qo(s,v),S=CS(s,v)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,_S)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let zS=0;class HS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new VS(e),t.set(e,i)),i}}class VS{constructor(e){this.id=zS++,this.code=e,this.usedTimes=0}}function WS(n){return n===Js||n===cl||n===dl}function qS(n,e,t,i,s,a){const r=new xh,o=new HS,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,S,L,R,U,O){const I=R.fog,V=U.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,te=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||X,te),re=u[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&Qe("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=se!==void 0?se.length:0;let Te=0;V.morphAttributes.position!==void 0&&(Te=1),V.morphAttributes.normal!==void 0&&(Te=2),V.morphAttributes.color!==void 0&&(Te=3);let Pe,Q,ge,ye;if(re){const Me=Ui[re];Pe=Me.vertexShader,Q=Me.fragmentShader}else{Pe=g.vertexShader,Q=g.fragmentShader;const Me=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,Me,nt),ge=Me.id,ye=nt.id}const ze=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ze=U.isInstancedMesh===!0,Wt=U.isBatchedMesh===!0,Oe=!!g.map,gt=!!g.matcap,yt=!!W,Be=yt&&W.isPMREMTexture===!0,Gt=!!g.aoMap,Ve=!!g.lightMap,jt=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,on=!!g.displacementMap,Jt=!!g.emissiveMap,qt=!!g.metalnessMap,yn=!!g.roughnessMap,Tn=g.anisotropy>0,F=g.clearcoat>0,En=g.diffuseRoughness>0,Nt=g.dispersion>0,kt=g.retroreflectivity>0,fe=g.iridescence>0,Qt=g.sheen>0,Xe=g.transmission>0,Ke=Tn&&!!g.anisotropyMap,k=F&&!!g.clearcoatMap,w=F&&!!g.clearcoatNormalMap,z=F&&!!g.clearcoatRoughnessMap,le=En&&!!g.diffuseRoughnessMap,ne=fe&&!!g.iridescenceMap,pe=fe&&!!g.iridescenceThicknessMap,ve=Qt&&!!g.sheenColorMap,j=Qt&&!!g.sheenRoughnessMap,ee=!!g.specularMap,me=!!g.specularColorMap,ke=!!g.specularIntensityMap,P=Xe&&!!g.transmissionMap,J=Xe&&!!g.thicknessMap,ce=!!g.gradientMap,he=!!g.alphaMap,Se=g.alphaTest>0,xe=!!g.alphaHash,qe=!!g.extensions;let de=ss;g.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(de=n.toneMapping);const et=Be?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ne={shaderID:re,shaderType:g.type,shaderName:g.name,vertexShader:Pe,fragmentShader:Q,defines:g.defines,customVertexShaderID:ge,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Wt,batchingColor:Wt&&U._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&U.instanceColor!==null,instancingMorph:Ze&&U.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:gt,envMap:yt,envMapMode:yt&&W.mapping,envMapPMREM:Be,envMapMaxLod:Be?et.length-1:null,envMapSize:Be?et[0].width:null,aoMap:Gt,lightMap:Ve,bumpMap:jt,normalMap:Ct,displacementMap:on,emissiveMap:Jt,normalMapObjectSpace:Ct&&g.normalMapType===ig,normalMapTangentSpace:Ct&&g.normalMapType===Gd,packedNormalMap:Ct&&g.normalMapType===Gd&&WS(g.normalMap.format),metalnessMap:qt,roughnessMap:yn,anisotropy:Tn,anisotropyMap:Ke,clearcoat:F,clearcoatMap:k,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:En,diffuseRoughnessMap:le,dispersion:Nt,retroreflection:kt,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:Qt,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:ke,transmission:Xe,transmissionMap:P,thicknessMap:J,gradientMap:ce,opaque:g.transparent===!1&&g.blending===yr&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:Se,alphaHash:xe,combine:g.combine,mapUv:Oe&&f(g.map.channel),aoMapUv:Gt&&f(g.aoMap.channel),lightMapUv:Ve&&f(g.lightMap.channel),bumpMapUv:jt&&f(g.bumpMap.channel),normalMapUv:Ct&&f(g.normalMap.channel),displacementMapUv:on&&f(g.displacementMap.channel),emissiveMapUv:Jt&&f(g.emissiveMap.channel),metalnessMapUv:qt&&f(g.metalnessMap.channel),roughnessMapUv:yn&&f(g.roughnessMap.channel),anisotropyMapUv:Ke&&f(g.anisotropyMap.channel),clearcoatMapUv:k&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:ee&&f(g.specularMap.channel),specularColorMapUv:me&&f(g.specularColorMap.channel),specularIntensityMapUv:ke&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:he&&f(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ct||Tn),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Oe||he),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&Tt.getTransfer(g.map.colorSpace)===Ot,decodeVideoTextureEmissive:Jt&&g.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(g.emissiveMap.colorSpace)===Ot,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Nn,flipSided:g.side===Yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&g.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function y(g){const S=u[g.type];let L;if(S){const R=Ui[S];L=av.clone(R.uniforms)}else L=g.uniforms;return L}function A(g,S){let L=d.get(S);return L!==void 0?++L.usedTimes:(L=new GS(n,S,g,s),c.push(L),d.set(S,L)),L}function T(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function _(){o.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:_}}function XS(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function YS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jf(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,x,m,p){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:v,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},n[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=v,y.materialVariant=r(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=p),e++,y}function l(u,f,v,x,m,p,y){y.reversedDepth===!0&&(m=-m);const A=o(u,f,v,x,m,p);v.transmission>0?i.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(u,f,v,x,m,p){const y=o(u,f,v,x,m,p);v.transmission>0?i.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function d(u,f){t.length>1&&t.sort(u||YS),i.length>1&&i.sort(f||Zf),s.length>1&&s.sort(f||Zf)}function h(){for(let u=e,f=n.length;u<f;u++){const v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:h,sort:d}}function KS(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Jf,n.set(i,[r])):s>=a.length?(r=new Jf,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function $S(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new _t};break;case"SpotLight":t={position:new C,direction:new C,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function ZS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let JS=0;function QS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jS(n){const e=new $S,t=ZS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,a=new Yt,r=new Yt;function o(c){let d=0,h=0,u=0,f=0,v=0,x=0,m=0,p=0,y=0,A=0,T=0,b=0,_=0,g=0,S=0,L=0;c.sort(QS);for(let U=0,O=c.length;U<O;U++){const I=c[U],V=I.color,X=I.intensity,te=I.distance;let W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Js?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=V.r*X,h+=V.g*X,u+=V.b*X;else if(I.isSunLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,se=t.get(I);se.shadowIntensity=B.intensity,se.shadowBias=B.bias,se.shadowNormalBias=B.normalBias,se.shadowRadius=B.radius,se.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[v]=se,i.sunShadowMap[v]=W;const ae=B.getViewportCount();for(let Te=0;Te<ae;Te++)i.sunShadowMatrix[x+Te]=B.getMatrix(Te),i.sunShadowCascade[x+Te]=B._cascadeData[Te];x+=ae,v++}i.sun[f]=re,f++}else if(I.isDirectionalLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const B=I.shadow,se=t.get(I);se.shadowIntensity=B.intensity,se.shadowBias=B.bias,se.shadowNormalBias=B.normalBias,se.shadowRadius=B.radius,se.shadowMapSize=B.mapSize,i.directionalShadow[m]=se,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=I.shadow.matrix,b++}i.directional[m]=re,m++}else if(I.isSpotLight){const re=e.get(I);re.position.setFromMatrixPosition(I.matrixWorld),re.color.copy(V).multiplyScalar(X),re.distance=te,re.coneCos=Math.cos(I.angle),re.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),re.decay=I.decay,i.spot[y]=re;const B=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,B.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[y]=B.matrix,I.castShadow){const se=t.get(I);se.shadowIntensity=B.intensity,se.shadowBias=B.bias,se.shadowNormalBias=B.normalBias,se.shadowRadius=B.radius,se.shadowMapSize=B.mapSize,i.spotShadow[y]=se,i.spotShadowMap[y]=W,g++}y++}else if(I.isRectAreaLight){const re=e.get(I);re.color.copy(V).multiplyScalar(X),re.halfWidth.set(I.width*.5,0,0),re.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=re,A++}else if(I.isPointLight){const re=e.get(I);if(re.color.copy(I.color).multiplyScalar(I.intensity),re.distance=I.distance,re.decay=I.decay,I.castShadow){const B=I.shadow,se=t.get(I);se.shadowIntensity=B.intensity,se.shadowBias=B.bias,se.shadowNormalBias=B.normalBias,se.shadowRadius=B.radius,se.shadowMapSize=B.mapSize,se.shadowCameraNear=B.camera.near,se.shadowCameraFar=B.camera.far,i.pointShadow[p]=se,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=I.shadow.matrix,_++}i.point[p]=re,p++}else if(I.isHemisphereLight){const re=e.get(I);re.skyColor.copy(I.color).multiplyScalar(X),re.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[T]=re,T++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==A||R.hemiLength!==T||R.numSunShadows!==v||R.numDirectionalShadows!==b||R.numPointShadows!==_||R.numSpotShadows!==g||R.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=A,i.point.length=p,i.hemi.length=T,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=y,R.rectAreaLength=A,R.hemiLength=T,R.numSunShadows=v,R.numDirectionalShadows=b,R.numPointShadows=_,R.numSpotShadows=g,R.numSpotMaps=S,i.version=JS++)}function l(c,d){let h=0,u=0,f=0,v=0,x=0,m=0;const p=d.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){const T=c[y];if(T.isSunLight){const b=i.sun[h];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(p),h++}else if(T.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(T.isSpotLight){const b=i.spot[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),v++}else if(T.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),r.identity(),a.copy(T.matrixWorld),a.premultiply(p),r.extractRotation(a),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(T.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Qf(n){const e=new jS(n),t=[],i=[],s=[];function a(h){d.camera=h,t.length=0,i.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function e2(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Qf(n),e.set(s,[o])):a>=r.length?(o=new Qf(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],s2=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],jf=new Yt,pr=new C,Zc=new C;function a2(n,e,t){let i=new Ir;const s=new Fe,a=new Fe,r=new Zt,o=new cv,l=new dv,c={},d=t.maxTextureSize,h={[$s]:Yn,[Yn]:$s,[Nn]:Nn},u=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new un;v.setAttribute("position",new rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new N(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let p=this.type;this.render=function(_,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Dm&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ka),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const I=p!==this.type;I&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=_.length;V<X;V++){const te=_[V],W=te.shadow;if(W===void 0){Qe("WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const re=W.getFrameExtents();s.multiply(re),a.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/re.x),s.x=a.x*re.x,W.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/re.y),s.y=a.y*re.y,W.mapSize.y=a.y));const B=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=B,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===vr){if(te.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ti(s.x,s.y,{format:Js,type:Gi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),W.map.texture.name=te.name+".shadowMap",W.map.depthTexture=new Ba(s.x,s.y,yi),W.map.depthTexture.name=te.name+".shadowMapDepth",W.map.depthTexture.format=ls,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=st,W.map.depthTexture.magFilter=st}else te.isPointLight?(W.map=new Rh(s.x),W.map.depthTexture=new Bp(s.x,Bi)):(W.map=new Ti(s.x,s.y),W.map.depthTexture=new Ba(s.x,s.y,Bi)),W.map.depthTexture.name=te.name+".shadowMap",W.map.depthTexture.format=ls,this.type===qo?(W.map.depthTexture.compareFunction=B?kp:Cp,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=st,W.map.depthTexture.magFilter=st);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);const se=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();te.isPointLight!==!0&&W.updateMatrices(te,S);const ae=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Te=0;Te<se;Te++){const Pe=W.getCamera(Te);if(te.isPointLight){const Q=W.camera,ge=W.matrix,ye=te.distance||Q.far;ye!==Q.far&&(Q.far=ye,Q.updateProjectionMatrix()),pr.setFromMatrixPosition(te.matrixWorld),Q.position.copy(pr),Zc.copy(Q.position),Zc.add(i2[Te]),Q.up.copy(s2[Te]),Q.lookAt(Zc),Q.updateMatrixWorld(),ge.makeTranslation(-pr.x,-pr.y,-pr.z),jf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(jf,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(W.map),n.clear());const Q=W.getViewport(Te);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),O.viewport(r)}i=W.getFrustum(Te),T(g,S,Pe,te,ae,this.type)}W.isPointLightShadow!==!0&&this.type===vr&&y(W,S),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,U)};function y(_,g){const S=e.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ti(s.x,s.y,{format:Js,type:Gi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,S,u,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,S,f,x,null)}function A(_,g,S,L){let R=null;const U=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const O=R.uuid,I=g.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let X=V[I];X===void 0&&(X=R.clone(),V[I]=X,g.addEventListener("dispose",b)),R=X}if(R.visible=g.visible,R.wireframe=g.wireframe,L===vr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:h[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=n.properties.get(R);O.light=S}return R}function T(_,g,S,L,R,U){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===vr)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);const V=e.update(_),X=_.material;if(Array.isArray(X)){const te=V.groups;for(let W=0,re=te.length;W<re;W++){const B=te[W],se=X[B.materialIndex];if(se&&se.visible){const ae=A(_,se,L,U);_.onBeforeShadow(n,_,g,S,V,ae,B),n.renderBufferDirect(S,null,V,ae,_,B),_.onAfterShadow(n,_,g,S,V,ae,B)}}}else if(X.visible){const te=A(_,X,L,U);_.onBeforeShadow(n,_,g,S,V,te,null),n.renderBufferDirect(S,null,V,te,_,null),_.onAfterShadow(n,_,g,S,V,te,null)}}const I=_.children;for(let V=0,X=I.length;V<X;V++)T(I[V],g,S,L,R,U)}function b(_){_.target.removeEventListener("dispose",b);for(const S in c){const L=c[S],R=_.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function r2(n,e){function t(){let P=!1;const J=new Zt;let ce=null;const he=new Zt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!P&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){P=Se},setClear:function(Se,xe,qe,de,et){et===!0&&(Se*=de,xe*=de,qe*=de),J.set(Se,xe,qe,de),he.equals(J)===!1&&(n.clearColor(Se,xe,qe,de),he.copy(J))},reset:function(){P=!1,ce=null,he.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,ce=null,he=null,Se=null;return{setReversed:function(xe){if(J!==xe){const qe=e.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),J=xe;const de=Se;Se=null,this.setClear(de)}},getReversed:function(){return J},setTest:function(xe){xe?be(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(xe){ce!==xe&&!P&&(n.depthMask(xe),ce=xe)},setFunc:function(xe){if(J&&(xe=pg[xe]),he!==xe){switch(xe){case nd:n.depthFunc(n.NEVER);break;case id:n.depthFunc(n.ALWAYS);break;case sd:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case ad:n.depthFunc(n.EQUAL);break;case rd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case ld:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=xe}},setLocked:function(xe){P=xe},setClear:function(xe){Se!==xe&&(Se=xe,J&&(xe=1-xe),n.clearDepth(xe))},reset:function(){P=!1,ce=null,he=null,Se=null,J=!1}}}function s(){let P=!1,J=null,ce=null,he=null,Se=null,xe=null,qe=null,de=null,et=null;return{setTest:function(Ne){P||(Ne?be(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!P&&(n.stencilMask(Ne),J=Ne)},setFunc:function(Ne,Me,nt){(ce!==Ne||he!==Me||Se!==nt)&&(n.stencilFunc(Ne,Me,nt),ce=Ne,he=Me,Se=nt)},setOp:function(Ne,Me,nt){(xe!==Ne||qe!==Me||de!==nt)&&(n.stencilOp(Ne,Me,nt),xe=Ne,qe=Me,de=nt)},setLocked:function(Ne){P=Ne},setClear:function(Ne){et!==Ne&&(n.clearStencil(Ne),et=Ne)},reset:function(){P=!1,J=null,ce=null,he=null,Se=null,xe=null,qe=null,de=null,et=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},f=new WeakMap,v=[],x=null,m=!1,p=null,y=null,A=null,T=null,b=null,_=null,g=null,S=new _t(0,0,0),L=0,R=!1,U=null,O=null,I=null,V=null,X=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,re=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=re>=1):B.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=re>=2);let se=null,ae={};const Te=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Q=new Zt().fromArray(Te),ge=new Zt().fromArray(Pe);function ye(P,J,ce,he){const Se=new Uint8Array(4),xe=n.createTexture();n.bindTexture(P,xe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<ce;qe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(J+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return xe}const ze={};ze[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),be(n.DEPTH_TEST),r.setFunc(Cr),Ct(!1),on(Hu),be(n.CULL_FACE),Ve(ka);function be(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Ze(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Wt(P,J){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[P]===J?!1:(n.bindFramebuffer(P,J),u[P]=J,!0)}function Oe(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function gt(P,J){let ce=v,he=!1;if(P){ce=f.get(J),ce===void 0&&(ce=[],f.set(J,ce));const Se=P.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,qe=Se.length;xe<qe;xe++)ce[xe]=n.COLOR_ATTACHMENT0+xe;ce.length=Se.length,he=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,he=!0);he&&n.drawBuffers(ce)}function yt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}const Be={[Ea]:n.FUNC_ADD,[Um]:n.FUNC_SUBTRACT,[Om]:n.FUNC_REVERSE_SUBTRACT};Be[Fm]=n.MIN,Be[Bm]=n.MAX;const Gt={[Gm]:n.ZERO,[zm]:n.ONE,[Hm]:n.SRC_COLOR,[hp]:n.SRC_ALPHA,[Km]:n.SRC_ALPHA_SATURATE,[Xm]:n.DST_COLOR,[Wm]:n.DST_ALPHA,[Vm]:n.ONE_MINUS_SRC_COLOR,[up]:n.ONE_MINUS_SRC_ALPHA,[Ym]:n.ONE_MINUS_DST_COLOR,[qm]:n.ONE_MINUS_DST_ALPHA,[$m]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[Jm]:n.CONSTANT_ALPHA,[Qm]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(P,J,ce,he,Se,xe,qe,de,et,Ne){if(P===ka){m===!0&&(Ze(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),P!==Nm){if(P!==p||Ne!==R){if((y!==Ea||b!==Ea)&&(n.blendEquation(n.FUNC_ADD),y=Ea,b=Ea),Ne)switch(P){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rt("WebGLState: Invalid blending: ",P);break}else switch(P){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",P);break}A=null,T=null,_=null,g=null,S.set(0,0,0),L=0,p=P,R=Ne}return}Se=Se||J,xe=xe||ce,qe=qe||he,(J!==y||Se!==b)&&(n.blendEquationSeparate(Be[J],Be[Se]),y=J,b=Se),(ce!==A||he!==T||xe!==_||qe!==g)&&(n.blendFuncSeparate(Gt[ce],Gt[he],Gt[xe],Gt[qe]),A=ce,T=he,_=xe,g=qe),(de.equals(S)===!1||et!==L)&&(n.blendColor(de.r,de.g,de.b,et),S.copy(de),L=et),p=P,R=!1}function jt(P,J){P.side===Nn?Ze(n.CULL_FACE):be(n.CULL_FACE);let ce=P.side===Yn;J&&(ce=!ce),Ct(ce),P.blending===yr&&P.transparent===!1?Ve(ka):Ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const he=P.stencilWrite;o.setTest(he),he&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function on(P){P!==Lm?(be(n.CULL_FACE),P!==O&&(P===Hu?n.cullFace(n.BACK):P===Pm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),O=P}function Jt(P){P!==I&&(W&&n.lineWidth(P),I=P)}function qt(P,J,ce){P?(be(n.POLYGON_OFFSET_FILL),(V!==J||X!==ce)&&(V=J,X=ce,r.getReversed()&&(J=-J,ce=-ce),n.polygonOffset(J,ce))):Ze(n.POLYGON_OFFSET_FILL)}function yn(P){P?be(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function Tn(P){P===void 0&&(P=n.TEXTURE0+te-1),se!==P&&(n.activeTexture(P),se=P)}function F(P,J,ce){ce===void 0&&(se===null?ce=n.TEXTURE0+te-1:ce=se);let he=ae[ce];he===void 0&&(he={type:void 0,texture:void 0},ae[ce]=he),(he.type!==P||he.texture!==J)&&(se!==ce&&(n.activeTexture(ce),se=ce),n.bindTexture(P,J||ze[P]),he.type=P,he.texture=J)}function En(){const P=ae[se];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function fe(){try{n.texSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Qt(){try{n.texSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function k(){try{n.texStorage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function w(){try{n.texStorage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function z(){try{n.texImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function le(){try{n.texImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function ne(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function pe(P,J){h[P]!==J&&(n.pixelStorei(P,J),h[P]=J)}function ve(P){Q.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function j(P){ge.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ge.copy(P))}function ee(P,J){let ce=c.get(J);ce===void 0&&(ce=new WeakMap,c.set(J,ce));let he=ce.get(P);he===void 0&&(he=n.getUniformBlockIndex(J,P.name),n.uniformBlockBinding(J,he,he),ce.set(P,he))}function me(P,J,ce){const Se=c.get(J).get(P);l[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},se=null,ae={},u={},l={},f=new WeakMap,v=[],x=null,m=!1,p=null,y=null,A=null,T=null,b=null,_=null,g=null,S=new _t(0,0,0),L=0,R=!1,U=null,O=null,I=null,V=null,X=null,Q.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:be,disable:Ze,bindFramebuffer:Wt,getBoundFramebuffer:Oe,drawBuffers:gt,useProgram:yt,setBlending:Ve,setMaterial:jt,setFlipSided:Ct,setCullFace:on,setLineWidth:Jt,setPolygonOffset:qt,setScissorTest:yn,activeTexture:Tn,bindTexture:F,unbindTexture:En,compressedTexImage2D:Nt,compressedTexImage3D:kt,texImage2D:z,texImage3D:le,pixelStorei:pe,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:k,texStorage3D:w,texSubImage2D:fe,texSubImage3D:Qt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ke,scissor:ve,viewport:j,reset:ke}}function o2(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,d=new WeakMap,h=new Set;let u;const f=new WeakMap,v=new Set,x=new FinalizationRegistry(k=>v.delete(k));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,w){return m?new OffscreenCanvas(k,w):Pr("canvas")}function y(k,w,z){let le=1;const ne=Ke(k);if((ne.width>z||ne.height>z)&&(le=z/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const pe=Math.floor(le*ne.width),ve=Math.floor(le*ne.height);u===void 0&&(u=p(pe,ve));const j=w?p(pe,ve):u;return j.width=pe,j.height=ve,j.getContext("2d").drawImage(k,0,0,pe,ve),Qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+ve+")."),j}else return"data"in k&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),k;return k}function A(k){return k.type===yi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function T(k){n.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(k,w,z,le,ne,pe=!1){if(k!==null){if(n[k]!==void 0)return n[k];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ve;le&&(ve=e.get("EXT_texture_norm16"),ve||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),z===n.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),w===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),z===n.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),w===n.RGB&&(z===n.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),z===n.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),w===n.RGBA){const ee=pe?ul:Tt.getTransfer(ne);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=ee===Ot?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),z===n.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function g(k,w){let z;return k?w===null||w===Bi||w===Fa?z=n.DEPTH24_STENCIL8:w===yi?z=n.DEPTH32F_STENCIL8:w===kr&&(z=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===Fa?z=n.DEPTH_COMPONENT24:w===yi?z=n.DEPTH_COMPONENT32F:w===kr&&(z=n.DEPTH_COMPONENT16),z}function S(k,w){return A(k)===!0||k.isFramebufferTexture&&k.minFilter!==st&&k.minFilter!==wn?Math.log2(Math.max(w.width,w.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?w.mipmaps.length:1}function L(k){const w=new WeakRef(k);i.get(k).__ref=w,v.add(w),x.register(k,w,w)}function R(k){const w=i.get(k).__ref;w!==void 0&&(v.delete(w),x.unregister(w))}function U(k){I(k.target)}function O(k){V(k.target)}function I(k){k.removeEventListener("dispose",U),R(k),te(k),k.isVideoTexture&&d.delete(k),k.isHTMLTexture&&h.delete(k)}function V(k){k.removeEventListener("dispose",O),R(k),re(k)}function X(){for(const k of v){const w=k.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):I(w))}v.clear(),h.clear()}function te(k){const w=i.get(k);if(w.__webglInit===void 0)return;const z=k.source,le=f.get(z);if(le){const ne=le[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&W(k),Object.keys(le).length===0&&f.delete(z)}i.remove(k)}function W(k){const w=i.get(k);n.deleteTexture(w.__webglTexture);const z=k.source,le=f.get(z);delete le[w.__cacheKey],r.memory.textures--}function re(k){const w=i.get(k);w.__depthDisposeCallback&&w.__depthDisposeCallback();const z=k.depthTexture;if(z&&z.renderTarget===k&&I(z),k.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let pe=0;pe<w.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const le=k.textures;for(let ne=0,pe=le.length;ne<pe;ne++){const ve=i.get(le[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(le[ne])}i.remove(k)}let B=0;function se(){B=0}function ae(){return B}function Te(k){B=k}function Pe(){const k=B;return k>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,k}function Q(k){const w=[];return w.push(k.wrapS),w.push(k.wrapT),w.push(k.wrapR||0),w.push(k.magFilter),w.push(k.minFilter),w.push(k.anisotropy),w.push(k.internalFormat),w.push(k.format),w.push(k.type),w.push(k.generateMipmaps),w.push(k.mipmapsAutoUpdate),w.push(k.premultiplyAlpha),w.push(k.flipY),w.push(k.unpackAlignment),w.push(k.colorSpace),w.join()}function ge(k,w){const z=i.get(k);if(k.isVideoTexture&&Qt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&z.__version!==k.version){const le=k.image;if(le===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,k,w);return}}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function ye(k,w){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){Ve(z,k,w);return}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function ze(k,w){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){Ve(z,k,w);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function be(k,w){const z=i.get(k);if(k.version>0&&z.__version!==k.version){jt(z,k,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}const Ze={[es]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[cd]:n.MIRRORED_REPEAT},Wt={[st]:n.NEAREST,[vc]:n.NEAREST_MIPMAP_NEAREST,[Xu]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[tg]:n.LINEAR_MIPMAP_NEAREST,[Oa]:n.LINEAR_MIPMAP_LINEAR},Oe={[ag]:n.NEVER,[Lp]:n.ALWAYS,[rg]:n.LESS,[Cp]:n.LEQUAL,[og]:n.EQUAL,[kp]:n.GEQUAL,[lg]:n.GREATER,[cg]:n.NOTEQUAL};function gt(k,w){let z=w.magFilter,le=w.minFilter;if(w.type===yi&&w.format!==ls&&w.format!==ji&&e.has("OES_texture_float_linear")===!1&&((z!==st||le!==st&&le!==vc)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=st,le=le!==st&&le!==wn&&w.mipmaps.length>0?vc:st),n.texParameteri(k,n.TEXTURE_WRAP_S,Ze[w.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Ze[w.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Ze[w.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Wt[z]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Wt[le]),w.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===st||w.minFilter!==Xu&&w.minFilter!==Oa||w.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function yt(k,w){let z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,w.addEventListener("dispose",U),L(w));const le=w.source;let ne=f.get(le);ne===void 0&&(ne={},f.set(le,ne));const pe=Q(w);if(pe!==k.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ne[pe].usedTimes++;const ve=ne[k.__cacheKey];ve!==void 0&&(ne[k.__cacheKey].usedTimes--,ve.usedTimes===0&&W(w)),k.__cacheKey=pe,k.__webglTexture=ne[pe].texture}return z}function Be(k,w,z){return Math.floor(Math.floor(k/z)/w)}function Gt(k,w,z,le){const pe=k.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,z,le,w.data);else{pe.sort((ke,P)=>ke.start-P.start);let ve=0;for(let ke=1;ke<pe.length;ke++){const P=pe[ve],J=pe[ke],ce=P.start+P.count,he=Be(J.start,w.width,4),Se=Be(P.start,w.width,4);J.start<=ce+1&&he===Se&&Be(J.start+J.count-1,w.width,4)===he?P.count=Math.max(P.count,J.start+J.count-P.start):(++ve,pe[ve]=J)}pe.length=ve+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ke=0,P=pe.length;ke<P;ke++){const J=pe[ke],ce=Math.floor(J.start/4),he=Math.ceil(J.count/4),Se=ce%w.width,xe=Math.floor(ce/w.width),qe=he,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(n.TEXTURE_2D,0,Se,xe,qe,de,z,le,w.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ve(k,w,z){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);const ne=yt(k,w),pe=w.source;t.bindTexture(le,k.__webglTexture,n.TEXTURE0+z);const ve=i.get(pe);if(pe.version!==ve.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const de=Tt.getPrimaries(Tt.workingColorSpace),et=w.colorSpace===Rs?null:Tt.getPrimaries(w.colorSpace),Ne=w.colorSpace===Rs||de===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=y(w.image,!1,s.maxTextureSize);ee=Xe(w,ee);const me=a.convert(w.format,w.colorSpace),ke=a.convert(w.type);let P=_(w.internalFormat,me,ke,w.normalized,w.colorSpace,w.isVideoTexture);gt(le,w);let J;const ce=w.mipmaps,he=w.isVideoTexture!==!0,Se=ve.__version===void 0||ne===!0,xe=pe.dataReady,qe=S(w,ee);if(w.isDepthTexture)P=g(w.format===ji,w.type),Se&&(he?t.texStorage2D(n.TEXTURE_2D,1,P,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,P,ee.width,ee.height,0,me,ke,null));else if(w.isDataTexture)if(ce.length>0){he&&Se&&t.texStorage2D(n.TEXTURE_2D,qe,P,ce[0].width,ce[0].height);for(let de=0,et=ce.length;de<et;de++)J=ce[de],he?xe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,me,ke,J.data):t.texImage2D(n.TEXTURE_2D,de,P,J.width,J.height,0,me,ke,J.data);w.generateMipmaps=!1}else he?(Se&&t.texStorage2D(n.TEXTURE_2D,qe,P,ee.width,ee.height),xe&&Gt(w,ee,me,ke)):t.texImage2D(n.TEXTURE_2D,0,P,ee.width,ee.height,0,me,ke,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,P,ce[0].width,ce[0].height,ee.depth);for(let de=0,et=ce.length;de<et;de++)if(J=ce[de],w.format!==Fi)if(me!==null)if(he){if(xe)if(w.layerUpdates.size>0){const Ne=Pf(J.width,J.height,w.format,w.type);for(const Me of w.layerUpdates){const nt=J.data.subarray(Me*Ne/J.data.BYTES_PER_ELEMENT,(Me+1)*Ne/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Me,J.width,J.height,1,me,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,me,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,P,J.width,J.height,ee.depth,0,J.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,J.width,J.height,ee.depth,me,ke,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,P,J.width,J.height,ee.depth,0,me,ke,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&Se&&t.texStorage2D(n.TEXTURE_2D,qe,P,ce[0].width,ce[0].height);for(let de=0,et=ce.length;de<et;de++)J=ce[de],w.format!==Fi?me!==null?he?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(n.TEXTURE_2D,de,P,J.width,J.height,0,J.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?xe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,J.width,J.height,me,ke,J.data):t.texImage2D(n.TEXTURE_2D,de,P,J.width,J.height,0,me,ke,J.data)}else if(w.isDataArrayTexture)if(he){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,P,ee.width,ee.height,ee.depth),xe)if(w.layerUpdates.size>0){const de=Pf(ee.width,ee.height,w.format,w.type);for(const et of w.layerUpdates){const Ne=ee.data.subarray(et*de/ee.data.BYTES_PER_ELEMENT,(et+1)*de/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,me,ke,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,ke,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,ee.width,ee.height,ee.depth,0,me,ke,ee.data);else if(w.isData3DTexture)he?(Se&&t.texStorage3D(n.TEXTURE_3D,qe,P,ee.width,ee.height,ee.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,ke,ee.data)):t.texImage3D(n.TEXTURE_3D,0,P,ee.width,ee.height,ee.depth,0,me,ke,ee.data);else if(w.isFramebufferTexture){if(Se)if(he)t.texStorage2D(n.TEXTURE_2D,qe,P,ee.width,ee.height);else{let de=ee.width,et=ee.height;for(let Ne=0;Ne<qe;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,P,de,et,0,me,ke,null),de>>=1,et>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==de){de.appendChild(ee),h.add(w),de.onpaint=nt=>{const Kt=nt.changedElements;for(const Cn of h)Kt.includes(Cn.image)&&(Cn.needsUpdate=!0)},de.requestPaint();return}let et;try{et=de.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;de.requestPaint();return}const Ne=Math.ceil(et.width),Me=Math.ceil(et.height);if(Ne===0||Me===0)return;(Se||k.__width!==Ne||k.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),k.__width=Ne,k.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ne,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(he&&Se){const de=Ke(ce[0]);t.texStorage2D(n.TEXTURE_2D,qe,P,de.width,de.height)}for(let de=0,et=ce.length;de<et;de++)J=ce[de],he?xe&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,me,ke,J):t.texImage2D(n.TEXTURE_2D,de,P,me,ke,J);w.generateMipmaps=!1}else if(he){if(Se){const de=Ke(ee);t.texStorage2D(n.TEXTURE_2D,qe,P,de.width,de.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,ke,ee)}else t.texImage2D(n.TEXTURE_2D,0,P,me,ke,ee);A(w)&&w.mipmapsAutoUpdate===!0&&T(le),ve.__version=pe.version,w.onUpdate&&w.onUpdate(w)}k.__version=w.version}function jt(k,w,z){if(w.image.length!==6)return;const le=yt(k,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+z);const pe=i.get(ne);if(ne.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+z);const ve=Tt.getPrimaries(Tt.workingColorSpace),j=w.colorSpace===Rs?null:Tt.getPrimaries(w.colorSpace),ee=w.colorSpace===Rs||ve===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,ke=w.image[0]&&w.image[0].isDataTexture,P=[];for(let Me=0;Me<6;Me++)!me&&!ke?P[Me]=y(w.image[Me],!0,s.maxCubemapSize):P[Me]=ke?w.image[Me].image:w.image[Me],P[Me]=Xe(w,P[Me]);const J=P[0],ce=a.convert(w.format,w.colorSpace),he=a.convert(w.type);let Se=_(w.internalFormat,ce,he,w.normalized,w.colorSpace);const xe=w.isVideoTexture!==!0,qe=pe.__version===void 0||le===!0,de=ne.dataReady;let et=S(w,J);gt(n.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if(Se=g(w.format===ji,w.type),qe)if(xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,J.width,J.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,J.width,J.height,0,ce,he,null)}else if(me){xe&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Se,J.width,J.height);for(let Me=0;Me<6;Me++){Ne=P[Me].mipmaps;for(let nt=0;nt<Ne.length;nt++){const Kt=Ne[nt];w.format!==Fi?ce!==null?xe?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,Kt.width,Kt.height,ce,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,Se,Kt.width,Kt.height,0,Kt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,0,0,Kt.width,Kt.height,ce,he,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt,Se,Kt.width,Kt.height,0,ce,he,Kt.data)}}}else{if(Ne=w.mipmaps,xe&&qe){Ne.length>0&&et++;const Me=Ke(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Se,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ke){xe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,P[Me].width,P[Me].height,ce,he,P[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,P[Me].width,P[Me].height,0,ce,he,P[Me].data);for(let nt=0;nt<Ne.length;nt++){const Cn=Ne[nt].image[Me].image;xe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,Cn.width,Cn.height,ce,he,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,Se,Cn.width,Cn.height,0,ce,he,Cn.data)}}else{xe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ce,he,P[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,ce,he,P[Me]);for(let nt=0;nt<Ne.length;nt++){const Kt=Ne[nt];xe?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,0,0,ce,he,Kt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,nt+1,Se,ce,he,Kt.image[Me])}}}A(w)&&w.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}k.__version=w.version}function Ct(k,w,z,le,ne,pe){const ve=a.convert(z.format,z.colorSpace),j=a.convert(z.type),ee=_(z.internalFormat,ve,j,z.normalized,z.colorSpace),me=i.get(w),ke=i.get(z);if(ke.__renderTarget=w,!me.__hasExternalTextures){const P=Math.max(1,w.width>>pe),J=Math.max(1,w.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,ee,P,J,w.depth,0,ve,j,null):t.texImage2D(ne,pe,ee,P,J,0,ve,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ne,ke.__webglTexture,0,kt(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ne,ke.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function on(k,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),w.depthBuffer){const le=w.depthTexture,ne=le&&le.isDepthTexture?le.type:null,pe=g(w.stencilBuffer,ne),ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),pe,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,k)}else{const le=w.textures;for(let ne=0;ne<le.length;ne++){const pe=le[ne],ve=a.convert(pe.format,pe.colorSpace),j=a.convert(pe.type),ee=_(pe.internalFormat,ve,j,pe.normalized,pe.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(w),ee,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(k,w,z){const le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(w.depthTexture);ne.__renderTarget=w;const pe=le?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),le?be(w.depthTexture,0):ge(w.depthTexture,0);const ve=ne.__webglTexture,j=kt(w),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,me=w.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ls)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else if(w.depthTexture.format===ji)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(k){const w=i.get(k),z=k.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==k.depthTexture){const le=k.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){const ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=le}if(k.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let le=0;le<6;le++)Jt(w.__webglFramebuffer[le],k,le);else k.texture.mipmaps.length>0?Jt(w.__webglFramebuffer[0],k,0):Jt(w.__webglFramebuffer,k,0);else if(z){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),on(w.__webglDepthbuffer[le],k,!1);else{const ne=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),on(w.__webglDepthbuffer,k,!1);else{const ne=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(k,w,z){const le=i.get(k);w!==void 0&&Ct(le.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&qt(k)}function Tn(k){const w=k.texture,z=i.get(k),le=i.get(w);k.addEventListener("dispose",O),L(k);const ne=k.textures,pe=k.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,r.memory.textures++),pe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let ee=0;ee<w.mipmaps.length;ee++)z.__webglFramebuffer[j][ee]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ve)for(let j=0,ee=ne.length;j<ee;j++){const me=i.get(ne[j]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&fe(k)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);const me=a.convert(ee.format,ee.colorSpace),ke=a.convert(ee.type),P=_(ee.internalFormat,me,ke,ee.normalized,ee.colorSpace,k.isXRRenderTarget===!0),J=kt(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,P,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),on(z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),gt(n.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Ct(z.__webglFramebuffer[j][ee],k,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Ct(z.__webglFramebuffer[j],k,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(w)?T(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,ee=ne.length;j<ee;j++){const me=ne[j],ke=i.get(me);let P=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(P=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,ke.__webglTexture),gt(P,me),Ct(z.__webglFramebuffer,k,me,n.COLOR_ATTACHMENT0+j,P,0),A(me)&&T(P)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(j=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),gt(j,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)Ct(z.__webglFramebuffer[ee],k,w,n.COLOR_ATTACHMENT0,j,ee);else Ct(z.__webglFramebuffer,k,w,n.COLOR_ATTACHMENT0,j,0);A(w)?T(j):w.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&qt(k)}function F(k){const w=k.textures;for(let z=0,le=w.length;z<le;z++){const ne=w[z];if(A(ne)&&ne.mipmapsAutoUpdate===!0){const pe=b(k),ve=i.get(ne).__webglTexture;t.bindTexture(pe,ve),T(pe),t.unbindTexture()}}}const En=[];function Nt(k){if(k.samples>0){if(fe(k)===!1){const w=k.textures,z=k.width,le=k.height;let ne=n.COLOR_BUFFER_BIT;const pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(k),j=w.length>1;if(j)for(let me=0;me<w.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<w.length;me++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const ke=i.get(w[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,z,le,0,0,z,le,ne,n.NEAREST),l===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+me),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&En.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<w.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const ke=i.get(w[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const w=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function kt(k){return Math.min(s.maxSamples,k.samples)}function fe(k){const w=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qt(k){const w=r.render.frame;d.get(k)!==w&&(d.set(k,w),k.update())}function Xe(k,w){const z=k.colorSpace,le=k.format,ne=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||z!==hl&&z!==Rs&&(Tt.getTransfer(z)===Ot?(le!==Fi||ne!==ei)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",z)),w}function Ke(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=se,this.getTextureUnits=ae,this.setTextureUnits=Te,this.setTexture2D=ge,this.setTexture2DArray=ye,this.setTexture3D=ze,this.setTextureCube=be,this.rebindTextures=yn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=fe,this.dispose=X}function l2(n,e){function t(i,s=Rs){let a;const r=Tt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bp)return n.BYTE;if(i===Mp)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===dh)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Gi)return n.HALF_FLOAT;if(i===Ep)return n.ALPHA;if(i===Ap)return n.RGB;if(i===Fi)return n.RGBA;if(i===ls)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Rp)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Js)return n.RG;if(i===ph)return n.RG_INTEGER;if(i===mh)return n.RGBA_INTEGER;if(i===Ko||i===$o||i===Zo||i===Jo)if(r===Ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ko)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ko)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===hd||i===ud||i===fd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===dd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd||i===vd||i===xd||i===cl||i===_d)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===pd||i===md)return r===Ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===gd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===vd)return a.COMPRESSED_R11_EAC;if(i===xd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===cl)return a.COMPRESSED_RG11_EAC;if(i===_d)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sd||i===yd||i===bd||i===Md||i===wd||i===Td||i===Ed||i===Ad||i===Rd||i===Cd||i===kd||i===Ld||i===Pd||i===Id)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Sd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Md)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Td)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ed)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ad)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ld)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pd)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Id)return r===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dd||i===Nd||i===Ud)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Dd)return r===Ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ud)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===Fd||i===dl||i===Bd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Od)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Fd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const c2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d2=`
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

}`;class h2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Gp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ds({vertexShader:c2,fragmentShader:d2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new N(new Et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u2 extends js{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,v=null;const x=typeof XRWebGLBinding<"u",m=new h2,p={},y=t.getContextAttributes();let A=null,T=null;const b=[],_=[],g=new Fe;let S=null,L=null;const R=new jn;R.viewport=new Zt;const U=new jn;U.viewport=new Zt;const O=[R,U],I=new xv;let V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=b[Q];return ge===void 0&&(ge=new Rc,b[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=b[Q];return ge===void 0&&(ge=new Rc,b[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=b[Q];return ge===void 0&&(ge=new Rc,b[Q]=ge),ge.getHandSpace()};function te(Q){const ge=_.indexOf(Q.inputSource);if(ge===-1)return;const ye=b[ge];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,c||r),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<b.length;Q++){const ge=_[Q];ge!==null&&(_[Q]=null,b[Q].disconnect(ge))}V=null,X=null,m.reset();for(const Q in p)delete p[Q];if(e.setRenderTarget(A),f=null,u=null,h=null,s=null,T=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",W),s.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ze=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?ji:ls,ze=y.stencil?Fa:Bi);const Ze={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(Ze),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Ti(u.textureWidth,u.textureHeight,{format:Fi,type:ei,depthTexture:new Ba(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Fi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Q){for(let ge=0;ge<Q.removed.length;ge++){const ye=Q.removed[ge],ze=_.indexOf(ye);ze>=0&&(_[ze]=null,b[ze].disconnect(ye))}for(let ge=0;ge<Q.added.length;ge++){const ye=Q.added[ge];let ze=_.indexOf(ye);if(ze===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=_.length){_.push(ye),ze=Ze;break}else if(_[Ze]===null){_[Ze]=ye,ze=Ze;break}if(ze===-1)break}const be=b[ze];be&&be.connect(ye)}}function B(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,ye=Q.far;m.texture!==null&&(m.depthNear>0&&(ge=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),I.near=U.near=R.near=ge,I.far=U.far=R.far=ye,(V!==I.near||X!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,X=I.far),I.layers.mask=Q.layers.mask|6,R.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;const ze=Q.parent,be=I.cameras;B(I,ze);for(let Ze=0;Ze<be.length;Ze++)B(be[Ze],ze);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),se(Q,I,ze)};function se(Q,ge,ye){ye===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=fl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Q){return p[Q]};let ae=null;function Te(Q,ge){if(d=ge.getViewerPose(c||r),v=ge,d!==null){const ye=d.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let ze=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,ze=!0);for(let Oe=0;Oe<ye.length;Oe++){const gt=ye[Oe];let yt=null;if(f!==null)yt=f.getViewport(gt);else{const Gt=h.getViewSubImage(u,gt);yt=Gt.viewport,Oe===0&&(e.setRenderTargetTextures(T,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(T))}let Be=O[Oe];Be===void 0&&(Be=new jn,Be.layers.enable(Oe),Be.viewport=new Zt,O[Oe]=Be),Be.matrix.fromArray(gt.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(gt.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(yt.x,yt.y,yt.width,yt.height),Oe===0&&(I.matrix.copy(Be.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ze===!0&&I.cameras.push(Be)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Oe=h.getDepthInformation(ye[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Oe=0;Oe<ye.length;Oe++){const gt=ye[Oe].camera;if(gt){let yt=p[gt];yt||(yt=new Gp,p[gt]=yt);const Be=h.getCameraImage(gt);yt.sourceTexture=Be}}}}for(let ye=0;ye<b.length;ye++){const ze=_[ye],be=b[ye];ze!==null&&be!==void 0&&be.update(ze,ge,c||r)}ae&&ae(Q,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),v=null}const Pe=new Yp;Pe.setAnimationLoop(Te),this.setAnimationLoop=function(Q){ae=Q},this.dispose=function(){}}}const f2=new Yt,s0=new at;s0.set(-1,0,0,0,1,0,0,0,1);function p2(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,A,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(a(m,p),v(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,A):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),A=y.envMap,T=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(s0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m2(n,e,t,i){let s={},a={};function r(y,A){const T=A.program;i.uniformBlockBinding(y,T,s[y.id])}function o(y,A){let T=s[y.id];T===void 0&&(v(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",m));const b=A.program;i.updateUBOMapping(y,b);const _=e.render.frame;a[y.id]!==_&&(c(y),a[y.id]=_)}function l(y){const A=n.createBuffer(),T=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){const A=s[y.id],T=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,g=T.length;_<g;_++){const S=T[_];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)d(S[L],_,L,b);else d(S,_,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,A,T,b){if(u(y,A,T,b)===!0){const _=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){const R=g[L],U=x(R,!0);h(R,y.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,y.__data)}}function h(y,A,T){typeof y=="number"||typeof y=="boolean"?A[T]=y:y.isMatrix3?(A[T]=y.elements[0],A[T+1]=y.elements[1],A[T+2]=y.elements[2],A[T+3]=0,A[T+4]=y.elements[3],A[T+5]=y.elements[4],A[T+6]=y.elements[5],A[T+7]=0,A[T+8]=y.elements[6],A[T+9]=y.elements[7],A[T+10]=y.elements[8],A[T+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-T),T):y.toArray(A,T)}function u(y,A,T,b){const _=y.value,g=A+"_"+T;if(Array.isArray(_)){b[g]===void 0&&(b[g]=[]);const S=b[g];let L=!1;for(let R=0;R<_.length;R++)f(_[R],S,R)===!0&&(L=!0);return L}return f(_,b,g)}function f(y,A,T){if(A[T]===void 0)return typeof y=="number"||typeof y=="boolean"?A[T]=y:ArrayBuffer.isView(y)?A[T]=y.slice():A[T]=y.clone(),!0;{const b=A[T];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return A[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function v(y){const A=y.uniforms;let T=0;const b=16;for(let g=0,S=A.length;g<S;g++){const L=Array.isArray(A[g])?A[g]:[A[g]];for(let R=0,U=L.length;R<U;R++){const O=L[R],I=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(A[g])||Array.isArray(O.value);let X=T;for(let W=0,re=I.length;W<re;W++){const B=I[W],se=x(B,V),ae=T%b,Te=ae%se.boundary,Pe=ae+Te;T+=Te,Pe!==0&&b-Pe<se.storage&&(T+=b-Pe),W===0&&(X=T),T+=se.storage}const te=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new te((T-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}const _=T%b;return _>0&&(T+=b-_),y.__size=T,y.__cache={},this}function x(y,A){const T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){const A=y.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete a[A.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:o,dispose:p}}const g2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function v2(){return Di===null&&(Di=new Bg(g2,16,16,Js,Gi),Di.name="DFG_LUT",Di.minFilter=wn,Di.magFilter=wn,Di.wrapS=Mi,Di.wrapT=Mi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class x2{constructor(e={}){const{canvas:t=ug(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;const x=f,m=new Set([mh,ph,fh]),p=new Set([ei,Bi,kr,Fa,hh,uh]),y=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,_=null;const g=[],S=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let U=!1,O=null,I=null,V=null,X=null;this._outputColorSpace=Je;let te=0,W=0,re=null,B=-1,se=null;const ae=new Zt,Te=new Zt;let Pe=null;const Q=new _t(0);let ge=0,ye=t.width,ze=t.height,be=1,Ze=null,Wt=null;const Oe=new Zt(0,0,ye,ze),gt=new Zt(0,0,ye,ze);let yt=!1;const Be=new Ir,Gt=new yh;let Ve=!1,jt=!1;const Ct=new Yt,on=new C,Jt=new Zt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yn=!1;function Tn(){return re===null?be:1}let F=i;function En(M,D){return t.getContext(M,D)}let Nt,kt,fe,Qt,Xe,Ke,k,w,z,le,ne,pe,ve,j,ee,me,ke,P,J,ce,he,Se,xe;try{const M={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ch}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Me,!1),F===null){const D="webgl2";if(F=En(D,M),F===null)throw En(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(M){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Rt("WebGLRenderer: "+M.message),M}function qe(){Nt=new y_(F),Nt.init(),he=new l2(F,Nt),kt=new d_(F,Nt,e,he),fe=new r2(F,Nt),kt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),I=F.createFramebuffer(),V=F.createFramebuffer(),X=F.createFramebuffer(),Qt=new w_(F),Xe=new XS,Ke=new o2(F,Nt,fe,Xe,kt,he,Qt),k=new S_(R),w=new bv(F),Se=new l_(F,w),z=new b_(F,w,Qt,Se),le=new E_(F,z,w,Se,Qt),P=new T_(F,kt,Ke),ee=new h_(Xe),ne=new qS(R,k,Nt,kt,Se,ee),pe=new p2(R,Xe),ve=new KS,j=new e2(Nt),ke=new o_(R,k,fe,le,v,l),me=new a2(R,le,kt),xe=new m2(F,Qt,kt,fe),J=new c_(F,Nt,Qt),ce=new M_(F,Nt,Qt),Qt.programs=ne.programs,R.capabilities=kt,R.extensions=Nt,R.properties=Xe,R.renderLists=ve,R.shadowMap=me,R.state=fe,R.info=Qt}x!==ei&&(L=new R_(x,t.width,t.height,o,s,a));const de=new u2(R,F);this.xr=de,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const M=Nt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Nt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(M){M===void 0||M===be||(be=M,this.setSize(ye,ze,!1))},this.getSize=function(M){return M.set(ye,ze)},this.setSize=function(M,D,K=!0){if(de.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=M,ze=D,t.width=Math.floor(M*be),t.height=Math.floor(D*be),K===!0&&(t.style.width=M+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(ye*be,ze*be).floor()},this.setDrawingBufferSize=function(M,D,K){ye=M,ze=D,be=K,t.width=Math.floor(M*K),t.height=Math.floor(D*K),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===ei){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ae)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,D,K,G){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,D,K,G),fe.viewport(ae.copy(Oe).multiplyScalar(Tn()).round())},this.getScissor=function(M){return M.copy(gt)},this.setScissor=function(M,D,K,G){M.isVector4?gt.set(M.x,M.y,M.z,M.w):gt.set(M,D,K,G),fe.scissor(Te.copy(gt).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(M){fe.setScissorTest(yt=M)},this.setOpaqueSort=function(M){Ze=M},this.setTransparentSort=function(M){Wt=M},this.getClearColor=function(M){return M.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,K=!0){let G=0;if(M){let q=!1;if(re!==null){const ue=re.texture.format;q=m.has(ue)}if(q){const ue=re.texture.type,Le=p.has(ue),_e=ke.getClearColor(),Ee=ke.getClearAlpha(),He=_e.r,Ge=_e.g,ut=_e.b;Le?(y[0]=He,y[1]=Ge,y[2]=ut,y[3]=Ee,F.clearBufferuiv(F.COLOR,0,y)):(A[0]=He,A[1]=Ge,A[2]=ut,A[3]=Ee,F.clearBufferiv(F.COLOR,0,A))}else G|=F.COLOR_BUFFER_BIT}D&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),L!==null&&L.dispose(),ke.dispose(),ve.dispose(),j.dispose(),Ke.dispose(),Xe.dispose(),k.dispose(),le.dispose(),z.dispose(),Se.dispose(),xe.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",us),de.removeEventListener("sessionend",bn),ht.stop()};function et(M){M.preventDefault(),$u("WebGLRenderer: Context Lost."),U=!0}function Ne(){$u("WebGLRenderer: Context Restored."),U=!1;const M=Qt.autoReset,D=me.enabled,K=me.autoUpdate,G=me.needsUpdate,q=me.type;qe(),Qt.autoReset=M,me.enabled=D,me.autoUpdate=K,me.needsUpdate=G,me.type=q}function Me(M){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function nt(M){const D=M.target;D.removeEventListener("dispose",nt),Kt(D)}function Kt(M){Cn(M),Xe.remove(M)}function Cn(M){const D=Xe.get(M).programs;D!==void 0&&(D.forEach(function(K){ne.releaseProgram(K)}),(M.isShaderMaterial||M.isNodeMaterial)&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,K,G,q,ue){D===null&&(D=qt);const Le=q.isMesh&&q.matrixWorld.determinantAffine()<0,_e=Fs(M,D,K,G,q);fe.setMaterial(G,Le);let Ee=K.index,He=1;if(G.wireframe===!0){if(Ee=z.getWireframeAttribute(K),Ee===void 0)return;He=2}const Ge=K.drawRange,ut=K.attributes.position;let Ue=Ge.start*He,ot=(Ge.start+Ge.count)*He;ue!==null&&(Ue=Math.max(Ue,ue.start*He),ot=Math.min(ot,(ue.start+ue.count)*He)),Ee!==null?(Ue=Math.max(Ue,0),ot=Math.min(ot,Ee.count)):ut!=null&&(Ue=Math.max(Ue,0),ot=Math.min(ot,ut.count));const It=ot-Ue;if(It<0||It===1/0)return;Se.setup(q,G,_e,K,Ee);let Ft,At=J;if(Ee!==null&&(Ft=w.get(Ee),At=ce,At.setIndex(Ft)),q.isMesh)G.wireframe===!0?(fe.setLineWidth(G.wireframeLinewidth*Tn()),At.setMode(F.LINES)):At.setMode(F.TRIANGLES);else if(q.isLine){let ft=G.linewidth;ft===void 0&&(ft=1),fe.setLineWidth(ft*Tn()),q.isLineSegments?At.setMode(F.LINES):q.isLineLoop?At.setMode(F.LINE_LOOP):At.setMode(F.LINE_STRIP)}else q.isPoints?At.setMode(F.POINTS):q.isSprite&&At.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ft=q._multiDrawStarts,Ie=q._multiDrawCounts,fn=q._multiDrawCount,ct=Ee?w.get(Ee).bytesPerElement:1,qi=Xe.get(G).currentProgram.getUniforms();for(let pn=0;pn<fn;pn++)qi.setValue(F,"_gl_DrawID",pn),At.render(ft[pn]/ct,Ie[pn])}else if(q.isInstancedMesh)At.renderInstances(Ue,It,q.count);else if(K.isInstancedBufferGeometry){const ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,ft);At.renderInstances(Ue,It,Ie)}else At.render(Ue,It)};function Wi(M,D,K,G){O!==null&&M.isNodeMaterial&&O.setObject(G,M),Ve===!0&&ee.setState(M,K,!1),M.transparent===!0&&M.side===Nn&&M.forceSinglePass===!1?(M.side=Yn,M.needsUpdate=!0,si(M,D,G),M.side=$s,M.needsUpdate=!0,si(M,D,G),M.side=Nn):si(M,D,G)}this.compile=function(M,D,K=null){K===null&&(K=M),O!==null&&O.renderStart(M,D,K),_=j.get(K),_.init(D),S.push(_),K.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),M!==K&&M.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),O!==null&&O.updateLights(_.state.lightsArray),jt=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,jt),Ve===!0&&ee.setGlobalState(this.clippingPlanes,D),O!==null&&me.render(_.state.shadowsArray,K,D);const G=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ue=q.material;if(ue)if(Array.isArray(ue))for(let Le=0;Le<ue.length;Le++){const _e=ue[Le];Wi(_e,K,D,q),G.add(_e)}else Wi(ue,K,D,q),G.add(ue)}),_=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(M,D,K=null){const G=this.compile(M,D,K);return new Promise(q=>{function ue(){if(G.forEach(function(Le){const Ee=Xe.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&G.delete(Le)}),G.size===0){q(M);return}setTimeout(ue,10)}Nt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ki=null;function Os(M){ki&&ki(M)}function us(){ht.stop()}function bn(){ht.start()}const ht=new Yp;ht.setAnimationLoop(Os),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(M){ki=M,de.setAnimationLoop(M),M===null?ht.stop():ht.start()},de.addEventListener("sessionstart",us),de.addEventListener("sessionend",bn),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(M,D);const K=de.enabled===!0&&de.isPresenting===!0,G=L!==null&&(re===null||K)&&L.begin(R,re);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(D),D=de.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,D,re),_=j.get(M,S.length),_.init(D),_.state.textureUnits=Ke.getTextureUnits(),S.push(_),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Gt.setFromArrayCamera(D):Be.setFromProjectionMatrix(Ct,wi,D.reversedDepth),jt=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,jt),b=ve.get(M,g.length),b.init(),g.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&lt(Le,D,-1/0,R.sortObjects)}lt(M,D,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(_.state.lightsArray),R.sortObjects===!0&&b.sort(Ze,Wt),yn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,yn&&ke.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ee.beginShadows();const q=_.state.shadowsArray;if(me.render(q,M,D),Ve===!0&&ee.endShadows(),(G&&L.hasRenderPass())===!1){const Le=b.opaque,_e=b.transmissive;if(_.setupLights(),D.isArrayCamera){const Ee=D.cameras;if(_e.length>0)for(let He=0,Ge=Ee.length;He<Ge;He++){const ut=Ee[He];fs(Le,_e,M,ut)}yn&&ke.render(M);for(let He=0,Ge=Ee.length;He<Ge;He++){const ut=Ee[He];hi(b,M,ut,ut.viewport)}}else _e.length>0&&fs(Le,_e,M,D),yn&&ke.render(M),hi(b,M,D)}re!==null&&W===0&&(Ke.updateMultisampleRenderTarget(re),Ke.updateRenderTargetMipmap(re)),G&&L.end(R),M.isScene===!0&&M.onAfterRender(R,M,D),Se.resetDefaultState(),B=-1,se=null,S.pop(),S.length>0?(_=S[S.length-1],Ke.setTextureUnits(_.state.textureUnits),Ve===!0&&ee.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,O!==null&&O.renderEnd()};function lt(M,D,K,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)_.pushLight(M),M.castShadow&&_.pushShadow(M);else if(M.isSprite){const Le=D.isArrayCamera?Gt:Be;if(!M.frustumCulled||M.intersectsFrustum(Le)){G&&Jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);const _e=le.update(M),Ee=M.material;Ee.visible&&b.push(M,_e,Ee,K,Jt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){const Le=D.isArrayCamera?Gt:Be;if(!M.frustumCulled||M.intersectsFrustum(Le)){const _e=le.update(M),Ee=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Jt.copy(M.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Jt.copy(_e.boundingSphere.center)),Jt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ee)){const He=_e.groups;for(let Ge=0,ut=He.length;Ge<ut;Ge++){const Ue=He[Ge],ot=Ee[Ue.materialIndex];ot&&ot.visible&&b.push(M,_e,ot,K,Jt.z,Ue,D)}}else Ee.visible&&b.push(M,_e,Ee,K,Jt.z,null,D)}}}const ue=M.children;for(let Le=0,_e=ue.length;Le<_e;Le++)lt(ue[Le],D,K,G)}function hi(M,D,K,G){const{opaque:q,transmissive:ue,transparent:Le}=M;_.setupLightsView(K),Ve===!0&&ee.setGlobalState(R.clippingPlanes,K),G&&fe.viewport(ae.copy(G)),q.length>0&&ni(q,D,K),ue.length>0&&ni(ue,D,K),Le.length>0&&ni(Le,D,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function fs(M,D,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[G.id]===void 0){const Ue=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[G.id]=new Ti(1,1,{generateMipmaps:!0,type:Ue?Gi:ei,minFilter:Oa,samples:Math.max(4,kt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}const ue=_.state.transmissionRenderTarget[G.id],Le=G.viewport||ae;ue.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const _e=R.getRenderTarget(),Ee=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(Q),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),yn&&ke.render(K);const Ge=R.toneMapping;R.toneMapping=ss;const ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),Ve===!0&&ee.setGlobalState(R.clippingPlanes,G),ni(M,K,G),Ke.updateMultisampleRenderTarget(ue),Ke.updateRenderTargetMipmap(ue),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ot=0,It=D.length;ot<It;ot++){const Ft=D[ot],{object:At,geometry:ft,material:Ie,group:fn}=Ft;if(Ie.side===Nn&&At.layers.test(G.layers)){const ct=Ie.side;Ie.side=Yn,Ie.needsUpdate=!0,ii(At,K,G,ft,Ie,fn),Ie.side=ct,Ie.needsUpdate=!0,Ue=!0}}Ue===!0&&(Ke.updateMultisampleRenderTarget(ue),Ke.updateRenderTargetMipmap(ue))}R.setRenderTarget(_e,Ee,He),R.setClearColor(Q,ge),ut!==void 0&&(G.viewport=ut),R.toneMapping=Ge}function ni(M,D,K){const G=D.isScene===!0?D.overrideMaterial:null;for(let q=0,ue=M.length;q<ue;q++){const Le=M[q],{object:_e,geometry:Ee,group:He}=Le;let Ge=Le.material;Ge.allowOverride===!0&&G!==null&&(Ge=G),_e.layers.test(K.layers)&&ii(_e,D,K,Ee,Ge,He)}}function ii(M,D,K,G,q,ue){O!==null&&q.isNodeMaterial&&O.setObject(M,q),M.onBeforeRender(R,D,K,G,q,ue),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(R,D,K,G,M,ue),q.transparent===!0&&q.side===Nn&&q.forceSinglePass===!1?(q.side=Yn,q.needsUpdate=!0,R.renderBufferDirect(K,D,G,q,M,ue),q.side=$s,q.needsUpdate=!0,R.renderBufferDirect(K,D,G,q,M,ue),q.side=Nn):R.renderBufferDirect(K,D,G,q,M,ue),M.onAfterRender(R,D,K,G,q,ue)}function Xt(M){let D=0;for(const K of M)K.texture!==null&&D++;return D}function si(M,D,K){D.isScene!==!0&&(D=qt);const G=Xe.get(M),q=_.state.lights,ue=_.state.shadowsArray,Le=q.state.version,_e=ne.getParameters(M,q.state,ue,D,K,_.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(_e);let He=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;const Ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=k.get(M.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,He===void 0&&(M.addEventListener("dispose",nt),He=new Map,G.programs=He,G.programVariants=new Map);let ut=He.get(Ee);if(ut!==void 0){if(G.currentProgram===ut&&G.lightsStateVersion===Le)return kn(M,_e),ut}else _e.uniforms=ne.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,K,_e),M.onBeforeCompile(_e,R),ut=ne.acquireProgram(_e,Ee),He.set(Ee,ut),G.uniforms=_e.uniforms;const Ue=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ue.clippingPlanes=ee.uniform),kn(M,_e),G.needsLights=$e(M),G.lightsStateVersion=Le,G.needsLights&&(Ue.ambientLightColor.value=q.state.ambient,Ue.sunLights.value=q.state.sun,Ue.sunLightShadows.value=q.state.sunShadow,Ue.directionalLights.value=q.state.directional,Ue.directionalLightShadows.value=q.state.directionalShadow,Ue.spotLights.value=q.state.spot,Ue.spotLightShadows.value=q.state.spotShadow,Ue.rectAreaLights.value=q.state.rectArea,Ue.ltc_1.value=q.state.rectAreaLTC1,Ue.ltc_2.value=q.state.rectAreaLTC2,Ue.pointLights.value=q.state.point,Ue.pointLightShadows.value=q.state.pointShadow,Ue.hemisphereLights.value=q.state.hemi,Ue.sunShadowMatrix.value=q.state.sunShadowMatrix,Ue.sunShadowCascade.value=q.state.sunShadowCascade,Ue.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ue.spotLightMatrix.value=q.state.spotLightMatrix,Ue.spotLightMap.value=q.state.spotLightMap,Ue.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=Xt(_.state.lightProbeGridArray),G.currentProgram=ut,G.uniformsList=null,ut}function ps(M,D,K,G,q){const ue=Xe.get(M),Le=ue.currentProgram.id+","+G+","+q;let _e=ue.programVariants.get(Le);return _e===void 0?(_e=si(M,D,K),ue.programVariants.set(Le,_e)):(ue.currentProgram=_e,ue.uniformsList=null,ue.outputColorSpace=G,ue.toneMapping=q),_e}function ui(M){if(M.uniformsList===null){const D=M.currentProgram.getUniforms();M.uniformsList=Qo.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function kn(M,D){const K=Xe.get(M);K.outputColorSpace=D.outputColorSpace,K.batching=D.batching,K.batchingColor=D.batchingColor,K.instancing=D.instancing,K.instancingColor=D.instancingColor,K.instancingMorph=D.instancingMorph,K.skinning=D.skinning,K.morphTargets=D.morphTargets,K.morphNormals=D.morphNormals,K.morphColors=D.morphColors,K.morphTargetsCount=D.morphTargetsCount,K.numClippingPlanes=D.numClippingPlanes,K.numIntersection=D.numClipIntersection,K.vertexAlphas=D.vertexAlphas,K.vertexTangents=D.vertexTangents,K.toneMapping=D.toneMapping}function Fs(M,D,K,G,q){D.isScene!==!0&&(D=qt),Ke.resetTextureUnits();const ue=D.fog,Le=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,_e=re===null?R.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Tt.workingColorSpace,Ee=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,He=k.get(G.envMap||Le,Ee),Ge=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ut=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!K.morphAttributes.position,ot=!!K.morphAttributes.normal,It=!!K.morphAttributes.color;let Ft=ss;G.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ft=R.toneMapping);const At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ft=At!==void 0?At.length:0,Ie=Xe.get(G),fn=_.state.lights;if(Ve===!0&&(jt===!0||M!==se)){const Dt=M===se&&G.id===B;ee.setState(G,M,Dt)}let ct=!1,qi=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==fn.state.version||q.isBatchedMesh&&Ie.batching===!1||!q.isBatchedMesh&&Ie.batching===!0||q.isBatchedMesh&&Ie.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ie.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ie.instancing===!1||!q.isInstancedMesh&&Ie.instancing===!0||q.isSkinnedMesh&&Ie.skinning===!1||!q.isSkinnedMesh&&Ie.skinning===!0||q.isInstancedMesh&&Ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ie.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ie.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ie.instancingMorph===!1&&q.morphTexture!==null||Ie.envMap!==He||G.fog===!0&&Ie.fog!==ue||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==Ge||Ie.vertexTangents!==ut||Ie.morphTargets!==Ue||Ie.morphNormals!==ot||Ie.morphColors!==It||Ie.morphTargetsCount!==ft||Ie.numLightProbeGrids!==Xt(_.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==_e||Ie.toneMapping!==Ft)&&(qi=!0):(ct=!0,Ie.__version=G.version);let pn=Ie.currentProgram;(ct===!0||qi===!0)&&(pn=qi===!0?ps(G,D,q,_e,Ft):si(G,D,q),O&&G.isNodeMaterial&&O.onUpdateProgram(G,pn,Ie));let Vn=!1,fi=!1,pi=!1;const vt=pn.getUniforms(),oe=Ie.uniforms;if(fe.useProgram(pn.program)&&(Vn=!0,fi=!0,pi=!0),G.id!==B&&(B=G.id,fi=!0),Vn||se!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",M.projectionMatrix),vt.setValue(F,"viewMatrix",M.matrixWorldInverse);const nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(F,on.setFromMatrixPosition(M.matrixWorld)),kt.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&vt.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),se!==M&&(se=M,fi=!0,pi=!0)}if(Ie.needsLights&&(fn.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Ke),fn.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Ke),fn.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Ke),fn.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Ke)),q.isSkinnedMesh){vt.setOptional(F,q,"bindMatrix"),vt.setOptional(F,q,"bindMatrixInverse");const Dt=q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),vt.setValue(F,"boneTexture",Dt.boneTexture,Ke))}q.isBatchedMesh&&(vt.setOptional(F,q,"batchingTexture"),vt.setValue(F,"batchingTexture",q._matricesTexture,Ke),vt.setOptional(F,q,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",q._indirectTexture,Ke),vt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",q._colorsTexture,Ke));const Ln=K.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&P.update(q,K,pn),(fi||Ie.receiveShadow!==q.receiveShadow)&&(Ie.receiveShadow=q.receiveShadow,vt.setValue(F,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(oe.envMapIntensity.value=D.environmentIntensity),oe.dfgLUT!==void 0&&(oe.dfgLUT.value=v2()),fi){if(vt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&we(oe,pi),ue&&G.fog===!0&&pe.refreshFogUniforms(oe,ue),pe.refreshMaterialUniforms(oe,G,be,ze,_.state.transmissionRenderTarget[M.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Dt=T;let nn=0;for(const mn of _.state.lightProbeGridArray)mn.texture!==null&&(Dt.textures[nn]=mn.texture,Dt.min[nn]=mn.boundingBox.min,Dt.max[nn]=mn.boundingBox.max,Dt.resolution[nn]=mn.resolution,Dt.intensity[nn]=mn.intensity,nn++);for(const mn in Dt)Dt[mn].length=nn;oe.probesSH.value=Dt.textures,oe.probesMin.value=Dt.min,oe.probesMax.value=Dt.max,oe.probesResolution.value=Dt.resolution,oe.probesIntensity.value=Dt.intensity}Qo.upload(F,ui(Ie),oe,Ke)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qo.upload(F,ui(Ie),oe,Ke),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&vt.setValue(F,"center",q.center),vt.setValue(F,"modelViewMatrix",q.modelViewMatrix),vt.setValue(F,"normalMatrix",q.normalMatrix),vt.setValue(F,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){const Dt=G.uniformsGroups;for(let nn=0,mn=Dt.length;nn<mn;nn++){const sa=Dt[nn];xe.update(sa,pn),xe.bind(sa,pn)}}return pn}function we(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function $e(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(M,D,K){const G=Xe.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xe.get(M.texture).__webglTexture=D,Xe.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){const K=Xe.get(M);K.__webglFramebuffer=D,K.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,K=0){re=M,te=D,W=K;let G=null,q=!1,ue=!1;if(M){const _e=Xe.get(M);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),ae.copy(M.viewport),Te.copy(M.scissor),Pe=M.scissorTest,fe.viewport(ae),fe.scissor(Te),fe.setScissorTest(Pe),B=-1;return}else if(_e.__webglFramebuffer===void 0)Ke.setupRenderTarget(M);else if(_e.__hasExternalTextures)Ke.rebindTextures(M,Xe.get(M.texture).__webglTexture,Xe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ge=M.depthTexture;if(_e.__boundDepthTexture!==Ge){if(Ge!==null&&Xe.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(M)}}const Ee=M.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ue=!0);const He=Xe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[D])?G=He[D][K]:G=He[D],q=!0):M.samples>0&&Ke.useMultisampledRTT(M)===!1?G=Xe.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?G=He[K]:G=He,ae.copy(M.viewport),Te.copy(M.scissor),Pe=M.scissorTest}else ae.copy(Oe).multiplyScalar(be).round(),Te.copy(gt).multiplyScalar(be).round(),Pe=yt;if(K!==0&&(G=I),fe.bindFramebuffer(F.FRAMEBUFFER,G)&&fe.drawBuffers(M,G),fe.viewport(ae),fe.scissor(Te),fe.setScissorTest(Pe),q){const _e=Xe.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,_e.__webglTexture,K)}else if(ue){const _e=D;for(let Ee=0;Ee<M.textures.length;Ee++){const He=Xe.get(M.textures[Ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ee,He.__webglTexture,K,_e)}}else if(M!==null&&K!==0){const _e=Xe.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,K)}B=-1};function it(M){const D=Xe.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=kt.textureFormatReadable(M.format),D.__typeReadable=kt.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,K,G,q,ue,Le,_e=0){if(!(M&&M.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const He=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ee);try{const Ge=M.textures[_e],ut=Ge.format,Ue=Ge.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const ot=it(Ge);if(ot.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-G&&K>=0&&K<=M.height-q&&F.readPixels(D,K,G,q,he.convert(ut),he.convert(Ue),ue)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(M,D,K,G,q,ue,Le,_e=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Xe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(D>=0&&D<=M.width-G&&K>=0&&K<=M.height-q){const He=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ee);const Ge=M.textures[_e],ut=Ge.format,Ue=Ge.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);const ot=it(Ge);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(D,K,G,q,he.convert(ut),he.convert(Ue),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,He);const Ft=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await fg(F,Ft,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(It),F.deleteSync(Ft),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,K=0){const G=Math.pow(2,-K),q=Math.floor(M.image.width*G),ue=Math.floor(M.image.height*G),Le=D!==null?D.x:0,_e=D!==null?D.y:0;Ke.setTexture2D(M,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Le,_e,q,ue),fe.unbindTexture()},this.copyTextureToTexture=function(M,D,K=null,G=null,q=0,ue=0){let Le,_e,Ee,He,Ge,ut,Ue,ot,It;const Ft=M.isCompressedTexture?M.mipmaps[ue]:M.image;if(K!==null)Le=K.max.x-K.min.x,_e=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,Ge=K.min.y,ut=K.isBox3?K.min.z:0;else{const vt=Math.pow(2,-q);Le=Math.floor(M.width*vt),_e=Math.floor(M.height*vt),M.isDataArrayTexture?Ee=Ft.depth:M.isData3DTexture?Ee=Math.floor(Ft.depth*vt):Ee=1,He=0,Ge=0,ut=0}G!==null?(Ue=G.x,ot=G.y,It=G.z):(Ue=0,ot=0,It=0);const At=he.convert(D.format),ft=he.convert(D.type);let Ie;D.isData3DTexture?(Ke.setTexture3D(D,0),Ie=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ke.setTexture2DArray(D,0),Ie=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(D,0),Ie=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const fn=fe.getParameter(F.UNPACK_ROW_LENGTH),ct=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),qi=fe.getParameter(F.UNPACK_SKIP_PIXELS),pn=fe.getParameter(F.UNPACK_SKIP_ROWS),Vn=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Ft.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,He),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,ut);const fi=M.isDataArrayTexture||M.isData3DTexture,pi=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){const vt=Xe.get(M),oe=Xe.get(D),Ln=Xe.get(vt.__renderTarget),Dt=Xe.get(oe.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let nn=0;nn<Ee;nn++)fi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(M).__webglTexture,q,ut+nn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,ue,It+nn)),F.blitFramebuffer(He,Ge,He+Le,Ge+_e,Ue,ot,Ue+Le,ot+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Xe.has(M)){const vt=Xe.get(M),oe=Xe.get(D);fe.bindFramebuffer(F.READ_FRAMEBUFFER,V),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let Ln=0;Ln<Ee;Ln++)fi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,q,ut+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,q),pi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oe.__webglTexture,ue,It+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,oe.__webglTexture,ue),q!==0?F.blitFramebuffer(He,Ge,He+Le,Ge+_e,Ue,ot,Ue+Le,ot+_e,F.COLOR_BUFFER_BIT,F.NEAREST):pi?F.copyTexSubImage3D(Ie,ue,Ue,ot,It+Ln,He,Ge,Le,_e):F.copyTexSubImage2D(Ie,ue,Ue,ot,He,Ge,Le,_e);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pi?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(Ie,ue,Ue,ot,It,Le,_e,Ee,At,ft,Ft.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,ue,Ue,ot,It,Ft.width,Ft.height,Ee,At,Ft.data):F.texSubImage3D(Ie,ue,Ue,ot,It,Le,_e,Ee,At,ft,Ft):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Ue,ot,Le,_e,At,ft,Ft.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Ue,ot,Ft.width,Ft.height,At,Ft.data):F.texSubImage2D(F.TEXTURE_2D,ue,Ue,ot,Le,_e,At,ft,Ft);fe.pixelStorei(F.UNPACK_ROW_LENGTH,fn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,qi),fe.pixelStorei(F.UNPACK_SKIP_ROWS,pn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,Vn),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),fe.unbindTexture()},this.initRenderTarget=function(M){Xe.get(M).__webglFramebuffer===void 0&&Ke.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ke.setTextureCube(M,0):M.isData3DTexture?Ke.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ke.setTexture2DArray(M,0):Ke.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){te=0,W=0,re=null,fe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}const wa=["window","right","back","left"],Ta={ticket_window:"window",drawer:"window",receipt_board:"right",ticket_shelf:"right",terminal:"right",door:"back",ticket_door:"back",shift_log:"back",jacket:"back",breaker:"left",safe:"left"},mr={ticket:{pos:new C(.18,2.28,1.18),look:new C(0,.98,.18)},booth:{pos:new C(-.15,1.78,3.55),look:new C(-.18,1.18,-1.15)},safe:{pos:new C(-1.15,1.62,1.85),look:new C(-1.55,1.36,.15)},shelf:{pos:new C(1.72,1.58,2.15),look:new C(1.72,1.78,-.32)}};function _2(n){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");let i=17;const s=()=>(i=(i*16807+n.length*13)%2147483647,i%1e3/1e3),a={laminate:"#8a6840",metal:"#6d7578",rust:"#5c6568",wood:"#4a301e",glass:"#9bb8b0",asphalt:"#1a1e22",wall:"#3a3a32",ceiling:"#6a6758",pump:"#8a342c",tray:"#9aa3a8"};if(t.fillStyle=a[n],t.fillRect(0,0,128,128),n==="wood"){for(let o=0;o<128;o+=3)t.fillStyle=o%6===0?"rgba(20,10,6,0.35)":"rgba(90,55,28,0.28)",t.fillRect(0,o,128,1+o%2);t.strokeStyle="rgba(18,8,4,0.55)";for(let o=0;o<8;o++)t.beginPath(),t.moveTo(s()*128,s()*128),t.lineTo(s()*128,s()*128),t.stroke();t.fillStyle="rgba(210,190,140,0.28)",t.fillRect(18,40,22,8),t.fillRect(78,86,16,6)}if(n==="ceiling"){t.strokeStyle="rgba(30,28,22,0.7)",t.lineWidth=2;for(let o=0;o<=128;o+=32)t.beginPath(),t.moveTo(o,0),t.lineTo(o,128),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(128,o),t.stroke();for(let o=0;o<7;o++)t.fillStyle="rgba(90, 70, 28, 0.35)",t.beginPath(),t.ellipse(s()*128,s()*128,10+s()*16,6+s()*10,s(),0,Math.PI*2),t.fill()}if(n==="laminate"){t.fillStyle="rgba(40, 24, 10, 0.28)",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.fillRect(120,0,8,128);for(let o=0;o<7;o++){const l=14+s()*100,c=14+s()*100;t.strokeStyle="rgba(32, 16, 6, 0.9)",t.lineWidth=3,t.beginPath(),t.arc(l,c,8+s()*10,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(70, 38, 12, 0.55)",t.beginPath(),t.arc(l,c,5+s()*6,0,Math.PI*2),t.stroke()}for(let o=0;o<6;o++)t.fillStyle="rgba(18, 10, 6, 0.75)",t.beginPath(),t.arc(s()*128,s()*128,1.5+s()*2,0,Math.PI*2),t.fill()}if(n==="tray"){const o=t.createLinearGradient(0,0,0,128);o.addColorStop(0,"#5e6366"),o.addColorStop(.28,"#72787b"),o.addColorStop(.72,"#686e71"),o.addColorStop(1,"#52575a"),t.fillStyle=o,t.fillRect(0,0,128,128);for(let c=0;c<128;c+=2)t.fillStyle=c%4===0?"rgba(255, 250, 240, 0.045)":"rgba(18, 16, 14, 0.06)",t.fillRect(0,c,128,1);for(let c=0;c<42;c++){t.strokeStyle=c%3===0?"rgba(210, 206, 196, 0.11)":"rgba(20, 18, 16, 0.14)",t.lineWidth=.8;const d=s()*128,h=s()*128;t.beginPath(),t.moveTo(d,h),t.lineTo(d+(s()-.5)*28,h+(s()-.5)*9),t.stroke()}const l=t.createRadialGradient(64,64,24,64,64,86);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(12,10,8,0.28)"),t.fillStyle=l,t.fillRect(0,0,128,128)}else if(n==="rust"||n==="metal"||n==="pump"){for(let o=0;o<10;o++)t.fillStyle="rgba(56, 50, 44, 0.34)",t.fillRect(s()*114,s()*114,10+s()*18,6+s()*14),t.fillStyle="rgba(32, 30, 28, 0.26)",t.fillRect(s()*116,s()*116,8+s()*12,5+s()*10);t.fillStyle="rgba(20, 16, 12, 0.35)",t.fillRect(0,0,128,6),t.fillRect(0,122,128,6)}if(n==="glass"){t.clearRect(0,0,128,128);const o=t.createRadialGradient(64,64,20,64,64,90);o.addColorStop(0,"rgba(180, 200, 190, 0.02)"),o.addColorStop(.7,"rgba(40, 36, 24, 0.18)"),o.addColorStop(1,"rgba(22, 24, 12, 0.85)"),t.fillStyle=o,t.fillRect(0,0,128,128),t.fillStyle="rgba(50, 58, 30, 0.35)",t.fillRect(0,0,18,128),t.fillRect(110,0,18,128),t.fillRect(0,0,128,14),t.fillRect(0,114,128,14)}if(n==="asphalt")for(let o=0;o<12;o++)t.fillStyle="rgba(8, 6, 4, 0.55)",t.beginPath(),t.ellipse(s()*128,s()*128,6+s()*14,3+s()*8,s()*2,0,Math.PI*2),t.fill();if(n==="wall"){for(let o=0;o<18;o++)t.fillStyle=s()>.5?"rgba(20,16,12,0.28)":"rgba(80,70,50,0.18)",t.fillRect(s()*128,s()*128,4+s()*16,2+s()*8);t.fillStyle="rgba(70, 58, 30, 0.3)",t.fillRect(10,0,16,50)}for(let o=0;o<40;o++)t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(Math.floor(s()*128),Math.floor(s()*128),1,1);if(n!=="glass"){t.strokeStyle="rgba(230,220,190,0.18)";for(let o=0;o<14;o++){t.beginPath();const l=s()*128,c=s()*128;t.moveTo(l,c),t.lineTo(l+8+s()*18,c+(s()-.5)*6),t.stroke()}}const r=new wt(e);return r.colorSpace=Je,r.magFilter=st,r.minFilter=st,r.generateMipmaps=!1,r.wrapS=es,r.wrapT=es,r.needsUpdate=!0,r}function Jc(n){const e=new wt(n);return e.colorSpace=Je,e.minFilter=wn,e.magFilter=wn,e.generateMipmaps=!1,e}function S2(){const n=document.createElement("canvas");return n.width=256,n.height=96,n}function y2(){const n=new un,e=new Float32Array([-.05,0,-.02,.05,0,-.02,.04,.018,.02,-.05,0,-.02,.04,.018,.02,-.045,.022,.025,-.045,.022,.025,.04,.018,.02,0,.04,.045]);return n.setAttribute("position",new rs(e,3)),n.computeVertexNormals(),n}class b2{constructor(e,t){$(this,"renderer");$(this,"canvas");$(this,"scene",new of);$(this,"camera");$(this,"hooks");$(this,"station","ticket");$(this,"cinematic",!1);$(this,"counterCam",!1);$(this,"introBeat",null);$(this,"introTicketGroup",null);$(this,"introTicketTex",null);$(this,"introTicketCanvas",null);$(this,"introTicketSlide",0);$(this,"standing",!1);$(this,"standPos",new C(0,1.54,.72));$(this,"standingWall","window");$(this,"focusedId",null);$(this,"interactables",[]);$(this,"backWallGroup",null);$(this,"sideWallsGroup",null);$(this,"menuLegacyGroup",null);$(this,"drawerReceiptMesh",null);$(this,"breakerLever",null);$(this,"breakerLedMat",null);$(this,"breakerSignCanvas",null);$(this,"breakerSignTex",null);$(this,"rightWallBulbMat",null);$(this,"rightWallSpot",null);$(this,"pinnedReceiptMesh",null);$(this,"safeKeypadLedMat",null);$(this,"termSwitchMeshes",[]);$(this,"termScreenMat",null);$(this,"doorChainMesh",null);$(this,"oldTicketMeshes",{});$(this,"activeMarker",null);$(this,"counterTopMesh",null);$(this,"counterTrayMeshes",[]);$(this,"seatedCounterMeshes",[]);$(this,"seatedLedgeGroup",null);$(this,"collectorGloveMat",null);$(this,"collectorGloveSeatedHex",8027778);$(this,"collectorCuffMat",null);$(this,"collectorCuffSeatedHex",6975090);$(this,"collectorCoatCuffs",[]);$(this,"collectorHands",[]);$(this,"doorLeafPivot",null);$(this,"stoolGroup",null);$(this,"dawnPortalMesh",null);$(this,"dawnLight",null);$(this,"endingMode","none");$(this,"collectorLean",!1);$(this,"collectorLeanAmt",0);$(this,"cheatTellOn",!1);$(this,"flinchAmt",0);$(this,"mockAmt",0);$(this,"collectorBaseZ",-2.02);$(this,"seatedTopMat",null);$(this,"seatedTrayMat",null);$(this,"standCounterMat",null);$(this,"standTrayMat",null);$(this,"windowPanelsGroup",null);$(this,"pendantForced",!1);$(this,"inputLocked",!1);$(this,"punch",0);$(this,"camPos",mr.ticket.pos.clone());$(this,"camLook",mr.ticket.look.clone());$(this,"targetPos",mr.ticket.pos.clone());$(this,"targetLook",mr.ticket.look.clone());$(this,"ticketMesh");$(this,"ticketTex");$(this,"coin");$(this,"coinVisible",!1);$(this,"coinHold",0);$(this,"fluoro");$(this,"fluoroTube");$(this,"uvLight");$(this,"uvBulbMesh");$(this,"neonSign");$(this,"neonLight");$(this,"laser");$(this,"laserT",-1);$(this,"rain");$(this,"rainPos");$(this,"headL");$(this,"headR");$(this,"headMesh");$(this,"intercomLamp");$(this,"intercomGroup");$(this,"speakPulse",0);$(this,"intercomSpeaking",!1);$(this,"safeLedCanvas",S2());$(this,"safeLedTex");$(this,"priceStickers",[]);$(this,"shavings",[]);$(this,"shavingGeo",y2());$(this,"raycaster",new _v);$(this,"pointer",new Fe);$(this,"draggingTicket",!1);$(this,"activePointer",null);$(this,"downX",0);$(this,"downY",0);$(this,"moved",!1);$(this,"clock",new Sv);$(this,"rt");$(this,"postScene",new of);$(this,"postCam",new Xp(-1,1,1,-1,0,1));$(this,"postMat");$(this,"lowScale",.82);$(this,"grime",{});$(this,"routeMan",null);$(this,"routeManBaseY",.3);$(this,"rimUniform",{value:.44});$(this,"lightningKey",null);$(this,"lightningBack",null);$(this,"lightningSkyMat",null);$(this,"lightningCooldown",7.5);$(this,"lightningAge",-1);$(this,"thunderDelay",-1);$(this,"lightningOverride",null);this.hooks=t,this.renderer=new x2({antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Im,this.renderer.outputColorSpace=Je,this.canvas=this.renderer.domElement,this.canvas.id="booth-gl",this.canvas.style.touchAction="none",this.canvas.style.display="block",this.canvas.style.width="100%",this.canvas.style.height="100%",e.appendChild(this.canvas),this.camera=new jn(48,1,.05,40),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.ticketTex=Jc(t.ticketCanvas),this.safeLedTex=Jc(this.safeLedCanvas),this.rt=new Ti(320,480,{minFilter:st,magFilter:st,depthBuffer:!0}),this.postMat=new Ds({uniforms:{tDiffuse:{value:this.rt.texture},uRes:{value:new Fe(320,480)},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1});const i=new N(new Et(2,2),this.postMat);this.postScene.add(i),this.buildWorld(),this.bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}punchCamera(){this.punch=1}setCollectorLean(e){this.collectorLean=e}setCheatTell(e){this.cheatTellOn=e}triggerCounterSlam(){this.flinchAmt=1,this.punch=1.45}triggerCollectorMock(){this.mockAmt=1}setTicketMeshVisible(e){this.ticketMesh&&(this.ticketMesh.visible=e),this.scene.traverse(t=>{t.name==="ticket"&&(t.visible=e)})}getStation(){return this.station}setInputLocked(e){this.inputLocked=e}setCounterCamera(e){if(e&&(this.standing=!1,this.focusedId=null),this.counterCam===e)return;this.counterCam=e,this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=e&&!this.standing);for(const o of this.seatedCounterMeshes)o.visible=!e&&!this.standing;this.routeMan&&(this.routeMan.visible=e);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=e);const i=this.scene.getObjectByName("glass");i&&(i.visible=!e);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!e),this.rain&&(this.rain.visible=!e);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=e);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=e),e?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}applyIntroCamera(e,t=!1){const i=this.canvas.clientHeight>this.canvas.clientWidth*1.15;e===0?(this.targetPos.set(0,i?1.94:1.98,i?.56:.95),this.targetLook.set(0,i?1.44:1.5,-1.55)):e===1?(this.targetPos.set(0,i?1.88:1.94,i?.34:.72),this.targetLook.set(0,i?1.56:1.6,-1.55)):(this.targetPos.set(0,i?1.96:2,i?.52:.92),this.targetLook.set(0,i?1.34:1.44,-1.45)),t&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}paintIntroTicket(e,t){const i=this.introTicketCanvas;if(!i)return;const s=i.getContext("2d"),a=i.width,r=i.height,o=s.createLinearGradient(0,0,a,r);o.addColorStop(0,"#d7c59d"),o.addColorStop(.55,"#bfa77b"),o.addColorStop(1,"#a48a5e"),s.fillStyle=o,s.fillRect(0,0,a,r);for(let c=0;c<900;c++){const d=c*97%a,h=(c*53+c%7*19)%r;s.fillStyle=c%2===0?"rgba(42,26,10,0.08)":"rgba(255,248,228,0.07)",s.fillRect(d,h,3,2)}s.strokeStyle="#5c1a16",s.lineWidth=8,s.strokeRect(8,8,a-16,r-16),s.fillStyle="#5a1614",s.font="900 28px 'Courier New', monospace",s.textAlign="left",s.fillText("THE COLLECTOR'S TICKET",26,52),s.textAlign="right",s.font="800 20px 'Courier New', monospace",s.fillStyle="#4a321a",s.fillText("EXIT 44",a-26,50),s.strokeStyle="rgba(74, 46, 20, 0.55)",s.lineWidth=3,s.setLineDash([8,6]),s.beginPath(),s.moveTo(24,70),s.lineTo(a-24,70),s.stroke(),s.setLineDash([]);const l=(c,d,h,u)=>{const m=s.createLinearGradient(c,92,c,268);m.addColorStop(0,"#b2b8bc"),m.addColorStop(.5,"#949ca0"),m.addColorStop(1,"#7b8388"),s.fillStyle=m,s.fillRect(c,92,216,176),s.strokeStyle="#36332c",s.lineWidth=5,s.strokeRect(c,92,216,176),s.fillStyle="#261d12",s.font="900 22px 'Courier New', monospace",s.textAlign="center",s.fillText(d,c+216/2,128),s.fillStyle=u,s.font="900 76px Impact, 'Arial Black', sans-serif",s.fillText("$"+h,c+216/2,224)};l(26,"BEAT THIS",String(e),"#6e1214"),l(270,"YOU WIN",String(t),"#124c26"),this.introTicketTex&&(this.introTicketTex.needsUpdate=!0)}setIntroTicketValues(e,t){this.paintIntroTicket(e,t)}setIntroBeat(e){const t=this.introBeat;this.introBeat=e,e===2&&t!==2&&(this.introTicketSlide=0),this.introTicketGroup&&(this.introTicketGroup.visible=e===2,e===2&&t!==2&&(this.introTicketGroup.position.set(0,1.43,-1.44),this.introTicketGroup.rotation.set(.05,-.02,0))),e!==null?(this.setCounterCamera(!0),this.applyIntroCamera(e,t===null)):this.counterCam&&(this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,1.86,.64),this.targetLook.set(0,1.14,-1.5)):(this.targetPos.set(0,1.88,1.04),this.targetLook.set(0,1.32,-1.45)))}applyCounterCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,1.86,.62),this.targetLook.set(0,1.06,-1.5)):(this.targetPos.set(0,1.84,.92),this.targetLook.set(0,1.14,-1.45)),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook)}setTitleCamera(e){this.cinematic=e,this.backWallGroup&&(this.backWallGroup.visible=!e),this.sideWallsGroup&&(this.sideWallsGroup.visible=!e),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!e),e?(this.standing=!1,this.focusedId=null,this.applyTitleCamera()):this.standing||this.setStation(this.station)}getWallView(e){const t=this.canvas.clientHeight>this.canvas.clientWidth*1.1;return e==="window"?t?{pos:new C(0,1.68,.86),look:new C(0,1.2,-1.25),fov:70}:{pos:new C(0,1.52,.72),look:new C(0,1.24,-1.35),fov:54}:e==="right"?t?{pos:new C(-.04,1.48,1.28),look:new C(3.02,1.46,1.28),fov:68}:{pos:new C(.24,1.48,1.3),look:new C(3.02,1.46,1.3),fov:54}:e==="back"?t?{pos:new C(.12,1.44,.72),look:new C(.12,1.3,3.92),fov:70}:{pos:new C(-.02,1.48,1.28),look:new C(-.02,1.3,3.92),fov:56}:t?{pos:new C(-.46,1.52,1.4),look:new C(-3.02,1.5,1.4),fov:68}:{pos:new C(-.22,1.5,1.4),look:new C(-3.02,1.5,1.4),fov:54}}setStandingMode(e){if(this.standing!==e){this.standing=e,this.focusedId=null;for(const t of this.seatedCounterMeshes)t.visible=!e&&!this.counterCam;this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!e&&this.counterCam),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(e?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=e?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(e?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=e?0:.12);for(const t of this.collectorCoatCuffs)t.visible=!e;for(const t of this.collectorHands)e?(t.obj.position.y=t.seatedY+.042,t.obj.position.z=t.seatedZ-.088,t.obj.rotation.set(.24,-t.side*.22,t.side*.04)):(t.obj.position.y=t.seatedY,t.obj.position.z=t.seatedZ,t.obj.rotation.set(.18,-t.side*.26,t.side*.04));if(this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!e),!e){this.backWallGroup&&(this.backWallGroup.visible=!1),this.sideWallsGroup&&(this.sideWallsGroup.visible=!1),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!1);const t=this.canvas.clientHeight>this.canvas.clientWidth*1.15;this.camera.fov=t?72:46,this.camera.updateProjectionMatrix()}if(e){this.counterCam=!1,this.cinematic=!1,this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),this.routeMan&&(this.routeMan.visible=!0);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=!0);const i=this.scene.getObjectByName("glass");i&&(i.visible=!1);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!1),this.rain&&(this.rain.visible=!1);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=!0);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=!0),this.standingWall="window",this.updateStandingTarget(!0)}}}setEndingMode(e){if(this.endingMode=e,e==="none"){this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.doorChainMesh&&(this.doorChainMesh.visible=!0),this.stoolGroup&&(this.stoolGroup.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(this.standing?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=this.standing?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(this.standing?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=this.standing?0:.12),this.standing?this.updateStandingTarget(!0):this.introBeat!==null?this.applyIntroCamera(this.introBeat,!0):this.counterCam&&this.applyCounterCamera();return}this.counterCam=!1,this.cinematic=!1;for(const t of this.seatedCounterMeshes)t.visible=!1;if(this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!1),this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!1),this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),e==="void")this.routeMan&&(this.routeMan.visible=!1),this.doorChainMesh&&(this.doorChainMesh.visible=!1),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=-1.48,this.doorLeafPivot.visible=!1),this.stoolGroup&&(this.stoolGroup.visible=!1),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!0),this.dawnLight&&(this.dawnLight.intensity=3.6),this.targetPos.set(-.28,1.52,1.78),this.targetLook.set(-.28,1.5,3.92),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);else if(e==="dawn"){this.stoolGroup&&(this.stoolGroup.visible=!0),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(2764080),this.collectorGloveMat.emissiveIntensity=.015),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(1579548),this.collectorCuffMat.emissiveIntensity=0);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=!0),this.rain&&(this.rain.visible=!0),this.targetPos.set(0,1.62,.72),this.targetLook.set(0,1.58,-1.55),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=64,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook)}}isStanding(){return this.standing}getFocusedId(){return this.focusedId}getStandingWall(){return this.standingWall}setStandingWall(e,t=!1){this.standing&&(this.focusedId=null,this.standingWall=e,this.updateStandingTarget(t))}stepStandingWall(e){const t=wa.indexOf(this.standingWall),i=wa[(t+e+wa.length)%wa.length];return this.setStandingWall(i,!1),i}setStandingLook(e){if(!this.standing)return;const t=Math.atan2(Math.sin(e),Math.cos(e));let i="window";t>Math.PI*.25&&t<=Math.PI*.75?i="left":t<-Math.PI*.25&&t>=-Math.PI*.75?i="right":Math.abs(t)>Math.PI*.75&&(i="back"),this.setStandingWall(i,!0)}getArrowDotDirection(){if(!this.standing||this.focusedId||!this.activeMarker)return null;const e=Ta[this.activeMarker];if(!e||e===this.standingWall)return null;const t=wa.indexOf(this.standingWall);return(wa.indexOf(e)-t+4)%4===3?"left":"right"}updateStandingTarget(e){if(this.focusedId){const t=this.interactables.find(i=>i.id===this.focusedId);t&&(this.targetPos.copy(t.focusPos),this.targetLook.copy(t.focusLook))}else{const t=this.getWallView(this.standingWall);this.standPos.copy(t.pos),this.targetPos.copy(t.pos),this.targetLook.copy(t.look),Math.abs(this.camera.fov-t.fov)>.05&&(this.camera.fov=t.fov,this.camera.updateProjectionMatrix())}e&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}focusStandingObject(e){if(!this.standing)return null;if(!e)return this.focusedId=null,this.updateStandingTarget(!1),null;const t=this.interactables.find(s=>s.id===e);if(!t)return null;const i=Ta[t.id];return i&&(this.standingWall=i),this.focusedId=t.id,this.updateStandingTarget(!1),{id:t.id,label:t.label,note:t.note}}pickStandingObject(e,t){if(!this.standing)return null;const i=this.canvas.getBoundingClientRect();this.pointer.x=(e-i.left)/i.width*2-1,this.pointer.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=[],a=new Map;for(const o of this.interactables)if(!(Ta[o.id]&&Ta[o.id]!==this.standingWall))for(const l of o.meshes)s.push(l),l.traverse(c=>a.set(c,o));const r=this.raycaster.intersectObjects(s,!0);for(const o of r){const l=a.get(o.object);if(l)return this.focusStandingObject(l.id)}return null}getStandingHotspots(){if(!this.standing||this.focusedId)return[];const e=this.canvas.getBoundingClientRect(),t=new C;this.camera.getWorldDirection(t);const i=[];for(const s of this.interactables){if(Ta[s.id]&&Ta[s.id]!==this.standingWall)continue;const a=s.anchor.clone().sub(this.camera.position),r=a.length(),o=a.normalize().dot(t),l=s.anchor.clone().project(this.camera),c=(l.x*.5+.5)*e.width,d=(-l.y*.5+.5)*e.height,h=o>.35&&r<5.2&&l.z<1&&c>18&&c<e.width-18&&d>54&&d<e.height-90,u=this.activeMarker!==null&&this.activeMarker===s.id;i.push({id:s.id,label:s.label,x:c,y:d,visible:h&&u})}return i}setRoomState(e){var t;if(e.breakerOn!==void 0&&(this.breakerLever&&(this.breakerLever.rotation.x=e.breakerOn?-.58:.58),this.breakerLedMat&&(this.breakerLedMat.color.setHex(e.breakerOn?5826680:14694444),this.breakerLedMat.emissive.setHex(e.breakerOn?3725408:13116440)),this.redrawBreakerSign(e.breakerOn)),e.rightLampOn!==void 0&&(this.rightWallSpot&&(this.rightWallSpot.intensity=e.rightLampOn?16:0),this.rightWallBulbMat&&(this.rightWallBulbMat.emissiveIntensity=e.rightLampOn?2.2:0,this.rightWallBulbMat.color.setHex(e.rightLampOn?16773312:460550))),e.receiptInDrawer!==void 0&&this.drawerReceiptMesh&&(this.drawerReceiptMesh.visible=e.receiptInDrawer),e.receiptPinned!==void 0&&this.pinnedReceiptMesh&&(this.pinnedReceiptMesh.visible=e.receiptPinned),e.safeUnlocked!==void 0&&(this.safeKeypadLedMat&&(this.safeKeypadLedMat.color.setHex(e.safeUnlocked?5826680:16726831),this.safeKeypadLedMat.emissive.setHex(e.safeUnlocked?3725408:14690332)),this.redrawSafeLed(e.safeUnlocked)),e.terminalSwitches)for(let i=0;i<Math.min(3,this.termSwitchMeshes.length);i++)this.termSwitchMeshes[i].rotation.x=e.terminalSwitches[i]?-.42:.42;if(e.terminalDark!==void 0&&this.termScreenMat&&(this.termScreenMat.emissiveIntensity=e.terminalDark?0:.9,this.termScreenMat.color.setHex(e.terminalDark?1448472:16777215)),e.doorUnlocked!==void 0&&this.doorChainMesh&&(this.doorChainMesh.visible=!e.doorUnlocked),e.scratchedTickets!==void 0||e.receiptPinned!==void 0){const i=!!e.receiptPinned;for(const s of["window","shelf","door"]){const a=(t=e.scratchedTickets)==null?void 0:t[s],r=this.oldTicketMeshes[s];if(r){const o=a!==void 0&&i?a:i?"scratchable":"stuck",l=this.createOldTicketCanvas(s,o),c=new wt(l);c.magFilter=st,c.minFilter=st,c.colorSpace=Je,r.material.map=c,r.material.needsUpdate=!0}}}e.activeMarker!==void 0&&(this.activeMarker=e.activeMarker)}setPendantForced(e){if(this.pendantForced=e,e){this.uvBulbMesh.visible=!0;const t=this.scene.getObjectByName("uvcord");t&&(t.visible=!0);const i=this.scene.getObjectByName("uvpendant");i&&(i.visible=!0)}}applyTitleCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(.05,2.12,4.45),this.targetLook.set(-.05,1.22,-1.05)):(this.targetPos.set(-.42,1.82,3.85),this.targetLook.set(-.02,1.16,-1.25))}setStation(e){this.cinematic=!1,this.station=e;const t=this.canvas.clientHeight>this.canvas.clientWidth*1.15,i=mr[e];this.targetPos.copy(i.pos),this.targetLook.copy(i.look),t&&e==="ticket"&&(this.targetPos.set(0,2.92,1.28),this.targetLook.set(0,.98,.24)),t&&e==="booth"&&(this.targetPos.set(0,2.05,4.2),this.targetLook.set(0,1.25,-1)),t&&e==="safe"&&(this.targetPos.set(-1.2,1.85,2.45),this.targetLook.set(-1.55,1.38,.1)),t&&e==="shelf"&&(this.targetPos.set(1.72,1.62,2.35),this.targetLook.set(1.72,1.42,-.32))}pulseIntercom(){this.speakPulse=1}setIntercomSpeaking(e){this.intercomSpeaking=e,e&&(this.speakPulse=1)}sweepLaser(){this.laserT=0}burstShavings(e){const t=this.coin.position;for(let i=0;i<e;i++)this.spawnShaving(t.x,t.y+.02,t.z)}grimeMap(e){return this.grime[e]||(this.grime[e]=_2(e)),this.grime[e]}mat(e,t){return new Ut({color:e,map:t==null?void 0:t.map,roughness:(t==null?void 0:t.rough)??.82,metalness:(t==null?void 0:t.metal)??.08,emissive:(t==null?void 0:t.emissive)??0,emissiveIntensity:(t==null?void 0:t.emissiveIntensity)??1})}box(e,t,i,s,a,r,o,l=!0){const c=new N(new je(e,t,i),s);return c.position.set(a,r,o),c.castShadow=l,c.receiveShadow=l,c}buildWorld(){this.scene.background=new _t(461068),this.scene.fog=new _h(461068,6,16);const e=new mv(9347224,2759702,.72);this.scene.add(e),this.fluoro=new Lt(13172696,26,11,1.35),this.fluoro.position.set(0,2.55,.2),this.fluoro.castShadow=!0,this.fluoro.shadow.mapSize.set(512,512),this.scene.add(this.fluoro);const t=new Lt(16731558,6,7,1.8);t.position.set(-1.4,2.4,-.4),this.scene.add(t),this.uvLight=new Lt(10771711,0,3.2,1.4),this.uvLight.position.set(.15,1.7,.35),this.scene.add(this.uvLight),this.uvBulbMesh=new N(new en(.07,8,6),new Ut({color:14203135,emissive:10114559,emissiveIntensity:2.2})),this.uvBulbMesh.position.set(.42,1.55,-.15),this.uvBulbMesh.visible=!1,this.scene.add(this.uvBulbMesh);const i=new mt;i.name="uvpendant";const s=new N(new Ys(.13,.09,8,1,!0),this.mat(1711134,{metal:.75,rough:.35}));s.position.set(.42,1.64,-.15),i.add(s);const a=new N(new De(.028,.034,.045,8),this.mat(2764338,{metal:.8,rough:.3}));a.position.set(.42,1.69,-.15),i.add(a),i.visible=!1,this.scene.add(i);const r=this.box(.012,.62,.012,this.mat(2236962),.42,2.08,-.15,!1);r.name="uvcord",this.uvCordMesh=r,r.visible=!1,this.scene.add(r),this.neonLight=new Lt(16727434,0,4,1.6),this.neonLight.position.set(1.15,2.2,-1.1),this.scene.add(this.neonLight);const o=new Lt(16761994,7,2.6,1.3);o.position.set(2.15,1.9,.15),this.scene.add(o);const l=new Lt(10117887,3.2,2.2,1.4);l.position.set(1.25,1.7,.05),this.scene.add(l);const c=new Lt(16765600,8,3.2,1.5);c.position.set(1.7,2.15,.35),this.scene.add(c);const d=new Lt(16746598,5,2.8,1.5);d.position.set(-1.55,2.05,.7),this.scene.add(d);const h=this.mat(6971988,{rough:.95,map:this.grimeMap("wall")}),u=this.box(8,.08,9.2,this.mat(1841686,{rough:.92,map:this.grimeMap("asphalt")}),0,-.04,.6);this.scene.add(u),this.scene.add(this.box(.12,3.2,7.6,h,-3.1,1.6,.4,!1)),this.scene.add(this.box(.12,3.2,7.6,h,3.1,1.6,.4,!1)),this.scene.add(this.box(8,.1,7.6,this.mat(9077868,{rough:.9,map:this.grimeMap("ceiling")}),0,3.05,.4,!1));const f=this.mat(2763822,{metal:.7,rough:.45});this.scene.add(this.box(.05,.05,4.6,f,-1.8,2.92,.1,!1)),this.scene.add(this.box(.05,.05,4.6,f,1.9,2.92,-.2,!1)),this.scene.add(this.box(3.8,.035,.035,f,.1,2.9,1.3,!1));const v=this.box(.018,.55,.018,this.mat(1709072),-1.8,2.62,.8,!1);v.rotation.z=.18,this.scene.add(v);const x=this.box(7.2,.02,2.4,this.mat(790034),0,.02,-3.3,!1);this.scene.add(x);const m=this.box(.06,2.2,.06,this.mat(2764852,{metal:.6}),-2.2,1.1,-3.4,!1);this.scene.add(m);const p=new N(new en(.12,8,6),new Ut({color:16767392,emissive:16763e3,emissiveIntensity:2.2}));p.position.set(-2.2,2.25,-3.4),this.scene.add(p);const y=new Lt(16763e3,4,6,2);y.position.copy(p.position),this.scene.add(y);const A=this.box(6.4,.015,.06,this.mat(13153386,{emissive:6969890,emissiveIntensity:.6}),0,.04,-3.5,!1);this.scene.add(A);const T=new N(new en(.08,6,5),new vn({color:16769192}));T.position.set(1.8,1.35,-3.6),this.scene.add(T);const b=new N(new Et(16,6),new vn({color:461586}));b.position.set(0,2.2,-6.4),this.scene.add(b);const _=new N(new Et(14,8),new Ut({color:2763816,roughness:.55,metalness:.35,map:this.grimeMap("asphalt")}));_.rotation.x=-Math.PI/2,_.position.set(0,.01,-4.4),_.receiveShadow=!0,this.scene.add(_);for(const[we,$e,it,M]of[[-1.6,-3.2,.08,16757082],[-.9,-3.6,.05,16765066],[.6,-3.4,.07,10147839],[1.5,-3.8,.06,16747082],[-2.3,-4.1,.05,16763e3]]){const D=new N(new Et(it,1.8),new vn({color:M,transparent:!0,opacity:.38}));D.rotation.x=-Math.PI/2,D.position.set(we,.03,$e),this.scene.add(D)}const g=this.box(3.6,.1,1.1,this.mat(2761760,{rough:.6}),.2,2.35,-3.6,!1);this.scene.add(g);const S=new N(new je(3.4,.05,.9),new Ut({color:16773572,emissive:16765562,emissiveIntensity:2.6}));S.position.set(.2,2.26,-3.6),this.scene.add(S);const L=new Lt(16767392,10,7,1.4);L.position.set(.2,2.05,-3.3),this.scene.add(L),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),-1.3,1.05,-4.3,!1)),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),1.6,1.05,-4.3,!1));const R=-3.48,U=this.mat(4603444,{rough:.82,emissive:1446155,emissiveIntensity:.22});this.scene.add(this.box(2.86,1.38,.7,U,.02,.69,R,!1));for(const we of[-1.36,1.38])this.scene.add(this.box(.068,.34,.068,this.mat(10389556,{rough:.72,emissive:2366726,emissiveIntensity:.28}),we,1.54,R+.16,!1)),this.scene.add(this.box(.072,.045,.072,this.mat(1447446),we,1.64,R+.16,!1));const O=(we,$e)=>{const it=document.createElement("canvas");it.width=128,it.height=64;const M=it.getContext("2d");M.fillStyle="#06120c",M.fillRect(0,0,128,64),M.fillStyle=$e,M.font="900 36px Courier New, monospace",M.textAlign="center",M.textBaseline="middle",M.fillText(we,64,34);const D=new wt(it);return D.magFilter=st,D.colorSpace=Je,D};for(const[we,$e,it,M]of[[-.96,"3.49","#6cd484",-1],[.98,"3.89","#dca84e",1]]){const D=this.box(.38,.42,.28,this.mat(7222059,{rough:.82,emissive:2362377,emissiveIntensity:.24,map:this.grimeMap("pump")}),we,1.59,R,!1);this.scene.add(D),this.scene.add(this.box(.4,.12,.3,this.mat(11708562,{rough:.72,emissive:2235926,emissiveIntensity:.22,map:this.grimeMap("wall")}),we,1.84,R,!1)),this.scene.add(this.box(.41,.032,.31,this.mat(8949908,{metal:.55,rough:.52}),we,1.915,R,!1));const K=this.box(.43,.075,.31,this.mat(13150822,{rough:.55,emissive:11961916,emissiveIntensity:.78}),we,1.965,R,!1);this.scene.add(K),this.scene.add(this.box(.44,.025,.32,this.mat(3025444,{rough:.85}),we,2.012,R,!1));const G=O($e,it),q=new N(new Et(.24,.115),new Ut({map:G,emissive:16777215,emissiveIntensity:.68,emissiveMap:G}));q.position.set(we,1.72,R+.155),this.scene.add(q);const ue=we+M*.2;this.scene.add(this.box(.05,.11,.07,this.mat(2237478,{metal:.45,rough:.65}),ue,1.7,R+.07,!1));const Le=this.box(.034,.1,.034,this.mat(9081494,{metal:.65,rough:.48}),ue+M*.035,1.7,R+.1,!1);Le.rotation.z=M*.28,this.scene.add(Le);const _e=new Ss([new C(ue+M*.015,1.78,R+.06),new C(ue+M*.14,1.63,R+.12),new C(ue+M*.12,1.46,R+.12),new C(ue+M*.03,1.41,R+.08)]);this.scene.add(new N(new Ts(_e,12,.017,6,!1),this.mat(1447962,{rough:.78})));const Ee=new Lt(15248988,2.7,2.8,1.5);Ee.position.set(we,1.98,R+.55),this.scene.add(Ee)}const I=new N(new Et(5.4,2.35),new Ut({color:9418928,transparent:!0,opacity:.16,roughness:.15,metalness:.05,side:Nn}));I.position.set(0,1.55,-1.55),I.name="glass",this.scene.add(I);const V=new N(new Et(5.4,2.35),new vn({map:this.grimeMap("glass"),transparent:!0,depthWrite:!1,opacity:1}));V.position.set(0,1.55,-1.53),V.name="glass-dirt",this.scene.add(V);const X=this.mat(2896696,{metal:.55,rough:.45});this.scene.add(this.box(5.6,.08,.08,X,0,2.72,-1.55,!1)),this.scene.add(this.box(5.6,.08,.08,X,0,.4,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,-2.75,1.55,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,X,2.75,1.55,-1.55,!1));const te=90;this.rainPos=new Float32Array(te*6);for(let we=0;we<te;we++){const $e=(Math.random()-.5)*5.1,it=Math.random()*2.2+.45,M=-1.52;this.rainPos[we*6]=$e,this.rainPos[we*6+1]=it,this.rainPos[we*6+2]=M,this.rainPos[we*6+3]=$e+.015,this.rainPos[we*6+4]=it-.16-Math.random()*.12,this.rainPos[we*6+5]=M}const W=new un;W.setAttribute("position",new rs(this.rainPos,3)),this.rain=new Hg(W,new Op({color:9077872,transparent:!0,opacity:.55})),this.scene.add(this.rain),this.headL=new Cf(16773576,0,12,.38,.45,1.2),this.headR=new Cf(16773576,0,12,.38,.45,1.2),this.headL.position.set(-4,.7,-3.2),this.headR.position.set(-4,.7,-2.9),this.headL.target.position.set(0,1.1,-1.4),this.headR.target.position.set(.2,1,-1.4),this.scene.add(this.headL,this.headR,this.headL.target,this.headR.target),this.headMesh=new N(new je(.7,.28,1.3),new Ut({color:1711136,emissive:3352600,emissiveIntensity:.2})),this.headMesh.position.set(-5,.45,-3.1),this.scene.add(this.headMesh);const re=this.mat(6968376,{rough:.78,metal:.04,map:this.grimeMap("laminate")}),B=this.box(4.6,.9,2.15,re,0,.45,.15);B.name="counter",this.scene.add(B),this.seatedTopMat=this.mat(8020544,{rough:.62,map:this.grimeMap("laminate")});const se=this.box(4.7,.05,2.25,this.seatedTopMat,0,.92,.15);this.counterTopMesh=se,this.scene.add(se),this.seatedCounterMeshes.push(B,se);for(let we=0;we<14;we++){const $e=this.box(.35+we%4*.12,.004,.012,this.mat(2761756),-1.6+we*.27%3.2,.948,-.5+we%5*.28,!1);$e.rotation.y=0,this.seatedCounterMeshes.push($e),this.scene.add($e)}const ae=this.mat(9080980,{metal:.42,rough:.64,map:this.grimeMap("tray")});this.seatedTrayMat=ae;const Te=document.createElement("canvas");Te.width=512,Te.height=512;const Pe=Te.getContext("2d"),Q=Pe.createLinearGradient(0,0,0,512);Q.addColorStop(0,"#241e18"),Q.addColorStop(.25,"#3a3127"),Q.addColorStop(.75,"#332a21"),Q.addColorStop(1,"#1e1914"),Pe.fillStyle=Q,Pe.fillRect(0,0,512,512);let ge=419;const ye=()=>(ge=ge*1664525+1013904223>>>0,ge/4294967296);for(let we=0;we<4200;we++){const $e=Math.floor(24+ye()*52);Pe.fillStyle="rgba("+$e+","+Math.floor($e*.86)+","+Math.floor($e*.68)+","+(.08+ye()*.18).toFixed(2)+")",Pe.fillRect(ye()*512,ye()*512,2+ye()*12,1+ye()*5)}for(let we=0;we<18;we++){const $e=ye()*512,it=ye()*512,M=28+ye()*64,D=Pe.createRadialGradient($e,it,2,$e,it,M);D.addColorStop(0,"rgba(12,9,6,0.36)"),D.addColorStop(1,"rgba(12,9,6,0)"),Pe.fillStyle=D,Pe.fillRect($e-M,it-M,M*2,M*2)}for(let we=0;we<140;we++){Pe.strokeStyle=ye()>.35?"rgba(16,12,8,0.42)":"rgba(116,102,82,0.22)",Pe.lineWidth=.8+ye()*1.2;const $e=ye()*512,it=ye()*512;Pe.beginPath(),Pe.moveTo($e,it),Pe.lineTo($e+(ye()-.5)*68,it+(ye()-.5)*18),Pe.stroke()}for(const[we,$e,it]of[[126,178,26],[362,194,22],[218,310,30]])Pe.strokeStyle="rgba(42,24,10,0.42)",Pe.lineWidth=3.5,Pe.beginPath(),Pe.arc(we,$e,it,0,Math.PI*2),Pe.stroke();Pe.fillStyle="rgba(108,94,64,0.20)",Pe.fillRect(156,98,46,14),Pe.fillRect(320,266,38,12);const ze=Pe.createLinearGradient(0,0,0,95);ze.addColorStop(0,"rgba(4,3,2,0.78)"),ze.addColorStop(1,"rgba(4,3,2,0)"),Pe.fillStyle=ze,Pe.fillRect(0,0,512,95);const be=new wt(Te);be.colorSpace=Je,this.standCounterMat=this.mat(7234132,{rough:.86,metal:.08,map:be}),this.standTrayMat=this.mat(4606022,{rough:.82,metal:.24,map:be});const Ze=this.box(1.55,.04,1.72,ae,0,.965,.22);Ze.name="tray";const Wt=this.box(1.62,.06,.05,ae,0,.99,-.64),Oe=this.box(1.62,.06,.05,ae,0,.99,1.08),gt=this.box(.05,.06,1.72,ae,-.8,.99,.22),yt=this.box(.05,.06,1.72,ae,.8,.99,.22);this.counterTrayMeshes=[Ze,Wt,Oe,gt,yt],this.seatedCounterMeshes.push(Ze,Wt,Oe,gt,yt),this.scene.add(Ze,Wt,Oe,gt,yt);const Be=new mt;Be.name="seated-counter-ledge";const Gt=document.createElement("canvas");Gt.width=512,Gt.height=512;const Ve=Gt.getContext("2d"),jt=Ve.createLinearGradient(0,0,0,512);jt.addColorStop(0,"#4a3520"),jt.addColorStop(.18,"#6a4d30"),jt.addColorStop(.65,"#5c4228"),jt.addColorStop(1,"#3b2918"),Ve.fillStyle=jt,Ve.fillRect(0,0,512,512);let Ct=811;const on=()=>(Ct=Ct*1664525+1013904223>>>0,Ct/4294967296);for(let we=0;we<512;we+=2){const $e=.04+on()*.08;Ve.fillStyle=on()>.5?"rgba(210,175,125,"+$e.toFixed(2)+")":"rgba(24,14,6,"+($e*1.35).toFixed(2)+")",Ve.fillRect(0,we,512,1+we%2)}for(let we=0;we<65;we++){Ve.strokeStyle=we%3===0?"rgba(218,194,154,0.14)":"rgba(22,13,6,0.22)",Ve.lineWidth=.9;const $e=on()*512,it=on()*512;Ve.beginPath(),Ve.moveTo($e,it),Ve.lineTo($e+(on()-.5)*46,it+(on()-.5)*14),Ve.stroke()}Ve.strokeStyle="rgba(38,20,8,0.30)",Ve.lineWidth=3,Ve.beginPath(),Ve.arc(108,250,22,0,Math.PI*2),Ve.stroke();const Jt=Ve.createLinearGradient(0,0,0,48);Jt.addColorStop(0,"rgba(8,5,3,0.62)"),Jt.addColorStop(1,"rgba(8,5,3,0)"),Ve.fillStyle=Jt,Ve.fillRect(0,0,512,48);const qt=new wt(Gt);qt.colorSpace=Je,this.mat(9334604,{rough:.62,metal:.04,map:qt,emissive:1708554,emissiveIntensity:.24}),this.mat(2499102,{rough:.55,metal:.35});const yn=this.mat(9344666,{rough:.38,metal:.72});qt.wrapS=es,qt.wrapT=es,qt.repeat.set(1.2,.8);const Tn=this.mat(11044186,{rough:.56,metal:.04,map:qt,emissive:3417106,emissiveIntensity:.38});Be.add(this.box(3.4,.056,1.12,Tn,0,1.357,-1,!1)),Be.add(this.box(3.44,.068,.048,this.mat(4600350,{rough:.58,emissive:1971210,emissiveIntensity:.42}),0,1.352,-.43,!1)),Be.add(this.box(3.44,.014,.052,this.mat(11712184,{rough:.38,metal:.55,emissive:2894374,emissiveIntensity:.3}),0,1.374,-.426,!1)),Be.add(this.box(3.38,.038,.06,this.mat(2037004,{rough:.92}),0,1.305,-.475,!1));const F=this.mat(9333829,{rough:.68,metal:.04,map:qt,emissive:4074262,emissiveIntensity:.62}),En=this.mat(11569756,{rough:.62,metal:.04,map:qt,emissive:4994332,emissiveIntensity:.66}),Nt=this.mat(6440747,{rough:.76,emissive:2628366,emissiveIntensity:.48}),kt=this.mat(2168590,{rough:.94}),fe=this.mat(3812382,{rough:.58,metal:.48}),Qt=this.mat(13151874,{metal:.6,rough:.34,emissive:4601375,emissiveIntensity:.42});Be.add(this.box(3.36,1.24,.24,F,0,.68,-.59,!1));const Xe=[-1.04,-.52,0,.52,1.04],Ke=[1.13,.77,.41];for(const we of Xe)for(const $e of Ke)Be.add(this.box(.49,.32,.02,kt,we,$e,-.47,!1)),Be.add(this.box(.46,.29,.024,Nt,we,$e,-.464,!1)),Be.add(this.box(.42,.25,.026,En,we,$e,-.456,!1)),Be.add(this.box(.15,.038,.012,fe,we,$e+.012,-.44,!1)),Be.add(this.box(.11,.016,.02,Qt,we,$e+.012,-.428,!1));const k=new Lt(16770748,2.3,4.2,1.3);k.position.set(0,2.28,-1.05),Be.add(k);const w=new Lt(16769720,2.1,4,1.25);w.position.set(0,1.05,.48),Be.add(w);const z=new mt,le=new N(new ws(.072,16),new vn({color:394243,transparent:!0,opacity:.52,depthWrite:!1}));le.rotation.x=-Math.PI/2,le.position.y=.002;const ne=new N(new De(.052,.039,.132,14),this.mat(14208176,{rough:.82,emissive:2103824,emissiveIntensity:.2}));ne.position.y=.066;const pe=new N(new De(.051,.045,.056,14),this.mat(8147758,{rough:.9}));pe.position.y=.068;const ve=new N(new De(.056,.055,.018,14),this.mat(1973532,{rough:.55}));ve.position.y=.138,z.add(le,ne,pe,ve),z.position.set(-.58,1.385,-1.1),Be.add(z);const j=this.mat(14081248,{metal:.82,rough:.28,emissive:2501166,emissiveIntensity:.25});for(const[we,$e]of[[-.47,-1.04],[-.43,-1.1]]){const it=new N(new De(.02,.02,.004,12),j);it.position.set(we,1.387,$e),Be.add(it)}const ee=new mt,me=new N(new Et(.15,.19),new vn({color:394243,transparent:!0,opacity:.48,depthWrite:!1}));me.rotation.x=-Math.PI/2,me.position.set(.005,.002,.005);const ke=this.box(.13,.016,.17,this.mat(14667946,{rough:.86,emissive:2234894,emissiveIntensity:.22}),0,.008,0,!1),P=this.box(.062,.02,.02,yn,0,.012,-.075,!1);ee.add(me,ke,P),ee.position.set(.58,1.385,-1.1),ee.rotation.y=-.24,Be.add(ee);const J=new N(new De(.0065,.0065,.16,8),this.mat(13935656,{rough:.38,metal:.15,emissive:2628614,emissiveIntensity:.24}));J.rotation.z=Math.PI/2,J.rotation.y=.62,J.position.set(.46,1.391,-1.04),Be.add(J),Be.visible=!1,this.seatedLedgeGroup=Be,this.scene.add(Be);const ce=document.createElement("canvas");ce.width=512,ce.height=300,this.introTicketCanvas=ce,this.introTicketTex=new wt(ce),this.introTicketTex.colorSpace=Je,this.introTicketTex.anisotropy=4,this.paintIntroTicket(11,22);const he=new mt,Se=new Ut({map:this.introTicketTex,roughness:.78,metalness:.04,emissive:new _t(3023896),emissiveIntensity:.34}),xe=new Ut({color:9337172,roughness:.9}),qe=new N(new je(.56,.01,.34),[xe,xe,Se,xe,xe,xe]),de=new N(new Et(.62,.4),new vn({color:328707,transparent:!0,opacity:.52,depthWrite:!1}));de.rotation.x=-Math.PI/2,de.position.set(.015,-.008,.02),he.add(de,qe),he.visible=!1,he.name="intro-drawer-ticket",this.introTicketGroup=he,this.scene.add(he);const et=new Et(1.28,1.48),Ne=new Ut({map:this.ticketTex,roughness:.55,metalness:.18});this.ticketMesh=new N(et,Ne),this.ticketMesh.rotation.x=-Math.PI/2,this.ticketMesh.position.set(0,.995,.22),this.ticketMesh.name="ticket",this.scene.add(this.ticketMesh),this.coin=new mt;const Me=new N(new De(.115,.115,.028,18),new Ut({color:14135642,metalness:.85,roughness:.28,emissive:3811848,emissiveIntensity:.25})),nt=new N(new Dn(.108,.012,6,18),new Ut({color:15783050,metalness:.9,roughness:.22}));nt.rotation.x=Math.PI/2,this.coin.add(Me,nt),this.coin.visible=!1,this.coin.position.set(.2,1.03,.3),this.scene.add(this.coin),this.fluoroTube=new N(new De(.035,.035,1.8,8),new Ut({color:15131296,emissive:13030506,emissiveIntensity:2.2})),this.fluoroTube.rotation.z=Math.PI/2,this.fluoroTube.position.set(0,2.78,.15),this.scene.add(this.fluoroTube),this.scene.add(this.box(1.95,.04,.12,this.mat(2764850,{metal:.4}),0,2.86,.15,!1)),this.intercomGroup=new mt;const Kt=this.mat(11569736,{metal:.7,rough:.5,emissive:3811856,emissiveIntensity:.3,map:this.grimeMap("rust")}),Cn=this.box(.34,.26,.16,Kt,0,.02,0,!1);this.intercomGroup.add(Cn);for(let we=0;we<5;we++)this.intercomGroup.add(this.box(.22,.014,.02,this.mat(2760980,{metal:.45}),-.02,-.06+we*.032,.085,!1));this.intercomLamp=new N(new en(.012,8,6),new Ut({color:2498584,emissive:1708554,emissiveIntensity:0,roughness:.85})),this.intercomLamp.position.set(.1,.08,.084),this.intercomLamp.visible=!1,this.intercomGroup.add(this.intercomLamp);const Wi=new N(new De(.012,.012,.16,6),this.mat(2764338,{metal:.7,rough:.35}));Wi.position.set(-.12,.16,.02),Wi.rotation.z=.45,this.intercomGroup.add(Wi);const ki=new N(new en(.028,7,5),this.mat(1842720,{metal:.4,rough:.5}));ki.position.set(-.18,.24,.02),this.intercomGroup.add(ki);const Os=[];for(let we=0;we<=28;we++){const $e=we/28*Math.PI*6;Os.push(new C(.16+Math.cos($e)*.035,-.12-we*.006,.04+Math.sin($e)*.035))}const us=new N(new Ts(new Ss(Os),40,.008,5,!1),this.mat(1316376,{rough:.6}));this.intercomGroup.add(us),this.intercomGroup.position.set(-1.22,1.07,-.82),this.intercomGroup.rotation.y=.25,this.intercomGroup.scale.setScalar(.9),this.intercomGroup.name="intercom",this.intercomGroup.traverse(we=>{we.name="intercom"}),this.scene.add(this.intercomGroup);const bn=new mt;bn.name="menu-legacy-props",this.menuLegacyGroup=bn;const ht=this.mat(6976118,{metal:.62,rough:.55,map:this.grimeMap("rust")}),lt=this.box(.85,.78,.7,ht,-1.55,1.37,.05);lt.name="safe",bn.add(lt);const hi=this.box(.72,.64,.04,this.mat(7634048,{metal:.6,rough:.52,map:this.grimeMap("rust")}),-1.55,1.37,.41);hi.name="safe",bn.add(hi);const fs=this.box(.34,.035,.05,this.mat(658446),-1.55,1.57,.44,!1);fs.name="safe",bn.add(fs);const ni=new N(new Et(.7,.27),new vn({map:this.safeLedTex}));ni.position.set(-1.55,1.3,.438),ni.name="safe",bn.add(ni);for(const[we,$e]of[[-1.86,1.63],[-1.24,1.63],[-1.86,1.11],[-1.24,1.11]]){const it=new N(new De(.025,.025,.03,6),this.mat(9080982,{metal:.8}));it.rotation.x=Math.PI/2,it.position.set(we,$e,.44),it.name="safe",bn.add(it)}const ii=this.mat(6964784,{rough:.88,map:this.grimeMap("wood")}),Xt=this.box(1.15,1.15,.08,ii,1.72,1.55,-.55);Xt.name="shelf",bn.add(Xt);const si=this.box(.05,1.2,.46,ii,1.14,1.55,-.32);si.name="shelf",bn.add(si);const ps=this.box(.05,1.2,.46,ii,2.3,1.55,-.32);ps.name="shelf",bn.add(ps);for(let we=0;we<3;we++){const $e=this.box(1.15,.04,.42,ii,1.72,1.05+we*.38,-.32);$e.name="shelf",bn.add($e)}this.scene.add(bn),this.priceStickers=[];const ui=document.createElement("canvas");ui.width=256,ui.height=128;const kn=ui.getContext("2d");kn.fillStyle="#12080e",kn.fillRect(0,0,256,128),kn.font="900 78px Impact, sans-serif",kn.textAlign="center",kn.textBaseline="middle",kn.fillStyle="#ff4f9a",kn.shadowColor="#ff4f9a",kn.shadowBlur=18,kn.fillText("7s",128,68);const Fs=Jc(ui);this.neonSign=new N(new Et(.62,.31),new Ut({map:Fs,emissive:16723834,emissiveIntensity:.15,emissiveMap:Fs,roughness:.4})),this.neonSign.position.set(1.72,2.02,-.48),this.neonSign.visible=!1,this.scene.add(this.neonSign),this.laser=new N(new je(1.35,.012,.02),new vn({color:16720452,transparent:!0,opacity:.9})),this.laser.visible=!1,this.laser.position.set(0,1.02,.22),this.scene.add(this.laser),this.buildRouteMan(),this.buildExplorationRoom(),this.paintSafeLed()}makeRelicProp(e){const t=new mt,i=(a,r)=>new Ut({color:a,metalness:(r==null?void 0:r.metal)??.15,roughness:(r==null?void 0:r.rough)??.6,emissive:(r==null?void 0:r.emissive)??0,emissiveIntensity:(r==null?void 0:r.ei)??1,transparent:(r==null?void 0:r.opacity)!==void 0,opacity:(r==null?void 0:r.opacity)??1}),s=(a,r=0,o=0,l=0)=>(a.position.set(r,o+.03,l),t.add(a),a);if(e==="rigged_scanner"){t.scale.setScalar(1.18);const a=s(new N(new je(.045,.11,.04),i(1711134,{rough:.7})),-.01,.05,.01);a.rotation.x=.35,s(new N(new je(.018,.03,.02),i(12859954)),.012,.07,.03),s(new N(new je(.07,.045,.11),i(1316376,{metal:.35,rough:.45})),0,.115,-.01);const r=s(new N(new je(.078,.05,.04),i(789775,{metal:.3})),0,.12,-.07);r.rotation.x=-.2,s(new N(new je(.07,.016,.018),i(16720452,{emissive:16715816,ei:4.2})),0,.118,.062)}else if(e==="blacklight_bulb")s(new N(new De(.008,.008,.08,5),i(1710618)),0,.16,0),s(new N(new De(.028,.032,.045,8),i(12103840,{metal:.85,rough:.28})),0,.105,0),s(new N(new De(.03,.03,.012,8),i(9077880,{metal:.8,rough:.3})),0,.078,0),s(new N(new en(.048,8,6),i(4857984,{emissive:8011263,ei:1.6,rough:.35})),0,.03,0).scale.set(1,1.25,1),s(new N(new en(.012,6,4),i(14731519,{emissive:13213951,ei:3})),0,.03,0);else if(e==="magnetic_quarter"){const a=s(new N(new Dn(.045,.014,6,10,Math.PI),i(9313832,{metal:.35,rough:.45})),0,.03,0);a.rotation.z=Math.PI,s(new N(new je(.022,.03,.022),i(13686492,{metal:.8,rough:.25})),-.045,.02,0),s(new N(new je(.022,.03,.022),i(13686492,{metal:.8,rough:.25})),.045,.02,0);const r=s(new N(new De(.042,.042,.01,14),i(14015972,{metal:.9,rough:.22})),0,.07,.01);r.rotation.x=Math.PI/2-.45;const o=s(new N(new Dn(.04,.005,5,14),i(15922936,{metal:.95,rough:.18})),0,.07,.012);o.rotation.x=-.45}else if(e==="neon_7s"){s(new N(new je(.15,.1,.025),i(1709080,{metal:.45,rough:.4})),0,.07,0),s(new N(new je(.13,.08,.01),i(2756632,{emissive:3803156,ei:.4})),0,.07,.016);const a=i(16732042,{emissive:16723834,ei:2.6,rough:.3});s(new N(new je(.055,.01,.012),a),-.012,.1,.026);const r=s(new N(new je(.01,.055,.012),a),.012,.072,.026);r.rotation.z=-.35,s(new N(new je(.028,.008,.01),a),.038,.055,.026),s(new N(new je(.04,.03,.03),i(2763310,{metal:.5})),0,.012,.01)}else if(e==="copper_penny")for(let a=0;a<4;a++){const r=s(new N(new De(.04,.042,.012,12),i(a%2?11889210:9260584,{metal:.75,rough:.38})),0,.012+a*.014,0);r.rotation.y=a*.3;const o=s(new N(new Dn(.04,.004,4,12),i(13666898,{metal:.8,rough:.3})),0,.018+a*.014,0);o.rotation.x=Math.PI/2}else if(e==="razor_blade"){const a=s(new N(new je(.16,.01,.07),i(16054524,{metal:1,rough:.06,emissive:12044500,ei:.85})),0,.028,0);a.rotation.y=.2,a.rotation.z=.44;const r=s(new N(new je(.155,.004,.008),i(16777215,{metal:1,rough:.04,emissive:16777215,ei:1.4})),0,.034,.03);r.rotation.y=.2,r.rotation.z=.44,s(new N(new je(.018,.008,.012),i(1711650)),0,.022,0),s(new N(new je(.012,.008,.01),i(1711650)),-.032,.022,0),s(new N(new je(.012,.008,.01),i(1711650)),.032,.022,0),s(new N(new je(.13,.003,.006),i(16777215,{metal:.9,rough:.1})),0,.024,.026)}else if(e==="loaded_die"){s(new N(new je(.075,.075,.075),i(16052194,{rough:.45})),0,.045,0);const a=i(1709072,{rough:.5}),r=(o,l,c)=>s(new N(new en(.007,5,4),a),o,l,c);r(-.02,.062,.039),r(.02,.062,.039),r(0,.045,.039),r(-.02,.028,.039),r(.02,.028,.039),r(-.016,.084,-.014),r(.016,.084,.014),r(.039,.06,-.016),r(.039,.045,0),r(.039,.03,.016)}else if(e==="corner_hustler"){for(let a=0;a<3;a++){const r=s(new N(new je(.12,.006,.055),i(a===1?4164178:3108416,{rough:.7})),0,.012+a*.008,a*.004);r.rotation.y=(a-1)*.08}s(new N(new je(.028,.04,.07),i(13936714,{metal:.85,rough:.28})),0,.028,0),s(new N(new je(.05,.012,.03),i(15786672,{rough:.6})),.02,.036,0)}else if(e==="row_sweeper"){const a=s(new N(new je(.035,.03,.09),i(2761760,{rough:.75})),0,.03,.03);a.rotation.x=-.25,s(new N(new je(.13,.012,.028),i(12964054,{metal:.85,rough:.22})),0,.02,-.03),s(new N(new je(.13,.01,.012),i(1842206,{rough:.8})),0,.012,-.046)}else if(e==="counterfeit_stamp")s(new N(new De(.016,.022,.07,8),i(7029286,{rough:.55})),0,.09,0),s(new N(new en(.024,7,5),i(8014378,{rough:.5})),0,.13,0),s(new N(new De(.03,.03,.016,8),i(13214282,{metal:.85,rough:.28})),0,.05,0),s(new N(new je(.07,.022,.05),i(9052208,{rough:.7})),0,.028,0),s(new N(new je(.062,.01,.042),i(12855352,{emissive:5902360,ei:.4})),0,.012,0);else if(e==="ice_veins"){const a=s(new N(new De(.042,.034,.07,8),i(15921386,{rough:.85})),0,.04,0);a.castShadow=!0,s(new N(new De(.044,.044,.01,8),i(14999766,{rough:.8})),0,.076,0);const r=i(12577023,{rough:.15,metal:.05,emissive:4890840,ei:.35,opacity:.82});s(new N(new je(.028,.03,.028),r),-.012,.09,.004).rotation.set(.4,.5,.2),s(new N(new je(.024,.034,.024),r),.014,.095,-.006).rotation.set(-.3,.2,.5);const c=s(new N(new gl(.018,0),r),0,.108,.01);c.rotation.y=.6}else if(e==="pawned_ring"){const a=s(new N(new Dn(.038,.009,6,14),i(14727242,{metal:.9,rough:.22})),0,.05,0);a.rotation.x=Math.PI/2-.5,s(new N(new gl(.022,0),i(6950944,{metal:.35,rough:.2,emissive:4851732,ei:.6})),0,.085,.012).scale.set(1,.8,1),s(new N(new De(.016,.02,.012,6),i(13938506,{metal:.85,rough:.25})),0,.07,.008)}else s(new N(new je(.08,.06,.06),i(8947848)),0,.04,0);return t}paintSafeLed(){const e=this.safeLedCanvas.getContext("2d");e.fillStyle="#1a0508",e.fillRect(0,0,256,96),e.strokeStyle="#5a141c",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle="#ff4438",e.font="900 44px Courier New, monospace",e.textAlign="center",e.fillText("LOCKED",128,64),this.safeLedTex.needsUpdate=!0}setLightningOverride(e){this.lightningOverride=e}addRimOutline(e,t=1){const i=this.rimUniform;return e.onBeforeCompile=s=>{s.uniforms.uRimBoost=i,s.fragmentShader=`uniform float uRimBoost;
`+s.fragmentShader.replace("#include <dithering_fragment>",`float _fres = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 2.35);
          gl_FragColor.rgb += vec3(0.54, 0.62, 0.68) * _fres * (uRimBoost * ${t.toFixed(2)});
          #include <dithering_fragment>`)},e}makeRouteManTex(e){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");let s=e==="coat"?41:e==="hood"?59:73;const a=()=>(s=s*16807%2147483647,s%1e3/1e3);if(e==="coat"||e==="hood"){i.fillStyle=e==="hood"?"#262829":"#2d3032",i.fillRect(0,0,128,128);for(let l=0;l<128;l+=2){const c=Math.floor(34+a()*24);i.fillStyle=`rgba(${c},${c},${c},0.42)`,i.fillRect(l,0,1,128)}for(let l=0;l<128;l+=2){const c=Math.floor(24+a()*20);i.fillStyle=`rgba(${c},${c},${c},0.34)`,i.fillRect(0,l,128,1)}for(let l=0;l<28;l++){const c=a()*128,d=a()*128,h=8+a()*24,u=5+a()*20;i.fillStyle=a()>.44?"rgba(84,86,88,0.28)":"rgba(12,13,14,0.48)",i.fillRect(c,d,h,u)}for(let l=0;l<12;l++){const c=a()*128,d=a()*128,h=(a()-.5)*46,u=16+a()*34;i.lineWidth=3,i.strokeStyle="rgba(10,11,12,0.72)",i.beginPath(),i.moveTo(c,d),i.lineTo(c+h,d+u),i.stroke(),i.lineWidth=1.5,i.strokeStyle="rgba(96,98,100,0.38)",i.beginPath(),i.moveTo(c+2,d),i.lineTo(c+h+2,d+u),i.stroke()}const o=(l,c,d,h)=>{i.strokeStyle="rgba(8,9,10,0.92)",i.lineWidth=3,i.beginPath(),i.moveTo(l,c),i.lineTo(d,h),i.stroke(),i.strokeStyle="rgba(162,165,166,0.80)",i.lineWidth=1.8,i.setLineDash([4,3]),i.beginPath(),i.moveTo(l+2.5,c),i.lineTo(d+2.5,h),i.stroke(),i.setLineDash([])};e==="coat"?(o(32,0,32,128),o(96,0,96,128),o(0,42,128,42),o(0,92,128,92)):(o(64,0,64,128),o(20,0,24,128),o(108,0,104,128));for(let l=0;l<280;l++){const c=Math.floor(18+a()*56);i.fillStyle=`rgba(${c},${c},${c},0.34)`,i.fillRect(a()*128,a()*128,2,2)}}else{i.fillStyle="#909392",i.fillRect(0,0,128,128);for(let o=0;o<420;o++){const l=Math.floor(114+a()*52);i.fillStyle=`rgba(${l},${l+2},${l+1},0.38)`,i.fillRect(a()*128,a()*128,2,2)}i.strokeStyle="rgba(34,35,34,0.68)",i.lineWidth=1.8;for(let o=0;o<12;o++){const l=10+o*10+a()*3;i.beginPath(),i.moveTo(0,l),i.quadraticCurveTo(64,l+(a()-.5)*6,128,l+(a()-.5)*4),i.stroke()}i.strokeStyle="rgba(42,43,42,0.72)",i.lineWidth=1.6;for(const o of[38,64,90])i.beginPath(),i.moveTo(o,12),i.lineTo(o,116),i.stroke();for(let o=0;o<10;o++)i.fillStyle="rgba(176,178,176,0.20)",i.fillRect(a()*96,a()*108,14+a()*18,5+a()*6)}const r=new wt(t);return r.magFilter=st,r.minFilter=st,r.wrapS=es,r.wrapT=es,r.colorSpace=Je,r}makeLoftGeo(e,t=16,i=!1,s=!1){const a=[],r=[],o=[],l=t+1;for(let d=0;d<e.length;d++){const h=e[d],u=d/Math.max(1,e.length-1),f=h.cx??0,v=h.cz??0,x=h.shoulder??0,m=h.tiltZ??0,p=h.fold??0;for(let y=0;y<=t;y++){const A=y/t,T=A*Math.PI*2,b=Math.cos(T),_=Math.sin(T),g=p*(Math.sin(T*5+d*.85)*.55+Math.cos(T*3-d*.5)*.45),S=_>0?1+.05*_:1-.06*-_,L=f+b*(h.rx+g),R=v+_*(h.rz*S+g*.55),U=h.y-x*Math.pow(Math.abs(b),1.8)+m*b;a.push(L,U,R),r.push(A*2,u*2)}}for(let d=0;d<e.length-1;d++)for(let h=0;h<t;h++){const u=d*l+h,f=u+1,v=(d+1)*l+h,x=v+1;o.push(u,v,f,f,v,x)}if(i&&e.length>0){const d=e[e.length-1],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,1);const u=(e.length-1)*l;for(let f=0;f<t;f++)o.push(u+f,h,u+f+1)}if(s&&e.length>0){const d=e[0],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,0);for(let u=0;u<t;u++)o.push(u+1,h,u)}const c=new un;return c.setAttribute("position",new St(a,3)),c.setAttribute("uv",new St(r,2)),c.setIndex(o),c.computeVertexNormals(),c}makeTaperedTubeGeo(e,t,i=12,s=10){const a=new Ss(e),r=a.computeFrenetFrames(i,!1),o=[],l=[],c=[],d=s+1;for(let u=0;u<=i;u++){const f=u/i,v=a.getPointAt(f),x=r.normals[u],m=r.binormals[u];for(let p=0;p<=s;p++){const y=p/s,A=y*Math.PI*2,T=t(f,A),b=Math.sin(A),_=Math.cos(A),g=v.x+T*(_*x.x+b*m.x),S=v.y+T*(_*x.y+b*m.y),L=v.z+T*(_*x.z+b*m.z);o.push(g,S,L),l.push(y,f*2)}}for(let u=0;u<i;u++)for(let f=0;f<s;f++){const v=u*d+f,x=v+1,m=(u+1)*d+f,p=m+1;c.push(v,m,x,x,m,p)}const h=new un;return h.setAttribute("position",new St(o,3)),h.setAttribute("uv",new St(l,2)),h.setIndex(c),h.computeVertexNormals(),h}buildGlovedHand(e,t,i,s){const a=new mt,r=new N(new De(.048,.062,.155,10),i);r.rotation.x=Math.PI/2,r.position.set(0,.008,-.072),a.add(r);const o=new N(new Dn(.053,.0085,6,12),s);o.position.set(0,.008,-.03),a.add(o);const l=new je(.128,.044,.104,4,2,4),c=l.attributes.position;for(let x=0;x<c.count;x++){let m=c.getX(x),p=c.getY(x),y=c.getZ(x);const A=(y+.052)/.104;m*=.82+A*.22;const T=1-Math.pow(Math.abs(m)/.072,2)*.26;p*=T,p>0&&(p+=Math.sin(A*Math.PI)*.008),c.setXYZ(x,m,p,y)}l.computeVertexNormals();const d=new N(l,t);d.position.set(0,.008,.022),a.add(d);for(const x of[-.028,0,.028]){const m=new N(new je(.005,.006,.072),s);m.position.set(x,.031,.022),a.add(m)}const h=[{x:-.056*e,len:.082,r:.0112,splay:-.01*e,drop:.008},{x:-.019*e,len:.094,r:.0118,splay:-.003*e,drop:.01},{x:.019*e,len:.088,r:.0114,splay:.004*e,drop:.009},{x:.054*e,len:.072,r:.0102,splay:.012*e,drop:.007}];for(const x of h){const m=new N(new en(x.r*1.15,7,6),t);m.scale.set(1,.78,1),m.position.set(x.x,.018,.07),a.add(m);const p=[new C(x.x,.014,.07),new C(x.x+x.splay*.55,.006,.07+x.len*.55),new C(x.x+x.splay,-x.drop,.07+x.len)],y=this.makeTaperedTubeGeo(p,T=>x.r*(1-T*.18),6,8);a.add(new N(y,t));const A=new N(new en(x.r*.85,7,6),t);A.position.set(x.x+x.splay,-x.drop,.07+x.len),a.add(A)}const u=[new C(-.062*e,.008,.006),new C(-.098*e,.002,.048),new C(-.106*e,-.012,.088)],f=this.makeTaperedTubeGeo(u,x=>.0135*(1-x*.18),6,8);a.add(new N(f,t));const v=new N(new en(.0112,7,6),t);return v.position.set(-.106*e,-.012,.088),a.add(v),a}makeTellerGlassTex(){const e=document.createElement("canvas");e.width=512,e.height=384;const t=e.getContext("2d");let i=317;const s=()=>(i=i*16807%2147483647,i%1e3/1e3);t.fillStyle="rgba(18, 24, 22, 0.14)",t.fillRect(0,0,512,384);const a=t.createRadialGradient(256,184,116,256,192,312);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.78,"rgba(24, 30, 26, 0.16)"),a.addColorStop(1,"rgba(12, 16, 14, 0.48)"),t.fillStyle=a,t.fillRect(0,0,512,384),t.save(),t.fillStyle="rgba(218, 232, 222, 0.13)",t.beginPath(),t.moveTo(36,0),t.lineTo(108,0),t.lineTo(28,384),t.lineTo(-28,384),t.closePath(),t.fill(),t.fillStyle="rgba(226, 238, 228, 0.17)",t.beginPath(),t.moveTo(128,0),t.lineTo(156,0),t.lineTo(72,384),t.lineTo(48,384),t.closePath(),t.fill(),t.fillStyle="rgba(214, 228, 220, 0.11)",t.beginPath(),t.moveTo(328,0),t.lineTo(384,0),t.lineTo(284,384),t.lineTo(232,384),t.closePath(),t.fill(),t.fillStyle="rgba(232, 242, 236, 0.15)",t.beginPath(),t.moveTo(404,0),t.lineTo(424,0),t.lineTo(328,384),t.lineTo(310,384),t.closePath(),t.fill(),t.restore();const r=(l,c,d,h)=>{const u=t.createRadialGradient(l,c+d*.3,0,l,c+d*.25,d*1.45);u.addColorStop(0,`rgba(8, 12, 12, ${(h*.58).toFixed(2)})`),u.addColorStop(1,"rgba(8, 12, 12, 0)"),t.fillStyle=u,t.beginPath(),t.ellipse(l,c+d*.24,d*1.32,d*1.5,0,0,Math.PI*2),t.fill();const f=t.createRadialGradient(l-d*.16,c+d*.18,d*.08,l,c,d*1.15);f.addColorStop(0,`rgba(238, 248, 244, ${Math.min(.95,h*1.05).toFixed(2)})`),f.addColorStop(.52,`rgba(198, 214, 210, ${(h*.48).toFixed(2)})`),f.addColorStop(1,"rgba(186, 204, 200, 0)"),t.fillStyle=f,t.beginPath(),t.ellipse(l,c,d,d*1.24,0,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(248, 255, 252, ${Math.min(.92,h*.95).toFixed(2)})`,t.beginPath(),t.arc(l-d*.18,c+d*.26,Math.max(.8,d*.3),0,Math.PI*2),t.fill()};for(let l=0;l<36;l++){let c=16+s()*480;const d=s()*250,h=52+s()*112,u=8,f=[[c,d]];for(let p=1;p<=u;p++)c+=(s()-.46)*5.2,f.push([c,d+h*p/u]);const v=.3+s()*.22,x=1.7+s()*1.1;t.strokeStyle=`rgba(10, 14, 14, ${(v*.45).toFixed(2)})`,t.lineWidth=x+1.4,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(f[0][0]+1.2,f[0][1]);for(let p=1;p<f.length;p++)t.lineTo(f[p][0]+1.2,f[p][1]);t.stroke();const m=t.createLinearGradient(f[0][0],d,c,d+h);m.addColorStop(0,"rgba(208, 224, 220, 0)"),m.addColorStop(.28,`rgba(216, 232, 228, ${(v*.72).toFixed(2)})`),m.addColorStop(1,`rgba(238, 248, 244, ${Math.min(.85,v*1.32).toFixed(2)})`),t.strokeStyle=m,t.lineWidth=x,t.beginPath(),t.moveTo(f[0][0],f[0][1]);for(let p=1;p<f.length;p++)t.lineTo(f[p][0],f[p][1]);t.stroke(),r(c,d+h,3.4+s()*2.6,.62+s()*.28)}for(let l=0;l<120;l++){const c=12+s()*488,d=10+s()*364,h=2+s()*2.8;r(c,d,h,.42+s()*.34)}const o=new wt(e);return o.magFilter=wn,o.minFilter=wn,o.colorSpace=Je,o}buildTellerWindow(){const e=new mt;e.name="teller-window";const t=this.mat(3554109,{metal:.25,rough:.78,map:this.grimeMap("rust"),emissive:526859,emissiveIntensity:.25}),i=this.mat(5396571,{metal:.3,rough:.7,emissive:790032,emissiveIntensity:.22}),s=this.mat(1316376,{rough:.95}),a=this.mat(5001814,{metal:.36,rough:.66,map:this.grimeMap("rust"),emissive:790032,emissiveIntensity:.24}),r=this.mat(6449776,{metal:.42,rough:.58,map:this.grimeMap("rust"),emissive:1053462,emissiveIntensity:.24}),o=new vn({color:395016}),l=this.mat(3813928,{rough:.9,metal:.04,map:this.grimeMap("wall"),emissive:526085,emissiveIntensity:.18});this.mat(4475212,{metal:.2,rough:.88,emissive:658445,emissiveIntensity:.22});const c=-1.55,d=-1.04,h=1.04,u=1.6,f=2.5,v=h-d,x=f-u,m=(f+u)*.5;for(const _ of[d,h])e.add(this.box(.095,x+.55,.12,t,_,m-.12,c,!1)),e.add(this.box(.016,x,.08,i,_+(_<0?.052:-.052),m,c+.025,!1)),e.add(this.box(.014,x,.04,s,_+(_<0?.062:-.062),m,c+.01,!1));e.add(this.box(v+.24,.09,.13,t,0,f+.032,c,!1)),e.add(this.box(v,.016,.08,i,0,f-.012,c+.025,!1)),e.add(this.box(v+.22,.03,.09,t,0,u,c,!1)),e.add(this.box(v,.008,.06,i,0,u+.016,c+.022,!1));const p=.54,y=Math.max(.1,h-p);for(const _ of[-1,1]){const g=_*(p+y*.5);e.add(this.box(y,.3,.14,l,g,u-.165,c+.02,!1)),e.add(this.box(y,.028,.18,t,g,u-.02,c+.03,!1))}const A=this.makeTellerGlassTex(),T=new N(new Et(v-.06,x-.03),new vn({map:A,transparent:!0,depthWrite:!1,opacity:1}));T.position.set(0,m,c+.012),T.renderOrder=2,e.add(T),e.add(this.box(v+.26,.66,.26,l,0,u-.5,c+.06,!1));const b=p*2;e.add(this.box(b+.14,.036,.13,r,0,u-.03,c+.025,!1)),e.add(this.box(b-.02,.145,.06,o,0,u-.115,c-.01,!1));for(const _ of[-1,1])e.add(this.box(.062,.195,.13,r,_*(p+.028),u-.115,c+.025,!1));e.add(this.box(b+.02,.038,.54,a,0,u-.195,c+.14,!1)),e.add(this.box(b+.1,.048,.056,r,0,u-.18,c+.4,!1));for(const _ of[-1,1])e.add(this.box(.048,.088,.44,a,_*(p+.006),u-.152,c+.19,!1)),e.add(this.box(.018,.092,.44,r,_*(p+.024),u-.148,c+.19,!1));e.visible=!1,this.scene.add(e)}buildHeavyHood(e,t){const i=new mt,s=11,a=18,r=[],o=[],l=[],c=a+1;for(let f=0;f<s;f++){const v=f/(s-1),x=-.07+v*.44;let m,p;if(v<.25){const A=v/.25;m=.275-A*.085,p=.205-A*.045}else if(v<.72){const A=(v-.25)/.47;m=.19+Math.sin(A*Math.PI)*.025,p=.165+Math.sin(A*Math.PI)*.032}else{const A=(v-.72)/.28;m=.19*(1-A*.88),p=.165*(1-A*.75)}const y=.77*Math.PI+(v>.75?(v-.75)/.25*.23*Math.PI:0);for(let A=0;A<=a;A++){const T=A/a,b=-y+T*(y*2),_=Math.sin(b),g=Math.cos(b),S=Math.sin(b*5+v*2.2)*.013*(1-v*.5)+Math.cos(b*3-v*3)*.011;let L=_*(m+S),R=-g*(p+S*.7),U=x;const O=Math.pow(Math.abs(T-.5)*2,2.2);if(v>.18&&v<.92&&(R+=O*(.042+Math.sin(v*Math.PI)*.028)),L-=v*.014,v>.65){const I=(v-.65)/.35;U+=I*.024*(1-Math.abs(_)*.7),R-=I*.028*Math.max(0,g)}if(v<.28){const I=1-v/.28;U-=I*.045*Math.abs(_)}r.push(L,U,R),o.push(T*2,v*2)}}for(let f=0;f<s-1;f++)for(let v=0;v<a;v++){const x=f*c+v,m=x+1,p=(f+1)*c+v,y=p+1;l.push(x,m,p,m,y,p)}const d=new un;d.setAttribute("position",new St(r,3)),d.setAttribute("uv",new St(o,2)),d.setIndex(l),d.computeVertexNormals(),i.add(new N(d,e));for(const f of[-1,1]){const v=[new C(f*.012-.01,.382,.142),new C(f*.115-.008,.305,.146),new C(f*.168-.005,.175,.128),new C(f*.175,.035,.118),new C(f*.215,-.055,.078)],x=this.makeTaperedTubeGeo(v,(m,p)=>(.03+m*.018)*(1+.26*Math.cos(p*2+m*4)),12,8);i.add(new N(x,e))}const h=new N(new en(.118,12,10),t);h.scale.set(.86,1.24,.96),h.position.set(0,.175,.015),i.add(h);const u=new N(new De(.125,.155,.24,10),t);return u.position.set(0,.06,0),i.add(u),i}buildRouteMan(){const e=new mt,t=this.makeRouteManTex("coat"),i=this.makeRouteManTex("hood"),s=this.makeRouteManTex("glove"),a=this.addRimOutline(this.mat(12895940,{rough:.9,metal:.02,map:t,emissive:789773,emissiveIntensity:.26}),.95),r=this.addRimOutline(this.mat(10132634,{rough:.92,metal:.02,map:t,emissive:526601,emissiveIntensity:.22}),.85),o=this.addRimOutline(this.mat(11711666,{rough:.9,metal:.02,map:i,emissive:592394,emissiveIntensity:.24}),1.15);o.side=Nn;const l=new vn({color:263430}),c=this.mat(10791079,{rough:.88,metal:0,map:s,emissive:2763820,emissiveIntensity:.38}),d=this.mat(8290945,{rough:.9,metal:0,map:s,emissive:1974304,emissiveIntensity:.32}),h=this.mat(5001296,{rough:.92,metal:0,emissive:1053202,emissiveIntensity:.22}),u=this.makeLoftGeo([{y:.56,rx:.305,rz:.168,cz:-.05,fold:.014},{y:.8,rx:.3,rz:.168,cz:-.035,fold:.012},{y:1.04,rx:.312,rz:.176,cz:-.01,fold:.011},{y:1.24,rx:.34,rz:.188,cz:.022,tiltZ:.014,fold:.009},{y:1.37,rx:.362,rz:.186,cz:.042,shoulder:.02,tiltZ:.022,fold:.007},{y:1.44,rx:.328,rz:.162,cz:.048,shoulder:.034,tiltZ:.02,fold:.005},{y:1.5,rx:.225,rz:.135,cz:.054,shoulder:.022,tiltZ:.012},{y:1.55,rx:.145,rz:.12,cz:.058}],16,!0,!1);e.add(new N(u,a));const f=[new C(.018,1.49,.172),new C(.014,1.32,.205),new C(.01,1.12,.192),new C(.008,.94,.172)],v=this.makeTaperedTubeGeo(f,(O,I)=>.034*(1+.45*Math.cos(I*2)),10,6);e.add(new N(v,r));const x=[new C(-.31,1.34,.07),new C(-.16,1.37,.175),new C(0,1.38,.195),new C(.16,1.39,.175),new C(.31,1.37,.07)],m=this.makeTaperedTubeGeo(x,()=>.014,12,6);e.add(new N(m,r));for(const O of[-1,1]){const I=O===1?.022:-.016,V=O===1?.024:0,X=O===1?-.015:0,te=new en(.114,10,8);te.scale(1.06,.94,1.08);const W=new N(te,a);W.position.set(O*.298,1.35+I,.032),e.add(W);const re=[new C(O*.284,1.36+I,.024),new C(O*.344,1.23+I*.5,.062),new C(O*.326,1.12,.145),new C(O*.264,1.115,.265+V*.4),new C(O*.222+X,1.12,.395+V*.5)],B=this.makeTaperedTubeGeo(re,(Te,Pe)=>{const Q=.104*(1-Te)+.066*Te,ge=Math.exp(-Math.pow((Te-.46)*5,2))*.012*Math.sin(Pe*3);return Q+ge},14,10);e.add(new N(B,a));const se=new N(new De(.068,.074,.075,10),r);se.position.set(O*.222+X,1.122,.405+V*.5),se.rotation.set(Math.PI/2+.06,0,O*.22),this.collectorCoatCuffs.push(se),e.add(se),!this.collectorGloveMat&&c instanceof Ut&&(this.collectorGloveMat=c,this.collectorGloveSeatedHex=c.color.getHex()),!this.collectorCuffMat&&d instanceof Ut&&(this.collectorCuffMat=d,this.collectorCuffSeatedHex=d.color.getHex());const ae=this.buildGlovedHand(O,c,d,h);ae.position.set(O*.2+X,1.122,.562+V),ae.rotation.set(.18,-O*.26,O*.04),ae.scale.setScalar(1.18),this.collectorHands.push({obj:ae,side:O,seatedX:O*.2+X,seatedY:1.122,seatedZ:.562+V}),e.add(ae)}const p=this.buildHeavyHood(o,l);p.position.set(-.008,1.54,.068),p.rotation.set(.14,-.06,.055),e.add(p),e.rotation.y=.065,e.position.set(0,this.routeManBaseY,-2.02),e.scale.setScalar(1.04),e.visible=!1,e.name="route-man",this.routeMan=e,this.scene.add(e);const y=new Lt(14475486,1.35,2.2,1.65);y.position.set(0,1.52,-1.06),y.name="route-man-lamp",y.visible=!1,this.scene.add(y);const A=new Lt(15132902,6.2,4.6,1.25);A.position.set(.76,2.58,-2.38),A.name="route-man-rim",A.visible=!1,this.scene.add(A);const T=new Lt(15247464,1.8,2.8,1.5);T.position.set(-.95,2.02,-.45),e.add(T);const b=new Lt(15001316,2.45,3.6,1.35);b.position.set(-.52,1.72,.82),e.add(b),this.lightningKey=new Lt(14215418,0,1.45,2),this.lightningKey.position.set(-.38,1.98,.14),e.add(this.lightningKey),this.lightningBack=new Lt(13164799,0,2.6,1.6),this.lightningBack.position.set(.52,2.15,-.62),e.add(this.lightningBack);const _=document.createElement("canvas");_.width=128,_.height=128;const g=_.getContext("2d"),S=g.createLinearGradient(0,0,0,128);S.addColorStop(0,"rgba(196, 220, 246, 0.92)"),S.addColorStop(.45,"rgba(162, 192, 224, 0.78)"),S.addColorStop(.82,"rgba(110, 138, 168, 0.35)"),S.addColorStop(1,"rgba(60, 80, 102, 0.0)"),g.fillStyle=S,g.fillRect(0,0,128,128);const L=g.createRadialGradient(42,34,6,42,34,54);L.addColorStop(0,"rgba(235, 246, 255, 0.55)"),L.addColorStop(1,"rgba(235, 246, 255, 0)"),g.fillStyle=L,g.fillRect(0,0,128,128);const R=new wt(_);R.colorSpace=Je,this.lightningSkyMat=new vn({map:R,transparent:!0,opacity:0,depthWrite:!1});const U=new N(new Et(4.8,2),this.lightningSkyMat);U.position.set(0,1.85,-1.65),e.add(U),this.buildTellerWindow()}registerInteractable(e,t,i,s,a,r,o){o.userData.interactId=e,o.traverse(l=>{l.userData.interactId=e}),this.interactables.push({id:e,label:t,note:i,anchor:s,focusPos:a,focusLook:r,meshes:[o]})}drawMarkOnCanvas(e,t,i,s,a){e.save(),e.strokeStyle="#621812",e.lineWidth=Math.max(2,a*.22),e.lineCap="round",e.lineJoin="round",t==="window"?(e.beginPath(),e.arc(i,s,a*.85,0,Math.PI*2),e.stroke(),e.lineWidth=Math.max(1.2,a*.12),e.beginPath(),e.arc(i-a*.15,s-a*.1,a*.45,Math.PI*.9,Math.PI*1.55),e.stroke()):t==="shelf"?(e.beginPath(),e.moveTo(i,s-a*.88),e.lineTo(i+a*.88,s+a*.78),e.lineTo(i-a*.88,s+a*.78),e.closePath(),e.stroke(),e.lineWidth=Math.max(1.2,a*.12),e.beginPath(),e.moveTo(i,s-a*.22),e.lineTo(i,s+a*.42),e.stroke()):(e.beginPath(),e.moveTo(i-a*.76,s-a*.76),e.lineTo(i+a*.76,s+a*.76),e.moveTo(i+a*.76,s-a*.76),e.lineTo(i-a*.76,s+a*.76),e.stroke()),e.restore()}redrawBreakerSign(e){if(!this.breakerSignCanvas||!this.breakerSignTex)return;const t=this.breakerSignCanvas.getContext("2d");t.fillStyle=e?"#5f8c54":"#c89b2a",t.fillRect(0,0,128,48),t.fillStyle="#141414",t.fillRect(4,4,120,40),t.fillStyle=e?"#4e7c44":"#987c2c",t.fillRect(8,8,112,32),t.fillStyle="#141311",t.font="bold 12px monospace",t.fillText("MAIN BREAKER",18,22),t.font="bold 10px monospace",t.fillText(e?"240V - LIVE":"240V - POWER CUT",e?28:14,36),this.breakerSignTex.needsUpdate=!0}redrawSafeLed(e){const t=this.safeLedCanvas.getContext("2d");t.fillStyle="#0e0a0c",t.fillRect(0,0,256,96),t.strokeStyle=e?"#1d5a2e":"#5a141c",t.lineWidth=4,t.strokeRect(4,4,248,88),t.fillStyle=e?"#52e87a":"#ff4438",t.font="900 44px Courier New, monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(e?"OPEN":"LOCKED",128,50),this.safeLedTex.needsUpdate=!0}createOldTicketCanvas(e,t="stuck"){const i=document.createElement("canvas");i.width=192,i.height=108;const s=i.getContext("2d");if(s.fillStyle="#8a7e64",s.fillRect(0,0,192,108),s.fillStyle="rgba(38,28,16,0.24)",s.fillRect(0,0,192,14),s.fillRect(0,92,192,16),s.beginPath(),s.arc(36,86,28,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(164,24,24,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(28,20,12,0.35)",s.lineWidth=2,s.beginPath(),s.moveTo(118,0),s.lineTo(148,108),s.stroke(),s.fillStyle="#481f18",s.fillRect(6,6,180,24),s.strokeStyle="rgba(28,20,12,0.82)",s.lineWidth=3,s.strokeRect(3,3,186,102),s.fillStyle="#b8ab8e",s.font="bold 13px monospace",s.fillText("CASH DROP · VOID",14,23),t!=="stuck"&&t!=="scratchable")s.fillStyle="#cfc3a4",s.fillRect(14,38,86,48),s.strokeStyle="#3a2d1c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.fillStyle="#6e1c16",s.font="bold 36px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(t,57,63),s.textAlign="start",s.textBaseline="alphabetic";else if(t==="stuck"){s.fillStyle="#3a3833",s.fillRect(14,38,86,48),s.strokeStyle="#221e18",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(110,104,92,0.28)",s.lineWidth=3;for(let a=18;a<98;a+=11)s.beginPath(),s.moveTo(a,40),s.lineTo(a-8,84),s.stroke();s.fillStyle="#9c937f",s.font="bold 11px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText("STUCK",57,62),s.textAlign="start",s.textBaseline="alphabetic"}else{s.fillStyle="#565a5c",s.fillRect(14,38,86,48),s.strokeStyle="#282b2c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(165,172,174,0.30)",s.lineWidth=2;for(let a=20;a<92;a+=12)s.beginPath(),s.moveTo(a,44),s.lineTo(a-6,80),s.stroke();s.fillStyle="#1e1913",s.font="bold 11px monospace",s.fillText("SCRATCH",32,66)}s.strokeStyle="rgba(98,24,18,0.58)",s.lineWidth=1.5,s.strokeRect(112,36,36,34),this.drawMarkOnCanvas(s,e,130,53,12),s.fillStyle="#261d14",s.font="bold 8px monospace",s.fillText("NO.0419",152,49),s.fillText("$50 MAX",152,62);for(let a=108;a<180;a+=4)s.fillRect(a,74,a%8===0?2.5:1.2,16);return i}makeOldTicketMesh(e,t){const i=new mt,s=this.createOldTicketCanvas(e,"stuck"),a=new wt(s);a.magFilter=st,a.minFilter=st,a.colorSpace=Je;const r=new N(new je(.28,.005,.16),this.mat(9208426,{rough:.98,map:a}));i.add(r);const o=new N(new je(.056,.005,.02),this.mat(4932404,{rough:.99,metal:0}));return o.position.set(0,.004,-.076),o.rotation.y=.1,i.add(o),i}buildExplorationRoom(){const e=this.mat(6182988,{rough:.94,map:this.grimeMap("wall"),emissive:723464,emissiveIntensity:.22}),t=this.mat(2631202,{rough:.88}),i=this.mat(3159610,{metal:.45,rough:.65,map:this.grimeMap("rust")}),s=this.mat(6049072,{metal:.42,rough:.68}),a=this.mat(2761758,{rough:.92,map:this.grimeMap("wood")}),r=(Y,Re)=>{const Mt=new mt;Mt.add(this.box(Y,Re,.025,i,0,0,0,!1)),Mt.add(this.box(Y-.04,Re-.04,.015,this.mat(1316376,{rough:.95}),0,0,.008,!1));const sn=Math.max(3,Math.floor(Re/.045));for(let gn=0;gn<sn;gn++){const fo=Re*.38-gn/Math.max(1,sn-1)*(Re*.76),zu=this.box(Y-.05,.014,.022,this.mat(4607056,{metal:.4,rough:.6}),0,fo,.014,!1);zu.rotation.x=.45,Mt.add(zu)}return Mt},o=new mt;o.name="window-wall-panels",o.add(this.box(2.04,3.15,.14,e,-2.1,1.56,-1.56,!1)),o.add(this.box(2.04,3.15,.14,e,2.1,1.56,-1.56,!1)),o.add(this.box(2.26,.58,.14,e,0,2.83,-1.56,!1)),o.add(this.box(2.26,1.24,.14,e,0,.62,-1.56,!1)),o.add(this.box(2.04,.12,.16,t,-2.1,.06,-1.55,!1)),o.add(this.box(2.04,.12,.16,t,2.1,.06,-1.55,!1));const l=this.mat(4607314,{metal:.52,rough:.55});o.add(this.box(6.1,.045,.04,t,0,1.18,-1.48,!1)),o.add(this.box(6.2,.12,.18,a,0,2.98,-1.44,!1)),o.add(this.box(2.34,.065,.12,i,0,2.58,-1.48,!1)),o.add(this.box(2.6,.028,.028,l,0,2.84,-1.47,!1)),o.add(this.box(.028,.34,.028,l,-.58,2.74,-1.47,!1)),o.add(this.box(.028,.24,.028,l,0,2.92,-1.47,!1)),o.add(this.box(.11,.11,.05,i,0,2.84,-1.46,!1));const c=r(.42,.22);c.position.set(.56,2.74,-1.47),o.add(c);const d=new mt;d.add(this.box(.1,.08,.06,i,0,.04,0,!1));const h=this.box(.11,.09,.22,this.mat(5920848,{rough:.72,map:this.grimeMap("rust")}),0,-.02,.12,!1);h.rotation.x=.24,h.rotation.y=.16,d.add(h);const u=new N(new De(.026,.028,.04,8),this.mat(1447962,{metal:.5,rough:.3}));u.rotation.x=Math.PI/2+.24,u.position.set(.02,-.045,.23),d.add(u);const f=new N(new en(.009,6,6),new Ut({color:16724008,emissive:14687252,emissiveIntensity:1.8}));f.position.set(-.02,-.01,.23),d.add(f),d.position.set(-.56,2.74,-1.46),o.add(d);const v=document.createElement("canvas");v.width=192,v.height=40;const x=v.getContext("2d");x.fillStyle="#262824",x.fillRect(0,0,192,40),x.strokeStyle="#8a7e5c",x.lineWidth=3,x.strokeRect(3,3,186,34),x.fillStyle="#c8b88a",x.font="bold 15px monospace",x.textAlign="center",x.fillText("EXIT 44 · BOOTH 02",96,26);const m=new wt(v);m.magFilter=st,m.colorSpace=Je;const p=new N(new Et(.56,.12),this.mat(12103836,{rough:.85,map:m}));p.position.set(0,2.52,-1.47),o.add(p);const y=document.createElement("canvas");y.width=512,y.height=160;const A=y.getContext("2d"),T=A.createLinearGradient(0,0,0,160);T.addColorStop(0,"#12100e"),T.addColorStop(.22,"#2a2621"),T.addColorStop(.85,"#23201c"),T.addColorStop(1,"#0d0b09"),A.fillStyle=T,A.fillRect(0,0,512,160);let b=773;const _=()=>(b=b*1664525+1013904223>>>0,b/4294967296);for(let Y=0;Y<1800;Y++){const Re=Math.floor(18+_()*44);A.fillStyle="rgba("+Re+","+Math.floor(Re*.92)+","+Math.floor(Re*.8)+",0.16)",A.fillRect(_()*512,_()*160,2+_()*10,1+_()*4)}for(let Y=0;Y<24;Y++){const Re=100+_()*312,Mt=24+_()*88;A.fillStyle="rgba(48,22,12,0.28)",A.fillRect(Re,0,2+_()*5,Mt)}A.fillStyle="rgba(8,7,6,0.72)";for(const Y of[138,374]){A.fillRect(Y,0,3,160);for(let Re=18;Re<150;Re+=28)A.fillStyle="rgba(10,9,8,0.85)",A.beginPath(),A.arc(Y-9,Re,2.5,0,Math.PI*2),A.fill(),A.beginPath(),A.arc(Y+11,Re,2.5,0,Math.PI*2),A.fill()}const g=new wt(y);g.colorSpace=Je;const S=new N(new Et(2.3,.42),this.mat(8156264,{rough:.88,metal:.22,map:g}));S.position.set(0,1.15,-1.356),o.add(S),o.add(this.box(2.32,.035,.14,this.mat(3552304,{metal:.35,rough:.78,map:this.grimeMap("rust")}),0,1.355,-1.38,!1));const L=document.createElement("canvas");L.width=128,L.height=96;const R=L.getContext("2d");R.fillStyle="#7a7058",R.fillRect(0,0,128,96),R.fillStyle="rgba(28,20,12,0.28)",R.fillRect(0,0,128,12),R.fillRect(0,82,128,14),R.fillStyle="#461b16",R.fillRect(6,6,116,22),R.fillStyle="#b8ae94",R.font="bold 11px monospace",R.fillText("EXACT CHANGE",16,21),R.fillStyle="#241d15",R.font="bold 9px monospace",R.fillText("NO BILLS OVER $20",12,46),R.fillText("AFTER MIDNIGHT",18,62),R.fillText("GLASS STAYS SHUT",14,78);const U=new wt(L);U.magFilter=st,U.colorSpace=Je;const O=new N(new Et(.24,.18),this.mat(8156258,{rough:.96,map:U}));O.position.set(.38,1.18,-1.348),O.rotation.z=-.04,o.add(O);const I=this.makeOldTicketMesh("window","#8a7e64");I.position.set(-.38,1.18,-1.348),I.rotation.set(Math.PI/2,0,.05),o.add(I),this.oldTicketMeshes.window=I.children[0],this.registerInteractable("ticket_window","Old Ticket (Window)","A stained scratch-off ticket taped to the panel below the window.",new C(-.38,1.18,-1.33),new C(-.38,1.18,-.6),new C(-.38,1.07,-1.35),I);const V=new N(new je(1.08,.24,.46),new vn({visible:!1}));V.position.set(0,1.46,-1.3),o.add(V);const X=document.createElement("canvas");X.width=96,X.height=128;const te=X.getContext("2d");te.fillStyle="#9a9078",te.fillRect(0,0,96,128),te.fillStyle="#3a2e20",te.font="bold 10px monospace",te.fillText("REG #2",26,22),this.drawMarkOnCanvas(te,"window",48,46,10),this.drawMarkOnCanvas(te,"shelf",48,76,10),this.drawMarkOnCanvas(te,"door",48,106,10);const W=new wt(X);W.magFilter=st,W.colorSpace=Je;const re=new N(new je(.18,.006,.24),this.mat(10129528,{rough:.94,map:W}));re.position.set(.08,1.425,-1.28),re.rotation.y=-.22,re.visible=!1,this.drawerReceiptMesh=re,o.add(re),this.registerInteractable("drawer","Pass-Through Drawer","The worn steel pass-through drawer under the glass.",new C(0,1.46,-1.2),new C(0,1.54,-.48),new C(0,1.32,-1.32),V);const B=.935;o.add(this.box(2.44,.058,.62,this.standCounterMat,0,.906,-1.07,!1)),o.add(this.box(2.45,.062,.028,this.mat(7238260,{metal:.45,rough:.56,map:this.grimeMap("rust")}),0,.906,-.752,!1));const se=document.createElement("canvas");se.width=512,se.height=256;const ae=se.getContext("2d"),Te=ae.createLinearGradient(0,0,0,256);Te.addColorStop(0,"#241e18"),Te.addColorStop(.16,"#584a3b"),Te.addColorStop(.84,"#463a2d"),Te.addColorStop(1,"#221c16"),ae.fillStyle=Te,ae.fillRect(0,0,512,256),ae.strokeStyle="rgba(18,14,10,0.85)",ae.lineWidth=4;for(const Y of[18,180,342])ae.strokeRect(Y,22,148,206),ae.fillStyle="rgba(255,235,205,0.06)",ae.fillRect(Y+6,28,136,194);ae.strokeStyle="rgba(14,11,8,0.88)",ae.lineWidth=3;for(const Y of[24,186,348])ae.fillStyle="rgba(32,26,20,0.34)",ae.fillRect(Y,26,136,56),ae.strokeRect(Y,26,136,56),ae.fillStyle="#1d1b18",ae.fillRect(Y+52,48,32,11),ae.fillStyle="#7a7365",ae.fillRect(Y+54,49,28,4),ae.fillStyle="rgba(255,235,205,0.03)",ae.fillRect(Y,92,136,132),ae.strokeRect(Y,92,136,132),ae.fillStyle="#221e1a",ae.fillRect(Y+14,112,8,22),ae.fillStyle="#6e6658",ae.fillRect(Y+15,114,5,18);for(const Y of[24,186,348]){const Re=ae.createRadialGradient(Y+68,54,4,Y+68,54,34);Re.addColorStop(0,"rgba(12,9,6,0.48)"),Re.addColorStop(1,"rgba(12,9,6,0)"),ae.fillStyle=Re,ae.fillRect(Y+28,22,80,62),ae.fillStyle="rgba(168,144,108,0.34)",ae.fillRect(Y+6,78,42,4),ae.fillRect(Y+84,79,36,3),ae.fillRect(Y+4,218,96,5)}for(const Y of[62,148,214,318,392,456])ae.fillStyle="rgba(16,12,8,0.42)",ae.fillRect(Y,14,3+Y%3,48+Y%75);for(let Y=0;Y<220;Y++)ae.fillStyle=Y%3===0?"rgba(12,9,6,0.48)":Y%3===1?"rgba(156,136,106,0.28)":"rgba(28,22,16,0.36)",ae.fillRect(10+Y*73%492,118+Y*29%130,8+Y%34,2+Y%4);const Pe=new wt(se);Pe.colorSpace=Je,o.add(this.box(2.4,.72,.52,this.mat(10128762,{rough:.88,map:Pe}),0,.52,-1.1,!1)),o.add(this.box(2.38,.16,.36,this.mat(1775636,{rough:.94}),0,.08,-1.18,!1));const Q=document.createElement("canvas");Q.width=512,Q.height=512;const ge=Q.getContext("2d");ge.fillStyle="#181614",ge.fillRect(0,0,512,512);for(let Y=0;Y<16;Y++)for(let Re=0;Re<16;Re++)ge.fillStyle=(Re+Y)%2===0?"#625c4d":"#26231e",ge.fillRect(Re*32+1,Y*32+1,30,30);for(let Y=0;Y<1800;Y++)ge.fillStyle=Y%3===0?"rgba(12,10,8,0.34)":"rgba(78,72,60,0.14)",ge.fillRect(Y*197%512,Y*311%512,4+Y%12,2+Y%7);const ye=new wt(Q);ye.colorSpace=Je;const ze=new N(new Et(3.8,2.8),this.mat(10130050,{rough:.9,map:ye}));ze.rotation.x=-Math.PI/2,ze.position.set(0,.008,.42),o.add(ze);const be=new Lt(14991238,6.2,4.6,1.25);be.position.set(-.12,1.34,-.68),o.add(be);const Ze=new Lt(13154972,5.4,4.4,1.18);Ze.position.set(0,.62,.24),o.add(Ze);const Wt=new vn({color:328707,transparent:!0,opacity:.72}),Oe=(Y,Re,Mt,sn)=>{const gn=new N(new ws(1,12),Wt);gn.rotation.x=-Math.PI/2,gn.scale.set(Mt,sn,1),gn.position.set(Y,B+.002,Re),o.add(gn)},gt=document.createElement("canvas");gt.width=192,gt.height=96;const yt=gt.getContext("2d");yt.fillStyle="#222526",yt.fillRect(0,0,192,96),yt.strokeStyle="#484d4d",yt.lineWidth=4,yt.strokeRect(4,4,184,88);for(let Y=14;Y<84;Y+=7)yt.fillStyle="rgba(74,80,78,0.45)",yt.fillRect(10,Y,172,2);const Be=new wt(gt);Be.colorSpace=Je,o.add(this.box(.58,.014,.3,this.mat(8948358,{rough:.92,map:Be}),0,B+.007,-1.04,!1));const Gt=document.createElement("canvas");Gt.width=128,Gt.height=96;const Ve=Gt.getContext("2d"),jt=Ve.createLinearGradient(0,0,0,96);jt.addColorStop(0,"#786d5a"),jt.addColorStop(.45,"#92856e"),jt.addColorStop(1,"#423a2e"),Ve.fillStyle=jt,Ve.fillRect(0,0,128,96),Ve.fillStyle="#56241a",Ve.fillRect(0,26,128,22),Ve.fillStyle="#cfc2a2",Ve.font="bold 11px monospace",Ve.fillText("EXIT 44",36,41),Ve.fillStyle="#2e1808",Ve.fillRect(0,0,128,9),Ve.fillRect(22,9,7,38),Ve.fillRect(88,9,5,24),Ve.fillStyle="#241f18",Ve.fillRect(58,0,12,6);const Ct=new wt(Gt);Ct.colorSpace=Je;const on=this.mat(11576462,{rough:.8,map:Ct});Oe(-.44,-.92,.088,.088);const Jt=new N(new De(.058,.05,.132,14),on);Jt.position.set(-.44,B+.066,-.92),o.add(Jt);const qt=new N(new ws(.048,12),this.mat(1708040,{rough:.3}));qt.rotation.x=-Math.PI/2,qt.position.set(-.44,B+.133,-.92),o.add(qt);const yn=new N(new Dn(.034,.009,6,10,Math.PI),on);yn.rotation.z=-Math.PI/2,yn.position.set(-.388,B+.066,-.92),o.add(yn);const Tn=new N(new De(.068,.068,.005,12),this.mat(7233350,{rough:.96,map:this.grimeMap("wall")}));Tn.position.set(-.44,B+.003,-.92),o.add(Tn),Oe(-.54,-1.08,.072,.072);const F=new N(new De(.052,.058,.016,12),this.mat(2631202,{metal:.45,rough:.65}));F.position.set(-.54,B+.008,-1.08),o.add(F);const En=new N(new en(.044,12,8,0,Math.PI*2,0,Math.PI*.55),this.mat(10125896,{metal:.62,rough:.42}));En.position.set(-.54,B+.014,-1.08),o.add(En);const Nt=new N(new De(.011,.009,.015,8),this.mat(7367262,{metal:.6,rough:.4}));Nt.position.set(-.54,B+.06,-1.08),o.add(Nt);const kt=document.createElement("canvas");kt.width=64,kt.height=48;const fe=kt.getContext("2d");fe.fillStyle="#9e9274",fe.fillRect(0,0,64,48),fe.fillStyle="#5c5f62",fe.fillRect(8,14,48,20),fe.strokeStyle="#7a1d17",fe.lineWidth=3,fe.beginPath(),fe.moveTo(10,10),fe.lineTo(54,38),fe.moveTo(54,10),fe.lineTo(10,38),fe.stroke();const Qt=new wt(kt);Qt.colorSpace=Je;const Xe=this.box(.11,.006,.075,this.mat(11050632,{rough:.94,map:Qt}),-.34,B+.004,-1.16,!1);Xe.rotation.y=.32,o.add(Xe),Oe(.42,-1.18,.065,.065);const Ke=new N(new De(.036,.036,.062,12),this.mat(7893086,{rough:.95,map:this.grimeMap("wall")}));Ke.rotation.z=Math.PI/2,Ke.rotation.y=.42,Ke.position.set(.42,B+.036,-1.18),o.add(Ke);const k=new N(new De(.014,.014,.064,8),this.mat(2630686,{rough:.92}));k.rotation.z=Math.PI/2,k.rotation.y=.42,k.position.set(.42,B+.036,-1.18),o.add(k);const w=this.box(.09,.003,.056,this.mat(8287844,{rough:.96,map:this.grimeMap("wall")}),.35,B+.003,-1.16,!1);w.rotation.y=.35,o.add(w),Oe(.49,-.98,.06,.06);const z=new N(new De(.042,.036,.068,12),this.mat(5922656,{metal:.58,rough:.56,map:this.grimeMap("rust")}));z.position.set(.49,B+.034,-.98),o.add(z);for(const[Y,Re]of[[.39,-.92],[.42,-.89],[-.14,-1.15]]){const Mt=new N(new De(.013,.013,.004,10),this.mat(10126408,{metal:.65,rough:.42}));Mt.position.set(Y,B+.003,Re),o.add(Mt)}Oe(-.2,-.87,.095,.115);const le=document.createElement("canvas");le.width=64,le.height=96;const ne=le.getContext("2d");ne.fillStyle="#988e76",ne.fillRect(0,0,64,96),ne.fillStyle="rgba(40,30,18,0.32)",ne.fillRect(0,0,64,12),ne.fillStyle="#2b241c";for(let Y=18;Y<86;Y+=9)ne.fillRect(8,Y,36+Y%14,2.5);const pe=new wt(le);pe.colorSpace=Je;const ve=this.box(.15,.01,.2,this.mat(11050630,{rough:.94,map:pe}),-.2,B+.006,-.87,!1);ve.rotation.y=.22,o.add(ve);const j=new N(new De(.0065,.0065,.18,6),this.mat(5394248,{rough:.65}));j.rotation.z=Math.PI/2,j.rotation.y=.38,j.position.set(-.08,B+.008,-.83),o.add(j),Oe(.38,-.92,.115,.115);const ee=this.mat(7106674,{metal:.5,rough:.62,map:this.grimeMap("rust")}),me=new N(new De(.105,.09,.028,14),ee);me.position.set(.38,B+.014,-.92),o.add(me);const ke=new N(new ws(.086,12),this.mat(2500650,{rough:.8}));ke.rotation.x=-Math.PI/2,ke.position.set(.38,B+.029,-.92),o.add(ke);for(const[Y,Re]of[[.35,-.91],[.41,-.93],[.38,-.89]]){const Mt=new N(new De(.017,.017,.006,8),this.mat(10126420,{metal:.6,rough:.52}));Mt.position.set(Y,B+.032,Re),o.add(Mt)}Oe(.22,-1.14,.055,.055);const P=new N(new Dn(.036,.014,6,14),this.mat(9338454,{rough:.9,map:this.grimeMap("wall")}));P.rotation.x=Math.PI/2,P.position.set(.22,B+.014,-1.14),o.add(P);for(const[Y,Re,Mt]of[[-.48,-1.16,.35],[-.42,-1.19,-.25],[.48,-1.12,.18]]){const sn=this.box(.11,.008,.075,this.mat(8155224,{rough:.95,map:this.grimeMap("wall")}),Y,B+.005,Re,!1);sn.rotation.y=Mt,o.add(sn)}const J=new Ut({color:2956044,roughness:.92,transparent:!0,opacity:.42}),ce=new N(new wh(.036,.044,16),J);ce.rotation.x=-Math.PI/2,ce.position.set(-.26,B+.002,-.94),o.add(ce);const he=new mt,Se=new N(new De(.0055,.0055,.16,6),this.mat(12094254,{rough:.72}));Se.rotation.z=Math.PI/2,he.add(Se);const xe=new N(new Ys(.0055,.022,6),this.mat(12757118,{rough:.85}));xe.rotation.z=-Math.PI/2,xe.position.x=.091,he.add(xe);const qe=new N(new Ys(.0022,.008,6),this.mat(1842206,{rough:.6}));qe.rotation.z=-Math.PI/2,qe.position.x=.101,he.add(qe);const de=new N(new De(.0058,.0058,.014,6),this.mat(9080460,{metal:.5,rough:.5}));de.rotation.z=Math.PI/2,de.position.x=-.086,he.add(de);const et=new N(new De(.0054,.0054,.012,6),this.mat(10377300,{rough:.9}));et.rotation.z=Math.PI/2,et.position.x=-.098,he.add(et),he.position.set(-.04,B+.006,-.9),he.rotation.y=.42,o.add(he),Oe(.12,-.9,.06,.07);const Ne=this.box(.068,.016,.082,this.mat(10104866,{rough:.85,map:this.grimeMap("wall")}),.12,B+.008,-.9,!1);Ne.rotation.y=-.26,o.add(Ne);const Me=this.box(.048,.003,.036,this.mat(14207132,{rough:.9}),.12,B+.0165,-.905,!1);Me.rotation.y=-.26,o.add(Me);const nt=this.box(.115,.006,.074,this.mat(12101244,{rough:.92,map:this.grimeMap("wall")}),.21,B+.004,-.98,!1);nt.rotation.y=.48,o.add(nt);const Kt=this.box(.062,.003,.026,this.mat(7238774,{metal:.35,rough:.65}),.21,B+.0075,-.98,!1);Kt.rotation.y=.48,o.add(Kt);const Cn=this.box(.095,.006,.064,this.mat(10390632,{rough:.95,map:this.grimeMap("wall")}),-.18,B+.004,-.99,!1);Cn.rotation.y=-.35,o.add(Cn),Oe(.02,-1.06,.07,.07);const Wi=new N(new De(.062,.054,.024,10),this.mat(6053982,{metal:.4,rough:.68}));Wi.position.set(.02,B+.012,-1.06),o.add(Wi);const ki=new N(new ws(.048,10),this.mat(2631204,{rough:.95}));ki.rotation.x=-Math.PI/2,ki.position.set(.02,B+.025,-1.06),o.add(ki);const Os=new N(new De(.015,.015,.004,10),this.mat(11046740,{metal:.65,rough:.45}));Os.position.set(.09,B+.003,-.97),o.add(Os);const us=new N(new Dn(.018,.0035,6,12),this.mat(8944724,{metal:.6,rough:.5}));us.rotation.x=Math.PI/2,us.position.set(-.27,B+.004,-1.03),o.add(us);const bn=this.box(.044,.004,.012,this.mat(9602136,{metal:.6,rough:.5}),-.238,B+.004,-1.04,!1);bn.rotation.y=-.35,o.add(bn),o.visible=!1,this.windowPanelsGroup=o,this.scene.add(o);const ht=new mt;ht.name="back-wall-group";const lt=3.92;ht.add(this.box(6.3,3.15,.14,e,0,1.56,lt+.07,!1)),ht.add(this.box(6.3,.14,.16,t,0,.07,lt+.04,!1)),ht.add(this.box(6.3,.12,.18,a,0,2.98,lt-.02,!1));const hi=new mt,fs=new N(new De(.14,.16,.06,12),i);fs.rotation.x=Math.PI/2,hi.add(fs);const ni=new N(new en(.1,10,8),new Ut({color:15116364,emissive:13929006,emissiveIntensity:1.25,roughness:.42}));ni.scale.set(1,1.15,.65),ni.position.set(0,0,-.04),hi.add(ni);for(const Y of[0,Math.PI/3,-Math.PI/3]){const Re=new N(new Dn(.112,.01,5,12,Math.PI),i);Re.rotation.y=Math.PI/2,Re.rotation.x=Y,Re.position.set(0,0,-.03),hi.add(Re)}hi.position.set(.24,2.66,lt-.02),ht.add(hi);const ii=document.createElement("canvas");ii.width=96,ii.height=96;const Xt=ii.getContext("2d");Xt.fillStyle="#7e7664",Xt.beginPath(),Xt.arc(48,48,44,0,Math.PI*2),Xt.fill(),Xt.strokeStyle="#22201c",Xt.lineWidth=4,Xt.stroke();for(let Y=0;Y<12;Y++){const Re=Y/12*Math.PI*2;Xt.beginPath(),Xt.moveTo(48+Math.cos(Re)*34,48+Math.sin(Re)*34),Xt.lineTo(48+Math.cos(Re)*40,48+Math.sin(Re)*40),Xt.stroke()}Xt.lineWidth=4,Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(48,18),Xt.stroke(),Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(72,48),Xt.stroke();const si=new wt(ii);si.magFilter=st,si.colorSpace=Je;const ps=new N(new De(.16,.16,.045,16),i);ps.rotation.x=Math.PI/2,ps.position.set(-.28,2.48,lt-.025),ht.add(ps);const ui=new N(new ws(.145,16),this.mat(12761764,{rough:.85,map:si}));ui.rotation.y=Math.PI,ui.position.set(-.28,2.48,lt-.05),ht.add(ui);const kn=r(.44,.22);kn.rotation.y=Math.PI,kn.position.set(.62,2.66,lt-.02),ht.add(kn);const Fs=new Lt(16767132,15,9.5,1.05);Fs.position.set(-.24,2.56,lt-.72),ht.add(Fs);const we=new Lt(15718834,26,13,.95);we.position.set(0,2.68,2.05),ht.add(we);const $e=new Lt(12767176,16,11,.95);$e.position.set(.28,1.25,2.2),ht.add($e);const it=new mt,M=this.mat(7240834,{metal:.3,rough:.62,map:this.grimeMap("rust"),emissive:1316890,emissiveIntensity:.34}),D=this.mat(5266272,{metal:.28,rough:.68,map:this.grimeMap("rust")});it.add(this.box(.07,2.18,.1,i,-.415,1.09,-.02,!1)),it.add(this.box(.07,2.18,.1,i,.415,1.09,-.02,!1)),it.add(this.box(.9,.08,.1,i,0,2.18,-.02,!1));const K=new pv().load("./ending-void-sunrise.jpg");K.colorSpace=Je,K.wrapS=Mi,K.wrapT=Mi,K.offset.y=-.26;const G=new N(new Et(.76,2.12),new vn({map:K,side:Nn}));G.rotation.y=Math.PI,G.position.set(0,1.06,-.012),G.visible=!1,this.dawnPortalMesh=G,it.add(G);const q=new Lt(16758886,0,5.5,1.6);q.position.set(0,1.32,-.35),this.dawnLight=q,it.add(q);const ue=new mt;ue.position.set(-.38,0,-.01),ue.add(this.box(.76,2.12,.05,M,.38,1.06,0,!1)),ue.add(this.box(.56,.76,.02,D,.38,1.56,-.026,!1)),ue.add(this.box(.56,.66,.02,D,.38,.68,-.026,!1)),ue.add(this.box(.74,.22,.02,this.mat(5397086,{metal:.6,rough:.5,map:this.grimeMap("tray")}),.38,.13,-.028,!1)),ue.add(this.box(.06,.14,.03,s,.66,1.02,-.035,!1)),ue.add(this.box(.12,.026,.03,s,.61,1.02,-.065,!1));const Le=new N(new De(.032,.032,.035,10),s);Le.rotation.x=Math.PI/2,Le.position.set(.66,1.18,-.04),ue.add(Le),ue.add(this.box(.14,.03,.025,s,.68,1.32,-.038,!1));const _e=[new C(.42,1.32,-.055),new C(.35,1.27,-.07),new C(.28,1.32,-.055)],Ee=new N(new Ts(new Ss(_e),10,.008,5,!1),s);this.doorChainMesh=Ee,it.add(Ee);const He=document.createElement("canvas");He.width=128,He.height=48;const Ge=He.getContext("2d");Ge.fillStyle="#5e201a",Ge.fillRect(0,0,128,48),Ge.strokeStyle="#d8cdb4",Ge.lineWidth=3,Ge.strokeRect(4,4,120,40),Ge.fillStyle="#e6dcc2",Ge.font="bold 17px monospace",Ge.textAlign="center",Ge.fillText("LOCKED",64,22),Ge.font="bold 11px monospace",Ge.fillText("STAFF ONLY",64,38);const ut=new wt(He);ut.magFilter=st,ut.colorSpace=Je;const Ue=new N(new Et(.34,.13),this.mat(10130048,{rough:.92,map:ut}));Ue.rotation.y=Math.PI,Ue.position.set(.38,1.66,-.04),ue.add(Ue),this.doorLeafPivot=ue,it.add(ue),it.position.set(-.28,0,lt),ht.add(it),this.registerInteractable("door","Locked Back Door","Heavy steel door bolted from the inside.",new C(-.38,1.28,lt-.08),new C(-.32,1.34,lt-1.18),new C(-.38,1.12,lt),it);const ot=this.makeOldTicketMesh("door","#8a7e64");ot.rotation.set(Math.PI/2,Math.PI,-.06),ot.position.set(.38,1.24,lt-.02),ht.add(ot),this.oldTicketMeshes.door=ot.children[0],this.registerInteractable("ticket_door","Old Ticket (Door)","A faded scratch-off ticket taped to the cinderblock beside the back door.",new C(.38,1.24,lt-.04),new C(.38,1.24,lt-.58),new C(.38,1.13,lt),ot);const It=new mt,Ft=this.mat(5387808,{rough:.88,map:this.grimeMap("wood")});It.add(this.box(.34,.44,.018,Ft,0,0,0,!1)),It.add(this.box(.12,.045,.028,i,0,.195,-.014,!1));const At=document.createElement("canvas");At.width=128,At.height=160;const ft=At.getContext("2d");ft.fillStyle="#988d72",ft.fillRect(0,0,128,160),ft.fillStyle="#2b241c",ft.font="bold 12px monospace",ft.fillText("SHIFT LOG",26,22),ft.fillRect(10,27,108,2),ft.strokeStyle="rgba(65,78,96,0.45)";for(let Y=40;Y<150;Y+=14)ft.beginPath(),ft.moveTo(10,Y),ft.lineTo(118,Y),ft.stroke();ft.fillStyle="#362b22",ft.font="9px monospace",ft.fillText("11/02  SHELF - OK",12,38),ft.fillText("11/03  DOOR  - LOCKED",12,52),ft.fillText("11/04  CNTR  - CHECK",12,66),ft.fillText("11/05  SAFE  - ???",12,80),ft.fillText("NOTE: CHECK ORDER",12,108),ft.strokeStyle="rgba(84,48,22,0.45)",ft.lineWidth=3,ft.beginPath(),ft.arc(92,126,18,0,Math.PI*2),ft.stroke();const Ie=new wt(At);Ie.magFilter=st,Ie.colorSpace=Je;const fn=new N(new Et(.28,.36),this.mat(8156256,{rough:.98,metal:0,map:Ie}));fn.rotation.y=Math.PI,fn.position.set(0,-.015,-.012),It.add(fn),It.position.set(.38,1.66,lt-.02),It.rotation.z=-.03,ht.add(It),this.registerInteractable("shift_log","Shift Log","A stained clipboard listing the previous clerk's nightly checks.",new C(.38,1.66,lt-.05),new C(.38,1.66,lt-.72),new C(.38,1.56,lt),It);const ct=new mt,qi=this.mat(10121802,{rough:.78,map:this.grimeMap("wood")}),pn=this.mat(7371392,{metal:.55,rough:.45}),Vn=.74,fi=new N(new De(.21,.2,.048,16),qi);fi.position.set(0,Vn,0),ct.add(fi);for(const[Y,Re]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const Mt=[new C(Y*.12,Vn-.02,Re*.12),new C(Y*.18,.02,Re*.18)];ct.add(new N(new Ts(new Ss(Mt),4,.015,6,!1),pn));const sn=new N(new De(.022,.024,.03,8),this.mat(1579548,{rough:.9}));sn.position.set(Y*.18,.015,Re*.18),ct.add(sn)}const pi=new N(new Dn(.175,.012,6,16),pn);pi.rotation.x=Math.PI/2,pi.position.set(0,.26,0),ct.add(pi);const vt=document.createElement("canvas");vt.width=384,vt.height=384;const oe=vt.getContext("2d");oe.clearRect(0,0,384,384);const Ln=oe.createLinearGradient(20,80,118,350);Ln.addColorStop(0,"#4c4a3a"),Ln.addColorStop(.6,"#3b3a2d"),Ln.addColorStop(1,"#29281f"),oe.fillStyle=Ln,oe.beginPath(),oe.moveTo(116,76),oe.quadraticCurveTo(58,102,40,194),oe.lineTo(28,336),oe.lineTo(86,332),oe.quadraticCurveTo(92,214,128,138),oe.closePath(),oe.fill(),oe.strokeStyle="rgba(18,16,12,0.45)",oe.lineWidth=7,oe.beginPath(),oe.moveTo(76,122),oe.quadraticCurveTo(56,212,58,318),oe.stroke(),oe.fillStyle="#2b2822",oe.fillRect(28,322,58,22),oe.strokeStyle="rgba(190,180,152,0.22)",oe.lineWidth=2,oe.strokeRect(28,322,58,22);const Dt=oe.createLinearGradient(110,48,330,290);Dt.addColorStop(0,"#555240"),Dt.addColorStop(.5,"#424032"),Dt.addColorStop(1,"#2d2b22"),oe.fillStyle=Dt,oe.beginPath(),oe.moveTo(112,74),oe.lineTo(156,48),oe.lineTo(278,50),oe.lineTo(324,82),oe.quadraticCurveTo(334,152,304,246),oe.lineTo(242,258),oe.lineTo(222,244),oe.lineTo(176,260),oe.lineTo(106,242),oe.quadraticCurveTo(102,148,112,74),oe.closePath(),oe.fill(),oe.strokeStyle="rgba(20,18,14,0.42)",oe.lineWidth=4,oe.beginPath(),oe.moveTo(216,112),oe.lineTo(218,246),oe.moveTo(132,92),oe.quadraticCurveTo(144,176,136,246),oe.moveTo(286,94),oe.quadraticCurveTo(282,174,272,246),oe.stroke(),oe.strokeStyle="rgba(218,210,184,0.22)",oe.lineWidth=6,oe.beginPath(),oe.moveTo(138,66),oe.quadraticCurveTo(216,54,294,70),oe.stroke(),oe.fillStyle="#4d473a",oe.beginPath(),oe.moveTo(176,54),oe.lineTo(256,54),oe.lineTo(216,118),oe.closePath(),oe.fill(),oe.fillStyle="#29251f",oe.beginPath(),oe.moveTo(154,44),oe.quadraticCurveTo(216,26,278,46),oe.lineTo(290,86),oe.lineTo(244,116),oe.lineTo(216,86),oe.lineTo(188,116),oe.lineTo(142,84),oe.closePath(),oe.fill(),oe.strokeStyle="rgba(180,170,145,0.24)",oe.lineWidth=2,oe.stroke(),oe.save(),oe.translate(262,146),oe.rotate(-.14),oe.fillStyle="#7d745e",oe.fillRect(-14,-16,26,22),oe.strokeStyle="rgba(38,30,20,0.55)",oe.lineWidth=1.5,oe.strokeRect(-14,-16,26,22),oe.beginPath(),oe.moveTo(-10,-9),oe.lineTo(8,-9),oe.moveTo(-10,-4),oe.lineTo(5,-4),oe.stroke(),oe.restore(),oe.fillStyle="#363429",oe.fillRect(240,150,44,48);for(let Y=0;Y<220;Y++)oe.fillStyle=Y%2===0?"rgba(18,16,12,0.28)":"rgba(110,104,84,0.14)",oe.fillRect(42+Y*67%270,58+Y*41%240,5,3);oe.strokeStyle="rgba(22,20,16,0.55)",oe.lineWidth=2,oe.strokeRect(240,150,44,48);const nn=new wt(vt);nn.colorSpace=Je;const mn=new mt,sa=new Et(.72,.62,12,12),Xr=sa.attributes.position;for(let Y=0;Y<Xr.count;Y++){const Re=Xr.getX(Y),Mt=Xr.getY(Y);let sn=Mt,gn=0;if(Mt>.06){const fo=(Mt-.06)/.25;sn=.06+Math.sin(fo*.92)*.14,gn=-Math.pow(fo,1.25)*.22}else gn=Math.sin(Re*9)*.016+(.06-Mt)*.04;Xr.setXYZ(Y,Re,sn,gn)}sa.computeVertexNormals();const Zl=new N(sa,new Ut({color:11709850,map:nn,transparent:!0,alphaTest:.35,roughness:.96,side:Nn}));Zl.rotation.y=Math.PI,Zl.position.set(.05,Vn-.06,-.215),mn.add(Zl);const Yr=this.mat(2630685,{rough:.96,map:this.grimeMap("wall")}),su=this.mat(4933688,{rough:.95,map:this.grimeMap("wall")}),Kr=new N(new Dn(.115,.026,7,14,Math.PI*1.15),Yr);Kr.rotation.x=Math.PI/2-.22,Kr.rotation.z=-.08,Kr.position.set(.02,Vn+.042,-.04),mn.add(Kr);const $r=new N(new De(.048,.056,.34,8),su);$r.rotation.z=Math.PI/2,$r.scale.set(1,1,.58),$r.position.set(.03,Vn+.028,-.1),mn.add($r);const au=this.box(.065,.018,.095,Yr,-.055,Vn+.034,-.135,!1);au.rotation.set(.32,.28,.14),mn.add(au);const ru=this.box(.065,.018,.095,Yr,.11,Vn+.034,-.135,!1);ru.rotation.set(.32,-.28,-.14),mn.add(ru);const Zr=new N(new De(.042,.034,.34,8),su);Zr.scale.set(1,1,.52),Zr.position.set(.245,Vn-.15,-.175),Zr.rotation.z=.14,mn.add(Zr);const Jr=new N(new De(.036,.036,.036,8),Yr);Jr.scale.set(1,1,.55),Jr.position.set(.268,Vn-.325,-.172),Jr.rotation.z=.14,mn.add(Jr);const ou=new Lt(13812898,.95,2.6,1.38);ou.position.set(.16,1.02,-.82),ct.add(ou),ct.add(mn),ct.position.set(.44,0,lt-.3),ct.rotation.y=-.1,this.stoolGroup=ct,ht.add(ct),this.registerInteractable("jacket","Clerk's Jacket on Stool","A worn work jacket left draped over the shop stool. Something is tucked in the pocket.",new C(.44,.82,lt-.36),new C(.42,1.18,lt-1.16),new C(.44,.62,lt-.3),ct);const Jl=this.mat(4607314,{metal:.55,rough:.52});ht.add(this.box(.028,.34,.028,Jl,.24,2.84,lt-.025,!1)),ht.add(this.box(.78,.026,.026,Jl,.62,2.66,lt-.025,!1)),ht.add(this.box(.026,1.34,.026,Jl,1,1.99,lt-.025,!1)),ht.add(this.box(.08,.12,.035,i,1,1.32,lt-.025,!1)),ht.add(this.box(.022,.038,.025,this.mat(13156264,{rough:.7}),1,1.32,lt-.048,!1));const aa=2.12,ra=.6;ht.add(this.box(.62,.03,.24,i,ra,aa,lt-.13,!1));for(const Y of[-.24,.24])ht.add(this.box(.03,.18,.2,i,ra+Y,aa-.09,lt-.11,!1));ht.add(this.box(.24,.13,.18,this.mat(8151620,{rough:.9,map:this.grimeMap("wood")}),ra+.18,aa+.08,lt-.13,!1)),ht.add(this.box(.18,.1,.16,this.mat(9335376,{rough:.9,map:this.grimeMap("wood")}),ra+.16,aa+.19,lt-.13,!1));const lu=new N(new De(.042,.046,.14,10),this.mat(3818038,{metal:.35,rough:.78,map:this.grimeMap("rust")}));lu.position.set(ra-.12,aa+.085,lt-.13),ht.add(lu);const cu=new N(new De(.032,.026,.08,8),this.mat(5130302,{rough:.9,map:this.grimeMap("wall")}));cu.position.set(ra-.26,aa+.055,lt-.12),ht.add(cu);const Qr=document.createElement("canvas");Qr.width=128,Qr.height=160;const Fn=Qr.getContext("2d");Fn.fillStyle="#9c9178",Fn.fillRect(0,0,128,160),Fn.fillStyle="#6e2620",Fn.fillRect(8,10,112,26),Fn.fillStyle="#e0d6be",Fn.font="bold 12px monospace",Fn.fillText("NIGHT SHIFT",22,27),Fn.fillStyle="#2b241c",Fn.font="bold 10px monospace",Fn.fillText("1. LOCK BACK DOOR",10,56),Fn.fillText("2. LOG EVERY ROLL",10,76),Fn.fillText("3. NO REFUNDS",10,96),Fn.fillText("4. DROP CASH",10,116),Fn.fillStyle="rgba(55,40,24,0.28)",Fn.fillRect(0,132,128,28);const Ql=new wt(Qr);Ql.magFilter=st,Ql.colorSpace=Je;const jr=new N(new Et(.32,.4),this.mat(10129528,{rough:.95,map:Ql}));jr.rotation.y=Math.PI,jr.rotation.z=.035,jr.position.set(.76,1.56,lt-.015),ht.add(jr),ht.visible=!1,this.backWallGroup=ht,this.scene.add(ht);const We=new mt;We.name="side-walls-group";const bt=-3.02,Bt=3.02,oa=this.mat(4870742,{metal:.56,rough:.5}),du=this.mat(4864554,{rough:.9,map:this.grimeMap("wood")});We.add(this.box(.04,.05,5.6,t,bt+.01,1.18,1.1,!1)),We.add(this.box(.05,.14,5.6,t,bt+.01,.07,1.1,!1)),We.add(this.box(.16,.12,5.6,a,bt+.06,2.98,1.1,!1)),We.add(this.box(.03,.03,5.4,oa,bt+.03,2.74,1.1,!1));const hu=new Lt(15652008,13,7.5,1.1);hu.position.set(-1.75,2.38,1.36),We.add(hu),We.add(this.box(.62,.05,2.04,du,bt+.32,.88,1.36,!1)),We.add(this.box(.58,.04,2,i,bt+.31,.84,1.36,!1));for(const Y of[.42,2.3])We.add(this.box(.05,.84,.05,i,bt+.08,.42,Y,!1)),We.add(this.box(.05,.84,.05,i,bt+.56,.42,Y,!1));We.add(this.box(.54,.035,1.92,this.mat(3813928,{rough:.92,map:this.grimeMap("wood")}),bt+.31,.24,1.36,!1));const uu=new Lt(12363908,2.5,3.8,1.4);uu.position.set(-1.58,.56,1.38),We.add(uu);const eo=document.createElement("canvas");eo.width=128,eo.height=96;const ai=eo.getContext("2d");ai.fillStyle="#46392a",ai.fillRect(0,0,128,96),ai.fillStyle="#5c513e",ai.fillRect(0,10,128,10),ai.fillStyle="#8a8068",ai.fillRect(18,34,92,40),ai.fillStyle="#221b13",ai.font="bold 12px monospace",ai.fillText("TICKET",36,51),ai.fillText("ROLLS #4",28,66);for(let Y=0;Y<160;Y++)ai.fillStyle="rgba(18,14,10,0.28)",ai.fillRect(Y*29%124,Y*43%92,6,3);const fu=new wt(eo);fu.colorSpace=Je;const pu=this.mat(7629144,{rough:.96,map:fu});We.add(this.box(.32,.22,.38,pu,bt+.32,.37,1.06,!1)),We.add(this.box(.28,.16,.32,pu,bt+.3,.56,1.08,!1)),We.add(this.box(.28,.18,.3,this.mat(3554360,{metal:.35,rough:.8,map:this.grimeMap("rust")}),bt+.32,.35,1.46,!1));const mu=new N(new je(.13,.22,.13),this.mat(3686982,{rough:.82,map:this.grimeMap("wall")}));mu.position.set(bt+.38,.37,1.72),We.add(mu);const gu=new N(new De(.023,.026,.036,8),this.mat(4859938,{rough:.78}));gu.position.set(bt+.38,.5,1.72),We.add(gu);const vu=new N(new De(.145,.115,.24,12),this.mat(4735796,{rough:.88,map:this.grimeMap("wall")}));vu.position.set(bt+.36,.38,1.94),We.add(vu);const xu=new N(new De(.055,.08,.12,8),this.mat(4867644,{rough:.96}));xu.position.set(bt+.36,.48,1.94),We.add(xu);const jl=new N(new De(.012,.012,.36,8),this.mat(5390379,{rough:.92}));jl.position.set(bt+.36,.62,1.96),jl.rotation.set(-.24,0,.1),We.add(jl);const ec=new N(new Dn(.085,.014,7,14),this.mat(2040099,{rough:.88}));ec.rotation.x=Math.PI/2,ec.position.set(bt+.38,.275,1.54),We.add(ec),We.add(this.box(.22,.16,.36,this.mat(7219748,{metal:.35,rough:.68,map:this.grimeMap("rust")}),bt+.3,.99,.96,!1)),We.add(this.box(.03,.04,.14,i,bt+.3,1.09,.96,!1)),We.add(this.box(.16,.022,.14,this.mat(3946032,{rough:.96,map:this.grimeMap("wall")}),bt+.4,.916,1.22,!1)),We.add(this.box(.22,.04,.28,this.mat(4866614,{rough:.92}),bt+.32,.925,1.98,!1)),We.add(this.box(.18,.025,.22,this.mat(8155742,{rough:.94}),bt+.34,.958,1.98,!1));const _u=new N(new De(.15,.12,.34,10,1,!0),new Ut({color:3159352,roughness:.85,side:Nn}));_u.position.set(bt+.34,.43,.92),We.add(_u);const $n=new mt,vm=this.mat(5397086,{metal:.55,rough:.6,map:this.grimeMap("rust")}),xm=this.mat(6186602,{metal:.55,rough:.56,map:this.grimeMap("rust")});$n.add(this.box(.42,.44,.46,vm,0,0,0,!1)),$n.add(this.box(.03,.38,.4,xm,.215,0,0,!1)),$n.add(this.box(.03,.024,.2,this.mat(658446),.23,.13,0,!1));const tc=new N(new Et(.34,.095),new vn({map:this.safeLedTex}));tc.rotation.y=Math.PI/2,tc.position.set(.232,-.125,0),$n.add(tc);for(const[Y,Re]of[[.16,-.17],[.16,.17],[-.16,-.17],[-.16,.17]]){const Mt=new N(new De(.016,.016,.022,6),this.mat(9080982,{metal:.8}));Mt.rotation.z=Math.PI/2,Mt.position.set(.232,Y,Re),$n.add(Mt)}const to=document.createElement("canvas");to.width=96,to.height=128;const ri=to.getContext("2d");ri.fillStyle="#1c2024",ri.fillRect(0,0,96,128),ri.fillStyle="#14261c",ri.fillRect(10,8,76,18),ri.fillStyle="#ff4433",ri.fillRect(76,13,6,6);const _m=["1","2","3","4","5","6","7","8","9","*","0","#"];ri.font="bold 14px monospace",ri.textAlign="center";for(let Y=0;Y<12;Y++){const Re=Y%3,Mt=Math.floor(Y/3),sn=12+Re*26,gn=34+Mt*22;ri.fillStyle="#485056",ri.fillRect(sn,gn,20,17),ri.fillStyle="#d8e0e4",ri.fillText(_m[Y],sn+10,gn+13)}const nc=new wt(to);nc.magFilter=st,nc.colorSpace=Je,$n.add(this.box(.032,.19,.15,i,.235,.03,-.09,!1));const ic=new N(new Et(.13,.17),this.mat(16777215,{rough:.65,map:nc,emissive:1448476,emissiveIntensity:.25}));ic.rotation.y=Math.PI/2,ic.position.set(.253,.03,-.09),$n.add(ic),this.safeKeypadLedMat=new Ut({color:16726831,emissive:14690332,emissiveIntensity:1.6});const Su=new N(new en(.009,8,6),this.safeKeypadLedMat);Su.position.set(.256,.095,-.135),$n.add(Su),$n.add(this.box(.038,.12,.034,s,.24,.01,.12,!1)),$n.add(this.box(.032,.028,.085,s,.255,.055,.095,!1)),$n.position.set(bt+.3,1.125,1.54),We.add($n),this.registerInteractable("safe","Drop Safe & Keypad","A heavy steel drop safe bolted to the workbench. The 12-key pad blinks red.",new C(bt+.56,1.15,1.54),new C(bt+1.38,1.24,1.54),new C(bt+.32,1,1.54),$n);const oi=new mt,Sm=this.mat(5398106,{metal:.42,rough:.64,map:this.grimeMap("rust")}),ym=this.mat(2633006,{metal:.45,rough:.72});oi.add(this.box(.14,.6,.44,Sm,0,0,0,!1)),oi.add(this.box(.04,.48,.32,ym,.06,0,0,!1));const no=document.createElement("canvas");no.width=96,no.height=160;const mi=no.getContext("2d");mi.fillStyle="#343a38",mi.fillRect(0,0,96,160),mi.strokeStyle="#1c201e",mi.lineWidth=6,mi.strokeRect(3,3,90,154),mi.fillStyle="#8a826c",mi.fillRect(14,24,68,104),mi.fillStyle="#221c16",mi.font="bold 9px monospace",mi.fillText("CIRCUITS",22,40);for(let Y=52;Y<120;Y+=11)mi.fillRect(20,Y,56,2);const yu=new wt(no);yu.colorSpace=Je;const bu=this.box(.022,.54,.28,this.mat(7370354,{metal:.35,rough:.72,map:yu}),.12,0,.3,!1);bu.rotation.y=.52,oi.add(bu);const sr=document.createElement("canvas");sr.width=128,sr.height=48;const gi=sr.getContext("2d");gi.fillStyle="#c89b2a",gi.fillRect(0,0,128,48),gi.fillStyle="#141414",gi.fillRect(4,4,120,40),gi.fillStyle="#987c2c",gi.fillRect(8,8,112,32),gi.fillStyle="#161412",gi.font="bold 12px monospace",gi.fillText("MAIN BREAKER",18,22),gi.font="bold 10px monospace",gi.fillText("240V - POWER CUT",14,36);const io=new wt(sr);io.magFilter=st,io.colorSpace=Je,this.breakerSignCanvas=sr,this.breakerSignTex=io;const sc=new N(new Et(.3,.115),this.mat(9866872,{rough:.92,map:io}));sc.rotation.y=Math.PI/2,sc.position.set(.082,.17,0),oi.add(sc);for(let Y=0;Y<6;Y++){const Re=.04-Y*.044;oi.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Re,-.052,!1)),oi.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Re,.052,!1))}this.breakerLedMat=new Ut({color:14694444,emissive:13116440,emissiveIntensity:1.7});const Mu=new N(new en(.017,8,6),this.breakerLedMat);Mu.position.set(.085,.23,-.12),oi.add(Mu);const ar=new mt;ar.position.set(.03,.04,-.22),ar.rotation.x=.58;const bm=this.box(.05,.07,.04,i,.01,0,0,!1),Mm=this.box(.026,.18,.026,s,.02,-.09,-.01,!1),ac=new N(new De(.022,.022,.09,8),this.mat(9316898,{rough:.7}));ac.rotation.z=Math.PI/2,ac.position.set(.035,-.17,-.01),ar.add(bm,Mm,ac),this.breakerLever=ar,oi.add(ar);for(const Y of[-.12,0,.12])oi.add(this.box(.03,.92,.03,oa,-.01,.72,Y,!1));oi.position.set(bt+.07,1.96,1.44),We.add(oi),this.registerInteractable("breaker","Breaker Box","A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is pulled down.",new C(bt+.18,1.96,1.44),new C(bt+1.12,1.92,1.44),new C(bt+.08,1.8,1.44),oi);const rc=r(.42,.22);rc.rotation.y=Math.PI/2,rc.position.set(bt+.03,2.38,.68),We.add(rc),We.add(this.box(.06,.14,.14,i,bt+.04,2.74,1.88,!1)),We.add(this.box(.026,.85,.026,oa,bt+.03,2.3,1.88,!1));const Wn=new mt,wu=this.mat(9183771,{metal:.28,rough:.56,map:this.grimeMap("rust")}),so=this.mat(7896706,{metal:.65,rough:.44}),wm=this.mat(10126408,{metal:.62,rough:.42}),Tu=this.mat(3159096,{metal:.52,rough:.48}),Tm=new N(new De(.07,.07,.44,16),wu);Wn.add(Tm);const Eu=new N(new en(.07,12,8,0,Math.PI*2,0,Math.PI/2),wu);Eu.position.y=.22,Wn.add(Eu);const ao=document.createElement("canvas");ao.width=128,ao.height=160;const An=ao.getContext("2d");An.fillStyle="#9c937c",An.fillRect(0,0,128,160),An.strokeStyle="#1a1714",An.lineWidth=4,An.strokeRect(4,4,120,152),An.fillStyle="#1b1815",An.fillRect(8,10,112,34),An.fillStyle="#c8be9e",An.font="bold 20px monospace",An.fillText("FIRE",36,34),An.fillStyle="#6e221a",An.fillRect(14,52,100,22),An.fillStyle="#d0c6aa",An.font="bold 14px monospace",An.fillText("CLASS ABC",24,68),An.fillStyle="#241e18";for(let Y=88;Y<144;Y+=11)An.fillRect(16,Y,96,4);const Au=new wt(ao);Au.colorSpace=Je;const Ru=new N(new De(.0725,.0725,.22,12,1,!0,Math.PI*.2,Math.PI*.6),this.mat(9998462,{rough:.84,map:Au}));Ru.position.y=.01,Wn.add(Ru),Wn.add(this.box(.03,.42,.07,so,-.082,0,0,!1));for(const Y of[.12,-.12]){const Re=new N(new De(.076,.076,.026,16,1,!0),so);Re.position.y=Y,Wn.add(Re),Wn.add(this.box(.04,.03,.155,so,-.055,Y,0,!1))}const Cu=new N(new De(.022,.028,.082,10),wm);Cu.position.y=.3,Wn.add(Cu);const ku=this.box(.022,.018,.145,Tu,.012,.365,.062,!1);ku.rotation.x=-.26;const Em=this.box(.022,.016,.132,Tu,.012,.32,.058,!1);Wn.add(ku,Em);const oc=new N(new Dn(.016,.004,6,12),so);oc.rotation.y=Math.PI/2,oc.position.set(.028,.342,.025),Wn.add(oc);const lc=new N(new De(.02,.02,.014,10),this.mat(14209208,{rough:.45}));lc.rotation.z=Math.PI/2,lc.position.set(.036,.305,0),Wn.add(lc);const Am=[new C(.02,.31,-.022),new C(.05,.25,-.105),new C(.055,.04,-.125),new C(.05,-.14,-.102)],Lu=this.mat(2895925,{rough:.78});Wn.add(new N(new Ts(new Ss(Am),16,.015,8,!1),Lu));const Pu=new N(new Ys(.034,.092,10),Lu);Pu.position.set(.05,-.185,-.102),Wn.add(Pu),Wn.position.set(bt+.11,1.62,1.96),We.add(Wn),We.add(this.box(.04,.05,5.6,t,Bt-.01,1.18,1.1,!1)),We.add(this.box(.05,.14,5.6,t,Bt-.01,.07,1.1,!1)),We.add(this.box(.16,.12,5.6,a,Bt-.06,2.98,1.1,!1)),We.add(this.box(.03,.03,5.4,oa,Bt-.03,2.74,1.1,!1));const Iu=new Lt(12108476,8,7.2,1.15);Iu.position.set(1.75,2.22,1.36),We.add(Iu),We.add(this.box(.62,.05,2.04,du,Bt-.32,.88,1.36,!1)),We.add(this.box(.58,.04,2,i,Bt-.31,.84,1.36,!1));for(const Y of[.42,2.3])We.add(this.box(.05,.84,.05,i,Bt-.08,.42,Y,!1)),We.add(this.box(.05,.84,.05,i,Bt-.56,.42,Y,!1));const ro=document.createElement("canvas");ro.width=128,ro.height=96;const Xi=ro.getContext("2d");Xi.fillStyle="#544430",Xi.fillRect(0,0,128,96),Xi.fillStyle="#2e2418",Xi.fillRect(0,38,128,10),Xi.fillStyle="#8a806a",Xi.fillRect(14,14,62,18),Xi.fillStyle="#1c1610",Xi.font="bold 9px monospace",Xi.fillText("ROLLS 40MM",18,26);const la=new wt(ro);la.colorSpace=Je,We.add(this.box(.24,.11,.22,this.mat(8155744,{rough:.94,map:la}),Bt-.32,.96,.94,!1)),We.add(this.box(.22,.022,.28,this.mat(3812898,{rough:.94,map:this.grimeMap("wood")}),Bt-.34,.916,1.92,!1)),We.add(this.box(.32,.24,.34,this.mat(6575166,{rough:.94,map:la}),Bt-.3,.12,1.06,!1));const Mn=new mt,Du=this.mat(4604732,{rough:.9,metal:.05,map:this.grimeMap("wall")}),cc=this.mat(2106146,{rough:.88,metal:.12}),dc=this.mat(2961454,{rough:.82,metal:.1});Mn.add(this.box(.46,.12,.42,Du,0,.064,0,!1)),Mn.add(this.box(.44,.02,.4,cc,0,.01,0,!1)),Mn.add(this.box(.44,.26,.28,Du,0,.245,-.05,!1)),Mn.add(this.box(.32,.2,.04,dc,-.05,.245,.084,!1));const oo=document.createElement("canvas");oo.width=128,oo.height=96;const Yi=oo.getContext("2d");Yi.fillStyle="#06140c",Yi.fillRect(0,0,128,96),Yi.fillStyle="#46be68",Yi.font="bold 12px monospace",Yi.fillText("LOTTO TERM #04",10,22),Yi.fillText("ROLL: STANDBY",10,44),Yi.fillText("SW: [0] [0] [0]",10,66),Yi.fillStyle="#226236",Yi.fillText("READY_",10,84);const lo=new wt(oo);lo.magFilter=st,lo.colorSpace=Je,this.termScreenMat=new Ut({map:lo,emissive:3057748,emissiveMap:lo,emissiveIntensity:.68,roughness:.4});const Nu=new N(new Et(.26,.16),this.termScreenMat);Nu.position.set(-.05,.245,.106),Mn.add(Nu),Mn.add(this.box(.082,.2,.042,cc,.16,.245,.08,!1));for(let Y=0;Y<3;Y++){Mn.add(this.box(.03,.042,.02,dc,.16,.3-Y*.058,.1,!1));const Re=this.box(.015,.024,.032,this.mat(10106414,{rough:.64}),.16,.3-Y*.058,.116,!1);Re.rotation.x=.42,this.termSwitchMeshes.push(Re),Mn.add(Re)}const Uu=this.box(.42,.038,.15,dc,0,.12,.14,!1);Uu.rotation.x=.32,Mn.add(Uu);for(let Y=0;Y<3;Y++)for(let Re=0;Re<5;Re++){const Mt=Re===4&&Y===2?3562554:5525576,sn=this.box(.04,.016,.026,this.mat(Mt,{rough:.82}),-.12+Re*.06,.148-Y*.012,.11+Y*.036,!1);sn.rotation.x=.32,Mn.add(sn)}Mn.add(this.box(.2,.055,.13,cc,-.05,.4,-.07,!1));const hc=new N(new De(.032,.032,.13,10),this.mat(8287844,{rough:.92}));hc.rotation.z=Math.PI/2,hc.position.set(-.05,.42,-.07),Mn.add(hc);const Ou=this.box(.12,.058,.005,this.mat(8945774,{rough:.94}),-.05,.448,-.03,!1);Ou.rotation.x=.35,Mn.add(Ou);const Fu=new Lt(14995622,13.8,7.5,1.08);Fu.position.set(Bt-1.15,1.92,1.22),We.add(Fu),Mn.position.set(Bt-.34,.905,1.56),Mn.rotation.y=-Math.PI/2,Mn.scale.setScalar(.94),We.add(Mn),this.registerInteractable("terminal","Lottery Terminal","An old countertop lottery terminal with three toggle switches beside the screen.",new C(Bt-.44,1.14,1.56),new C(Bt-1.26,1.24,1.56),new C(Bt-.34,1,1.56),Mn);const Bn=new mt,rr=this.mat(6045226,{rough:.9,map:this.grimeMap("wood")});Bn.add(this.box(.04,.62,.68,rr,.14,0,0,!1)),Bn.add(this.box(.28,.032,.68,rr,0,-.16,0,!1)),Bn.add(this.box(.28,.032,.68,rr,0,.18,0,!1)),Bn.add(this.box(.28,.62,.035,rr,0,0,-.34,!1)),Bn.add(this.box(.28,.62,.035,rr,0,0,.34,!1)),Bn.add(this.box(.18,.14,.24,this.mat(6574138,{rough:.94,map:la}),.02,.265,-.18,!1)),Bn.add(this.box(.16,.11,.22,this.mat(4602410,{rough:.92,map:this.grimeMap("wood")}),.02,.25,.12,!1)),Bn.add(this.box(.14,.06,.16,this.mat(5648934,{rough:.9,map:this.grimeMap("wall")}),.02,.335,.12,!1)),Bn.add(this.box(.18,.16,.2,this.mat(6048310,{rough:.94,map:la}),.02,-.065,-.2,!1)),Bn.add(this.box(.14,.24,.06,this.mat(3818042,{rough:.92,map:this.grimeMap("wall")}),.05,-.025,.04,!1)),Bn.add(this.box(.14,.22,.06,this.mat(5387302,{rough:.92,map:this.grimeMap("wall")}),.05,-.035,.11,!1)),Bn.add(this.box(.14,.23,.06,this.mat(4603442,{rough:.92,map:this.grimeMap("wall")}),.05,-.03,.18,!1)),Bn.add(this.box(.16,.12,.1,this.mat(6574138,{rough:.94,map:la}),.02,-.085,.27,!1)),Bn.position.set(Bt-.18,1.56,.9),We.add(Bn);const Bs=this.makeOldTicketMesh("shelf","#8a7e64");this.oldTicketMeshes.shelf=Bs.children[0],Bs.position.set(Bt-.22,1.495,.98),Bs.rotation.order="YXZ",Bs.rotation.y=-Math.PI/2,Bs.rotation.x=1.24,We.add(Bs),this.registerInteractable("ticket_shelf","Old Ticket (Shelf)","An old half-scratched ticket propped on the wooden shelf.",new C(Bt-.22,1.5,.98),new C(Bt-.92,1.5,.98),new C(Bt-.2,1.39,.98),Bs);const Li=new mt,or=this.mat(5388836,{rough:.88,map:this.grimeMap("wood")}),co=document.createElement("canvas");co.width=256,co.height=176;const ln=co.getContext("2d");ln.fillStyle="#483e32",ln.fillRect(0,0,256,176);let uc=91;const ca=()=>(uc=uc*1664525+1013904223>>>0,uc/4294967296);for(let Y=0;Y<1200;Y++)ln.fillStyle=ca()>.5?"rgba(38,26,14,0.28)":"rgba(140,112,74,0.20)",ln.fillRect(ca()*256,ca()*176,2+ca()*4,2+ca()*3);ln.fillStyle="#867b64",ln.fillRect(70,10,116,20),ln.fillStyle="#261d14",ln.font="bold 11px monospace",ln.fillText("BOOTH RECEIPTS",80,24);for(const[Y,Re,Mt,sn]of[[18,42,54,86],[184,38,52,92],[26,134,62,28]]){ln.fillStyle="#8a806c",ln.fillRect(Y,Re,Mt,sn),ln.fillStyle="#342b20";for(let gn=Re+10;gn<Re+sn-8;gn+=8)ln.fillRect(Y+6,gn,Mt-14-Math.floor(ca()*12),2);ln.fillStyle="#7c221a",ln.beginPath(),ln.arc(Y+Mt/2,Re+5,3.5,0,Math.PI*2),ln.fill()}ln.strokeStyle="rgba(32,22,12,0.60)",ln.setLineDash([4,4]),ln.strokeRect(92,46,72,96),ln.setLineDash([]);const fc=new wt(co);fc.magFilter=st,fc.colorSpace=Je,Li.add(this.box(.03,.52,.68,or,0,0,0,!1)),Li.add(this.box(.05,.038,.72,or,-.01,.27,0,!1)),Li.add(this.box(.05,.038,.72,or,-.01,-.27,0,!1)),Li.add(this.box(.05,.58,.038,or,-.01,0,-.34,!1)),Li.add(this.box(.05,.58,.038,or,-.01,0,.34,!1));const pc=new N(new Et(.64,.48),this.mat(8418916,{rough:.96,map:fc}));pc.rotation.y=-Math.PI/2,pc.position.set(-.018,0,0),Li.add(pc);const ho=document.createElement("canvas");ho.width=96,ho.height=128;const Zn=ho.getContext("2d");Zn.fillStyle="#c2b698",Zn.fillRect(0,0,96,128),Zn.fillStyle="#4c3e2b",Zn.font="bold 9px monospace",Zn.fillText("EXIT 44 · #2",14,18),Zn.fillStyle="#3a2d1e",Zn.font="bold 11px monospace",Zn.fillText("1",16,48),this.drawMarkOnCanvas(Zn,"window",54,44,11),Zn.fillText("2",16,79),this.drawMarkOnCanvas(Zn,"shelf",54,75,11),Zn.fillText("3",16,110),this.drawMarkOnCanvas(Zn,"door",54,106,11);const mc=new wt(ho);mc.magFilter=st,mc.colorSpace=Je;const lr=new N(new Et(.2,.26),this.mat(12760728,{rough:.92,map:mc}));lr.rotation.y=-Math.PI/2,lr.position.set(-.024,-.01,0),lr.visible=!1,this.pinnedReceiptMesh=lr,Li.add(lr),Li.position.set(Bt-.03,1.94,1.64),We.add(Li),this.registerInteractable("receipt_board","Receipt Board","A corkboard crowded with yellowed receipts. An empty pinned space sits in the middle.",new C(Bt-.14,1.94,1.64),new C(Bt-1.06,1.92,1.64),new C(Bt-.04,1.8,1.64),Li);const ms=new mt,Rm=new Ss([new C(0,0,0),new C(-.18,.1,0),new C(-.32,.04,0),new C(-.34,-.08,0)]);ms.add(new N(new Ts(Rm,10,.015,6,!1),oa)),ms.add(this.box(.04,.1,.1,i,0,0,0,!1));const Bu=new N(new Ys(.16,.11,12,1,!0),new Ut({color:2506802,metalness:.35,roughness:.45,side:Nn}));Bu.position.set(-.34,-.14,0),ms.add(Bu),this.rightWallBulbMat=new Ut({color:328964,emissive:16765562,emissiveIntensity:0,roughness:1,metalness:0});const Gu=new N(new en(.046,8,6),this.rightWallBulbMat);Gu.position.set(-.34,-.17,0),ms.add(Gu),this.rightWallSpot=new Lt(16765572,0,6.2,1.15),this.rightWallSpot.position.set(-.34,-.24,0),ms.add(this.rightWallSpot),ms.add(this.box(.026,.56,.026,oa,-.01,.3,0,!1)),ms.position.set(Bt-.02,2.48,1.64),We.add(ms);const gc=r(.42,.22);gc.rotation.y=-Math.PI/2,gc.position.set(Bt-.03,2.4,.94),We.add(gc);const da=new mt,uo=this.mat(2369064,{metal:.2,rough:.55});da.add(this.box(.08,.24,.16,uo,0,0,0,!1)),da.add(this.box(.045,.26,.048,uo,-.055,.01,0,!1)),da.add(this.box(.06,.05,.055,uo,-.045,.11,0,!1)),da.add(this.box(.06,.05,.055,uo,-.045,-.09,0,!1)),da.position.set(Bt-.05,1.44,2.85),We.add(da),We.visible=!1,this.sideWallsGroup=We,this.scene.add(We)}syncState(){this.ticketTex.needsUpdate=!0}bindPointer(){}onStationPropSafe(){}placeCoin(e){this.coin.position.set(e.x,e.y+.045,e.z),this.coin.rotation.x=-.55,this.coin.rotation.z+=.15,this.coin.visible=!0,this.coinVisible=!0}hit(e,t=!1){const i=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-i.left)/i.width*2-1,this.pointer.y=-((e.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects(this.scene.children,!0);let a=null;for(const r of s){const o=r.object.name;if(o==="ticket"&&r.uv){const l=this.hooks.ticketSize();return{kind:"ticket",point:r.point.clone(),cx:r.uv.x*l.w,cy:(1-r.uv.y)*l.h}}if(!t&&(o==="safe"||o==="shelf"||o==="intercom")){let l=r.object.userData.relicId,c=r.object.parent;for(;!l&&c;)l=c.userData.relicId,c=c.parent;if(o==="shelf"&&!l){a??(a={kind:o,point:r.point.clone(),cx:0,cy:0});continue}return{kind:o,point:r.point.clone(),cx:0,cy:0,relicId:l}}}return a}projectTicketPoint(e,t){const i=this.hooks.ticketSize(),s=e/i.w,a=1-t/i.h,r=new C((s-.5)*1.28,(a-.5)*1.48,0),l=this.ticketMesh.localToWorld(r).project(this.camera),c=this.canvas.getBoundingClientRect();return{x:c.left+(l.x*.5+.5)*c.width,y:c.top+(-l.y*.5+.5)*c.height}}spawnShaving(e,t,i){if(this.shavings.length>140)return;const s=Math.random()<.35,a=new N(this.shavingGeo,new vn({color:s?16769162:15923195,side:Nn})),r=1.7+Math.random()*.8;a.scale.setScalar(r),a.position.set(e,t,i),a.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(a),this.shavings.push({mesh:a,vx:(Math.random()-.5)*.7,vy:.12+Math.random()*.18,vz:(Math.random()-.5)*.55,life:1.4+Math.random()*.6,spin:(Math.random()-.5)*8})}resize(){const e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;const i=t>e*1.15;this.camera.fov=i?72:46,this.camera.updateProjectionMatrix();const s=Math.max(160,Math.round(e*this.lowScale)),a=Math.max(160,Math.round(t*this.lowScale));this.rt.setSize(s,a),this.postMat.uniforms.uRes.value.set(s,a),this.standing?this.updateStandingTarget(!0):this.counterCam?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}frame(){var f,v;const e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.camPos.lerp(this.targetPos,1-Math.pow(.001,e)),this.camLook.lerp(this.targetLook,1-Math.pow(.001,e)),this.camera.position.copy(this.camPos),this.cinematic&&(this.camera.position.x+=Math.sin(t*.22)*.07,this.camera.position.y+=Math.sin(t*.31)*.03),this.punch>0&&(this.punch=Math.max(0,this.punch-e*2.2),this.camera.position.z-=Math.sin(this.punch*Math.PI)*.08,this.camera.position.y+=Math.sin(this.punch*Math.PI*2)*.015),this.camera.lookAt(this.camLook);const i=.78+.22*Math.sin(t*17)*Math.sin(t*3.1),s=Math.sin(t*.7)>.96?.35:1,a=this.counterCam||this.standing;this.fluoro.intensity=(a?7:16)*i*s,a?this.fluoro.color.setHex(15266e3):this.fluoro.color.setHex(13172696);const r=this.fluoroTube.material;r.emissiveIntensity=1.6+i*1.4*s,Math.sin(t*11)>.2?r.emissive.setHex(14081144):r.emissive.setHex(12108890);for(let x=0;x<this.rainPos.length;x+=6)this.rainPos[x+1]-=e*(.55+x%5*.08),this.rainPos[x+4]-=e*(.55+x%5*.08),this.rainPos[x+1]<.4&&(this.rainPos[x+1]=2.6,this.rainPos[x+4]=2.6-.18);this.rain.geometry.getAttribute("position").needsUpdate=!0;const o=t%11/11,l=o>.62&&o<.92,c=l?(o-.62)/.3:0,d=-5+c*10;this.headMesh.position.x=d,this.headL.position.x=d,this.headR.position.x=d;const h=l?Math.sin(c*Math.PI)*28:0;this.headL.intensity=h,this.headR.intensity=h*.85,this.intercomSpeaking?this.speakPulse=1:this.speakPulse>0&&(this.speakPulse=Math.max(0,this.speakPulse-e*.7));const u=this.intercomLamp.material;if(u.emissiveIntensity=this.standing?0:this.speakPulse*1.4,this.intercomGroup.position.x=-1.22+(this.speakPulse>0?Math.sin(t*40)*.006*this.speakPulse:0),this.introTicketGroup&&this.introTicketGroup.visible){this.introTicketSlide=Math.min(1,this.introTicketSlide+e*1.5);const x=1-Math.pow(1-this.introTicketSlide,3),m=-1.42+x*.56,p=x<.45?1.425:1.425-(x-.45)/.55*.032,y=x<.45?.04:.04*(1-(x-.45)/.55);this.introTicketGroup.position.set(0,p,m),this.introTicketGroup.rotation.set(y,-.035*x,0)}if(this.routeMan&&this.routeMan.visible){const x=this.collectorLean&&!this.standing&&this.endingMode==="none"?1:0;this.collectorLeanAmt+=(x-this.collectorLeanAmt)*Math.min(1,e*6.5),this.flinchAmt>0&&(this.flinchAmt=Math.max(0,this.flinchAmt-e*.55)),this.mockAmt>0&&(this.mockAmt=Math.max(0,this.mockAmt-e*.45));const m=this.mockAmt>0?Math.abs(Math.sin(t*13))*.018*this.mockAmt:0;this.routeMan.position.x=this.mockAmt*.11-this.flinchAmt*.07,this.routeMan.position.y=this.routeManBaseY+Math.sin(t*1.35)*.005-this.collectorLeanAmt*.055+m,this.routeMan.position.z=this.collectorBaseZ+this.collectorLeanAmt*.1-this.flinchAmt*.62+this.mockAmt*.08,this.routeMan.rotation.x=this.collectorLeanAmt*.06-this.flinchAmt*.28+this.mockAmt*.05,this.routeMan.rotation.y=.065+this.mockAmt*.22-this.flinchAmt*.16,this.routeMan.rotation.z=this.mockAmt*.24-this.flinchAmt*.15;const p=t*1.15%1.75,y=this.cheatTellOn&&this.flinchAmt<.05&&!this.standing&&this.endingMode==="none"&&p<.26?Math.sin(p*48)*.019:0,A=y!==0?Math.abs(Math.sin(p*32))*.014:0;for(const b of this.collectorHands){const _=this.standing?1.075:b.seatedY,g=this.standing?.56:b.seatedZ,S=b.side===1?this.mockAmt*.065:0;b.obj.position.y=_+this.flinchAmt*.11+S+(b.side===1?A:0),b.obj.position.z=g+this.collectorLeanAmt*.11-this.flinchAmt*.3+(b.side===1?this.mockAmt*.04:0),b.obj.position.x=b.seatedX+(b.side===1?y:0)}let T=0;if(this.lightningOverride!==null)T=Math.max(0,Math.min(1,this.lightningOverride));else{if(this.lightningAge>=0){this.lightningAge+=e;const b=this.lightningAge;b<.03?T=b/.03:b<.09?T=1-(b-.03)/.06*.72:b<.14?T=.28+(b-.09)/.05*.56:b<.32?T=.84*(1-(b-.14)/.18):(this.lightningAge=-1,T=0)}else this.lightningCooldown-=e,this.lightningCooldown<=0&&(this.lightningAge=0,this.thunderDelay=.3+Math.random()*.18,this.lightningCooldown=11.5+Math.random()*7.5);this.thunderDelay>=0&&(this.thunderDelay-=e,this.thunderDelay<=0&&(this.thunderDelay=-1,(v=(f=this.hooks).onThunder)==null||v.call(f)))}this.rimUniform.value=.44+T*.72,this.lightningKey&&(this.lightningKey.intensity=T*10.5),this.lightningBack&&(this.lightningBack.intensity=T*13),this.lightningSkyMat&&(this.lightningSkyMat.opacity=T*.58)}this.neonLight.intensity>0&&(this.neonLight.intensity=4.2+Math.sin(t*28)*.8),this.laserT>=0&&(this.laserT+=e*1.6,this.laser.visible=!0,this.laser.position.z=-.45+this.laserT*1.4,this.laserT>1.15&&(this.laserT=-1,this.laser.visible=!1)),!this.draggingTicket&&this.coinHold>0&&(this.coinHold-=e,this.coinHold<=0&&(this.coin.visible=!1,this.coinVisible=!1));for(let x=this.shavings.length-1;x>=0;x--){const m=this.shavings[x];m.life-=e,m.vy-=1.8*e,m.mesh.position.x+=m.vx*e,m.mesh.position.y+=m.vy*e,m.mesh.position.z+=m.vz*e,m.mesh.rotation.x+=m.spin*e,m.mesh.rotation.z+=m.spin*.6*e,m.mesh.position.y<.95&&(m.mesh.position.y=.95,m.vy*=-.25,m.vx*=.6),m.life<=0&&(this.scene.remove(m.mesh),this.shavings.splice(x,1))}this.ticketTex.needsUpdate=!0,this.postMat.uniforms.uTime.value=t,this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}}const Pa="The Collector",a0=Pa.toUpperCase();class M2{constructor(){$(this,"ctx",null);$(this,"muted",!1);$(this,"noiseBuffer",null);$(this,"scrapeSource",null);$(this,"scrapeFilter",null);$(this,"scrapeGain",null);$(this,"lastScrapeTime",0);$(this,"humOsc",null);$(this,"humGain",null);$(this,"ambientGain",null);$(this,"ambientDucked",!1);$(this,"tenseDropOn",!1);$(this,"tensePulseTimer",null)}isMuted(){return this.muted}setMuted(e){this.muted=e,e&&(this.stopScrape(),this.setTension(0))}toggleMute(){return this.setMuted(!this.muted),this.muted}duckAmbient(e){if(this.ambientDucked=e,!this.ctx||!this.ambientGain)return;const t=this.ctx.currentTime,i=.035;this.ambientGain.gain.setTargetAtTime(e?i*.562:i,t,.2)}startAmbientBed(){if(!this.ctx||this.ambientGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=700;const i=this.ctx.createGain();i.gain.value=this.ambientDucked?.035*.562:.035,e.connect(t),t.connect(i),i.connect(this.ctx.destination),e.start(),this.ambientGain=i}unlock(){if(!this.muted){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startAmbientBed()}}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let s=0;s<e;s++){const a=Math.random()*2-1;i[s]=a*(.7+.3*Math.sin(s*.45))}this.noiseBuffer=t}updateScrape(e){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime;if(this.lastScrapeTime=t,!this.scrapeSource){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2800,t),o.Q.setValueAtTime(2.6,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),r.connect(o),o.connect(l),l.connect(this.ctx.destination),r.start(t),this.scrapeSource=r,this.scrapeFilter=o,this.scrapeGain=l}const i=Math.min(1,Math.max(.08,e/900)),s=1900+i*2800,a=.04+i*.11;this.scrapeFilter.frequency.setTargetAtTime(s,t,.025),this.scrapeGain.gain.setTargetAtTime(a,t,.02)}tickScrapeDecay(){if(!this.ctx||!this.scrapeGain)return;const e=this.ctx.currentTime;e-this.lastScrapeTime>.06&&this.scrapeGain.gain.setTargetAtTime(1e-4,e,.03)}stopScrape(){this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.02)}setTension(e){if(this.muted||!this.ctx)return;const t=Math.max(0,Math.min(1,e)),i=this.ctx.currentTime;if(t<=.02){this.humGain&&this.humGain.gain.setTargetAtTime(1e-4,i,.12);return}if(!this.humOsc){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(58,i);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,i),s.connect(a),a.connect(this.ctx.destination),s.start(i),this.humOsc=s,this.humGain=a}this.humOsc.frequency.setTargetAtTime(55+t*22,i,.2),this.humGain.gain.setTargetAtTime(t*.045,i,.15)}playReveal(e,t){if(this.muted||(this.unlock(),!this.ctx))return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(360,i),s.frequency.exponentialRampToValueAtTime(110,i+.055),a.gain.setValueAtTime(.12,i),a.gain.exponentialRampToValueAtTime(.001,i+.06),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.065);const r=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],o=r[Math.min(r.length-1,Math.max(0,e-1))];(t==="jackpot"?[o,o*1.25,o*1.5,o*2]:t==="mult"?[o*1.25,o*1.5]:[o]).forEach((c,d)=>{const h=i+.02+d*.055,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=t==="mult"||t==="jackpot"?"triangle":"sine",u.frequency.setValueAtTime(c,h),f.gain.setValueAtTime(.11,h),f.gain.exponentialRampToValueAtTime(.001,h+.22),u.connect(f),f.connect(this.ctx.destination),u.start(h),u.stop(h+.24)})}playCashRoll(e,t=!1){if(this.muted||(this.unlock(),!this.ctx))return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle";const r=(t?520:420)*Math.pow(1.12,Math.max(0,e));s.frequency.setValueAtTime(r,i),a.gain.setValueAtTime(.07,i),a.gain.exponentialRampToValueAtTime(.001,i+.09),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.1)}playCashOut(e=!1){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,i=s=>{const a=t+s,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(190,a),r.frequency.exponentialRampToValueAtTime(70,a+.06),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.065),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.07),[1760,2637,3520].forEach((l,c)=>{const d=this.ctx.createOscillator(),h=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(l,a+.045),h.gain.setValueAtTime(.1/(c+1),a+.045),h.gain.exponentialRampToValueAtTime(8e-4,a+.55),d.connect(h),h.connect(this.ctx.destination),d.start(a+.045),d.stop(a+.58)})};i(0),e&&([.14,.24].forEach(s=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(2400,t+s),r.gain.setValueAtTime(.07,t+s),r.gain.exponentialRampToValueAtTime(.001,t+s+.07),a.connect(r),r.connect(this.ctx.destination),a.start(t+s),a.stop(t+s+.075)}),i(.32))}playStampSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(38,e+.14),i.gain.setValueAtTime(.32,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.17);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(920,e),a.Q.setValueAtTime(1.4,e);const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+.085),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.09)}playVoidBust(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1100,e),i.Q.setValueAtTime(.9,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.45);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(120,e),a.frequency.exponentialRampToValueAtTime(42,e+.48),r.gain.setValueAtTime(.16,e),r.gain.exponentialRampToValueAtTime(.001,e+.5),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.52)}playDeadbolt(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(90,e),t.frequency.exponentialRampToValueAtTime(32,e+.22),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.28,e+.012),i.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.3);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(420,e+.16),s.frequency.exponentialRampToValueAtTime(140,e+.28),a.gain.setValueAtTime(1e-4,e+.16),a.gain.exponentialRampToValueAtTime(.09,e+.17),a.gain.exponentialRampToValueAtTime(.001,e+.3),s.connect(a),a.connect(this.ctx.destination),s.start(e+.16),s.stop(e+.32)}playRadioSquelch(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=1800,i.Q.value=1.4;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.12,e+.02),s.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.24)}playSafeClunk(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(44,e+.14),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.17);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(620,e+.08),s.frequency.exponentialRampToValueAtTime(260,e+.12),a.gain.setValueAtTime(.08,e+.08),a.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(a),a.connect(this.ctx.destination),s.start(e+.08),s.stop(e+.14)}playComboChime(e){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain(),a=520*Math.pow(1.16,Math.min(8,Math.max(0,e)));i.type="triangle",i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*1.25,t+.11),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.14,t+.015),s.gain.exponentialRampToValueAtTime(.001,t+.18),i.connect(s),s.connect(this.ctx.destination),i.start(t),i.stop(t+.2)}playRelicSpark(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;[987.77,1318.51,1567.98].forEach((t,i)=>{const s=e+i*.045,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(t,s),r.gain.setValueAtTime(.09,s),r.gain.exponentialRampToValueAtTime(.001,s+.18),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.2)})}playThunder(){if(this.muted||!this.ctx||this.ctx.state!=="running"||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(360,e),i.frequency.exponentialRampToValueAtTime(140,e+.35),i.frequency.exponentialRampToValueAtTime(75,e+1.25),i.Q.setValueAtTime(1.4,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.24,e+.045),s.gain.exponentialRampToValueAtTime(.11,e+.32),s.gain.exponentialRampToValueAtTime(.001,e+1.32),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+1.36);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(62,e),a.frequency.exponentialRampToValueAtTime(28,e+.65),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.16,e+.04),r.gain.exponentialRampToValueAtTime(.001,e+.72),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.75)}setTenseDrop(e){if(this.tenseDropOn===e||(this.tenseDropOn=e,this.tensePulseTimer!==null&&(window.clearInterval(this.tensePulseTimer),this.tensePulseTimer=null),!this.ctx))return;const t=this.ctx.currentTime;if(this.ambientGain){const i=this.ambientDucked?.019670000000000003:.035;this.ambientGain.gain.setTargetAtTime(e?.0015:i,t,.14)}if(e&&!this.muted){this.setTension(.85);const i=()=>{if(!this.ctx||this.muted||!this.tenseDropOn)return;const s=this.ctx.currentTime,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(52,s),a.frequency.exponentialRampToValueAtTime(34,s+.18),r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)};i(),this.tensePulseTimer=window.setInterval(i,780)}else this.setTension(0)}playTenseWinPayoff(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(38,e+.28),i.gain.setValueAtTime(.28,e),i.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.34),[523.25,659.25,783.99,1046.5].forEach((s,a)=>{const r=e+.03+a*.045,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,r),l.gain.setValueAtTime(.14,r),l.gain.exponentialRampToValueAtTime(.001,r+.42),o.connect(l),l.connect(this.ctx.destination),o.start(r),o.stop(r+.45)}),this.playCashOut(!0)}playTenseVoidSnap(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(1600,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(.001,e+.12),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.14);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(180,e),a.frequency.exponentialRampToValueAtTime(28,e+.36),r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+.4),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.42)}playCounterSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(34,e+.18),i.gain.setValueAtTime(.34,e),i.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.24);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(650,e),a.Q.setValueAtTime(1.1,e);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,e),r.gain.exponentialRampToValueAtTime(.001,e+.14),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.16)}playMockSting(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;[310,232].forEach((t,i)=>{const s=e+i*.14,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(t,s),a.frequency.exponentialRampToValueAtTime(t*.92,s+.16);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900,r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(o),o.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)})}playRerollCrank(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=e+t*.055,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(260+t*75,i),a.gain.setValueAtTime(.07,i),a.gain.exponentialRampToValueAtTime(.001,i+.045),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.05)}}}const w2=.5,T2=7;class ep{constructor(e){$(this,"host");$(this,"masks",new Map);$(this,"key","");$(this,"strokeId",null);$(this,"strokeActive",!1);$(this,"rubbing",!1);$(this,"downX",0);$(this,"downY",0);$(this,"lastX",0);$(this,"lastY",0);$(this,"checks",0);this.host=e,this.bind()}cells(){return Array.from(this.host.surface.querySelectorAll("[data-scratch]"))}cell(e){return this.host.surface.querySelector('[data-scratch="'+e+'"]')}syncKey(){const e=this.host.ticketKey();e!==this.key&&(this.masks.clear(),this.key=e)}clearMasks(){this.masks.clear()}coverageOf(e){const t=this.masks.get(e);return t?tp(t.canvas):0}isCommitted(e){var t;return!!((t=this.masks.get(e))!=null&&t.committed)}paintAll(){this.syncKey();for(const e of this.cells()){const t=e.querySelector("canvas.foil-layer");if(!t)continue;const i=e.dataset.scratch,s=e.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1);t.width=Math.max(2,Math.round(s.width*a)),t.height=Math.max(2,Math.round(s.height*a));const r=e.dataset.foilTop??"",o=e.dataset.foilSub??"",l=e.dataset.foilDim==="1",c=this.maskFor(i,t.width,t.height,r,o,l);if(c.canvas.width!==t.width||c.canvas.height!==t.height){const h=document.createElement("canvas");h.width=t.width,h.height=t.height,h.getContext("2d").drawImage(c.canvas,0,0,h.width,h.height),c.canvas=h}const d=t.getContext("2d");d.clearRect(0,0,t.width,t.height),d.drawImage(c.canvas,0,0,t.width,t.height)}}maskFor(e,t,i,s="",a="",r=!1){const o=s+"|"+a+"|"+(r?"1":"0");let l=this.masks.get(e);if(l)!l.committed&&o!=="||0"&&l.labelKey!==o&&(np(l.canvas.getContext("2d"),l.canvas.width,l.canvas.height,s,a,r),l.labelKey=o);else{const c=document.createElement("canvas");c.width=Math.max(2,Math.round(t)),c.height=Math.max(2,Math.round(i)),np(c.getContext("2d"),c.width,c.height,s,a,r),l={canvas:c,committed:!1,labelKey:o},this.masks.set(e,l)}return l}rubAt(e,t,i){const s=this.cell(e),a=s==null?void 0:s.querySelector("canvas.foil-layer");if(!s||!a)return;const r=a.getBoundingClientRect(),o=this.maskFor(e,a.width,a.height);if(!o.committed)return;const l=o.canvas.getContext("2d"),c=Math.min(o.canvas.width,Math.max(0,(t-r.left)/r.width*o.canvas.width)),d=Math.min(o.canvas.height,Math.max(0,(i-r.top)/r.height*o.canvas.height)),h=Math.max(8,o.canvas.width*.15);l.globalCompositeOperation="destination-out",l.fillStyle="#000",l.beginPath();const u=18;for(let v=0;v<=u;v++){const x=v/u*Math.PI*2,p=(v%2===0?1.15:.55)*(.86+.18*Math.abs(Math.sin(x*2.7+c*.11+d*.09))),y=c+Math.cos(x)*h*p,A=d+Math.sin(x)*h*p;v===0?l.moveTo(y,A):l.lineTo(y,A)}l.closePath(),l.fill(),l.globalCompositeOperation="source-over",E2(o.canvas);const f=a.getContext("2d");f.clearRect(0,0,a.width,a.height),f.drawImage(o.canvas,0,0,a.width,a.height),this.checks%4===0&&A2(t,i),this.checks++,tp(o.canvas)>=w2&&this.finish(e)}finish(e){const t=this.masks.get(e);!t||!t.committed||(t.committed=!1,this.masks.delete(e),this.strokeId=null,this.strokeActive=!1,this.rubbing=!1,this.host.finish(e))}bind(){const e=this.host.surface;e.addEventListener("pointerdown",i=>{var r,o;if(this.strokeActive)return;const s=(o=(r=i.target)==null?void 0:r.closest)==null?void 0:o.call(r,"[data-scratch]");if(!s)return;const a=s.dataset.scratch;if(this.host.canScratch(a)){this.strokeActive=!0,this.strokeId=a,this.rubbing=!1,this.downX=this.lastX=i.clientX,this.downY=this.lastY=i.clientY;try{e.setPointerCapture(i.pointerId)}catch{}}}),e.addEventListener("pointermove",i=>{var o,l;if(!this.strokeActive||this.strokeId==null)return;const s=this.strokeId;if(!this.rubbing){if(Math.hypot(i.clientX-this.downX,i.clientY-this.downY)<T2)return;if(this.syncKey(),!this.host.commit(s)){this.strokeActive=!1,this.strokeId=null;return}this.rubbing=!0;const c=this.cell(s),d=c==null?void 0:c.querySelector("canvas.foil-layer"),h=c==null?void 0:c.getBoundingClientRect();this.maskFor(s,(d==null?void 0:d.width)||(h==null?void 0:h.width)||100,(d==null?void 0:d.height)||(h==null?void 0:h.height)||100).committed=!0,c==null||c.classList.add("committed"),this.rubAt(s,this.downX,this.downY)}const a=Math.hypot(i.clientX-this.lastX,i.clientY-this.lastY),r=Math.max(1,Math.ceil(a/6));for(let c=1;c<=r&&this.strokeId!=null;c++)this.rubAt(s,this.lastX+(i.clientX-this.lastX)*c/r,this.lastY+(i.clientY-this.lastY)*c/r);(l=(o=this.host).onScrape)==null||l.call(o,Math.max(80,a*40)),this.lastX=i.clientX,this.lastY=i.clientY});const t=()=>{var a,r,o;if((r=(a=this.host).onScrapeEnd)==null||r.call(a),!this.strokeActive)return;this.strokeActive=!1;const i=this.strokeId;this.strokeId=null;const s=this.rubbing;this.rubbing=!1,!(i==null||!s)&&(o=this.masks.get(i))!=null&&o.committed&&this.finish(i)};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}}function tp(n){const e=n.getContext("2d").getImageData(0,0,n.width,n.height).data;let t=0,i=0;for(let s=0;s<n.height;s+=3)for(let a=0;a<n.width;a+=3)i++,e[(s*n.width+a)*4+3]<40&&t++;return i?t/i:0}function np(n,e,t,i="",s="",a=!1){const r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#8e8c84"),r.addColorStop(.22,"#c9c6ba"),r.addColorStop(.38,"#7d7b73"),r.addColorStop(.55,"#bdbab0"),r.addColorStop(.72,"#74726a"),r.addColorStop(.88,"#cfccc2"),r.addColorStop(1,"#85837a"),n.globalCompositeOperation="source-over",n.fillStyle=r,n.fillRect(0,0,e,t);const o=3;for(let d=0;d<Math.round(e*t/42);d++){const h=(d*131+d*d*17%89)%Math.max(1,e),u=(d*197+d*37%61*7)%Math.max(1,t);n.fillStyle=d%3===0?"rgba(30, 26, 20, 0.30)":d%3===1?"rgba(195, 190, 174, 0.18)":"rgba(70, 52, 28, 0.24)",n.fillRect(h-h%o,u-u%o,o*(1+d%2),o)}const l=Math.min(2,window.devicePixelRatio||1),c=i||"?";if(n.textAlign="center",n.textBaseline="middle",s){const d=Math.max(Math.round(16*l),Math.round(Math.min(e*.28,t*.34)));n.font="900 "+d+"px 'Courier New', monospace",n.fillStyle="rgba(248, 240, 222, 0.72)",n.fillText(c,e/2+1,t*.34+1),n.fillStyle="#18120c",n.fillText(c,e/2,t*.34);let h=Math.max(Math.round(10.5*l),Math.round(Math.min(e*.145,t*.175)));n.font="900 "+h+"px 'Courier New', monospace";const u=e-Math.round(8*l);let f=n.measureText(s).width;for(;f>u-Math.round(8*l)&&h>Math.round(9.5*l);)h-=1,n.font="900 "+h+"px 'Courier New', monospace",f=n.measureText(s).width;const v=Math.min(u,Math.round(f+10*l)),x=Math.round(h+6*l),m=Math.round((e-v)/2),p=Math.round(t*.72-x/2);n.fillStyle="rgba(247, 239, 220, 0.93)",n.fillRect(m,p,v,x),n.strokeStyle=s.includes("VOID")?"rgba(128, 22, 18, 0.55)":"rgba(22, 82, 46, 0.55)",n.lineWidth=Math.max(1,Math.round(l)),n.strokeRect(m+.5,p+.5,v-1,x-1),n.fillStyle=s.includes("VOID")?"#7c1210":"#144d2a",n.fillText(s,e/2,p+x/2+.5)}else{const d=Math.max(Math.round(15*l),Math.round(Math.min(e*.27,t*.34)));if(n.font="900 "+d+"px 'Courier New', monospace",a){const h=n.measureText(c).width,u=Math.min(e-Math.round(10*l),Math.round(h+10*l)),f=Math.round(d+6*l);n.fillStyle="rgba(236, 228, 210, 0.42)",n.fillRect(Math.round((e-u)/2),Math.round(t/2-f/2),u,f),n.fillStyle="rgba(32, 26, 18, 0.72)",n.fillText(c,e/2,t/2+.5)}else n.fillStyle="rgba(255, 250, 236, 0.65)",n.fillText(c,e/2+1,t/2+1),n.fillStyle="rgba(24, 18, 12, 0.9)",n.fillText(c,e/2,t/2)}}function E2(n){const e=n.getContext("2d"),t=n.width,i=n.height,s=e.getImageData(0,0,t,i),a=s.data,r=new Uint8ClampedArray(t*i);for(let l=0;l<t*i;l++)r[l]=a[l*4+3];const o=(l,c)=>{let d=l*374761393+c*668265263|0;return d=(d^d>>13)*1274126177,((d^d>>16)>>>0)/4294967296};for(let l=1;l<i-1;l++)for(let c=1;c<t-1;c++){const d=l*t+c;if(r[d]>=40)continue;const h=(v,x)=>{const m=c+v,p=l+x;return m<0||p<0||m>=t||p>=i?!1:r[p*t+m]>80},u=h(-1,0)||h(1,0)||h(0,-1)||h(0,1)||h(-2,0)||h(2,0)||h(0,-2)||h(0,2),f=d*4;u&&o(c,l)>.3?(a[f]=176+Math.floor(o(c+3,l)*50),a[f+1]=182+Math.floor(o(c,l+5)*40),a[f+2]=188+Math.floor(o(c+7,l+2)*36),a[f+3]=255):o(c,l)>.93&&(a[f]=150,a[f+1]=154,a[f+2]=158,a[f+3]=120)}e.putImageData(s,0,0)}function A2(n,e){for(let t=0;t<3;t++){const i=document.createElement("i");i.className="foil-bit",i.style.left=n+"px",i.style.top=e+"px",i.style.setProperty("--dx",(Math.random()-.5)*46+"px"),i.style.setProperty("--dy",-8-Math.random()*36+"px"),document.body.appendChild(i),window.setTimeout(()=>i.remove(),480)}}const r0=[38,78,126],Wd=[37,49,64],qd=[-2,-1,0,1,2,3],Xd=[-6,-5,-4,-3,-2],jo=[20,34,52],o0=[14,14,14],l0=[8,10,12],cs=3,Br=3,Dr=5,c0=.6,d0=5,h0=5,u0=3,_r=5,f0=10,Rl=3,p0=3,m0=40,g0=1,Ch=2,kh="Symbol Ink",wr="Pick a symbol. Its squares pay +$1 and its matches pay +$2 more.",Lh="Overprint",Ph="Change one square on a ticket to a symbol you pick.",v0=10,Ih=90,x0=2,_0=2,Hi=["mug","pump","key","star"],On={mug:{id:"mug",name:"Mug",bonus:3},pump:{id:"pump",name:"Pump",bonus:4},key:{id:"key",name:"Key",bonus:4},star:{id:"star",name:"Star",bonus:5}},qs=[{num:1,den:4},{num:1,den:3},{num:1,den:2}],Xs=[{num:1,den:5},{num:1,den:4},{num:1,den:3}],zo=[{num:0,den:1}],R2=[{num:2,den:3}],C2=[{num:1,den:2}],Vt={coffee:{kind:"coffee",name:"Coffee Run",squareCount:4,highRisk:!1,sq1:4,sqValues:[3,5,10],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["mug","mug","pump","star"],featuredSymbol:"mug",safeMin:4,safeMax:4,risky:!0,riskyAdd:3,riskyOutOf:4,shortPower:"",power:""},night:{kind:"night",name:"Night Shift",squareCount:2,highRisk:!1,sq1:3,sqValues:[3],sqOdds:zo,sqCleanOdds:zo,sqSymbols:["mug","key"],featuredSymbol:"key",safeMin:3,safeMax:3,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"",power:""},pump:{kind:"pump",name:"Double Pump",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["pump","pump","key","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"2× next ticket",power:"Doubles the next ticket you play."},fuse:{kind:"fuse",name:"Spare Fuse",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["mug","key","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"Blocks next Void",power:"Blocks the next Void this round."},skim:{kind:"skim",name:"Skim",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["key","pump","star","key"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"His number −$4",power:"Lowers his number by $4 when banked."},carbon:{kind:"carbon",name:"Carbon Copy",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["key","mug","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"+Previous ticket",power:"Adds your previous ticket's value."},overtime:{kind:"overtime",name:"Overtime",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["pump","mug","pump","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"+$4 / prior hit",power:"+$4 per non-Void ticket played before this."},backroom:{kind:"backroom",name:"Backroom Roll",squareCount:2,highRisk:!0,sq1:2,sqValues:[12],sqOdds:R2,sqCleanOdds:C2,sqSymbols:["key","star"],featuredSymbol:"star",safeMin:2,safeMax:2,risky:!0,riskyAdd:12,riskyOutOf:3,shortPower:"High-stakes roll",power:"2-square gamble: +$12 at 2 in 3 Void."},tab:{kind:"tab",name:"House Tab",squareCount:2,highRisk:!1,sq1:2,sqValues:[2],sqOdds:zo,sqCleanOdds:zo,sqSymbols:["mug","pump"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"+$3 rest of round",power:"+$3 to every remaining ticket this round."},hotroll:{kind:"hotroll",name:"Hot Roll",squareCount:4,highRisk:!1,sq1:1,sqValues:[3,5,9],sqOdds:qs,sqCleanOdds:Xs,sqSymbols:["star","pump","key","star"],featuredSymbol:"star",safeMin:1,safeMax:1,risky:!0,riskyAdd:4,riskyOutOf:4,shortPower:"Sq 2+ hit: his −$3",power:"If you scratch past Square 1 cleanly, lowers his number by $3."},lastRoll:{kind:"lastRoll",name:"Last Roll",squareCount:1,highRisk:!1,sq1:0,sqValues:[],sqOdds:[],sqCleanOdds:[],sqSymbols:[],featuredSymbol:null,safeMin:0,safeMax:0,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"Voids the debt",power:"Voids The Collector's ticket and breaks the debt."}},k2=["coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],S0=["coffee","coffee","night","pump","fuse","skim","carbon","overtime","backroom","tab","hotroll"],y0={plain:"Plain: no trick this round.",tax:"Tax: your first ticket pays half.",rush:"Rush: you may play only 2 tickets."},Gr=["penny","mirror","purse","roll","ashtray","quarter","loupe","ink","chain","bell"],zr={penny:{name:"Lucky Penny",desc:"Your first risky scratch each round can't be a Void.",price:14},mirror:{name:"Cracked Mirror",desc:"Makes his cheating tell obvious.",price:10},purse:{name:"Heavy Purse",desc:"Beating his number by $40 or more pays an extra $10.",price:16},roll:{name:"Spare Roll",desc:"Your hand holds 5 tickets.",price:14},ashtray:{name:"Void Ashtray",desc:"Every Void pays +$5 to your total and +$3 cash.",price:12},quarter:{name:"Weighted Quarter",desc:"Every clean risky square pays an extra +$2.",price:14},loupe:{name:"Scratched Loupe",desc:"Square 1 pays an extra +$1 on every ticket.",price:12},ink:{name:"Double Ink",desc:"Your final ticket each round gets +$5 if it doesn't Void.",price:16},chain:{name:"Chain Key",desc:"Playing 3 tickets in a round adds +$6 to your total.",price:14},bell:{name:"Counter Bell",desc:"Catching a cheat pays +$5 extra and drops his number $2 more.",price:12}},Aa={safe:8,void:8,ink:8,overprint:8};function Ci(n){n.rngState=n.rngState+1831565813|0;let e=n.rngState;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zi(n,e){for(let t=e.length-1;t>0;t--){const i=Math.floor(Ci(n)*(t+1));[e[t],e[i]]=[e[i],e[t]]}}function b0(n){return(n<0?"-$":"$")+Math.abs(Math.round(n))}function ks(n){return r0[Math.min(Math.max(n,1),cs)-1]}function Dh(n){return n.trinkets.includes("roll")?5:4}function ea(n,e){return Array.isArray(n.activeUpgrades)&&n.activeUpgrades.includes(e)}function Cl(n){return ea(n,"calm")?u0:h0}function Hr(n){return d0+(n.trinkets.includes("bell")?5:0)}function kl(n,e){return n.markedTicketUid!==null&&n.markedTicketUid===e.uid}function Ns(n,e){if(e<=0)return{num:0,den:1};const t=Vt[n.kind];return t?(n.voidUpgrade?t.sqCleanOdds:t.sqOdds)[e-1]??{num:0,den:1}:{num:0,den:1}}function za(n,e,t){const i=Ns(n,e);return i.num<=0?!1:t.roll<i.num/i.den}function M0(n){if(n.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};const e=Vt[n.kind];return e.risky?e.highRisk?{text:"HIGH RISK",cls:"vc-two"}:{text:"RISKY",cls:"vc-one"}:{text:"SAFE",cls:"vc-safe"}}function L2(n,e){if(e.ticket.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};if(e.voided)return{text:"VOIDED",cls:"vc-two"};if(!Vt[e.ticket.kind].risky)return{text:"SAFE",cls:"vc-safe"};const i=Nh(e);if(!i)return{text:"ALL CLEAN",cls:"vc-safe"};const s=Ja(i);if(s===0)return{text:"SQ 1 SAFE",cls:"vc-safe"};const a=Ul(n);if(a==="penny")return{text:"SAFE · PENNY",cls:"vc-safe"};if(a==="fuse")return{text:"SAFE · FUSE",cls:"vc-safe"};const r=Ns(e.ticket,s);if(r.num<=0)return{text:"SAFE",cls:"vc-safe"};const o=r.num/r.den;return{text:r.num+" IN "+r.den+" VOID",cls:o>=.5?"vc-two":"vc-one"}}function Ei(n,e){var t;return n.kind==="lastRoll"?null:n.overprint&&n.overprint.sqIndex===e?n.overprint.symbol:((t=Vt[n.kind])==null?void 0:t.sqSymbols[e])??null}function Ls(n){if(n.kind==="lastRoll")return[];const e=Vt[n.kind],t=[];for(let i=0;i<e.squareCount;i++){const s=Ei(n,i);s&&t.push(s)}return t}function Vi(n,e){return!!(e&&n&&n.includes(e))}function Vr(n,e){return On[n].bonus+(Vi(e,n)?Ch:0)}function Za(n){const e=n.symbolInks||[];return Hi.some(t=>!e.includes(t))}function Ll(n){return n.collection.some(e=>e.kind!=="lastRoll"&&!e.overprint)}function ds(n,e,t,i,s){const a=Vt[n.kind],r=Ei(n,e),o=Vi(s,r)?g0:0;if(e<=0)return a.sq1+(n.safeBonus||0)+o;const l=a.sqValues[e-1]??0,c=a.risky,d=t&&c?2:1,h=i&&c?_0:0;return l*d+h+o}function _l(n,e){if(n.kind==="lastRoll")return"VOID DEBT";const t=Vt[n.kind],i=ds(n,0,!1,!1,e);if(!t.risky&&t.squareCount===2){const s=ds(n,1,!1,!1,e);return"$"+(i+s)}return"$"+i}function P2(n,e=!1,t=!1,i){if(n.kind==="lastRoll")return"VOIDS HIS TICKET & DEBT";const s=Vt[n.kind],a=[];for(let r=0;r<s.squareCount;r++){const o=ds(n,r,e,t,i);a.push(r===0?"$"+o:"+$"+o)}return a.join(" · ")}function Ja(n){return n==="sq0"?0:n==="sq1"?1:n==="sq2"?2:n==="sq3"?3:-1}function Pl(n){return"sq"+n}function Qa(n){if(n.voided)return 0;let e=0;for(const t of n.squares)t.state==="revealed"&&(!t.isVoid||t.blocked)&&(e+=t.value);return e}function I2(n){return n.squares.filter(e=>e.state==="revealed").length}function ta(n){if(n.voided)return!1;for(let e=1;e<n.squares.length;e++)if(n.squares[e].state==="revealed"&&(!n.squares[e].isVoid||n.squares[e].blocked))return!0;return!1}function Nh(n){if(n.done||n.voided)return null;for(let e=0;e<n.squares.length;e++){const t=n.squares[e].state;if(t==="committed")return null;if(t==="covered")return e===0||n.squares[e-1].state==="revealed"?Pl(e):null}return null}function Sl(n){return n.squares.every(e=>e.state==="revealed")}function Uh(n){var t;n.safe=((t=n.squares[0])==null?void 0:t.state)??"covered";const e=n.squares.slice(1);e.some(i=>i.state==="committed")?n.risky="committed":e.some(i=>i.state==="revealed")?n.risky="revealed":n.risky="covered"}function Il(n,e){return{uid:++n.uidCounter,kind:e,safeBonus:0,voidUpgrade:!1}}function D2(n){for(n.hand=n.hand.filter(e=>e.kind!=="lastRoll");n.hand.length<Dh(n);){if(n.deck.length===0){if(n.discard.length===0)break;n.deck=n.discard.filter(t=>t.kind!=="lastRoll"),n.discard=[],zi(n,n.deck)}const e=n.deck.pop();if(!e)break;n.hand.push(e)}}function Ha(n,e){if(!e){n.markedTicketUid=null;return}if(n.markedNightAssigned===n.night&&n.markedTicketUid!==null){const s=n.hand.some(r=>r.uid===n.markedTicketUid),a=n.played.some(r=>r.ticket.uid===n.markedTicketUid);if(s||a)return}if(n.markedNightAssigned===n.night)return;const t=n.hand.filter(s=>Vt[s.kind].risky);if(t.length===0)return;const i=t[Math.floor(Ci(n)*t.length)];n.markedTicketUid=i.uid,n.markedNightAssigned=n.night}function Dl(n,e){e&&(n.night!==cs||n.round!==Br||n.hand.some(t=>t.kind==="lastRoll")||n.played.some(t=>t.ticket.kind==="lastRoll")||n.hand.push(Il(n,"lastRoll")))}function N2(n){const e=Ci(n);return n.night===1?e<.5?"plain":e<.75?"tax":"rush":n.night===2?e<.34?"plain":e<.67?"tax":"rush":e<.25?"plain":e<.62?"tax":"rush"}const ip=["backroom","hotroll","overtime","carbon"];function Hn(n){return!!(n.teachingRun&&n.night===1&&n.round===1)}function Us(n){return!!(n.teachingRun&&n.night===1&&(n.round===1||n.round===2))}function ja(n){return!!(n.teachingRun&&n.night===1)}function Oh(n){return!n.teachingRun||n.night>=2}function w0(n){return!n.teachingRun||n.night>=3||n.night===2&&n.round>=2}function T0(n){return!n.teachingRun||n.night>=3||n.night===2&&n.round>=3}function E0(n){n.teachingRun&&(n.teachSkipNextRound=!0)}function Ho(n,e){const t=[...n.hand,...n.deck,...n.discard];n.hand=[],n.deck=[],n.discard=[];const i=[];for(const s of e){const a=t.findIndex(r=>r.kind===s);a>=0?i.push(t.splice(a,1)[0]):i.push(Il(n,s))}return n.deck=t,zi(n,n.deck),i}function A0(n,e){if(n.round=1,n.markedTicketUid=null,n.teachingRun&&n.night===1)n.cheatRound=0;else if(n.teachingRun&&n.night===2)n.cheatRound=2;else{const t=!!(e!=null&&e.forceCheat);n.cheatRound=t||Ci(n)<c0?1+Math.floor(Ci(n)*Br):0}R0(n,e)}function R0(n,e){if(n.teachingRun&&n.teachSkipNextRound&&(n.teachingRun=!1,n.teachSkipNextRound=!1,n.teachFirstCheatObvious=!1),n.teachingRun&&n.night>=3&&(n.teachingRun=!1,n.teachFirstCheatObvious=!1),n.played=[],n.current=-1,n.pennyUsedThisRound=!1,n.pendingCheatChoice=!1,n.phase="roundStart",n.teachFirstCheatObvious=!1,n.teachingRun&&n.night===1){const r=n.round<=2?11:20;n.roundInfo={target:r,baseTarget:r,prize:jo[0],move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},n.round===1?(n.teachStep=0,n.hand=Ho(n,["night"])):n.round===2?(n.teachVoidHit=!1,n.teachR2ScratchAnotherSaid=!1,n.hand=Ho(n,["coffee","night","coffee"])):(n.teachR3PairDone=!1,n.hand=Ho(n,["coffee","coffee","night"]));return}if(n.teachingRun&&n.night===2){const r=n.round===2,o=r?Xd:qd,l=Wd[1]+o[Math.floor(Ci(n)*o.length)],c=n.round===3?"tax":"plain";if(n.teachFirstCheatObvious=r,n.roundInfo={target:l+(r?Dr:0),baseTarget:l,prize:jo[1],move:c,cheated:r,cheatRemoved:!1,called:!1,callResult:null},n.round===1)n.hand=Ho(n,["pump","skim","coffee","night"]);else{const d=[...n.hand,...n.deck,...n.discard];n.hand=[],n.deck=[],n.discard=[];const h=d.filter(v=>!ip.includes(v.kind)),u=d.filter(v=>ip.includes(v.kind));zi(n,h);const f=Dh(n);if(n.round===2){const v=h.findIndex(m=>m.kind==="fuse");v>=0&&n.hand.push(h.splice(v,1)[0]);const x=h.findIndex(m=>m.kind==="tab");x>=0&&n.hand.push(h.splice(x,1)[0])}for(;n.hand.length<f&&h.length>0;)n.hand.push(h.pop());n.deck=[...h,...u]}e!=null&&e.assignMarked&&Ha(n,!0);return}const t=n.cheatRound===n.round,i=t?Xd:qd,s=Wd[n.night-1]+i[Math.floor(Ci(n)*i.length)],a=N2(n);n.roundInfo={target:s+(t?Dr:0),baseTarget:s,prize:jo[n.night-1],move:a,cheated:t,cheatRemoved:!1,called:!1,callResult:null},D2(n),e!=null&&e.assignMarked&&Ha(n,!0),e!=null&&e.lastRollUnlocked&&Dl(n,!0)}function Fh(n=Math.random()*2**32>>>0,e){const t=((e==null?void 0:e.upgrades)??[]).slice(),i=t.includes("pocket")?3:0,s={version:1,seed:n,rngState:n|0,uidCounter:0,night:1,round:1,wallet:i,unpaidPenalty:0,collection:[],deck:[],hand:[],discard:[],trinkets:[],roundInfo:{target:0,baseTarget:0,prize:0,move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},cheatRound:0,played:[],current:-1,phase:"roundStart",pennyUsedThisRound:!1,lastRound:null,lastNight:null,shop:[],symbolInks:[],freePickOffers:[],freePickTaken:!1,pendingFreePickInk:!1,pendingUpgrade:-1,pendingOverprintTicketUid:void 0,pendingOverprintSquare:void 0,introSaid:!1,activeUpgrades:t,markedTicketUid:null,markedNightAssigned:0,steadyUsedNight:0,secondLookUsedNight:0,pendingCheatChoice:!1,boughtAnythingInShop:!1,roundsWon:0,nightsCleared:0,stampsPaid:!1,lastStampBreakdown:null,endingOutcome:null,partFinishedThisRun:0,shutdownTarget:null,lastRollPlayed:!1,rerollsUsedThisShop:0,bigCombosThisRun:0,teachingRun:!!(e!=null&&e.teaching),teachStep:0,teachVoidHit:!1,teachR3PairDone:!1,teachR2ScratchAnotherSaid:!1,teachSkipNextRound:!1,teachFirstCheatObvious:!1};return s.collection=S0.map(a=>Il(s,a)),s.deck=s.collection.slice(),zi(s,s.deck),A0(s,{forceCheat:e==null?void 0:e.forceCheat,assignMarked:e==null?void 0:e.assignMarked,lastRollUnlocked:e==null?void 0:e.lastRollUnlocked}),s}function er(n){return n.roundInfo.move==="rush"?2:p0}function dn(n){return n.current>=0?n.played[n.current]:null}function C0(n){return(n.phase==="roundStart"||n.phase==="scratching")&&n.current===-1&&n.played.length<er(n)&&!n.pendingCheatChoice}function Bh(n,e){return n.phase!=="roundStart"&&n.phase!=="scratching"||n.current!==-1||n.pendingCheatChoice?!1:e.kind==="lastRoll"?!0:n.played.length<er(n)}function Gh(n){return C0(n)&&ea(n,"second")&&n.secondLookUsedNight!==n.night&&n.hand.length>0&&(n.deck.length>0||n.discard.length>0)}function k0(n,e){if(!Gh(n))return!1;const t=n.hand[e];if(!t||t.kind==="lastRoll")return!1;n.deck.length===0&&(n.deck=n.discard.filter(s=>s.kind!=="lastRoll"),n.discard=[],zi(n,n.deck));const i=n.deck.pop();return i?(n.hand[e]=i,n.discard.push(t),n.secondLookUsedNight=n.night,!0):!1}function L0(n,e){const t=n.hand[e];if(!t||!Bh(n,t))return!1;n.hand.splice(e,1);const i=Vt[t.kind],s=kl(n,t),a=n.trinkets.includes("quarter"),r=n.symbolInks||[];let o=ds(t,0,s,a,r);n.trinkets.includes("loupe")&&t.kind!=="lastRoll"&&(o+=1);let l=!1;ea(n,"steady")&&n.steadyUsedNight!==n.night&&!s&&t.kind!=="lastRoll"&&(o+=1,n.steadyUsedNight=n.night,l=!0);const c=[];for(let h=0;h<i.squareCount;h++){const u=Ei(t,h),f=h===0?o:ds(t,h,s,a,r),v=h===0?1:Ci(n),x={state:"covered",value:f,roll:v,isVoid:!1,blocked:!1,symbol:u};n.teachingRun&&n.night===1&&h===1&&i.risky&&(n.round===1&&t.kind==="coffee"?x.roll=.99:n.round===2?x.roll=n.teachVoidHit?.99:.01:n.round===3&&t.kind==="coffee"&&(x.roll=.99)),x.isVoid=za(t,h,x),c.push(x)}const d=t.kind!=="lastRoll"&&ia(n).score>n.roundInfo.target;return n.played.push({ticket:t,squares:c,voidCount:c.filter(h=>h.isVoid).length,safeValue:o,safe:"covered",risky:"covered",riskyVoid:!1,riskyBlocked:!1,voided:!1,done:!1,value:0,doubled:!1,halved:!1,marked:s,markedTriggered:!1,steadyApplied:l,note:"",openedWhileAhead:d}),n.current=n.played.length-1,n.phase="scratching",Hn(n)&&((n.teachStep??0)===0?n.teachStep=1:(n.teachStep??0)===4&&(n.teachStep=5)),!0}function Nl(n,e){const t=dn(n);if(n.phase!=="scratching"||!t||t.done||t.voided||n.pendingCheatChoice)return!1;if(Hn(n)){const s=n.teachStep??0;if(s===1&&e!=="sq0"||s===2&&e!=="sq1"||s===5&&e!=="sq0"||s===6&&e!=="sq1"||s!==1&&s!==2&&s!==5&&s!==6)return!1}if(t.squares.some(s=>s.state==="committed"))return!1;const i=Ja(e);return!(i<0||i>=t.squares.length||t.squares[i].state!=="covered"||i>0&&t.squares[i-1].state!=="revealed")}function P0(n,e){if(!Nl(n,e))return!1;const t=dn(n),i=Ja(e);return t.squares[i].state="committed",Uh(t),!0}function I0(n){const e=dn(n);if(!e)return null;for(let t=0;t<e.squares.length;t++)if(e.squares[t].state==="committed")return Pl(t);return null}function Ul(n){if(n.trinkets.includes("penny")&&!n.pennyUsedThisRound)return"penny";const e=n.current>=0?n.current:n.played.length;return n.played.some((i,s)=>s<e&&i.ticket.kind==="fuse"&&!i.voided&&!i.fuseUsed)?"fuse":null}function Va(n,e,t,i){const s=n.played[e];if(!s||s.ticket.kind==="lastRoll")return{value:0,targetDrop:0};let a=t,r=0;for(let l=0;l<e;l++)n.played[l].ticket.kind==="tab"&&!n.played[l].voided&&(r+=3);if(a+=r,s.ticket.kind==="overtime"){let l=0;for(let c=0;c<e;c++)n.played[c].done&&!n.played[c].voided&&l++;a+=l*4}if(s.ticket.kind==="carbon"&&e>0){const l=n.played[e-1];l.done&&!l.voided&&l.value>0&&(a+=l.value)}if(e===0&&n.roundInfo.move==="tax"&&(a=Math.floor(a/2)),e>0){const l=n.played[e-1];l.ticket.kind==="pump"&&!l.voided&&(a*=2)}if(n.trinkets.includes("ink")){const l=n.played.slice(0,e).filter(d=>d.done);l.length>0&&!l[l.length-1].voided&&l[l.length-1].ticket.kind!=="lastRoll"||(a+=5)}n.trinkets.includes("chain")&&e===2&&(a+=6);let o=0;return s.ticket.kind==="skim"&&(o+=4),s.ticket.kind==="hotroll"&&i&&(o+=3),{value:a,targetDrop:o}}function Ol(n){if(n.phase!=="scratching"||n.current<0)return null;const e=n.played[n.current];if(!e||e.done||e.voided||e.ticket.kind==="lastRoll"||!Vt[e.ticket.kind].risky)return null;const i=Nh(e);if(!i||i==="sq0")return null;const s=Ja(i),a=Ns(e.ticket,s);if(a.num<=0)return null;const r=Wa(n),o=ir(n),l=Wr(n),c={mug:o.mug+l.mug,pump:o.pump+l.pump,key:o.key+l.key,star:o.star+l.star},d=Qa(e),h=Va(n,n.current,d,ta(e)),u=n.roundInfo.target-h.targetDrop,f=Ai(r+h.value,c,n.symbolInks).score,v=e.squares[s].value,x=nr(e,s),m={...c};x&&m[x]++;const p=Va(n,n.current,d+v,!0),y=n.roundInfo.target-p.targetDrop,A=Ai(r+p.value,m,n.symbolInks).score,T=f<=u&&A>y,b=s===3&&a.num/a.den>=.5;if(!T&&!b)return null;const _=Math.max(0,A-f);return{tense:!0,reason:T?"beat-target":"big-sq4",shortBy:Math.max(0,u-f+1),nextGain:_,odds:a,protectedBy:Ul(n),target:u}}function D0(n,e){const t=dn(n);if(!t)return null;const i=Ja(e);if(i<0||i>=t.squares.length)return null;const s=t.squares[i];if(s.state!=="committed")return null;if(s.state="revealed",s.isVoid=za(t.ticket,i,s),Uh(t),i===0)return t.ticket.kind==="lastRoll"?(n.roundInfo.target=0,n.lastRollPlayed=!0,n.endingOutcome="void",t.note="The Collector's ticket is voided. The debt is broken.",{square:e,sqIndex:0,value:0,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!0,ashtrayTriggered:!1,allDone:!0}):(Hn(n)&&((n.teachStep??0)===1?n.teachStep=2:(n.teachStep??0)===5&&(n.teachStep=6)),{square:e,sqIndex:0,value:s.value,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!1,ashtrayTriggered:!1,allDone:Sl(t)});let a=s.isVoid,r=!1;const o=Vt[t.ticket.kind].risky;if(o&&(a&&n.trinkets.includes("penny")&&!n.pennyUsedThisRound&&(a=!1,r=!0,s.blocked=!0,t.riskyBlocked=!0,t.note="Lucky Penny blocked the Void."),n.pennyUsedThisRound=!0),a){const h=n.played.findIndex((u,f)=>f<n.current&&u.ticket.kind==="fuse"&&!u.voided&&!u.fuseUsed);h>=0&&(n.played[h].fuseUsed=!0,a=!1,r=!0,s.blocked=!0,t.riskyBlocked=!0,t.note="Spare Fuse blocked the Void.")}let l=!1,c=0,d=!1;if(t.marked&&!t.markedTriggered&&o&&(t.markedTriggered=!0,l=!0,n.markedTicketUid=null),a){if(t.riskyVoid=!0,t.voided=!0,n.trinkets.includes("ashtray")){d=!0;const h=Math.min(3,n.unpaidPenalty);n.unpaidPenalty-=h,n.wallet+=3-h}if(t.marked){const h=Math.min(n.wallet,_r),u=_r-h;n.wallet-=h,n.unpaidPenalty+=u,c=_r,u===0?t.note="Red Mark Void! Ticket wiped and −$"+_r+" from wallet. Something clicked on the left wall.":h===0?t.note="Red Mark Void! Ticket wiped. −$"+u+" owed from next cash earned. Something clicked on the left wall.":t.note="Red Mark Void! −$"+h+" taken, −$"+u+" owed from next cash earned. Something clicked on the left wall."}else d&&(t.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")}else l&&(t.note=r?"Void blocked! Double marked bonus paid and breaker lock opened.":"Marked scratch! Double bonus paid and breaker lock opened.");if(Hn(n)){const h=n.teachStep??0;h===1&&i===0?n.teachStep=2:h===2&&i===1?n.teachStep=3:h===5&&i===0?n.teachStep=6:h===6&&i===1&&(n.teachStep=7)}else n.teachingRun&&n.night===1&&n.round===2&&i>=1&&t.voided?n.teachVoidHit=!0:n.teachingRun&&n.night===1&&n.round===3&&t.ticket.kind==="coffee"&&i===1&&!t.voided&&(n.teachR3PairDone=!0);return{square:e,sqIndex:i,value:a?0:s.value,voided:a,blocked:r,markedLockOpened:l,markedPenalty:c,lastRollTriggered:!1,ashtrayTriggered:d,allDone:a||Sl(t)}}function tr(n){var t;const e=dn(n);if(n.phase!=="scratching"||!e||I0(n))return!1;if(Hn(n)){const i=n.teachStep??0;return i===3||i===7}return((t=e.squares[0])==null?void 0:t.state)==="revealed"}function Fl(n){if(!tr(n))return!1;const e=n.current,t=n.played[e];if(t.done=!0,t.ticket.kind==="lastRoll")return t.value=0,n.current=-1,n.roundsWon++,n.nightsCleared=cs,n.endingOutcome="void",n.phase="won",!0;if(t.voided){const i=[];let s=0;n.trinkets.includes("ashtray")?(s+=5,i.push("ASHTRAY +$5"),t.note||(t.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")):t.note||(t.note="Void. This ticket is worth $0 and its power is lost."),n.trinkets.includes("chain")&&e===2&&(s+=6,i.push("CHAIN KEY +$6")),t.value=s,i.length&&(t.comboTag=i.join(" · "))}else{let i=Qa(t);const s=[];let a=0;for(let r=0;r<e;r++)n.played[r].ticket.kind==="tab"&&!n.played[r].voided&&(a+=3);if(a>0&&(i+=a,s.push("TAB +$"+a)),t.ticket.kind==="overtime"){let r=0;for(let o=0;o<e;o++)n.played[o].done&&!n.played[o].voided&&r++;r>0&&(i+=r*4,s.push("OVERTIME +$"+r*4))}if(t.ticket.kind==="carbon"&&e>0){const r=n.played[e-1];r.done&&!r.voided&&r.value>0&&(i+=r.value,t.copiedFrom=r.value,s.push("ADDED +$"+r.value))}if(e===0&&n.roundInfo.move==="tax"&&(i=Math.floor(i/2),t.halved=!0),e>0){const r=n.played[e-1];r.ticket.kind==="pump"&&!r.voided&&(i*=2,t.doubled=!0)}n.trinkets.includes("chain")&&e===2&&(i+=6,s.push("CHAIN KEY +$6")),t.value=i,s.length&&(t.comboTag=s.join(" · ")),t.ticket.kind==="skim"&&(n.roundInfo.target-=4),t.ticket.kind==="hotroll"&&ta(t)&&(n.roundInfo.target-=3,t.comboTag=(t.comboTag?t.comboTag+" · ":"")+"HIS NUMBER -$3")}if(n.current=-1,n.phase="roundStart",Hn(n)){const i=n.teachStep??0;if(i===3){n.teachStep=4;const s=n.deck.findIndex(r=>r.kind==="coffee"),a=s>=0?n.deck.splice(s,1)[0]:Il(n,"coffee");n.hand.push(a)}else i===7&&(n.teachStep=8)}return!0}function zh(n){if(!n.trinkets.includes("ink"))return-1;let e=-1;for(let i=0;i<n.played.length;i++)n.played[i].done&&(e=i);if(e<0)return-1;const t=n.played[e];return!t.voided&&t.ticket.kind!=="lastRoll"?e:-1}function Bl(n){return zh(n)>=0?5:0}function Wa(n){return n.played.reduce((e,t)=>e+(t.done?t.value:0),0)+Bl(n)}function na(){return{mug:0,pump:0,key:0,star:0}}function nr(n,e){const t=n.squares[e];return t&&t.symbol!==void 0?t.symbol:Ei(n.ticket,e)}function ir(n){const e=na();for(const t of n.played)if(!(!t.done||t.voided||t.ticket.kind==="lastRoll"))for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=nr(t,i);a&&e[a]++}return e}function Wr(n){const e=na(),t=dn(n);if(!t||t.done||t.voided||t.ticket.kind==="lastRoll")return e;for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=nr(t,i);a&&e[a]++}return e}function Nr(n){const e=Math.floor(n/2),t=n%2===1?".5":".0";return e+t+"×"}function Ai(n,e,t=[]){let i=2,s=0;const a=[];for(const l of Hi){const c=e[l]||0,d=Vr(l,t);if(c>=4){const h=d*3;i+=4,s+=h,a.push({symbol:l,tier:"strip",count:c,bonus:h,multHalves:4})}else if(c===3){const h=d*2;i+=2,s+=h,a.push({symbol:l,tier:"triple",count:c,bonus:h,multHalves:2})}else if(c===2){const h=d;i+=1,s+=h,a.push({symbol:l,tier:"pair",count:c,bonus:h,multHalves:1})}}const r=e.mug>=1&&e.pump>=1&&e.key>=1&&e.star>=1;r&&(i+=1);const o=Math.floor((n+s)*i/2);return{bankedCash:n,matchBonus:s,multHalves:i,multiplier:i/2,matches:a,fullShift:r,counts:{...e},score:o}}function ia(n){if(Us(n)){const e=Wa(n);return{bankedCash:e,matchBonus:0,multHalves:2,multiplier:1,matches:[],fullShift:!1,counts:na(),score:e}}return Ai(Wa(n),ir(n),n.symbolInks)}function Gl(n){var o;const e=ir(n),t=dn(n);if(!t||t.done||t.voided||t.ticket.kind==="lastRoll"||((o=t.squares[0])==null?void 0:o.state)!=="revealed")return{...ia(n),effectiveTarget:n.roundInfo.target,openCashAdd:0};const i=Va(n,n.current,Qa(t),ta(t));if(Us(n)){const l=Wa(n)+i.value;return{bankedCash:l,matchBonus:0,multHalves:2,multiplier:1,matches:[],fullShift:!1,counts:na(),score:l,effectiveTarget:n.roundInfo.target-i.targetDrop,openCashAdd:i.value}}const s=Wr(n),a={mug:e.mug+s.mug,pump:e.pump+s.pump,key:e.key+s.key,star:e.star+s.star};return{...Ai(Wa(n)+i.value,a,n.symbolInks),effectiveTarget:n.roundInfo.target-i.targetDrop,openCashAdd:i.value}}function zl(n,e,t){const i=Math.min(Math.max(t,1),cs)-1,s=o0[i],a=l0[i];if(n<=e)return{overkill:0,capped:!1,cap:a,rate:s};const r=Math.floor((n-e)/s);return{overkill:Math.min(a,r),capped:r>=a,cap:a,rate:s}}function N0(n){const e=Vt[n.ticket.kind];if(!e||!e.risky)return!1;for(let t=1;t<n.squares.length;t++)if(n.squares[t].state==="revealed"&&Ns(n.ticket,t).num>0)return!0;return!1}function Qs(n){return!n.openedWhileAhead||n.ticket.kind==="lastRoll"?!0:N0(n)}function yl(n){return!n||n.done||n.voided||n.ticket.kind==="lastRoll"||!n.openedWhileAhead||Qs(n)?null:Vt[n.ticket.kind].risky?"SCRATCH A RISKY SQUARE FOR OVERKILL":"NO OVERKILL ON THIS TICKET"}function Hh(n){return n.played.reduce((e,t)=>e+(t.done&&Qs(t)?t.value:0),0)+Bl(n)}function Hl(n){const e=na();for(const t of n.played)if(!(!t.done||t.voided||t.ticket.kind==="lastRoll"||!Qs(t)))for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=nr(t,i);a&&e[a]++}return e}function Vh(n){return Ai(Hh(n),Hl(n),n.symbolInks)}function Wh(n){var l;const e=Hh(n),t=Hl(n),i=dn(n);if(!i||i.done||i.voided||i.ticket.kind==="lastRoll"||((l=i.squares[0])==null?void 0:l.state)!=="revealed")return{...Ai(e,t,n.symbolInks),effectiveTarget:n.roundInfo.target};const s=Va(n,n.current,Qa(i),ta(i)),a=n.roundInfo.target-s.targetDrop;if(!Qs(i))return{...Ai(e,t,n.symbolInks),effectiveTarget:a};const r=Wr(n),o={mug:t.mug+r.mug,pump:t.pump+r.pump,key:t.key+r.key,star:t.star+r.star};return{...Ai(e+s.value,o,n.symbolInks),effectiveTarget:a}}function qh(n){if(Hn(n)&&(n.teachStep??0)<8||n.phase!=="roundStart"&&n.phase!=="scratching"||n.pendingCheatChoice)return!1;if(n.current===-1)return!0;const e=dn(n);return!!e&&e.ticket.kind!=="lastRoll"&&tr(n)}function U0(n){if(!qh(n)||n.current>=0&&!Fl(n))return!1;const e=Bl(n);if(e>0){const m=n.played.filter(y=>y.done),p=m[m.length-1];p&&(p.value+=e,p.comboTag=(p.comboTag?p.comboTag+" · ":"")+"DOUBLE INK +$5")}const t=n.played.reduce((m,p)=>m+(p.done?p.value:0),0),i=Us(n)?{bankedCash:t,matchBonus:0,multHalves:2,matches:[],fullShift:!1,counts:na(),score:t}:Ai(t,ir(n),n.symbolInks),s=i.score,a=n.played.filter(m=>m.done),r=a[a.length-1],o=n.played.reduce((m,p)=>m+(p.done&&Qs(p)?p.value:0),0)+(e>0&&r&&!Qs(r)?e:0),l=ja(n)?n.roundInfo.target:Ai(o,Hl(n),n.symbolInks).score,c=n.roundInfo.target,d=s>c,h=d&&s-c>=Ih;h&&(n.bigCombosThisRun=(n.bigCombosThisRun||0)+1);let u=0,f=0,v=!1,x=0;if(d){n.roundsWon++,u=n.roundInfo.prize;const m=zl(l,c,n.night);f=m.overkill,v=m.capped,n.trinkets.includes("purse")&&s-c>=m0&&(x=v0);const p=u+f+x,y=Math.min(p,n.unpaidPenalty);n.unpaidPenalty-=y,n.wallet+=p-y,n.lastRound={won:d,total:s,bankedCash:i.bankedCash,matchBonus:i.matchBonus,multHalves:i.multHalves,matches:i.matches,fullShift:i.fullShift,counts:i.counts,target:c,paid:u,overkill:f,overkillCapped:v,bonus:x,tabDeducted:y,bigCombo:h}}else n.lastRound={won:d,total:s,bankedCash:i.bankedCash,matchBonus:i.matchBonus,multHalves:i.multHalves,matches:i.matches,fullShift:i.fullShift,counts:i.counts,target:c,paid:u,overkill:0,overkillCapped:!1,bonus:x,tabDeducted:0,bigCombo:!1};for(const m of n.played)m.ticket.kind!=="lastRoll"&&n.discard.push(m.ticket);return n.phase="roundResult",!0}function Xh(n){return(n.phase==="roundStart"||n.phase==="scratching")&&!n.roundInfo.called&&!n.pendingCheatChoice}const Vl=Xh;function O0(n,e=!1){if(!Xh(n))return null;const t=n.roundInfo;if(t.called=!0,t.cheated)if(t.target-=Dr,n.trinkets.includes("bell")&&(t.target-=2),t.cheatRemoved=!0,t.callResult="caught",e)n.pendingCheatChoice=!0;else{const i=Hr(n),s=Math.min(i,n.unpaidPenalty);n.unpaidPenalty-=s,n.wallet+=i-s}else{const i=Cl(n),s=Math.min(n.wallet,i),a=i-s;n.wallet-=s,n.unpaidPenalty+=a,t.callResult="wrong"}return t.callResult}function Yd(n,e){if(!n.pendingCheatChoice)return!1;if(n.pendingCheatChoice=!1,e==="cash"){const t=Hr(n),i=Math.min(t,n.unpaidPenalty);n.unpaidPenalty-=i,n.wallet+=t-i}return!0}function F0(n,e){if(n.phase!=="roundResult")return"round";if(n.round<Br)return n.round++,R0(n,e),"round";const t=ks(n.night);return n.wallet<t?(n.endingOutcome="dawn",n.phase="lost","lost"):(n.wallet-=t,n.nightsCleared++,n.lastNight={paid:t,carried:n.wallet},n.night>=cs?(n.endingOutcome=n.lastRollPlayed?"void":"paid",n.phase="won","won"):(n.phase="nightClear","nightClear"))}function B0(n,e){const t=ea(n,"fair")?2:0,i=[];Za(n)&&i.push({id:"up_ink",kind:"upgrade",upgrade:"ink",name:kh,desc:wr,price:Math.max(1,Aa.ink-t),sold:!1}),Ll(n)&&i.push({id:"up_overprint",kind:"upgrade",upgrade:"overprint",name:Lh,desc:Ph,price:Math.max(1,Aa.overprint-t),sold:!1});let s=null;i.length>0&&(zi(n,i),s=i[0]);const a=[];for(const l of Gr){if(n.trinkets.includes(l))continue;const c=zr[l];a.push({id:l,kind:"trinket",trinket:l,name:c.name,desc:c.desc,price:Math.max(1,c.price-t),sold:!1})}a.push({id:"up_safe",kind:"upgrade",upgrade:"safe",name:"Bigger Print",desc:"+$2 to Square 1 of one ticket you pick.",price:Math.max(1,Aa.safe-t),sold:!1}),a.push({id:"up_void",kind:"upgrade",upgrade:"void",name:"Clean Roll",desc:"Lowers Void risk one step on every risky square of one ticket.",price:Math.max(1,Aa.void-t),sold:!1}),zi(n,a);const r=s?2:3;let o;if(e&&e.size>0){const l=a.filter(d=>!e.has(d.id)),c=a.filter(d=>e.has(d.id));o=[...l,...c].slice(0,r)}else o=a.slice(0,r);return s?[s,...o]:o}function G0(n,e){let t;if(n.teachingRun&&n.night===1){const i=ea(n,"fair")?2:0,s=Gr.filter(a=>!n.trinkets.includes(a));if(zi(n,s),t=[],s.length>0){const a=s[0],r=zr[a];t.push({id:a,kind:"trinket",trinket:a,name:r.name,desc:r.desc,price:Math.max(1,r.price-i),sold:!1})}Ll(n)&&t.push({id:"up_overprint",kind:"upgrade",upgrade:"overprint",name:Lh,desc:Ph,price:Math.max(1,Aa.overprint-i),sold:!1})}else t=B0(n);return e&&t.push({id:"clerks_seal",kind:"seal",name:"Clerk's Seal",desc:"Heavy tarnished brass stamp. Does nothing for the duel.",price:f0,sold:!1}),t}function z0(n,e=!1){if(n.phase!=="nightClear"||n.night>=cs)return!1;const t=Gr.filter(a=>!n.trinkets.includes(a)),i=Za(n);zi(n,t);const s=[];return i?(s.push("symbol_ink"),s.push(...t.slice(0,2))):s.push(...t.slice(0,3)),s.length===0?(n.freePickOffers=[],n.freePickTaken=!0,n.pendingFreePickInk=!1,V0(n,e)):(n.freePickOffers=s,n.freePickTaken=!1,n.pendingFreePickInk=!1,n.phase="freePick",!0)}function Kd(n,e,t=!1,i){if(n.phase!=="freePick"||n.freePickTaken||!(n.freePickOffers||[]).includes(e))return!1;if(e==="symbol_ink"){if(!i)return Za(n)?(n.pendingFreePickInk=!0,!0):!1;if(!Hi.includes(i)||n.symbolInks.includes(i))return!1;n.symbolInks.push(i),n.pendingFreePickInk=!1}else n.trinkets.includes(e)||n.trinkets.push(e),n.pendingFreePickInk=!1;return n.freePickTaken=!0,n.freePickOffers=[],n.shop=G0(n,t),n.rerollsUsedThisShop=0,n.pendingUpgrade=-1,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,n.phase="shop",!0}function H0(n){n.pendingFreePickInk=!1}function V0(n,e=!1){return n.phase!=="nightClear"?!1:(n.freePickOffers=[],n.freePickTaken=!0,n.shop=G0(n,e),n.rerollsUsedThisShop=0,n.pendingUpgrade=-1,n.phase="shop",!0)}function Yh(n){return n.phase==="shop"&&n.pendingUpgrade===-1&&n.wallet>=Rl}function W0(n){if(!Yh(n))return!1;n.wallet-=Rl,n.boughtAnythingInShop=!0,n.rerollsUsedThisShop=(n.rerollsUsedThisShop||0)+1;const e=n.shop.find(s=>s.kind==="seal"),t=new Set(n.shop.filter(s=>s.kind!=="seal").map(s=>s.id)),i=B0(n,t);return e&&i.push(e),n.shop=i,!0}function el(n,e,t){if(n.phase!=="shop")return{ok:!1};const i=n.shop[e];if(!i||i.sold||n.wallet<i.price)return{ok:!1};if(i.kind==="seal")return n.wallet-=i.price,i.sold=!0,n.boughtAnythingInShop=!0,{ok:!0,kind:"seal"};if(i.kind==="trinket"&&i.trinket)return n.wallet-=i.price,n.trinkets.push(i.trinket),i.sold=!0,n.boughtAnythingInShop=!0,{ok:!0,kind:"trinket",trinket:i.trinket};if(i.kind==="upgrade"){if(i.upgrade==="ink")return Za(n)?(n.pendingUpgrade=e,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,{ok:!0,kind:"upgrade"}):{ok:!1};if(i.upgrade==="overprint")return Ll(n)?(n.pendingUpgrade=e,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,{ok:!0,kind:"upgrade"}):{ok:!1};if(t===void 0)return n.pendingUpgrade=e,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,{ok:!0,kind:"upgrade"};const s=n.collection.find(a=>a.uid===t);if(!s)return{ok:!1};if(i.upgrade==="void"&&(!Vt[s.kind].risky||s.voidUpgrade))return{ok:!1};if(n.wallet-=i.price,i.upgrade==="safe")s.safeBonus=(s.safeBonus||0)+x0;else{s.voidUpgrade=!0;for(const a of n.played)a.ticket.uid===s.uid&&(a.ticket.voidUpgrade=!0,a.squares.forEach((r,o)=>{r.isVoid=za(a.ticket,o,r)}))}return i.sold=!0,n.pendingUpgrade=-1,n.boughtAnythingInShop=!0,{ok:!0,kind:"upgrade"}}return{ok:!1}}function q0(n,e){if(n.phase!=="shop"||n.pendingUpgrade<0)return!1;const t=n.shop[n.pendingUpgrade];return!t||t.sold||t.kind!=="upgrade"||t.upgrade!=="ink"||n.wallet<t.price||!Hi.includes(e)||n.symbolInks.includes(e)?!1:(n.wallet-=t.price,n.symbolInks.push(e),t.sold=!0,n.pendingUpgrade=-1,n.boughtAnythingInShop=!0,!0)}function X0(n,e){if(n.phase!=="shop"||n.pendingUpgrade<0)return!1;const t=n.shop[n.pendingUpgrade];if(!t||t.sold||t.kind!=="upgrade"||t.upgrade!=="overprint")return!1;const i=n.collection.find(s=>s.uid===e);return!i||i.kind==="lastRoll"||i.overprint?!1:(n.pendingOverprintTicketUid=e,n.pendingOverprintSquare=void 0,!0)}function Y0(n,e){if(n.phase!=="shop"||n.pendingUpgrade<0||n.pendingOverprintTicketUid===void 0)return!1;const t=n.collection.find(s=>s.uid===n.pendingOverprintTicketUid);if(!t||t.kind==="lastRoll"||t.overprint)return!1;const i=Vt[t.kind];return!Number.isInteger(e)||e<0||e>=i.squareCount?!1:(n.pendingOverprintSquare=e,!0)}function K0(n,e){if(n.phase!=="shop"||n.pendingUpgrade<0)return!1;const t=n.shop[n.pendingUpgrade];if(!t||t.sold||t.kind!=="upgrade"||t.upgrade!=="overprint"||n.wallet<t.price||n.pendingOverprintTicketUid===void 0||n.pendingOverprintSquare===void 0)return!1;const i=n.collection.find(a=>a.uid===n.pendingOverprintTicketUid);if(!i||i.kind==="lastRoll"||i.overprint)return!1;const s=Ei(i,n.pendingOverprintSquare);return!Hi.includes(e)||e===s?!1:(n.wallet-=t.price,i.overprint={sqIndex:n.pendingOverprintSquare,symbol:e},t.sold=!0,n.pendingUpgrade=-1,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,n.boughtAnythingInShop=!0,!0)}function $0(n){n.pendingUpgrade=-1,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0}function Z0(n,e){return n.phase!=="shop"?!1:(n.pendingUpgrade=-1,n.night++,n.hand=[],n.discard=[],n.deck=n.collection.slice(),zi(n,n.deck),A0(n,e),!0)}function qr(n){return n.phase==="won"||n.phase==="lost"}function J0(n){return Q0(n)}function Q0(n){const e=n.roundsWon||0,t=n.nightsCleared||0,i=n.phase==="won"?1:0;return{rounds:e,nights:t,winBonus:i,total:e+t+i}}function Kh(n){return!n.roundInfo.cheated||n.roundInfo.cheatRemoved?"none":n.teachFirstCheatObvious||n.trinkets.includes("mirror")?"obvious":"subtle"}function $h(n){return JSON.stringify(n)}function U2(n,e){const t=Vt[e.ticket.kind]??Vt.coffee,i=Array.isArray(n.trinkets)&&n.trinkets.includes("quarter");if(!Array.isArray(e.squares)||e.squares.length===0){const s=e.safe==="revealed"?"revealed":e.safe==="committed"?"committed":"covered",a=e.risky==="revealed"?"revealed":e.risky==="committed"?"committed":"covered",r=[{state:s,value:typeof e.safeValue=="number"?e.safeValue:t.sq1,roll:1,isVoid:!1,blocked:!1,symbol:Ei(e.ticket,0)}];for(let o=1;o<t.squareCount;o++){const l=Ns(e.ticket,o),c=o===1&&e.riskyVoid?.01:o===1&&a==="revealed"&&!e.riskyVoid?.99:Ci(n),d={state:o===1?a:"covered",value:ds(e.ticket,o,!!e.marked,i),roll:c,isVoid:l.num>0&&c<l.num/l.den,blocked:o===1&&!!e.riskyBlocked,symbol:Ei(e.ticket,o)};r.push(d)}e.squares=r;return}e.squares.length>t.squareCount&&(e.squares=e.squares.slice(0,t.squareCount));for(let s=0;s<e.squares.length;s++){const a=e.squares[s];typeof a.roll!="number"?s===0?(a.roll=1,a.isVoid=!1):a.state==="revealed"?a.roll=a.isVoid?.001:.999:(a.roll=Ci(n),a.isVoid=za(e.ticket,s,a)):a.state!=="revealed"&&(a.isVoid=za(e.ticket,s,a)),a.symbol===void 0&&(a.symbol=Ei(e.ticket,s))}}function j0(n){if(!n)return null;try{const e=JSON.parse(n);if(!e||e.version!==1||!Array.isArray(e.hand)||!Array.isArray(e.collection))return null;typeof e.unpaidPenalty!="number"&&(e.unpaidPenalty=0),Array.isArray(e.activeUpgrades)||(e.activeUpgrades=[]),typeof e.rerollsUsedThisShop!="number"&&(e.rerollsUsedThisShop=0),typeof e.bigCombosThisRun!="number"&&(e.bigCombosThisRun=0),Array.isArray(e.symbolInks)||(e.symbolInks=[]),Array.isArray(e.freePickOffers)||(e.freePickOffers=[]),typeof e.freePickTaken!="boolean"&&(e.freePickTaken=e.phase==="shop"),typeof e.pendingFreePickInk!="boolean"&&(e.pendingFreePickInk=!1),Array.isArray(e.played)||(e.played=[]),e.teachingRun=!!e.teachingRun;for(const t of e.played)U2(e,t);for(const t of e.played)if(!t.done){for(const i of t.squares)i.state==="committed"&&(i.state="covered");Uh(t)}return e}catch{return null}}const O2=Object.freeze(Object.defineProperty({__proto__:null,BIG_COMBO_MARGIN:Ih,CALL_PENALTY:h0,CALL_PENALTY_CALM:u0,CALL_REWARD:d0,CHEAT_AMOUNT:Dr,CHEAT_BASE_SPREAD:Xd,CHEAT_CHANCE:c0,DEBTS:r0,HEAVY_PURSE_BONUS:v0,HEAVY_PURSE_MARGIN:m0,MARKED_VOID_PENALTY:_r,MAX_PLAYS:p0,MOVE_TEXT:y0,OVERKILL_CAPS:l0,OVERKILL_RATES:o0,OVERPRINT_DESC:Ph,OVERPRINT_NAME:Lh,PRIZES:jo,QUARTER_SQUARE_BONUS:_0,REGULAR_TICKET_KINDS:k2,REROLL_PRICE:Rl,ROUNDS_PER_NIGHT:Br,SEAL_PRICE:f0,STARTING_DECK:S0,SYMBOLS:On,SYMBOL_IDS:Hi,SYMBOL_INK_DESC:wr,SYMBOL_INK_MATCH_BONUS:Ch,SYMBOL_INK_NAME:kh,SYMBOL_INK_SQ_BONUS:g0,TARGETS:Wd,TARGET_SPREAD:qd,TICKETS:Vt,TOTAL_NIGHTS:cs,TRINKETS:zr,TRINKET_IDS:Gr,UPGRADE_PRICE:Aa,UPGRADE_SAFE_BONUS:x0,afterRound:F0,allSquaresRevealed:Sl,bankedSymbolCounts:ir,buyItem:el,calculateStamps:J0,callIt:O0,callPenaltyFor:Cl,callRewardFor:Hr,canCall:Vl,canCallIt:Xh,canFinishTicket:tr,canLockIn:qh,canPlay:C0,canPlayTicket:Bh,canRerollShop:Yh,canScratchSquare:Nl,canSecondLook:Gh,cancelFreePickInk:H0,cancelUpgradePick:$0,commitSquare:P0,committedSquare:I0,computeOverkill:zl,computeRoundScore:Ai,computeStamps:Q0,confirmOverprint:K0,confirmShopSymbolInk:q0,currentCleanValue:Qa,currentTicket:dn,debtFor:ks,doubleInkBonus:Bl,doubleInkIndex:zh,emptySymbolCounts:na,ensureLastRollInHand:Dl,ensureMarkedTicket:Ha,finishTicket:Fl,formatMultiplier:Nr,getTenseRiskyInfo:Ol,handRiskBadge:M0,handSize:Dh,hasRevealedBeyondSq1:ta,hasUpgrade:ea,isMarkedTicket:kl,isOverprintAvailable:Ll,isRiskyProtected:Ul,isRunOver:qr,isSquareVoid:za,isSymbolInkAvailable:Za,isSymbolInked:Vi,isTeachingCallCheatVisible:w0,isTeachingNoOverkill:ja,isTeachingNoSymbols:Us,isTeachingPowersVisible:Oh,isTeachingRound1:Hn,isTeachingTrickVisible:T0,leaveShop:Z0,liveTicketBadge:L2,lockIn:U0,maxPlays:er,money:b0,newRun:Fh,nextScratchableSquare:Nh,openFreePick:z0,openShop:V0,openSymbolCounts:Wr,overkillBankedCash:Hh,overkillBankedSymbolCounts:Hl,overkillHintFor:yl,overkillScoreRound:Vh,parseRun:j0,playTicket:L0,projectedOverkillScore:Wh,projectedRoundScore:Gl,projectedTicketOutcome:Va,rand:Ci,rerollShop:W0,resolveCheatChoice:Yd,revealSquare:D0,revealedCount:I2,rowPreviewText:P2,safeRangeText:_l,scoreRound:ia,secondLookSwap:k0,selectOverprintSquare:Y0,selectOverprintTicket:X0,serializeRun:$h,skipTeachingNextRound:E0,squareBonusFor:ds,squareIdFor:Pl,squareIndex:Ja,squareSymbolFor:nr,squareVoidOdds:Ns,symbolMatchBonusFor:Vr,takeFreePick:Kd,tellLevel:Kh,ticketCountsForOverkill:Qs,ticketHasScratchedRiskySquare:N0,ticketSymbolAt:Ei,ticketSymbols:Ls,yourTotal:Wa},Symbol.toStringTag,{value:"Module"})),Zh="void_ticket_duel_meta_v1",Wl=[{id:"pocket",name:"Pocket Change",cost:4,desc:"Start each run with $3."},{id:"steady",name:"Steady Hand",cost:6,desc:"First ticket each night gets +$1 on its safe square. Not the marked ticket."},{id:"second",name:"Second Look",cost:6,desc:"Once per night, swap one ticket in hand for the next in the deck."},{id:"fair",name:"Fair Price",cost:8,desc:"Trinkets and ticket upgrades cost $2 less. Not the Clerk's Seal."},{id:"calm",name:"Calm Call",cost:5,desc:"A wrong cheat call costs $3 instead of $5."}],em=Object.fromEntries(Wl.map(n=>[n.id,n])),ql=["window","shelf","door"];function Sr(){return{version:1,part:1,jacketRead:!1,markedScratched:!1,breakerFlipped:!1,receiptInDrawer:!1,receiptTaken:!1,receiptPinned:!1,oldTicketsScratched:{window:!1,shelf:!1,door:!1},safeDigits:{window:4,shelf:7,door:2},safeUnlocked:!1,terminalPattern:[!0,!1,!0],sealOwned:!1,lastRollUnlocked:!1,standDotPending:!1,cheatTipSeen:!1,introSeen:!1,tutorialDone:!1,openingV2Seen:!1,voidLessonSeen:!1,overkillLessonSeen:!1,aheadHintLessonSeen:!1,inkLessonSeen:!1,overprintLessonSeen:!1,stamps:0,upgrades:[],endings:[],trinketsOwned:[],wonNoShop:!1}}function Jh(){try{const n=localStorage.getItem(Zh);if(!n)return Sr();const e=JSON.parse(n);if(!e||e.version!==1)return Sr();const t=Sr(),i=e.part!==void 0&&e.part>1||!!e.jacketRead||!!e.markedScratched||!!e.breakerFlipped||!!e.cheatTipSeen||(e.stamps??0)>0||Array.isArray(e.upgrades)&&e.upgrades.length>0||Array.isArray(e.endings)&&e.endings.length>0||Array.isArray(e.trinketsOwned)&&e.trinketsOwned.length>0;return{...t,...e,introSeen:e.introSeen!==void 0?!!e.introSeen:i,tutorialDone:e.tutorialDone!==void 0?!!e.tutorialDone:i,openingV2Seen:!!e.openingV2Seen,voidLessonSeen:!!e.voidLessonSeen,overkillLessonSeen:!!e.overkillLessonSeen,aheadHintLessonSeen:!!e.aheadHintLessonSeen,inkLessonSeen:!!e.inkLessonSeen,overprintLessonSeen:!!e.overprintLessonSeen,oldTicketsScratched:{...t.oldTicketsScratched,...e.oldTicketsScratched??{}},safeDigits:{...t.safeDigits,...e.safeDigits??{}},terminalPattern:Array.isArray(e.terminalPattern)&&e.terminalPattern.length===3?[!!e.terminalPattern[0],!!e.terminalPattern[1],!!e.terminalPattern[2]]:t.terminalPattern,upgrades:Array.isArray(e.upgrades)?e.upgrades:[],endings:Array.isArray(e.endings)?e.endings:[],trinketsOwned:Array.isArray(e.trinketsOwned)?e.trinketsOwned:[]}}catch{return Sr()}}function $t(n){try{localStorage.setItem(Zh,JSON.stringify(n))}catch{}}function Ia(n){return n.oldTicketsScratched.window&&n.oldTicketsScratched.shelf&&n.oldTicketsScratched.door}function tm(n){return ql.map(e=>String(n.safeDigits[e])).join("")}function $d(n){return n.map(e=>e?"UP":"DOWN").join(" · ")}function nm(n,e){const t=em[e];return!t||n.upgrades.includes(e)||n.stamps<t.cost?!1:(n.stamps-=t.cost,n.upgrades.push(e),!0)}function Zd(n,e){n.trinketsOwned.includes(e)||n.trinketsOwned.push(e)}function Jd(n,e){n.endings.includes(e)||n.endings.push(e)}function F2(n,e){return n.part===1?n.jacketRead?n.markedScratched?n.breakerFlipped?null:"breaker":null:"jacket":n.part===2?e==="receipt_board"||!n.receiptInDrawer&&!n.receiptTaken&&!n.receiptPinned?null:n.receiptInDrawer?"drawer":n.receiptTaken&&!n.receiptPinned?"receipt_board":Ia(n)?n.safeUnlocked?null:"safe":n.oldTicketsScratched.window?n.oldTicketsScratched.shelf?"ticket_door":"ticket_shelf":"ticket_window":n.part===3?e==="terminal"||!n.sealOwned||n.lastRollUnlocked?null:"terminal":null}function B2(n,e,t){if(n==="jacket")return e.markedScratched?e.breakerFlipped?"Power is back on the right wall.":"Flip the breaker on the left wall.":"Look for my red mark on a ticket at the counter.";if(n==="breaker")return e.jacketRead?e.markedScratched?e.breakerFlipped?t==="receipt_board"?"He locked the board. Wait until next shift.":"Catch him cheating at the counter and take his receipt.":"Throw the main handle to light the right wall.":"Scratch my red-marked ticket at the counter first.":"Check the jacket on the stool first.";if(n==="drawer")return e.receiptInDrawer?"Take his torn receipt and pin it to the receipt board.":e.part===2&&!e.receiptTaken&&!e.receiptPinned?"Catch him cheating at the counter to make him slide his receipt.":"Empty steel tray.";if(n==="receipt_board")return t==="receipt_board"?"Shut down by The Collector until your next run.":e.breakerFlipped?e.receiptTaken&&!e.receiptPinned?"Pin the torn receipt here.":e.receiptPinned?Ia(e)?e.safeUnlocked?"Order matched: window, shelf, door.":"Enter window, shelf, door on the safe keypad.":"Scratch the three old tickets: window, shelf, door.":"Catch him cheating at the counter and take his receipt.":"Too dark to read. Cut the lock on the breaker first.";if(n==="ticket_window"||n==="ticket_shelf"||n==="ticket_door"){const i=n.replace("ticket_","");return e.receiptPinned?e.oldTicketsScratched[i]?Ia(e)?e.safeUnlocked?"Digit logged: "+e.safeDigits[i]+".":"Enter window, shelf, door on the safe keypad.":"Scratch the remaining old ticket: "+ql.filter(a=>!e.oldTicketsScratched[a]).join(", ")+".":"Rub off the foil to reveal the hidden digit.":"Pin his torn receipt to the right-wall board first."}return n==="safe"?e.receiptPinned?Ia(e)?e.safeUnlocked?t==="terminal"?"He locked the terminal. Buy the Clerk's Seal next shift.":e.sealOwned?e.lastRollUnlocked?"Ledger pattern: "+$d(e.terminalPattern)+".":"Take the seal to the lottery terminal on the right wall.":"Buy the Clerk's Seal in the shop ($10).":"Enter window, shelf, door on the keypad.":"Scratch all three old tickets first.":"Find the ticket order on the receipt board first.":n==="terminal"?t==="terminal"?"Shut down by The Collector until your next run.":e.safeUnlocked?e.sealOwned?e.lastRollUnlocked?"Last Roll printed. Play it on Night 3, Round 3.":"Match the ledger switches ("+$d(e.terminalPattern)+") to print Last Roll.":"Needs the Clerk's Seal from the shop ($10).":"Locked. Find the switch pattern in the drop safe.":n==="shift_log"?"Spend stamps on permanent upgrades, or check your progress.":n==="door"?e.lastRollUnlocked?"Play Last Roll on Night 3, Round 3 to break the debt.":"Bolted shut. Paying him won't unlock it.":""}function im(n){const t=[...[["Read the clerk's jacket note",n.jacketRead],["Scratch the red-marked ticket",n.markedScratched],["Flip the left-wall breaker",n.breakerFlipped],["Take the torn receipt",n.receiptTaken||n.receiptPinned],["Pin the receipt to the board",n.receiptPinned],["Scratch all three old tickets",Ia(n)],["Unlock the drop safe",n.safeUnlocked],["Acquire the Clerk's Seal",n.sealOwned],["Print Last Roll on the terminal",n.lastRollUnlocked]].map(([s,a])=>({group:"PUZZLE",label:a?s:"???",done:a})),{group:"ENDINGS",label:"Paid in Full (normal win)",done:n.endings.includes("paid")},{group:"ENDINGS",label:"Void the Debt (real ending)",done:n.endings.includes("void")},{group:"ENDINGS",label:"Dawn Never Comes (loss)",done:n.endings.includes("dawn")},{group:"TRINKETS",label:"Lucky Penny",done:n.trinketsOwned.includes("penny")},{group:"TRINKETS",label:"Cracked Mirror",done:n.trinketsOwned.includes("mirror")},{group:"TRINKETS",label:"Heavy Purse",done:n.trinketsOwned.includes("purse")},{group:"TRINKETS",label:"Spare Roll",done:n.trinketsOwned.includes("roll")},{group:"TRINKETS",label:"Void Ashtray",done:n.trinketsOwned.includes("ashtray")},{group:"TRINKETS",label:"Weighted Quarter",done:n.trinketsOwned.includes("quarter")},{group:"TRINKETS",label:"Scratched Loupe",done:n.trinketsOwned.includes("loupe")},{group:"TRINKETS",label:"Double Ink",done:n.trinketsOwned.includes("ink")},{group:"TRINKETS",label:"Chain Key",done:n.trinketsOwned.includes("chain")},{group:"TRINKETS",label:"Counter Bell",done:n.trinketsOwned.includes("bell")},...Wl.map(s=>({group:"UPGRADES",label:s.name,done:n.upgrades.includes(s.id)})),{group:"CHALLENGE",label:"Win a run without buying anything",done:n.wonNoShop}],i=t.filter(s=>s.done).length;return{items:t,done:i,total:t.length}}const G2=Object.freeze(Object.defineProperty({__proto__:null,META_KEY:Zh,SAFE_ORDER:ql,UPGRADES:Wl,UPGRADE_BY_ID:em,allOldTicketsScratched:Ia,buildChecklist:im,buyPermanentUpgrade:nm,clerkHintForObject:B2,defaultMeta:Sr,getNextPuzzleMarker:F2,loadMeta:Jh,patternText:$d,recordEnding:Jd,recordTrinket:Zd,safeCodeString:tm,saveMeta:$t},Symbol.toStringTag,{value:"Module"}));function sm(n){return'<img class="tart ticket-img" src="./art/tickets/'+n+'.png" alt="" decoding="async" />'}function Vo(n){return n==="seal"||n.kind==="seal"||n.id==="seal"?'<img class="shop-obj-img" src="./art/trinkets/seal.png" alt="" decoding="async" />':n.kind==="trinket"&&n.trinket?H2(n.trinket):n.upgrade==="ink"?'<div class="shop-art-comp comp-ink"><img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" /><span class="shop-art-emblem badge-ink" aria-hidden="true"><svg viewBox="0 0 24 24" class="emblem-svg"><path d="M12 2.5 C12 2.5 5.5 10.2 5.5 14.8 A6.5 6.5 0 0 0 18.5 14.8 C18.5 10.2 12 2.5 12 2.5 Z" fill="#f7e2a4" stroke="#3a1c04" stroke-width="1.8"/><path d="M9.5 14.5 A2.5 2.5 0 0 0 12 17" fill="none" stroke="#8a4408" stroke-width="1.6" stroke-linecap="round"/></svg><span>+$1/+$2</span></span></div>':n.upgrade==="overprint"?'<div class="shop-art-comp comp-overprint"><img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" /><span class="shop-art-emblem badge-overprint" aria-hidden="true"><svg viewBox="0 0 24 24" class="emblem-svg"><rect x="3" y="4" width="7" height="7" rx="1.2" fill="#f5deb3" stroke="#5e110c" stroke-width="1.5"/><path d="M11.5 8 H15.5 M13.8 5.8 L16 8 L13.8 10.2" fill="none" stroke="#ffdf9e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="13" width="7" height="7" rx="1.2" fill="#ffd166" stroke="#5e110c" stroke-width="1.5"/></svg><span>SWAP</span></span></div>':'<img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" />'}function z2(){return'<img class="shop-obj-img" src="./art/trinkets/reroll.png" alt="" decoding="async" />'}function H2(n){return'<img class="shop-obj-img" src="./art/trinkets/'+n+'.png" alt="" decoding="async" />'}const Qd="void_ticket_duel_run_v1",am="void_ticket_duel_settings_v1",rm="Beat my number with your tickets. Lock in when you're done.",Ce=new M2;let H=null,rn=null,tl=null,Z=Jh(),E=Fh(),tn=!0;const Tr=[{kicker:"EXIT 44 · 3:00 AM",speaker:"",text:"Your first night shift at Exit 44.",durationMs:5e3,cta:"TAP TO CONTINUE"},{kicker:"CLUNK",speaker:"",text:"The back door locks behind you.",durationMs:4500,cta:"TAP TO CONTINUE"},{kicker:"PASS-THROUGH DRAWER",speaker:"THE COLLECTOR",text:'"You owe me. Three nights to pay. Beat my number and you get paid."',quote:!0,showTicket:!0,showDebt:!0,durationMs:8500,cta:"TAP TO PLAY"}];let zt=null,Ks=!1,Er=0,ti=null,ci=!1,di=!1,Es=!1,nl=null,Ht=!1,Pt=null,bi=0,qn=!1,Da=!1,Wo="upgrades",As="",Ra="",ys=[!1,!1,!1],Ca="",Xn=null,ns=null,Oi=null,il=0,Na=!1,jd=!1,eh=0,Ar=0;function Xl(){Ar&&(window.clearTimeout(Ar),Ar=0)}function Qc(n,e){Xl(),Ar=window.setTimeout(()=>{Ar=0;const t=dn(E);t&&t.ticket.uid===e&&tr(E)&&lm()},n)}let bl=null,sl=null,al=null,sp=0,ap=0;const rp=[n=>"Nice try, clerk. My ink's dry. That'll be $"+n+".",n=>"Seeing smudges where there aren't any? Pay up — $"+n+".",n=>"Clean print. Sloppy eyes. Hand over $"+n+".",n=>"You're jumpy tonight, clerk. That guess costs $"+n+"."],is={sound:!0},ie=n=>document.getElementById(n),dt=b0,tt=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function V2(){try{const n=localStorage.getItem(am);n&&Object.assign(is,JSON.parse(n))}catch{}Ce.setMuted(!is.sound)}function W2(){try{localStorage.setItem(am,JSON.stringify(is))}catch{}}function om(){try{const n=j0(localStorage.getItem(Qd));return n&&!qr(n)?n:null}catch{return null}}function an(){try{qr(E)?localStorage.removeItem(Qd):localStorage.setItem(Qd,$h(E))}catch{}}function cn(){$t(Z),an()}function qa(){return Z.part===1&&Z.jacketRead&&!Z.markedScratched}function Qh(){return Z.part===2&&!Z.receiptInDrawer&&!Z.receiptTaken&&!Z.receiptPinned&&E.shutdownTarget!=="receipt_board"}function jc(){return Z.part===3&&!Z.sealOwned&&E.shutdownTarget!=="terminal"}function zn(n,e,t){Oi={title:n,sub:e,tone:t},il&&window.clearTimeout(il),Ur(),il=window.setTimeout(()=>{Oi=null,Ur()},3200)}function Ur(){const n=ie("punch-banner");if(!n)return;const e=!!Oi&&!tn&&zt===null;if(document.body.classList.toggle("has-punch",e),!e||!Oi){n.hidden=!0;return}n.hidden=!1,n.className="punch-banner tone-"+Oi.tone,n.innerHTML='<div class="pb-title">'+tt(Oi.title)+'</div><div class="pb-sub">'+tt(Oi.sub)+"</div>"}function Un(){if(!H)return;const n={};for(const t of ql)Z.oldTicketsScratched[t]&&(n[t]=String(Z.safeDigits[t]));const e={breakerOn:Z.breakerFlipped,rightLampOn:Z.breakerFlipped,receiptInDrawer:Z.receiptInDrawer,receiptPinned:Z.receiptPinned,safeUnlocked:Z.safeUnlocked,terminalSwitches:Z.lastRollUnlocked?Z.terminalPattern:ys,terminalDark:E.endingOutcome==="void",doorUnlocked:E.endingOutcome==="void",scratchedTickets:n,activeMarker:null};H.setRoomState(e)}function th(){if(!qr(E)||E.stampsPaid)return;ns=E.phase==="lost"?"dawn":E.endingOutcome==="void"?"void":"paid";const n=J0(E);if(Z.stamps+=n.total,E.stampsPaid=!0,E.lastStampBreakdown=n,E.phase==="lost")E.endingOutcome="dawn",Jd(Z,"dawn");else if(E.phase==="won"){const e=E.endingOutcome==="void"?"void":"paid";E.endingOutcome=e,Jd(Z,e),E.boughtAnythingInShop||(Z.wonNoShop=!0)}cn(),Un()}let Ni="",rl=!0,Rr="";function rt(n,e=!0){Ni=n,rl=e,Rr=E.phase;const t=ie("intercom-text");if(t){if(ie("intercom").hidden=!Ni,t.innerHTML="",e){const i=document.createElement("b");i.textContent=a0+": ",t.appendChild(i)}t.appendChild(document.createTextNode(e?'"'+n+'"':n)),e&&n&&is.sound&&(Ce.playRadioSquelch(),H==null||H.pulseIntercom())}}function os(){Ni="",Rr="";const n=ie("intercom");n&&(n.hidden=!0)}function Yl(n){if(!Hn(n)||n.phase!=="roundStart"&&n.phase!=="scratching")return null;const e=n.teachStep??0;return e===0?"Take a ticket.":e===1?"Scratch it.":e===2?"Again.":e===3?"Bank it.":e===4?"Not enough. Take another.":e===5?"Scratch it.":e===6?"Try the next square.":e===7?"Bank it.":"You beat me. Lock it in."}function nh(){if(E.teachingRun&&E.night===1){if(E.round===1){rt("Take a ticket.",!0);return}if(E.round===2){rt("Pick one.",!0);return}if(E.round===3){rt("Watch the symbols.",!0);return}}if(E.teachingRun&&E.night===2){if(E.round===1){rt("Some tickets do more. Tap the i.",!0);return}if(E.round===2){rt("Check my ticket closely this round.",!0);return}if(E.round===3){rt("Read my ticket. I change the rules.",!0);return}}if(!Z.inkLessonSeen&&E.symbolInks.length>0&&E.hand.some(n=>Ls(n).some(e=>Vi(E.symbolInks,e)))){Z.inkLessonSeen=!0,$t(Z),rt("Your ink pays on that symbol.",!0);return}if(!Z.overprintLessonSeen&&E.hand.some(n=>!!n.overprint)){Z.overprintLessonSeen=!0,$t(Z),rt("That square carries your new symbol.",!0);return}}function q2(){var o;if(Z.overkillLessonSeen||ja(E)||E.night<2&&E.teachingRun)return;const n=dn(E),e=!!(n&&!n.done&&!n.voided&&n.ticket.kind!=="lastRoll"&&((o=n.squares[0])==null?void 0:o.state)==="revealed"),t=Gl(E);if((e?t:ia(E)).score<=t.effectiveTarget)return;const s=Wh(E),a=e?s:Vh(E);zl(a.score,s.effectiveTarget,E.night).overkill>0&&(Z.overkillLessonSeen=!0,$t(Z),rt("Past my number pays a little extra.",!0))}function X2(){const n=E.phase,e=Yl(E);if(e!==null)Ni=e,rl=!0,Rr=n;else if(n==="shop"||n==="freePick"||n==="nightClear"||n==="lost"||n==="won"||n==="roundResult")Rr!==n&&(Ni="");else{const s=a=>a==="scratching"?"roundStart":a;Ni&&s(Rr)!==s(n)&&(Ni="")}const t=ie("intercom-text"),i=tn||Ht||zt!==null||!Ni;if(ie("intercom").hidden=i,t.innerHTML="",!i){if(rl){const s=document.createElement("b");s.textContent=a0+": ",t.appendChild(s)}t.appendChild(document.createTextNode(rl?'"'+Ni+'"':Ni))}}function Y2(){rn=new ep({surface:ie("stage"),ticketKey:()=>{const n=dn(E);return E.night+":"+E.round+":"+E.played.length+":"+(n?n.ticket.uid:-1)},canScratch:n=>!tn&&!Ht&&!Na&&Nl(E,n),commit:n=>{const e=P0(E,n);return e&&an(),e},finish:n=>{const e=n,t=e!=="sq0",i=t?Ol(E):null,s=a=>{Na=!1;const r=D0(E,e);if(!r){Ye();return}const o=dn(E);if(r.lastRollTriggered){Ce.playThunder(),Ce.playVoidBust(),H==null||H.punchCamera(),zn("LAST ROLL","The Collector's ticket is voided. The debt is broken.","void"),rt("What did you just print?",!0),cn(),Ye(),o&&Qc(1500,o.ticket.uid);return}if(r.markedLockOpened){al=o?o.ticket.uid:null,Z.markedScratched=!0,$t(Z),Un(),Ce.playSafeClunk(),r.voided?(bl=o?o.ticket.uid:null,a?Ce.playTenseVoidSnap():Ce.playVoidBust(),H==null||H.punchCamera(),zn("SOMETHING CLICKED","Marked Void! -$5 wallet. Something clicked inside the booth.","red"),rt("Marked Void. -$5 from your wallet. Something clicked inside the booth.",!1)):(Ce.playRelicSpark(),a?Ce.playTenseWinPayoff():Ce.playReveal(1,"jackpot"),zn("SOMETHING CLICKED","Double marked bonus! Something clicked inside the booth.","gold"),rt("Double marked bonus. Something clicked inside the booth.",!1)),cn(),Ye(),r.allDone&&o&&Qc(r.voided?1150:1500,o.ticket.uid);return}if(sl=o?{uid:o.ticket.uid,idx:r.sqIndex}:null,r.voided)bl=o?o.ticket.uid:null,Ce.playStampSlam(),a?(Ce.setTenseDrop(!1),Ce.playTenseVoidSnap()):Ce.playVoidBust(),H==null||H.punchCamera(),Z.voidLessonSeen||!E.teachingRun?(zn("VOID · TICKET LOST",r.ashtrayTriggered?"Void Ashtray salvages +$5 total & +$3 cash.":"This ticket is wiped. Banked tickets stay safe.","void"),rt(r.ashtrayTriggered?"Void — Void Ashtray pays +$5 to your total and +$3 cash.":"Void. That ticket is worth nothing.",a)):(Oi=null,Ur());else if(a&&t)Ce.setTenseDrop(!1),Ce.playTenseWinPayoff(),H==null||H.punchCamera(),zn("CLUTCH HIT! +$"+r.value,r.sqIndex===3?"Square 4 hits big!":"Clean scratch — you beat his number!","gold"),rt("...Lucky scratch.",!0);else{const c=r.sqIndex===0?1:r.sqIndex===1?2:r.sqIndex===2?4:6;Ce.playReveal(c,r.sqIndex===3?"jackpot":"cash"),r.blocked&&(o!=null&&o.note)?rt(o.note,!1):r.blocked&&rt("Lucky Penny kept that scratch safe.",!1)}cn(),Ye(),o&&r.voided?Z.voidLessonSeen||(Z.voidLessonSeen=!0,$t(Z),rt("Void. That ticket's gone.",!0),Ye()):o&&E.teachingRun&&E.night===1&&E.round===3&&o.ticket.kind==="coffee"?r.sqIndex===0&&!E.teachR3PairDone?(rt("Same symbol twice pays more.",!0),Ye()):r.sqIndex===1&&!r.voided&&((Gl(E).counts.mug||0)>=3?rt("Three Mugs. That's a triple.",!0):rt("Two Mugs. That's a pair.",!0),jd=!0,Ye()):o&&!r.voided&&q2();const l=Hn(E)||E.teachingRun&&E.night===1&&E.round===3&&(o==null?void 0:o.ticket.kind)==="coffee"&&!r.voided;if(r.allDone&&o&&o.ticket.kind!=="lastRoll"&&!l){const c=r.voided?a?1150:900:1500;Qc(c,o.ticket.uid)}};if(t&&(i!=null&&i.tense)){Na=!0,Ce.setTenseDrop(!0),H==null||H.setCollectorLean(!0),Ye(),window.clearTimeout(eh),eh=window.setTimeout(()=>s(!0),800);return}s(!1)},onScrape:n=>Ce.updateScrape(n),onScrapeEnd:()=>Ce.stopScrape()}),tl=new ep({surface:ie("stand-action"),ticketKey:()=>"old:"+(Pt?Pt.id:"none"),canScratch:n=>Ht&&Z.receiptPinned&&n.startsWith("old_")&&!Z.oldTicketsScratched[n.replace("old_","")],commit:()=>!0,finish:n=>{const e=n.replace("old_","");!Z.receiptPinned||Z.oldTicketsScratched[e]||(Z.oldTicketsScratched[e]=!0,$t(Z),Ce.playReveal(1,"symbol"),Un(),zn("DIGIT REVEALED: "+Z.safeDigits[e],"Old ticket ("+e.toUpperCase()+") scratched.","gold"),xn())},onScrape:n=>Ce.updateScrape(n),onScrapeEnd:()=>Ce.stopScrape()})}function lm(){Xl();const n=dn(E),e=!!(n!=null&&n.voided),t=!!(E.teachingRun&&E.night===1&&E.round===2&&e),i=(n==null?void 0:n.ticket.kind)==="lastRoll";if(Fl(E),i){os(),Ce.playDeadbolt(),Ce.playRadioSquelch(),H==null||H.punchCamera(),th(),cn(),Ye();return}const s=al!==null&&!!n&&al===n.ticket.uid;if(al=null,t?rt("A Void only takes that ticket.",!0):jd&&!e?(jd=!1,rt("Tap the symbols any time to see what matches pay.",!0)):e&&!s&&os(),bl=null,!e&&E.played.length){const a=E.played[E.played.length-1],r=ia(E),o=r.score,l=o-E.roundInfo.target;if(a.ticket.kind==="skim"?rt("Skim. My number drops by $4.",!1):a.ticket.kind==="hotroll"&&ta(a)?rt("Hot Roll hits! His number drops by $3.",!1):a.ticket.kind==="carbon"&&a.copiedFrom&&rt("Carbon Copy! Added +$"+a.copiedFrom+" from your last ticket.",!1),!s&&l>=Ih){Ce.playCashOut(!0),H==null||H.punchCamera();const c=document.getElementById("rm-you-val");c==null||c.classList.remove("combo-surge"),c==null||c.offsetWidth,c==null||c.classList.add("combo-surge"),window.clearTimeout(sp),sp=window.setTimeout(()=>{var d;return(d=document.getElementById("rm-you-val"))==null?void 0:d.classList.remove("combo-surge")},1400),zn("BIG COMBO!","Score "+dt(o)+" ("+Nr(r.multHalves)+") blows past "+dt(E.roundInfo.target)+" ("+l+" OVER)!","gold")}}cn(),Ye()}function Ri(n,e="sym-svg"){return n==="mug"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h10v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z" fill="currentColor"/><path d="M15 10.5h2.2a2.3 2.3 0 0 1 0 4.6H15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M8.2 6.8c0-1.4 1.3-1.4 1.3-2.8M11.8 6.8c0-1.4 1.3-1.4 1.3-2.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>':n==="pump"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h9a1.5 1.5 0 0 1 1.5 1.5V20h-12V5.5A1.5 1.5 0 0 1 5 4z" fill="currentColor"/><rect x="6.5" y="6.5" width="6" height="4.2" rx="0.6" fill="#e6d7b4"/><path d="M15.5 8.5h1.8a1.7 1.7 0 0 1 1.7 1.7v5.3a1.5 1.5 0 0 0 1.5 1.5h0.5v-5.5l-1.6-1.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="19.2" width="13" height="2" rx="0.6" fill="currentColor"/></svg>':n==="key"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="7.2" cy="12" r="1.2" fill="currentColor"/><path d="M12 12h9.2M17.2 12v3.2M20.2 12v2.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>':'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 5.9 6.5.8-4.8 4.5 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.8-4.5 6.5-.8L12 2.5z" fill="currentColor"/><circle cx="12" cy="12.2" r="1.8" fill="#e6d7b4"/></svg>'}function K2(){if(Us(E))return"";const n=ir(E),e=Wr(E),t=Hi.map(s=>{const a=n[s],r=e[s],o=a+r,l=Vi(E.symbolInks,s),c=a>=4?" tier-strip":a===3?" tier-triple":a===2?" tier-pair":o>=2?" tier-pending":"";return'<span class="sym-cell sym-'+s+c+(l?" is-inked":"")+'" aria-label="'+On[s].name+" "+a+(r>0?" plus "+r+" open":"")+(l?" inked":"")+'"><span class="sym-icon-wrap">'+Ri(s,"sym-svg")+(l?'<span class="sym-ink-drop" aria-hidden="true"></span>':"")+'</span><span class="sym-cnt">'+a+"</span>"+(r>0?'<span class="sym-open">+'+r+"</span>":"")+"</span>"}).join(""),i=ci?$2():"";return'<div class="symbol-row-wrap"><button type="button" class="symbol-tally-bar'+(ci?" is-open":"")+'" id="symbol-tally" aria-expanded="'+(ci?"true":"false")+'" aria-label="Symbol match key"><span class="tally-syms">'+t+"</span></button>"+i+"</div>"}function $2(){return'<div class="paper-pop-card match-key-card" id="match-key-card" role="dialog" aria-label="Match Key"><div class="ppc-head"><span>MATCH KEY</span><button type="button" class="ppc-close" id="match-key-close" aria-label="Close">×</button></div><div class="mk-rule">2 same +0.5× · 3 same +1× · 4 same +2× · All 4 kinds +0.5×</div><div class="mk-cols"><span>SYMBOL</span><span>2 same / 3 same / 4 same</span></div><div class="mk-sym-list">'+Hi.map(e=>{const t=Vi(E.symbolInks,e),i=Vr(e,E.symbolInks);return'<div class="mk-sym-row'+(t?" is-inked":"")+'"><span class="mk-sym-name">'+Ri(e,"mk-svg")+" "+On[e].name+(t?' <em class="mk-ink-pill">INKED +$1/SQ</em>':"")+'</span><span class="mk-sym-bonus">+$'+i+" / +$"+i*2+" / +$"+i*3+"</span></div>"}).join("")+"</div></div>"}function op(n){const e=[];return n.safeBonus&&e.push("+$"+n.safeBonus+" SQ 1"),n.voidUpgrade&&e.push("LOWER RISK"),n.overprint&&e.push("OVERPRINT"),e.join(" · ")}function ol(){const n=E.symbolInks||[];if(E.trinkets.length===0&&n.length===0)return"";const e=[];for(const t of n){const i=Vr(t,n);e.push('<span class="owned-chip owned-ink sym-'+t+'" title="'+On[t].name+" Ink: +$1/sq, $"+i+' match">'+Ri(t,"owned-sym-svg")+"<span>"+On[t].name.toUpperCase()+" INK</span></span>")}for(const t of E.trinkets){const i=zr[t];e.push('<span class="owned-chip owned-trinket" title="'+tt(i.desc)+'">'+tt(i.name)+"</span>")}return'<div class="owned-tray" id="owned-tray"><span class="owned-lbl">OWNED</span><div class="owned-chips">'+e.join("")+"</div></div>"}function lp(n){const e=Ls(n);return e.length?'<span class="pick-syms">'+e.map((t,i)=>{const s=!!(n.overprint&&n.overprint.sqIndex===i),a=Vi(E.symbolInks,t);return'<span class="pick-sym-chip sym-'+t+(s?" is-overprinted":"")+(a?" is-inked":"")+'" title="Sq '+(i+1)+": "+On[t].name+(s?" (Overprinted)":"")+'">'+Ri(t,"pick-sym-svg")+"</span>"}).join("")+"</span>":""}function cp(n,e){return'<div class="ink-pick-grid" id="ink-pick-grid">'+Hi.map(t=>{const i=E.symbolInks.includes(t),s=On[t].bonus,a=s+Ch;return'<button type="button" class="ink-pick-card sym-'+t+(i?" is-owned":"")+'" '+n+'="'+t+'"'+(i?" disabled":"")+'><span class="ipc-icon">'+Ri(t,"ipc-svg")+'</span><span class="ipc-body"><span class="ipc-name">'+On[t].name.toUpperCase()+'</span><span class="ipc-meta">+$1/SQ · MATCH $'+s+" → $"+a+'</span></span><span class="ipc-act">'+(i?"INKED":tt(e))+"</span></button>"}).join("")+"</div>"}function Z2(){var i;ie("stat-night").textContent="Night "+E.night+" · Round "+E.round;const n=!E.teachingRun||E.roundsWon>0||E.phase==="roundResult"&&!!((i=E.lastRound)!=null&&i.won),e=ie("stat-wallet-box");e&&(e.hidden=!n);const t=dt(E.wallet)+" of "+dt(ks(E.night))+(E.unpaidPenalty>0?" (−$"+E.unpaidPenalty+")":"");ie("stat-wallet").textContent=t}function J2(){var b;const n=E.roundInfo,e=Kh(E),t=n.cheatRemoved,i=dn(E),s=!!(i&&!i.done&&!i.voided&&i.ticket.kind!=="lastRoll"&&((b=i.squares[0])==null?void 0:b.state)==="revealed"),a=Gl(E),r=ia(E),o=s?a:r,l=s?a.effectiveTarget:n.target,c=E.lastRollPlayed||o.score>l,d=i?"IF BANKED":"YOU",h=!Us(E)&&o.multHalves>2,u=Wh(E),f=Vh(E),v=s?u:f,x=!ja(E)&&c&&!E.lastRollPlayed?zl(v.score,u.effectiveTarget,E.night):null,m=x&&x.overkill>0?x:null;let p="rm-ticket";e==="subtle"&&(p+=" wet"),e==="obvious"&&(p+=" wet obvious"),t&&(p+=" caught"),E.lastRollPlayed&&(p+=" voided-house"),c&&(p+=" is-beating");const y=E.lastRollPlayed?'<div class="rm-status is-void">VOIDED</div>':t?'<div class="rm-status is-caught">CHEAT CAUGHT</div>':"",A=n.move!=="plain"&&T0(E),T="big"+(e!=="none"?" has-wet-ink":"")+(e==="obvious"?" lesson-wet-ink":"");return'<div class="'+p+'" id="rm-ticket"><div class="player-score-card'+(c?" beats":"")+'" id="player-score-card"><div class="lbl" id="rm-you-lbl">'+d+'</div><div class="you-val-row"><span class="big'+(c?" is-ahead":"")+'" id="rm-you-val">'+dt(o.score)+"</span>"+(h?'<span class="rm-mult" id="rm-mult">'+Nr(o.multHalves)+"</span>":"")+"</div>"+(m?'<div class="rm-overkill'+(m.capped?" is-max":"")+'" id="tally-overkill">+'+dt(m.overkill)+(m.capped?" MAX":"")+"</div>":"")+'</div><div class="collector-ticket'+(e!=="none"?" has-wet-ink":"")+(e==="obvious"?" lesson-wet-ink":"")+(t?" caught":"")+(E.lastRollPlayed?" voided-house":"")+'" id="collector-ticket"><svg class="ct-hand" viewBox="0 0 96 44" width="96" height="44" aria-hidden="true"><defs><linearGradient id="ctGlove" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0%" stop-color="#3a332a"/><stop offset="38%" stop-color="#766a58"/><stop offset="78%" stop-color="#b4a68e"/><stop offset="100%" stop-color="#8b7d67"/></linearGradient><linearGradient id="ctCuff" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#171411"/><stop offset="100%" stop-color="#342d25"/></linearGradient></defs><path d="M16 12 C24 10 68 10 82 14 L84 22 C82 28 73 29 70 23 L66 34 C63 40 53 40 52 33 L49 23 L45 36 C42 42 32 42 31 35 L29 24 L24 33 C21 38 13 37 14 30 Z" fill="rgba(16,10,5,0.42)"/><path d="M18 0 L84 0 L80 12 C62 15 36 15 20 12 Z" fill="url(#ctCuff)" stroke="#120e0a" stroke-width="1.4"/><path d="M21 9 C35 7 64 7 79 10 L82 18 C82 23 74 25 71 20 L69 16 L66 30 C65 36 56 36 55 30 L53 19 L50 33 C49 39 39 39 38 33 L37 19 L33 30 C31 35 23 34 23 28 L24 18 L18 22 C14 23 12 18 15 14 Z" fill="url(#ctGlove)" stroke="#1b150f" stroke-width="1.5" stroke-linejoin="round"/><path d="M26 17 L32 18 M39 18 L48 18 M56 18 L64 17 M72 16 L78 16" stroke="#3c3226" stroke-width="1.25" stroke-linecap="round"/><path d="M26 23 L31 24 M40 25 L47 25 M57 24 L63 24" stroke="#4f4334" stroke-width="1.1" stroke-linecap="round"/><path d="M25 28 C26 31 29 31 30 28 M40 31 C42 35 46 35 47 31 M57 29 C58 32 62 32 63 29 M73 19 C75 21 78 21 79 19" fill="none" stroke="#2a2219" stroke-width="1.15" stroke-linecap="round"/></svg>'+y+'<div class="ct-perf-left" aria-hidden="true"></div><div class="ct-perf-right" aria-hidden="true"></div><div class="ct-head"><span class="ct-title">COLLECTOR’S TICKET</span><span class="ct-serial">NO.044</span></div><div class="ct-body"><div class="ct-meta"><span class="ct-lbl">BEAT THIS</span><span class="ct-sub">SCRATCHED</span></div><div class="ct-scratch-win"><span class="ct-foil-rim" aria-hidden="true"></span>'+(e!=="none"?'<span class="wet-ink-smear" aria-hidden="true"></span><span class="wet-ink-drip" aria-hidden="true"></span>':"")+'<div class="'+T+'" id="rm-beat-val">'+(E.lastRollPlayed?"VOID":dt(l))+"</div></div></div>"+(A?'<div class="rm-move">'+tt(y0[n.move])+"</div>":"")+"</div></div>"}function Q2(){const n=E.played.map((i,s)=>({p:i,i:s})).filter(({p:i})=>i.done);if(n.length===0)return"";const e=E.played.length;return'<div class="played-chips" id="played-chips">'+n.map(({p:i,i:s})=>{const a=zh(E)===s,r=i.value+(a?5:0);let o="";return i.voided||(i.ticket.kind==="pump"&&s===e-1?o="DOUBLES NEXT":i.ticket.kind==="tab"&&s===e-1?o="NEXT +$3":i.ticket.kind==="fuse"&&!i.fuseUsed&&(o="BLOCKS VOID")),'<span class="played-chip'+(i.voided?" is-void":"")+'"><strong class="pc-val">'+(i.voided?"VOID":dt(r))+"</strong>"+(o?'<span class="pc-tag">'+o+"</span>":"")+"</span>"}).join("")+"</div>"}function j2(n,e){const t=Pl(e),i=n.squares[e],s=i.state,a=Vt[n.ticket.kind],r=e>0&&a.risky,o=!!(n.ticket.overprint&&n.ticket.overprint.sqIndex===e),l=sl&&sl.uid===n.ticket.uid&&sl.idx===e;let c="sq";r&&n.marked&&(c+=" marked-sq"),o&&(c+=" is-overprinted");let d="";if(s==="revealed"){if(n.ticket.kind==="lastRoll")c+=" lastroll-face",d='<span class="face"><span class="big">VOID DEBT</span><span class="small">LEDGER WIPED</span></span>';else if(i.isVoid&&!i.blocked)c+=" void",d='<span class="face"><span class="big">VOID</span>'+(n.marked?'<span class="small">−$5 MARK</span>':"")+"</span>";else{const y=nr(n,e),T=!Us(E)&&!!y?'<span class="sq-sym sym-'+y+(o?" is-overprinted":"")+'" title="'+On[y].name+'">'+Ri(y,"sym-svg")+(o?'<span class="op-corner-mark" aria-hidden="true"></span>':"")+"</span>":"",b=n.voided?"WIPED":e>0&&i.blocked?"BLOCKED":e>0&&n.marked?"2× MARK":"";c+=(e===0?" safe-face":" bonus")+(i.blocked?" blocked":"")+(n.voided?" wiped":"")+(l&&!n.voided?" just-revealed":""),d='<span class="face"><span class="big">'+(e===0?dt(i.value):"+$"+i.value)+"</span>"+(T||b?'<span class="sq-sym-row">'+T+(b?'<span class="small">'+b+"</span>":"")+"</span>":"")+"</span>"}return'<div class="sq-wrap"><div class="'+c+'">'+d+"</div></div>"}const h=Nl(E,t)||s==="committed",u=!h,f=n.ticket.kind==="lastRoll"?"VOID":e===0?"$"+i.value:"+$"+i.value;let v="";const x=u&&e>0;if(!u)if(n.ticket.kind==="lastRoll")v="LAST ROLL";else if(!r)v="SAFE";else{const y=Ul(E);if(y==="penny")v="SAFE · PENNY";else if(y==="fuse")v="SAFE · FUSE";else{const A=Ns(n.ticket,e);A.num>0?v=A.num+" IN "+A.den+" VOID":v="SAFE"}}e===0?d=n.ticket.kind==="lastRoll"?'<span class="face"><span class="big">VOID</span><span class="small">LAST ROLL</span></span>':'<span class="face"><span class="big">'+dt(i.value)+"</span></span>":i.isVoid&&!i.blocked?d='<span class="face"><span class="big">VOID</span></span>':d='<span class="face"><span class="big">+$'+i.value+"</span></span>";const p=Hn(E)&&h;return c+=(u?" locked":" next-up")+(s==="committed"?" committed":"")+(p?" teach-focus":""),'<div class="sq-wrap"><div class="'+c+'" data-scratch="'+t+'" data-foil-top="'+tt(f)+'" data-foil-sub="'+tt(v)+'" data-foil-dim="'+(x?"1":"0")+'">'+d+'<canvas class="foil-layer" aria-hidden="true"></canvas>'+(r&&n.marked&&h?'<span class="red-mark-ring" aria-hidden="true"></span>':"")+"</div></div>"}function ey(n){var b;const e=Vt[n.ticket.kind],t=n.squares.length,i=Qa(n),s=((b=n.squares[0])==null?void 0:b.state)==="revealed",a=s&&!n.voided&&n.ticket.kind!=="lastRoll"?Va(E,E.current,i,ta(n)).value:0,r=Hn(E),o=E.teachStep??0;let l="";n.ticket.kind==="lastRoll"&&s?l='<div class="ticket-actions"><button type="button" class="btn lastroll-btn" id="done-btn">VOID THE DEBT</button></div>':n.voided?l='<div class="ticket-actions"><button type="button" class="btn alt" id="done-btn">SET IT DOWN</button></div>':tr(E)&&(l='<div class="ticket-actions"><button type="button" class="btn bank-btn'+(r&&(o===3||o===7)?" teach-focus":"")+'" id="done-btn">BANK TICKET '+dt(a)+"</button></div>");const c=r?null:Ol(E),d=n.voided&&bl===n.ticket.uid,h=nl===n.ticket.uid,u=(n.voided?" voided":"")+(d?" ticket-blackout":"")+(n.marked?" marked-ticket":"")+(c!=null&&c.tense?" tense-ticket":"")+(Na?" tense-revealing":""),f=Oh(E)?e.shortPower||(n.ticket.kind==="lastRoll"?"Voids his ticket & wipes the debt.":""):"";let v="";c!=null&&c.tense?v='<div class="tense-line" id="tense-line">'+(c.reason==="beat-target"?"This square could beat him":"Last square")+"</div>":f&&(v='<div class="power-line">'+tt(f)+"</div>");const x=t===1?"squares single":t===2?"squares two-sq":"squares four-sq",m=n.squares.map((_,g)=>j2(n,g)).join(""),p=!ja(E)&&n.openedWhileAhead&&n.ticket.kind!=="lastRoll"&&!n.voided?yl(n)||"OVERKILL QUALIFIED":null,y=p?" overkill-hint "+(yl(n)?e.risky?"is-risky":"is-safe":"is-qualified"):"",A=p?tt(p):n.marked?"CLERK'S RED MARK · 2× RISKY SQUARES · VOID −$5":n.ticket.kind==="lastRoll"?"BLACK ROLL · VOID THE DEBT":"",T=A?'<div class="t-edge'+y+'"'+(p?' id="overkill-hint"':"")+">"+A+"</div>":"";return'<div class="play-ticket k-'+n.ticket.kind+u+'" id="play-ticket">'+T+(h?'<span class="doubled-flash" id="doubled-flash">DOUBLED</span>':"")+'<div class="play-head"><span class="t-art">'+sm(n.ticket.kind)+"</span><strong>"+tt(e.name.toUpperCase())+'</strong><span class="t-count">'+E.played.length+" of "+er(E)+"</span>"+(n.voided?'<span class="void-blackout-stamp" aria-hidden="true">VOID</span>':"")+"</div>"+v+'<div class="'+x+'">'+m+"</div>"+l+"</div>"}function ty(n,e){const t=Vt[n.kind],i=kl(E,n),s=qn&&n.kind==="lastRoll",a=!Bh(E,n)||s,r=M0(n),o=Oh(E),l=!Us(E)&&Ls(n).length>0,c=!!(n.safeBonus||n.voidUpgrade),d=Hn(E),h=E.teachStep??0,u=d&&(h===0||h===4)&&!a;return'<button type="button" class="hand-card k-'+n.kind+(i?" marked-card":"")+(qn&&!s?" swap-pick":"")+(u?" teach-focus":"")+'" data-hand="'+e+'" data-uid="'+n.uid+'" data-kind="'+n.kind+'"'+(a?" disabled":"")+">"+(i?'<span class="marked-stamp">RED MARK</span>':"")+(o?'<span class="h-info" data-info-uid="'+n.uid+'" role="button" tabindex="-1" aria-label="Ticket details">i</span>':"")+(c?'<span class="h-up-star" aria-label="Upgraded" title="Upgraded">★</span>':"")+'<span class="hn">'+tt(t.name.toUpperCase())+'</span><span class="h-mid">'+sm(n.kind)+'<span class="hv">'+tt(_l(n,E.symbolInks))+"</span></span>"+(l?'<span class="h-syms n-'+Ls(n).length+'" aria-label="Symbols: '+Ls(n).map(f=>On[f].name).join(", ")+'">'+Ls(n).map((f,v)=>{const x=!!(n.overprint&&n.overprint.sqIndex===v),m=Vi(E.symbolInks,f);return'<span class="h-sym-chip sym-'+f+(x?" is-overprinted":"")+(m?" is-inked":"")+'">'+Ri(f,"sym-svg")+(x?'<span class="op-corner-mark" aria-hidden="true"></span>':"")+"</span>"}).join("")+"</span>":"")+(o&&t.shortPower?'<span class="hp">'+tt(t.shortPower)+"</span>":"")+'<span class="h-badge '+r.cls+'">'+tt(r.text)+"</span></button>"}function ny(){var s,a,r;const n=ie("stage");if(!(E.phase==="roundStart"||E.phase==="scratching")){n.innerHTML="";return}let t=J2();t+=K2();const i=dn(E);i?t+=ey(i):t+=Q2(),n.innerHTML=t,(s=ie("done-btn"))==null||s.addEventListener("click",()=>lm()),(a=ie("symbol-tally"))==null||a.addEventListener("click",o=>{o.stopPropagation(),ci=!ci,ci&&(ti=null,di=!1),Ye()}),(r=ie("match-key-close"))==null||r.addEventListener("click",o=>{o.stopPropagation(),ci=!1,Ye()}),rn==null||rn.paintAll()}function cm(){var m;const n=ie("bottom"),e=dn(E),t=E.phase==="roundStart"||E.phase==="scratching",i=t&&!!e;if(n.hidden=!t||i,!t||i)return;const s=ie("hand");s.hidden=!1,s.style.gridTemplateColumns="repeat("+Math.max(1,E.hand.length)+", 1fr)",s.innerHTML=E.hand.map(ty).join(""),s.querySelectorAll("[data-info-uid]").forEach(p=>{p.addEventListener("click",y=>{y.stopPropagation();const A=Number(p.dataset.infoUid);ti=ti===A?null:A,ti!==null&&(ci=!1,di=!1),ih()})}),s.querySelectorAll("[data-hand]").forEach(p=>{p.addEventListener("click",()=>{var b,_;ti=null,ci=!1,di=!1;const y=Number(p.dataset.hand);if(qn){k0(E,y)&&(qn=!1,Ce.playSafeClunk(),qa()&&Ha(E,!0),rt("Second Look: swapped for the next ticket in the deck.",!1),an(),Ye());return}const A=E.played[E.played.length-1],T=!!(A&&A.done&&!A.voided&&A.ticket.kind==="pump");if(L0(E,y)){(_=(b=ie("intercom-text"))==null?void 0:b.textContent)!=null&&_.includes("Tap the i.")&&os(),rn==null||rn.clearMasks(),Ce.playSafeClunk();const g=dn(E);g&&T&&(nl=g.ticket.uid,window.setTimeout(()=>{nl===g.ticket.uid&&(nl=null,Ye())},1300)),g&&g.openedWhileAhead&&!ja(E)&&!Z.aheadHintLessonSeen&&yl(g)&&(Z.aheadHintLessonSeen=!0,$t(Z),rt("Risk a square on that one if you want the extra.",!0)),an(),Ye()}})});const a=ie("second-look-row");if(ea(E,"second")){a.hidden=!1;const p=Gh(E),y=E.secondLookUsedNight===E.night;a.innerHTML='<button type="button" class="swap-btn'+(qn?" active":"")+'" id="second-look-btn"'+(!p&&!qn?" disabled":"")+">"+(qn?"CANCEL SWAP":y?"SECOND LOOK USED TONIGHT":"SECOND LOOK · SWAP 1 TICKET")+"</button>",(m=ie("second-look-btn"))==null||m.addEventListener("click",()=>{qn=!qn,cm()})}else qn=!1,a.hidden=!0,a.innerHTML="";ih(),iy();const r=Hn(E),o=E.teachStep??0,l=ie("lock-btn"),c=qh(E);l.disabled=!c,l.hidden=r&&o<8,l.classList.toggle("teach-focus",r&&o>=8),l.textContent="LOCK IN";const d=ie("call-btn"),h=w0(E);d.hidden=!h;const u=ie("call-btn-wrap");u&&(u.hidden=!h),d.disabled=!Vl(E),d.textContent=E.roundInfo.called?"CALLED":"CALL CHEAT";const f=ie("teach-cheat-note");if(f){const p=!!(E.teachingRun&&E.night===2&&E.round===2&&!E.roundInfo.called&&!di);f.hidden=!p}const v=document.querySelector(".action-row");v&&(v.hidden=l.hidden&&d.hidden);let x="";qn?x="Tap a ticket in your hand to swap it.":!r&&E.played.length>=er(E)&&(x="No more tickets. Lock in."),ie("hint").textContent=x,ie("hint").hidden=!x}function ih(){var l;const n=document.getElementById("card-power-tip");if(!n)return;const e=ti!==null?E.hand.find(c=>c.uid===ti):void 0;if(!e){ti=null,n.hidden=!0,n.innerHTML="";return}const t=Vt[e.kind],i=kl(E,e),s=E.trinkets.includes("quarter"),a=Ls(e),r=Array.from({length:t.squareCount},(c,d)=>{const h=ds(e,d,i,s,E.symbolInks),u=a[d],f=!!(e.overprint&&e.overprint.sqIndex===d),v=u?Vi(E.symbolInks,u):!1,x=d>0&&t.risky?Ns(e,d):{num:0,den:1},m=x.num>0?x.num+" in "+x.den+" Void":"Safe";return'<div class="td-sq-row"><span class="td-sq-lbl">Sq '+(d+1)+(u?" "+Ri(u,"mk-svg")+" "+On[u].name:"")+(f?' <em class="td-tag">Overprint</em>':"")+(v?' <em class="td-tag ink">Inked</em>':"")+'</span><span class="td-sq-val">'+(d===0?"$"+h:"+$"+h)+" <small>("+m+")</small></span></div>"}).join(""),o=[];e.safeBonus&&o.push("Bigger Print (+$"+e.safeBonus+" Sq 1)"),e.voidUpgrade&&o.push("Clean Roll (lower Void odds)"),e.overprint&&o.push("Overprint (Sq "+(e.overprint.sqIndex+1)+" → "+On[e.overprint.symbol].name+")"),n.hidden=!1,n.className="paper-pop-card ticket-details-card",n.innerHTML='<div class="ppc-head"><span>'+tt(t.name.toUpperCase())+'</span><button type="button" class="ppc-close" id="td-close" aria-label="Close">×</button></div>'+(t.power?'<div class="td-power">'+tt(t.power)+"</div>":"")+'<div class="td-sqs">'+r+"</div>"+(o.length?'<div class="td-ups">'+tt(o.join(" · "))+"</div>":""),(l=ie("td-close"))==null||l.addEventListener("click",c=>{c.stopPropagation(),ti=null,ih()})}function iy(){var i,s;const n=document.getElementById("call-cheat-confirm");if(!n)return;if(!di||!Vl(E)){di=!1,n.hidden=!0,n.innerHTML="";return}const e=Hr(E),t=Cl(E);n.hidden=!1,n.innerHTML='<div class="ppc-head"><span>CALL CHEAT?</span></div><div class="cc-stakes">+$'+e+" if right, −$"+t+' if wrong</div><div class="cc-btns"><button type="button" class="btn warn cc-go" id="cc-confirm-btn">CALL</button><button type="button" class="btn alt cc-cancel" id="cc-cancel-btn">CANCEL</button></div>',(i=ie("cc-cancel-btn"))==null||i.addEventListener("click",()=>{di=!1,Ye()}),(s=ie("cc-confirm-btn"))==null||s.addEventListener("click",()=>{di=!1,fy()})}function dm(n){let e='<div class="upg-header"><span>PERMANENT UPGRADES</span><span class="stamps-pill">STAMPS: '+Z.stamps+"</span></div>";e+='<div class="upg-sub">Bought once, always active. New upgrades take effect next run.</div><div class="upg-list">';for(const t of Wl){const i=Z.upgrades.includes(t.id),s=Z.stamps>=t.cost;e+='<div class="upg-row'+(i?" owned":"")+'"><div class="upg-info"><div class="upg-name">'+tt(t.name.toUpperCase())+'</div><div class="upg-desc">'+tt(t.desc)+'</div></div><button type="button" class="btn upg-buy" data-upg="'+t.id+'"'+(i||!s?" disabled":"")+">"+(i?"OWNED":t.cost+" STAMPS")+"</button></div>"}return e+="</div>",n&&(e+='<button type="button" class="btn alt" id="close-upg-btn">BACK</button>'),e}function sy(){const n=im(Z);let e='<div class="upg-header"><span>100% CHECKLIST</span><span class="stamps-pill">'+n.done+" / "+n.total+"</span></div>",t="";e+='<div class="chk-list">';for(const i of n.items)i.group!==t&&(t=i.group,e+='<div class="chk-group">'+t+"</div>"),e+='<div class="chk-row'+(i.done?" done":"")+'"><span class="chk-box">'+(i.done?"✓":"□")+"</span><span>"+tt(i.label)+"</span></div>";return e+="</div>",e}function hm(n,e){n.querySelectorAll("[data-upg]").forEach(t=>t.addEventListener("click",()=>{const i=t.dataset.upg;nm(Z,i)&&($t(Z),Ce.playCashOut(),e())}))}function ed(){return'<button type="button" class="btn alt stand-up-cta" id="stand-up-btn">STAND UP</button>'}function Ua(){var a,r,o,l,c,d,h,u,f,v,x,m,p,y,A,T;const n=ie("panel-overlay"),e=ie("panel"),t=E.phase;if(n.classList.remove("cheat-open"),!tn&&!Ht&&E.pendingCheatChoice){n.hidden=!1,n.classList.add("cheat-open"),e.className="panel grimy-panel cheat-panel";const b=E.night>=cs,_=b?"+$5 to your wallet. Final night — no second offer.":"+$5 to your wallet. He cheats again next night.";e.innerHTML='<div class="slip-head">PASS-THROUGH OFFER · NIGHT '+E.night+'</div><div class="cheat-stamp">HE BLINKED</div><h2>CHEAT CAUGHT</h2><p class="panel-lead">You caught '+tt(Pa)+' padding his ticket. The extra $5 is off his number.</p><p class="panel-quote">"Keep quiet for $5 — or I slide this torn receipt into the tray."</p><div class="choice-stack"><button type="button" class="btn warn choice-btn" id="cheat-cash-btn"><span class="cb-title">TAKE $5</span><span class="cb-sub">'+_+'</span></button><button type="button" class="btn choice-btn" id="cheat-receipt-btn"><span class="cb-title">TAKE THE RECEIPT</span><span class="cb-sub">$0 cash. He slides a torn receipt into the drawer.</span></button></div>',(a=ie("cheat-cash-btn"))==null||a.addEventListener("click",()=>{Yd(E,"cash"),Ce.playCashOut(),rt(b?"Smart clerk. Here's $5.":"Smart clerk. Here's $5. Same game tomorrow.",!0),cn(),Ye()}),(r=ie("cheat-receipt-btn"))==null||r.addEventListener("click",()=>{Yd(E,"receipt"),Z.receiptInDrawer=!0,$t(Z),Ce.playSafeClunk(),Un(),zn("RECEIPT IN DRAWER","Stand up after the round and check the pass-through drawer.","gold"),rt("Suit yourself. It's in the drawer.",!0),cn(),Ye()});return}if(!tn&&!Ht&&Da){n.hidden=!1,e.className="panel grimy-panel upg-panel",e.innerHTML=dm(!0),hm(e,()=>Ua()),(o=ie("close-upg-btn"))==null||o.addEventListener("click",()=>{Da=!1,Ua()});return}const i=!tn&&!Ht&&t==="roundResult"&&!!E.lastRound&&!ns;if(document.body.classList.toggle("has-result-slip",i),tn||t==="roundStart"||t==="scratching"){n.hidden=!0,Ml();return}if(qr(E)&&th(),Ml(),ns){document.body.classList.remove("has-result-slip"),n.hidden=!0;return}n.hidden=!1,e.className="panel grimy-panel";let s="";if(t==="roundResult"&&E.lastRound){const b=E.lastRound;e.classList.add("receipt-panel",b.won?"good":"bad"),s+='<div class="slip-head">REGISTER SLIP · NIGHT '+E.night+" · ROUND "+E.round+"</div>",s+="<h2>"+(b.won?"ROUND WON":"ROUND LOST")+"</h2>";const _=b.bankedCash??b.total,g=b.multHalves??2,S=Nr(g),L=b.matches??[],R=!!(E.teachingRun&&E.night===1&&E.round===1);if(s+='<div class="score-breakdown" id="score-breakdown">',!R){if(s+='<div class="sb-row"><span>BANKED CASH</span><strong>'+dt(_)+"</strong></div>",L.length>0||b.fullShift){for(const I of L){const V=I.tier==="strip"?"FULL STRIP":I.tier==="triple"?"TRIPLE":"PAIR";s+='<div class="sb-row match"><span class="sb-match-lbl">'+Ri(I.symbol,"sym-svg")+" "+On[I.symbol].name.toUpperCase()+" "+V+" (×"+I.count+")</span><strong>+"+dt(I.bonus)+" · +"+Nr(I.multHalves)+"</strong></div>"}b.fullShift&&(s+='<div class="sb-row match"><span>FULL SHIFT (ALL 4)</span><strong>+0.5×</strong></div>')}g>2&&(s+='<div class="sb-row mult"><span>MULTIPLIER</span><strong>'+S+"</strong></div>")}if(s+='<div class="sb-row final"><span>ROUND SCORE</span><strong>'+dt(b.total)+" <small>vs BEAT "+dt(b.target)+"</small></strong></div>",b.won){const I=b.overkill??0,V=!!b.overkillCapped;s+='<div class="sb-row prize"><span>PRIZE</span><strong>'+dt(b.paid)+"</strong></div>",I>0&&(s+='<div class="sb-row overkill has-cash'+(V?" is-max":"")+'" id="res-overkill"><span>OVERKILL</span><strong>+'+dt(I)+(V?" MAX":"")+"</strong></div>"),b.bonus&&(s+='<div class="sb-row bonus"><span>HEAVY PURSE</span><strong>+'+dt(b.bonus)+"</strong></div>")}s+="</div>";const U=b.tabDeducted?" (−$"+b.tabDeducted+" tab)":E.unpaidPenalty>0?" (−$"+E.unpaidPenalty+" tab)":"";s+='<p class="res-wallet-line">Wallet '+dt(E.wallet)+" of "+dt(ks(E.night))+U+"</p>";const O=E.round>=Br;s+='<button type="button" class="btn" id="after-round-btn">'+(O?"END THE NIGHT":"NEXT ROUND")+"</button>",E.teachingRun&&E.night===1&&E.round===1||(s+=ed())}else if(t==="nightClear"){e.classList.add("receipt-panel","good"),s+='<div class="slip-head">NIGHTLY REGISTER · EXIT 44</div>',s+="<h2>NIGHT "+E.night+" CLEARED</h2>",s+="<p>You paid "+tt(Pa)+"'s "+dt(((l=E.lastNight)==null?void 0:l.paid)??0)+" debt.</p>",s+="<p>Leftover cash carries over. You keep "+dt(E.wallet)+".</p>",s+='<div class="shop-debt">NIGHT '+(E.night+1)+" DEBT: "+dt(ks(E.night+1))+"</div>";const b=Za(E)||Gr.some(_=>!E.trinkets.includes(_));s+='<button type="button" class="btn" id="shop-btn">'+(b?"CLAIM FREE REWARD":"SEE THE SHOP")+"</button>",s+=ed()}else if(t==="freePick"){e.classList.add("receipt-panel","free-pick-board");const b=E.freePickOffers||[];if(E.pendingFreePickInk)s+='<div class="slip-head">EXIT 44 · SYMBOL INK · NIGHT '+E.night+"</div>",s+="<h2>PICK A SYMBOL TO INK</h2>",s+='<p class="fp-lead">'+tt(wr)+"</p>",s+=ol(),s+=cp("data-free-ink-sym","INK"),s+='<button type="button" class="btn alt fp-cancel-btn" id="free-ink-cancel">CANCEL</button>';else{s+='<div class="slip-head">EXIT 44 · COUNTER REWARD · NIGHT '+E.night+"</div>",s+="<h2>FREE COUNTER PICK</h2>",s+='<p class="fp-lead">Night '+E.night+" cleared. Take 1 of "+b.length+" from the counter before the shop opens.</p>",s+=ol(),s+='<div class="free-pick-list" id="free-pick-list">';for(const _ of b)if(_==="symbol_ink")s+='<button type="button" class="free-pick-card is-ink-offer" data-freepick="symbol_ink"><div class="fp-art">'+Vo({id:"up_ink",kind:"upgrade",upgrade:"ink"})+'</div><div class="fp-body"><div class="fp-head"><span class="iname">'+tt(kh)+'</span></div><div class="idesc">'+tt(wr)+'</div></div><span class="fp-take-btn"><span class="fp-take-kicker">FREE</span><span class="fp-take-label">TAKE</span></span></button>';else{const g=zr[_],S={id:_,kind:"trinket",trinket:_,name:g.name,desc:g.desc};s+='<button type="button" class="free-pick-card" data-freepick="'+_+'"><div class="fp-art">'+Vo(S)+'</div><div class="fp-body"><div class="fp-head"><span class="iname">'+tt(g.name)+'</span></div><div class="idesc">'+tt(g.desc)+'</div></div><span class="fp-take-btn"><span class="fp-take-kicker">FREE</span><span class="fp-take-label">TAKE</span></span></button>'}s+="</div>"}}else if(t==="shop")if(e.classList.add("shop-board"),s+='<div class="board-rivets"><span></span><span>BOOTH COUNTER · PRICE BOARD</span><span></span></div>',s+="<h2>NIGHT SHOP</h2>",s+='<div class="shop-bar"><span class="shop-wallet">WALLET '+dt(E.wallet)+'</span><span class="shop-debt">NIGHT '+(E.night+1)+" DEBT: "+dt(ks(E.night+1))+"</span></div>",s+=ol(),E.pendingUpgrade>=0&&E.shop[E.pendingUpgrade]){const b=E.shop[E.pendingUpgrade];if(b.upgrade==="ink")s+='<p class="shop-pick-lead">Pick a symbol to ink ('+dt(b.price)+"). "+tt(wr)+"</p>",s+=cp("data-shop-ink-sym",dt(b.price)),s+='<button type="button" class="btn alt" id="pick-cancel">CANCEL</button>';else if(b.upgrade==="overprint"){const _=E.pendingOverprintTicketUid!==void 0?E.collection.find(g=>g.uid===E.pendingOverprintTicketUid):void 0;if(_)if(E.pendingOverprintSquare===void 0){const g=Vt[_.kind];s+='<p class="shop-pick-lead">Overprint ('+dt(b.price)+"): Step 2 of 3 — pick a square on "+tt(g.name)+".</p>",s+='<div class="op-sq-grid" id="overprint-sq-grid">';for(let S=0;S<g.squareCount;S++){const L=Ei(_,S),R=ds(_,S,!1,E.trinkets.includes("quarter"),E.symbolInks);s+='<button type="button" class="op-sq-btn sym-'+L+'" data-op-sq="'+S+'"><span class="ops-lbl">SQ '+(S+1)+(S===0?" SAFE":"")+'</span><span class="ops-icon">'+Ri(L,"ops-svg")+'</span><span class="ops-sym">'+On[L].name.toUpperCase()+'</span><span class="ops-val">'+(S===0?"$"+R:"+$"+R)+"</span></button>"}s+='</div><div class="op-nav-row"><button type="button" class="btn alt" id="op-back-ticket">BACK</button><button type="button" class="btn alt" id="pick-cancel">CANCEL</button></div>'}else{const g=Vt[_.kind],S=E.pendingOverprintSquare,L=Ei(_,S);s+='<p class="shop-pick-lead">Overprint ('+dt(b.price)+"): Step 3 of 3 — pick a new symbol for "+tt(g.name)+" Sq "+(S+1)+".</p>",s+='<div class="ink-pick-grid" id="overprint-sym-grid">';for(const R of Hi){const U=R===L,O=Vi(E.symbolInks,R),I=Vr(R,E.symbolInks);s+='<button type="button" class="ink-pick-card sym-'+R+(U?" is-owned":"")+(O?" is-inked":"")+'" data-op-sym="'+R+'"'+(U?" disabled":"")+'><span class="ipc-icon">'+Ri(R,"ipc-svg")+'</span><span class="ipc-body"><span class="ipc-name">'+On[R].name.toUpperCase()+(O?" · INKED":"")+'</span><span class="ipc-meta">MATCH $'+I+(O?" · +$1/SQ":"")+'</span></span><span class="ipc-act">'+(U?"CURRENT":dt(b.price))+"</span></button>"}s+='</div><div class="op-nav-row"><button type="button" class="btn alt" id="op-back-sq">BACK</button><button type="button" class="btn alt" id="pick-cancel">CANCEL</button></div>'}else{s+='<p class="shop-pick-lead">Overprint ('+dt(b.price)+'): Step 1 of 3 — pick a ticket.</p><div class="pick-list" id="overprint-ticket-list">';for(const g of E.collection){if(g.kind==="lastRoll")continue;const S=Vt[g.kind],L=!!g.overprint,R=op(g);s+='<button type="button" class="pick-row" data-op-ticket="'+g.uid+'"'+(L?" disabled":"")+'><span class="pick-left"><strong>'+tt(S.name)+"</strong>"+lp(g)+'</span><span class="pick-right">'+(L?"OVERPRINTED":tt(_l(g,E.symbolInks)+(R?" · "+R:"")))+"</span></button>"}s+='</div><div class="pick-scroll-cue" id="pick-scroll-cue">↕ SCROLL LIST FOR MORE TICKETS</div><button type="button" class="btn alt" id="pick-cancel">CANCEL</button>'}}else{s+='<p class="shop-pick-lead">Pick a ticket for '+tt(b.name)+" ("+dt(b.price)+').</p><div class="pick-list">';for(const _ of E.collection){if(_.kind==="lastRoll")continue;const g=Vt[_.kind],S=b.upgrade==="void"&&(!g.risky||_.voidUpgrade),L=op(_);s+='<button type="button" class="pick-row" data-pick="'+_.uid+'"'+(S?" disabled":"")+'><span class="pick-left"><strong>'+tt(g.name)+"</strong>"+lp(_)+'</span><span class="pick-right">'+tt(_l(_,E.symbolInks)+(L?" · "+L:""))+"</span></button>"}s+='</div><button type="button" class="btn alt" id="pick-cancel">CANCEL</button>'}}else{s+='<div class="shop-counter-grid">';const b=E.shop.map((S,L)=>({it:S,i:L})).filter(({it:S})=>S.kind!=="seal"),_=E.shop.map((S,L)=>({it:S,i:L})).filter(({it:S})=>S.kind==="seal");for(const{it:S,i:L}of b){const R=!S.sold&&E.wallet>=S.price,U=S.kind==="trinket"?"TRINKET":"UPGRADE";s+='<div class="shop-item'+(S.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+Vo(S)+'<span class="ikind">'+U+'</span></div><div class="iname">'+tt(S.name)+'</div><div class="idesc">'+tt(S.desc)+'</div><button type="button" class="btn shop-buy-btn" data-buy="'+L+'"'+(R?"":" disabled")+">"+(S.sold?"SOLD":dt(S.price))+"</button></div>"}const g=Yh(E);s+='<div class="shop-item reroll-item"><div class="shop-obj-stage">'+z2()+'<span class="ikind">COUNTER</span></div><div class="iname">Reroll Stock</div><div class="idesc">Deal 3 fresh goods on the counter.</div><button type="button" class="btn shop-buy-btn reroll-btn" id="shop-reroll-btn"'+(g?"":" disabled")+">"+dt(Rl)+"</button></div>";for(const{it:S,i:L}of _){const R=!S.sold&&E.wallet>=S.price;s+='<div class="shop-item seal-item'+(S.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+Vo(S)+'</div><div class="shop-seal-body"><span class="ikind">ODDITY</span><div class="iname">'+tt(S.name)+'</div><div class="idesc">'+tt(S.desc)+'</div></div><button type="button" class="btn shop-buy-btn" data-buy="'+L+'"'+(R?"":" disabled")+">"+(S.sold?"SOLD":dt(S.price))+"</button></div>"}s+="</div>",s+='<button type="button" class="btn" id="leave-shop-btn">START NIGHT '+(E.night+1)+"</button>",s+=ed()}else if(t==="lost"){if(e.classList.add("end-panel","receipt-panel","bad"),s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+E.night+"</div>",s+="<h2>DAWN NEVER COMES</h2>",s+="<p>Your wallet holds "+dt(E.wallet)+", short of the "+dt(ks(E.night))+" debt.</p>",E.partFinishedThisRun>0&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),E.lastStampBreakdown){const b=E.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+b.total+" STAMPS EARNED</strong><span>"+b.rounds+" rounds won · "+b.nights+" nights cleared · Total: "+Z.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+Z.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">TRY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}else if(t==="won"){e.classList.add("end-panel","receipt-panel","good");const b=E.endingOutcome==="void";if(s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+E.night+"</div>",s+="<h2>"+(b?"VOID THE DEBT":"PAID IN FULL")+"</h2>",b?s+="<p>Last Roll wiped the ledger. The terminal went dark and the back door unlocked.</p>":s+="<p>You paid "+tt(Pa)+"'s debt on all "+cs+" nights. Cash left: "+dt(E.wallet)+".</p>",b&&Z.standDotPending&&(Z.standDotPending=!1,$t(Z)),E.partFinishedThisRun>0&&!b&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),E.lastStampBreakdown){const _=E.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+_.total+" STAMPS EARNED</strong><span>"+_.rounds+" rounds · "+_.nights+" nights · +"+_.winBonus+" win · Total: "+Z.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+Z.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">PLAY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}e.innerHTML=s,(c=ie("after-round-btn"))==null||c.addEventListener("click",()=>{Oi=null,Ur(),os();const b=!!E.teachingRun,_=F0(E,{assignMarked:qa(),lastRollUnlocked:Z.lastRollUnlocked});_==="lost"||_==="won"?(b&&(Z.tutorialDone=!0,Z.openingV2Seen=!0,$t(Z)),th()):_==="nightClear"?(b&&E.night===1&&rt("You paid. For now.",!0),b&&E.night===2&&(Z.tutorialDone=!0,Z.openingV2Seen=!0,$t(Z))):_==="round"&&nh(),cn(),Ye()}),(d=ie("shop-btn"))==null||d.addEventListener("click",()=>{os(),z0(E,jc()),E.teachingRun&&E.night===1&&E.phase==="freePick"?rt("Take one. It's free.",!0):E.teachingRun&&E.night===1&&E.phase==="shop"&&rt("Spend what's left, or keep it.",!0),an(),Ye()}),e.querySelectorAll("[data-freepick]").forEach(b=>b.addEventListener("click",()=>{const _=b.dataset.freepick;Kd(E,_,jc())&&(_!=="symbol_ink"?(Ce.playCashOut(),Zd(Z,_),$t(Z)):Ce.playSafeClunk(),E.teachingRun&&E.night===1&&E.phase==="shop"&&rt("Spend what's left, or keep it.",!0),cn(),Ye())})),e.querySelectorAll("[data-free-ink-sym]").forEach(b=>b.addEventListener("click",()=>{const _=b.dataset.freeInkSym;Kd(E,"symbol_ink",jc(),_)&&(Ce.playCashOut(),E.teachingRun&&E.night===1&&E.phase==="shop"&&rt("Spend what's left, or keep it.",!0),cn(),Ye())})),(h=ie("free-ink-cancel"))==null||h.addEventListener("click",()=>{H0(E),an(),Ye()}),e.querySelectorAll("[data-buy]").forEach(b=>b.addEventListener("click",()=>{const _=Number(b.dataset.buy);if(E.shop[_].kind==="upgrade"){el(E,_).ok&&(Ce.playSafeClunk(),an(),Ye());return}const S=el(E,_);S.ok&&(Ce.playCashOut(),S.kind==="seal"?(Z.sealOwned=!0,$t(Z),Un(),zn("CLERK'S SEAL","Heavy stamped brass. Fits an old lock in the booth.","gold")):S.kind==="trinket"&&S.trinket&&(Zd(Z,S.trinket),$t(Z))),cn(),Ye()})),e.querySelectorAll("[data-pick]").forEach(b=>b.addEventListener("click",()=>{el(E,E.pendingUpgrade,Number(b.dataset.pick)).ok&&Ce.playCashOut(),cn(),Ye()})),e.querySelectorAll("[data-shop-ink-sym]").forEach(b=>b.addEventListener("click",()=>{const _=b.dataset.shopInkSym;q0(E,_)&&(Ce.playCashOut(),cn(),Ye())})),e.querySelectorAll("[data-op-ticket]").forEach(b=>b.addEventListener("click",()=>{X0(E,Number(b.dataset.opTicket))&&(Ce.playSafeClunk(),an(),Ye())})),e.querySelectorAll("[data-op-sq]").forEach(b=>b.addEventListener("click",()=>{Y0(E,Number(b.dataset.opSq))&&(Ce.playSafeClunk(),an(),Ye())})),e.querySelectorAll("[data-op-sym]").forEach(b=>b.addEventListener("click",()=>{const _=b.dataset.opSym;K0(E,_)&&(Ce.playCashOut(),cn(),Ye())})),(u=ie("op-back-ticket"))==null||u.addEventListener("click",()=>{E.pendingOverprintTicketUid=void 0,E.pendingOverprintSquare=void 0,an(),Ye()}),(f=ie("op-back-sq"))==null||f.addEventListener("click",()=>{E.pendingOverprintSquare=void 0,an(),Ye()}),(v=ie("pick-cancel"))==null||v.addEventListener("click",()=>{$0(E),an(),Ye()}),(x=ie("shop-reroll-btn"))==null||x.addEventListener("click",()=>{W0(E)&&(Ce.playRerollCrank(),cn(),Ye())}),(m=ie("leave-shop-btn"))==null||m.addEventListener("click",()=>{os(),Z0(E,{forceCheat:Qh(),assignMarked:qa(),lastRollUnlocked:Z.lastRollUnlocked}),rn==null||rn.clearMasks(),an(),nh(),Ye()}),(p=ie("end-upg-btn"))==null||p.addEventListener("click",()=>{Da=!0,Ua()}),(y=ie("again-btn"))==null||y.addEventListener("click",()=>oh()),(A=ie("menu-btn"))==null||A.addEventListener("click",()=>lh()),(T=ie("stand-up-btn"))==null||T.addEventListener("click",()=>fm())}function ay(){const n=ie("top"),e=ie("bottom"),t=ie("stage"),i=document.getElementById("seated-booth-counter");if(!document.body.classList.contains("ps1-play")){i&&(i.hidden=!0),e.style.top="";const h=n.hidden?0:n.getBoundingClientRect().bottom;t.style.top=h+6+"px";const u=e.hidden?0:window.innerHeight-e.getBoundingClientRect().top;t.style.bottom=u+4+"px";return}const a=window.innerWidth,r=window.innerHeight,o=document.body.classList.contains("ps1-scratch");let l=248;a>=900&&r>=850?l=340:r<=665?l=166:r<=725?l=216:r<=795&&(l=228),document.body.style.setProperty("--play-stage-top",l+"px"),t.style.top="",t.style.bottom="";let c=l;for(const h of Array.from(t.children)){const u=h;if(u.hidden||getComputedStyle(u).display==="none")continue;const f=u.getBoundingClientRect();f.height>0&&f.bottom>c&&(c=f.bottom)}let d=c;if(!o&&!e.hidden){const h=r<=665?5:8,u=Math.ceil(c)+h;document.body.style.setProperty("--play-bottom-top",u+"px"),e.style.top="";const f=document.getElementById("hand");if(f&&!f.hidden){const v=f.getBoundingClientRect();v.height>0&&(d=v.bottom)}}else{document.body.style.removeProperty("--play-bottom-top"),e.style.top="";const h=document.getElementById("play-ticket");if(h){const u=h.getBoundingClientRect();u.height>0&&(d=u.bottom)}}if(i){i.hidden=!1;const h=12,u=Math.max(0,l-h-12),f=r<=665?8:12,v=20,x=Math.max(80,Math.ceil(d+f)-(u+h)),m=Math.max(80,r-u-h-v-52),p=Math.min(x,m);i.style.top=u+"px",i.style.setProperty("--sbc-top-h",p+"px")}}function dp(n,e,t,i){E.shutdownTarget=n,Z.standDotPending=!0,cn(),Un(),Ce.playDeadbolt(),Ce.playRadioSquelch(),Pt=null,H==null||H.setStandingWall("window",!0),H==null||H.punchCamera(),xn(),Xn={title:e,line:t,sub:i},Kl()}function um(){Xn&&(Xn=null,Pt=null,H==null||H.focusStandingObject(null),Kl(),xn())}function Kl(){const n=ie("shutdown-overlay");if(n){if(!Xn){n.hidden=!0;return}n.hidden=!1,n.innerHTML='<div class="intercom-unit"><div class="ic-top"><span class="ic-led"></span><span class="ic-label">BOOTH INTERCOM · LIVE</span><span class="ic-grille"><span></span><span></span><span></span></span></div><div class="ic-status">'+tt(Xn.title)+'</div><p class="ic-quote">"'+tt(Xn.line)+'"</p><div class="ic-dismiss">TAP ANYWHERE</div></div>',n.onclick=()=>um()}}function Ml(){var a;const n=ie("ending-overlay");if(!n)return;if(document.body.classList.toggle("ending-open",!!(ns&&!tn)),!ns||tn){n.hidden=!0,H==null||H.setEndingMode("none");return}n.hidden=!1;const e=ns;H==null||H.setEndingMode(e);let t="",i="",s=[];e==="paid"?(i="PAID IN FULL",s=["You count out the last dollar. The steel drawer slides shut.","Miles down the wet highway, every sign repeats the same number.","EXIT 44 · BOOTH 02. The clock clicks to 3:00 AM. Next shift."],t='<img class="ending-bg-img" src="./ending-paid-highway.jpg" alt="" />'):e==="void"?(i="VOID THE DEBT",s=["Last Roll hits the tray. The ledger wipes and the terminal goes dark.","Outside the rain-streaked glass, nobody is standing there anymore.","Behind you, the steel back door swings open onto a highway leading away."]):(i="DAWN NEVER COMES",s=["Short on the debt. The pass-through drawer bolts from the outside.","The rain never lets up. The clock on the wall never moves past three.","The work jacket on the stool fits you now. Someone knocks at the glass."]),n.className="ending-overlay ending-"+e,n.innerHTML=t+'<div class="ending-vignette"></div><div class="ending-bottom"><h1>'+i+'</h1><div class="ending-lines">'+s.map(r=>"<p>"+r+"</p>").join("")+'</div><button type="button" class="btn worn-continue-btn" id="ending-continue-btn">CONTINUE</button></div>',(a=ie("ending-continue-btn"))==null||a.addEventListener("click",()=>{ns=null,H==null||H.setEndingMode("none"),Ml(),Ua()})}function fm(){if(tn)return;const n=E.phase;n==="roundStart"||n==="scratching"||E.pendingCheatChoice||(Ht=!0,Pt=null,As="",Ra="",Ca="",Z.standDotPending&&(Z.standDotPending=!1,$t(Z)),Un(),H==null||H.setStandingMode(!0),Ye(),ly())}function td(){Ht&&(Ht=!1,Pt=null,Xn=null,Kl(),bi&&(cancelAnimationFrame(bi),bi=0),H==null||H.setStandingMode(!1),Ye())}function sh(n){Pt=n,As="",Ra="",Ca="",n.id==="jacket"&&!Z.jacketRead&&(Z.jacketRead=!0,$t(Z),Ha(E,qa()),an(),Ce.playReveal(0,"symbol"),Un()),xn()}function ll(n){return n==="window"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M21 5 C29 6 33 13 31 21 C29 29 22 33 14 31 C7 29 4 22 6 14 C8 8 15 4 23 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19 7 C26 8 30 14 29 20 C27 27 21 30 15 29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/></svg>':n==="shelf"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M19 5 C23 13 28 22 32 30 C23 30 14 31 5 30 C9 21 14 13 19 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14 C19 18 18 22 19 26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" opacity="0.62"/></svg>':'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M7 9 C14 15 22 22 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M31 7 C23 15 16 23 8 31" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M9 11 C15 17 21 23 28 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.5"/></svg>'}function ry(n){return'<div class="ledger-sketch-row">'+n.map((t,i)=>{const s=i===0?-2.2:i===1?1.4:-1.5,a=t?'<path d="M23 31 C22 24 23 17 21 11" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M18 11 C19 8 25 8 25 12 C25 15 19 15 18 11 Z" fill="#241a11"/><path d="M14 17 C17 13 19 10 22 7 C25 10 27 14 30 17" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>':'<path d="M21 15 C22 22 21 29 23 35" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M19 35 C20 32 26 32 26 36 C26 39 20 39 19 35 Z" fill="#241a11"/><path d="M14 29 C17 33 19 36 22 39 C25 36 27 32 30 29" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>';return'<div class="ledger-sw-col" style="transform:rotate('+s+'deg)"><svg class="ledger-sw-svg" viewBox="0 0 44 46" aria-hidden="true"><path d="M8 6 C17 4 28 5 36 6 C37 18 36 30 35 41 C25 42 15 41 7 40 C6 29 7 17 8 6 Z" fill="rgba(40,30,18,0.05)" stroke="#3a2d1e" stroke-width="1.6" stroke-linecap="round"/><path d="M11 23 C18 22 26 24 33 23" fill="none" stroke="rgba(58,45,30,0.4)" stroke-width="1.1" stroke-dasharray="3 2"/>'+a+'</svg><span class="ledger-sw-num">'+(i+1)+"</span></div>"}).join("")+"</div>"}function oy(n){const e=Z.receiptPinned&&Z.oldTicketsScratched[n],t=Z.safeDigits[n],i=Z.receiptPinned?e?'<div class="old-sq revealed"><span class="face"><span class="big">'+t+"</span></span></div>":'<div class="old-sq" data-scratch="old_'+n+'"><span class="face"><span class="big">'+t+'</span></span><canvas class="foil-layer" aria-hidden="true"></canvas></div>':'<div class="old-sq stuck"><span class="face"><span class="stuck-lbl">FOIL STUCK</span></span></div>',s=Z.receiptPinned?e?"FOIL SCRAPED CLEAN":"RUB SCUFFED FOIL":"CAKED SHUT · TOO WORN TO SCRATCH";return'<div class="old-ticket-closeup"><div class="otc-crease" aria-hidden="true"></div><div class="otc-head"><span class="otc-brand">CASH DROP · VOID</span><span class="otc-serial">NO. 0419-88</span></div><div class="otc-body">'+i+'<div class="otc-right"><div class="otc-mark-stamp" title="Scrawled ink mark">'+ll(n)+'</div><div class="otc-meta"><span>WIN UP TO $50</span><div class="otc-barcode" aria-hidden="true"></div></div></div></div><div class="otc-foot">'+s+"</div></div>"}function bs(){var i,s,a,r;const n=ie("stand-action");if(!Ht||!Pt){n.hidden=!0,n.innerHTML="";return}const e=Pt.id;let t="";if(e==="jacket")t=`<div class="stand-panel-card jacket-note-card"><div class="clerk-note-paper"><div class="cn-crease" aria-hidden="true"></div><p>"Don't pay him. Watch for the ticket that bleeds red."</p></div></div>`;else if(e==="breaker")Z.breakerFlipped?t='<div class="stand-panel-card"><div class="sp-status good">MAIN BREAKER: ON</div><div class="sp-desc">Power hums along the right wall.</div></div>':Z.markedScratched?t='<div class="stand-panel-card"><div class="sp-status">HANDLE LOOSE</div><div class="sp-desc">The steel throw handle shifts freely now.</div><button type="button" class="btn" id="flip-breaker-btn">FLIP BREAKER</button></div>':t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">The throw handle will not budge.</div></div>';else if(e==="drawer")Z.receiptInDrawer?t='<div class="stand-panel-card"><div class="sp-status">TORN RECEIPT IN TRAY</div><div class="sp-desc">A crumpled register slip sits in the steel tray.</div><button type="button" class="btn" id="take-receipt-btn">TAKE TORN RECEIPT</button></div>':t='<div class="stand-panel-card"><div class="sp-desc">Nothing sits in the steel tray right now.</div></div>';else if(e==="receipt_board")E.shutdownTarget==="receipt_board"?t='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+tt(Pa)+" barred the receipt board for the rest of this shift.</div></div>":Z.receiptPinned?t='<div class="stand-panel-card receipt-slip-card"><div class="torn-receipt-paper"><div class="tr-head">EXIT 44 · REG #2 · VOID SLIP</div><div class="tr-seq"><div class="tr-step">'+ll("window")+'<span>1</span></div><span class="tr-arrow">→</span><div class="tr-step">'+ll("shelf")+'<span>2</span></div><span class="tr-arrow">→</span><div class="tr-step">'+ll("door")+"<span>3</span></div></div></div></div>":Z.receiptTaken?t='<div class="stand-panel-card"><div class="sp-desc">An empty spot sits in the middle of the corkboard.</div><button type="button" class="btn" id="pin-receipt-btn">PIN TORN RECEIPT</button></div>':t='<div class="stand-panel-card"><div class="sp-desc">'+(Z.breakerFlipped?"Yellowed receipts with a blank space in the center.":"Too dim to make out the markings.")+"</div></div>";else if(e==="ticket_window"||e==="ticket_shelf"||e==="ticket_door"){const o=e.replace("ticket_","");t='<div class="stand-panel-card old-scratch-card">'+oy(o)+"</div>"}else e==="safe"?Z.safeUnlocked?t='<div class="stand-panel-card ledger-card"><div class="ledger-paper"><div class="ledger-head">SHIFT LEDGER · PAGE 14</div>'+ry(Z.terminalPattern)+'<div class="ledger-margin">"No key fits the terminal — only his old brass stamp, if it turns up between nights."</div></div></div>':t='<div class="stand-panel-card safe-pad-card"><div class="safe-screen">'+As.padEnd(3,"_").split("").join(" ")+"</div>"+(Ra?'<div class="safe-err">'+tt(Ra)+"</div>":"")+'<div class="safe-grid">'+["1","2","3","4","5","6","7","8","9","CLR","0","OK"].map(o=>'<button type="button" class="kp-btn'+(o==="OK"?" ok":o==="CLR"?" clr":"")+'" data-kp="'+o+'">'+o+"</button>").join("")+"</div></div>":e==="terminal"?E.shutdownTarget==="terminal"?t='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+tt(Pa)+" cut the lottery terminal for the rest of this shift.</div></div>":Z.lastRollUnlocked?t='<div class="stand-panel-card"><div class="sp-status good">LAST ROLL PRINTED</div><div class="sp-desc">The black ticket will be in your hand on Night 3, Round 3.</div></div>':Z.safeUnlocked&&Z.sealOwned?t='<div class="stand-panel-card term-card"><div class="sp-status good">BRASS SEAL ENGAGED</div><div class="sw-row">'+[0,1,2].map(o=>'<button type="button" class="sw-btn'+(ys[o]?" up":"")+'" data-sw="'+o+'"><span>SW '+(o+1)+"</span><strong>"+(ys[o]?"UP":"DOWN")+"</strong></button>").join("")+"</div>"+(Ca?'<div class="safe-err">'+tt(Ca)+"</div>":"")+'<button type="button" class="btn" id="print-roll-btn">PRINT LAST ROLL</button></div>':Z.safeUnlocked?t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">A brass-rimmed seal slot sits empty beside the three toggle switches.</div></div>':t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">Three toggle switches and an empty brass-rimmed slot sit beside the CRT.</div></div>':e==="shift_log"&&(t='<div class="stand-panel-card shift-log-card"><div class="clip-hardware" aria-hidden="true"><span class="clip-base"></span><span class="clip-tongue"></span></div><div class="clip-paper"><div class="clip-paper-head"><span>EXIT 44 · SHIFT LOG</span><span>STAMPS: '+Z.stamps+'</span></div><div class="tab-row"><button type="button" class="tab-btn'+(Wo==="upgrades"?" active":"")+'" data-tab="upgrades">UPGRADES</button><button type="button" class="tab-btn'+(Wo==="checklist"?" active":"")+'" data-tab="checklist">100% CHECKLIST</button></div>'+(Wo==="upgrades"?dm(!1):sy())+"</div></div>");n.hidden=!t,n.innerHTML=t,(i=ie("flip-breaker-btn"))==null||i.addEventListener("click",()=>{Z.breakerFlipped=!0,Z.part=2,E.partFinishedThisRun=1,Ce.playSafeClunk(),Ce.playRelicSpark(),dp("receipt_board","RECEIPT BOARD SHUT DOWN","Touching my wiring? Stay off that board until next shift.","The right-wall lamp is on, but the receipt board is locked until your next run.")}),(s=ie("take-receipt-btn"))==null||s.addEventListener("click",()=>{Z.receiptInDrawer=!1,Z.receiptTaken=!0,$t(Z),Ce.playReveal(0,"symbol"),Un(),xn()}),(a=ie("pin-receipt-btn"))==null||a.addEventListener("click",()=>{Z.receiptPinned=!0,$t(Z),Ce.playSafeClunk(),Un(),xn()}),n.querySelectorAll("[data-kp]").forEach(o=>o.addEventListener("click",()=>{const l=o.dataset.kp;if(Ra="",l==="CLR"){As="",bs();return}if(l==="OK"){Z.receiptPinned&&As===tm(Z)?(Z.safeUnlocked=!0,Z.part=3,E.partFinishedThisRun=2,Ce.playCashOut(),dp("terminal","TERMINAL SHUT DOWN","Rifling through my safe? Terminal's dead until your next shift.","The safe is open. The terminal reopens next shift.")):(Ce.playVoidBust(),Ra=Z.receiptPinned?"Wrong code.":"Bolt won't budge.",As="",bs());return}As.length<3&&(As+=l,Ce.playSafeClunk(),bs())})),n.querySelectorAll("[data-sw]").forEach(o=>o.addEventListener("click",()=>{const l=Number(o.dataset.sw);ys[l]=!ys[l],Ca="",Ce.playSafeClunk(),Un(),bs()})),(r=ie("print-roll-btn"))==null||r.addEventListener("click",()=>{if(!(ys[0]===Z.terminalPattern[0]&&ys[1]===Z.terminalPattern[1]&&ys[2]===Z.terminalPattern[2])){Ce.playVoidBust(),Ca="The rollers jam. Nothing prints.",bs();return}Z.lastRollUnlocked=!0,Z.part=4,Z.standDotPending=!0,E.partFinishedThisRun=3,Dl(E,!0),cn(),Ce.playThunder(),Ce.playRelicSpark(),Un(),zn("LAST ROLL PRINTED","The black ticket is yours on Night 3, Round 3 — on this run and every run after.","void"),xn()}),n.querySelectorAll("[data-tab]").forEach(o=>o.addEventListener("click",()=>{Wo=o.dataset.tab,bs()})),hm(n,()=>bs()),tl==null||tl.paintAll()}function xn(){const n=ie("stand-hud");if(n.hidden=!Ht,!Ht)return;const e=ie("stand-top"),t=ie("stand-title"),i=ie("stand-note"),s=ie("stand-clerk-hint"),a=ie("stand-back-btn"),r=ie("stand-left-btn"),o=ie("stand-right-btn");if(Pt){e.hidden=Pt.id==="shift_log",t.textContent=Pt.label.toUpperCase();let l=Pt.note;Pt.id==="receipt_board"&&Z.receiptPinned?l="A corkboard crowded with yellowed receipts. The torn slip is pinned in the center.":Pt.id==="breaker"&&Z.breakerFlipped?l="A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is thrown up.":Pt.id==="safe"&&Z.safeUnlocked&&(l="A heavy steel drop safe bolted to the workbench. The latch is open and the keypad glows green."),i.textContent=l,s.textContent="",s.hidden=!0,a.hidden=!1,r.hidden=!0,o.hidden=!0}else e.hidden=!0,a.hidden=!0,r.hidden=!1,o.hidden=!1,r.classList.remove("has-dot"),o.classList.remove("has-dot");bs(),pm()}function pm(){const n=ie("stand-hotspots");if(!Ht||Pt||!H){n.innerHTML="";return}const e=H.getStandingHotspots(),t=new Map;n.querySelectorAll("[data-spot]").forEach(s=>t.set(s.dataset.spot,s));const i=new Set;for(const s of e){if(!s.visible)continue;i.add(s.id);let a=t.get(s.id);a||(a=document.createElement("button"),a.type="button",a.className="stand-dot",a.dataset.spot=s.id,a.setAttribute("aria-label",s.label),a.innerHTML='<span class="stand-ring"></span>',a.addEventListener("click",r=>{r.stopPropagation();const o=(H==null?void 0:H.focusStandingObject(s.id))??null;o&&sh(o)}),n.appendChild(a)),a.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px)"}for(const[s,a]of t)i.has(s)||a.remove()}function ly(){bi&&cancelAnimationFrame(bi);const n=()=>{if(!Ht){bi=0;return}pm(),bi=requestAnimationFrame(n)};bi=requestAnimationFrame(n)}function $l(){Er&&(window.clearTimeout(Er),Er=0)}function jh(){if($l(),tn||zt===null)return;const n=Tr[zt];n&&(Er=window.setTimeout(()=>{Er=0,!tn&&zt!==null&&rh()},n.durationMs))}function cy(){var l,c;const n=ie("intro-overlay"),e=!tn&&zt!==null;if(n.hidden=!e,document.body.classList.toggle("ps1-intro",e),!e||zt===null){$l(),H==null||H.setIntroBeat(null);return}const t=Tr[zt];n.classList.toggle("intro-fade-in",zt===0),ie("intro-clock").textContent="3:00 AM",ie("intro-kicker").textContent=t.kicker;const i=ie("intro-speaker");i.hidden=!t.speaker,i.textContent=t.speaker;const s=ie("intro-text");s.textContent=t.text,s.classList.toggle("is-quote",!!t.quote);const a=ie("intro-drawer-row");a.hidden=!(t.showTicket||t.showDebt);const r=ie("intro-house-ticket");if(r.hidden=!0,t.showTicket){const d=!Ks&&((l=E==null?void 0:E.roundInfo)!=null&&l.target)?E.roundInfo.target:11,h=!Ks&&((c=E==null?void 0:E.roundInfo)!=null&&c.prize)?E.roundInfo.prize:20;ie("intro-ticket-beat").textContent=dt(d),ie("intro-ticket-win").textContent=dt(h),H==null||H.setIntroTicketValues(d,h)}const o=ie("intro-debt-badge");o.hidden=!t.showDebt,t.showDebt&&(ie("intro-debt-val").textContent=dt(ks(1))),ie("intro-cta").textContent=Ks&&zt===Tr.length-1?"TAP TO RETURN":t.cta,ie("intro-dots").innerHTML=Tr.map((d,h)=>'<span class="intro-dot'+(h===zt?" active":h<zt?" done":"")+'"></span>').join(""),H==null||H.setIntroBeat(zt),H==null||H.setCollectorLean(!1)}function ah(){if(zt===null)return;$l();const n=Ks;if(zt=null,Ks=!1,H==null||H.setIntroBeat(null),H==null||H.setCollectorLean(!1),Ce.playSafeClunk(),n){tn=!0,H==null||H.setTitleCamera(!0),gm(),Ye();return}Z.introSeen=!0,Z.openingV2Seen=!0,$t(Z);const e=Yl(E);rt(e??rm,!0),E.introSaid=!0,cn(),Ye()}function rh(){zt!==null&&(Ce.unlock(),zt<Tr.length-1?(zt+=1,zt===1?(Ce.playSafeClunk(),H==null||H.punchCamera()):zt===2?Ce.playReveal(0,"cash"):Ce.playSafeClunk(),Ye(),jh()):ah())}function dy(){Ce.unlock(),Ks=!0,tn=!1,zt=0,H==null||H.setTitleCamera(!1),Ye(),jh()}function Ye(){var l;const n=!tn,e=n&&zt!==null,t=n&&!Ht&&!e;ie("title-screen").hidden=n,ie("top").hidden=!t;const i=Hn(E);ie("stage").hidden=!t,t||(ie("bottom").hidden=!0),H==null||H.setTicketMeshVisible(!n);const s=E.phase;ie("stats").hidden=!(t&&(s==="roundStart"||s==="scratching"||s==="roundResult"));const a=t&&(s==="roundStart"||s==="scratching");document.body.classList.toggle("ps1-play",a),document.body.classList.toggle("ps1-hud",t&&(s==="roundStart"||s==="scratching"||s==="roundResult")),document.body.classList.toggle("ps1-scratch",a&&s==="scratching"&&!!dn(E)),document.body.classList.toggle("has-played",a&&E.played.length>0&&E.current===-1),document.body.classList.toggle("ps1-stand",Ht),document.body.classList.toggle("teach-r1",a&&i),document.body.classList.toggle("teach-r1-active",a&&i),document.body.dataset.teachStep=a&&i?String(E.teachStep??0):"",t?(Z2(),X2(),ny(),cm(),Ua()):ie("panel-overlay").hidden=!0,xn(),Ur(),Kl(),cy();const r=a&&!i&&!!((l=Ol(E))!=null&&l.tense),o=a&&Kh(E)!=="none";document.body.classList.toggle("tense-mode",r),e||H==null||H.setCollectorLean(r),H==null||H.setCheatTell(o),!r&&!Na?Ce.setTenseDrop(!1):r&&Ce.setTenseDrop(!0),!Ht&&!e&&(H==null||H.setCounterCamera(a)),ay(),t&&(rn==null||rn.paintAll())}function oh(n=!1){Da=!1,qn=!1,Xn=null,ti=null,ci=!1,di=!1,Es=!1;const e=n||!Z.openingV2Seen;if(E=Fh(void 0,{upgrades:Z.upgrades,forceCheat:Qh(),assignMarked:qa(),lastRollUnlocked:Z.lastRollUnlocked,teaching:e}),tn=!1,Ks=!1,rn==null||rn.clearMasks(),Un(),e&&!n){zt=0,H==null||H.setTitleCamera(!1),cn(),Ye(),jh();return}zt=null;const t=Yl(E);rt(t??rm,!0),E.introSaid=!0,cn(),Ye()}function mm(){const n=dn(E);n&&(n.voided||Sl(n))&&tr(E)&&Fl(E)}function hy(){const n=om();if(!n)return;Da=!1,qn=!1,Xn=null,E=n,mm(),qa()&&Ha(E,!0),Z.lastRollUnlocked&&Dl(E,!0),tn=!1,zt=null,rn==null||rn.clearMasks(),Un();const e=Yl(E);rt(e??"Welcome back.",e!==null),an(),E.phase==="roundStart"&&E.played.length===0&&nh(),Ye()}function lh(){Xl(),window.clearTimeout(eh),Na=!1,Ce.setTenseDrop(!1),window.clearTimeout(il),Oi=null,os(),tn||(mm(),E&&an()),$l(),ti=null,tn=!0,zt=null,H==null||H.setIntroBeat(null),Da=!1,qn=!1,Xn=null,Ht&&(Ht=!1,Pt=null,bi&&(cancelAnimationFrame(bi),bi=0),H==null||H.setStandingMode(!1)),H==null||H.setTitleCamera(!0),gm(),ie("settings-modal").hidden=!0,Ye()}function gm(){const n=om(),e=ie("continue-btn");e.disabled=!n,ie("continue-note").textContent=n?"NIGHT "+n.night+" · WALLET "+dt(n.wallet):"NO SAVED RUN"}function gr(){ie("settings-sfx").textContent="SOUND: "+(is.sound?"ON":"OFF");const n=ie("settings-skip-lessons");n&&(n.hidden=tn||!E.teachingRun);const e=ie("settings-main-menu");e&&(e.hidden=tn);const t=ie("replay-lessons-confirm");t&&(t.hidden=!Es);const i=ie("menu-owned-list");if(i)if(tn)i.hidden=!0,i.innerHTML="";else{const s=ol();i.hidden=!1,i.innerHTML='<div class="mol-head">OWNED TRINKETS &amp; INKS</div>'+(s||'<div class="mol-empty">None yet.</div>')}}function uy(){ie("app").innerHTML=['<div id="gl-host" class="gl-host"></div>','<div id="seated-booth-counter" class="seated-booth-counter" hidden aria-hidden="true"><div class="sbc-ledge"><span class="sbc-tray-slot"></span></div><div class="sbc-top"><div class="sbc-lamp-pool"></div></div><div class="sbc-lip"><div class="sbc-lip-chrome"></div><div class="sbc-lip-wood"></div><div class="sbc-lip-shadow"></div></div><div class="sbc-drawers"><div class="sbc-drawer-row"><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div></div><div class="sbc-drawer-row"><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div></div><div class="sbc-drawer-row"><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div></div></div></div>','<canvas id="ticket-canvas" class="ticket-source" width="8" height="8" aria-hidden="true"></canvas>','<div class="top" id="top" hidden>','<div class="hud-row">','<div class="stats" id="stats">','<div class="stat stat-round"><span class="val cyan" id="stat-night"></span></div>','<div class="stat stat-wallet" id="stat-wallet-box"><span class="val amber" id="stat-wallet"></span></div>','<button class="menu-icon-btn" id="to-menu-btn" type="button" aria-label="Menu" title="Menu">☰</button>',"</div>","</div></div>",'<div class="intercom" id="intercom" hidden><span class="intercom-lamp" aria-hidden="true"></span><span class="intercom-text" id="intercom-text"></span></div>','<div class="stage" id="stage" hidden></div>','<div class="punch-banner" id="punch-banner" hidden></div>','<div class="bottom" id="bottom" hidden>','<div class="paper-pop-card ticket-details-card" id="card-power-tip" hidden></div>','<div class="paper-pop-card call-cheat-confirm" id="call-cheat-confirm" hidden></div>','<div class="hint" id="hint"></div>','<div class="second-look-row" id="second-look-row" hidden></div>','<div class="hand" id="hand"></div>','<div class="action-row"><div class="call-btn-wrap" id="call-btn-wrap"><div class="teach-cheat-note" id="teach-cheat-note" hidden>Wet ink on his number? Call it.</div><button type="button" class="btn warn" id="call-btn">CALL CHEAT</button></div><button type="button" class="btn" id="lock-btn">LOCK IN</button></div>',"</div>",'<div class="panel-overlay" id="panel-overlay" hidden><div class="panel" id="panel"></div></div>','<div class="panel-overlay shutdown-overlay" id="shutdown-overlay" hidden></div>','<div class="ending-overlay" id="ending-overlay" hidden></div>','<div class="title-screen" id="title-screen">','<div><h1 class="title-logo">VOID TICKET</h1><div class="title-sub">3:00 AM · GRAVEYARD SHIFT</div></div>','<div class="title-actions">','<button class="menu-btn primary" id="start-btn" type="button">START GAME</button>','<button class="menu-btn" id="continue-btn" type="button" disabled>CONTINUE GAME<span class="menu-note" id="continue-note">NO SAVED RUN</span></button>','<div class="menu-secondary-row">','<button class="menu-sub-btn" id="settings-btn" type="button">SETTINGS</button>',"</div>","</div></div>",'<div class="intro-overlay" id="intro-overlay" hidden>','<div class="intro-top"><span class="intro-clock" id="intro-clock">3:00 AM</span><button type="button" class="intro-skip-btn" id="intro-skip-btn">SKIP</button></div>','<div class="intro-lower">','<div class="intro-drawer-row" id="intro-drawer-row" hidden>','<div class="intro-house-ticket" id="intro-house-ticket" hidden>','<div class="iht-head"><span>HIS TICKET</span><span>DRAWER</span></div>','<div class="iht-boxes"><div class="iht-box"><span class="iht-lbl">BEAT THIS</span><span class="iht-num beat" id="intro-ticket-beat">$11</span></div><div class="iht-box"><span class="iht-lbl">YOU WIN</span><span class="iht-num win" id="intro-ticket-win">$22</span></div></div>',"</div>",'<div class="intro-debt-badge" id="intro-debt-badge" hidden><span class="idb-lbl">NIGHT 1 DEBT</span><span class="idb-val" id="intro-debt-val">$38</span><span class="idb-sub">3 NIGHTS TO PAY</span></div>',"</div>",'<div class="intro-card" id="intro-card">','<div class="intro-kicker" id="intro-kicker"></div>','<div class="intro-speaker" id="intro-speaker" hidden></div>','<p class="intro-text" id="intro-text"></p>','<div class="intro-foot"><div class="intro-dots" id="intro-dots"></div><span class="intro-cta" id="intro-cta"></span></div>',"</div></div></div>",'<div class="stand-hud" id="stand-hud" hidden>','<div class="stand-drag" id="stand-drag"></div>','<div class="stand-hotspots" id="stand-hotspots"></div>','<div class="stand-top" id="stand-top" hidden><div class="stand-card"><div class="stand-title" id="stand-title"></div><div class="stand-note" id="stand-note"></div><div class="stand-clerk-hint" id="stand-clerk-hint" hidden></div></div></div>','<div class="stand-action" id="stand-action" hidden></div>','<div class="stand-bottom"><button type="button" class="stand-arrow left" id="stand-left-btn" aria-label="Turn Left"><span>‹</span><i class="arrow-dot" aria-hidden="true"></i></button><button type="button" class="stand-btn alt" id="stand-back-btn" hidden>BACK</button><button type="button" class="stand-btn" id="stand-sit-btn">SIT DOWN</button><button type="button" class="stand-arrow right" id="stand-right-btn" aria-label="Turn Right"><span>›</span><i class="arrow-dot" aria-hidden="true"></i></button></div>',"</div>",'<div class="settings-modal" id="settings-modal" hidden><div class="settings-panel" role="dialog" aria-modal="true" aria-label="Menu">','<div class="settings-head"><strong>MENU</strong><button type="button" id="settings-close">CLOSE</button></div>','<div class="menu-owned-list" id="menu-owned-list" hidden></div>','<button class="menu-btn" id="settings-sfx" type="button">SOUND: ON</button>','<button class="menu-btn" id="settings-replay-intro" type="button">REPLAY INTRO</button>','<button class="menu-btn" id="settings-replay-lessons" type="button">REPLAY LESSONS</button>','<div class="replay-confirm" id="replay-lessons-confirm" hidden><p>Start a new teaching run? This replaces your current run. Puzzle progress and stamps are kept.</p><div class="rc-row"><button type="button" class="btn" id="rl-yes">START LESSONS</button><button type="button" class="btn alt" id="rl-no">CANCEL</button></div></div>','<button class="menu-btn" id="settings-skip-lessons" type="button" hidden>SKIP LESSONS</button>','<button class="menu-btn" id="settings-main-menu" type="button" hidden>MAIN MENU</button>',"</div></div>"].join("")}function fy(){const n=Qh(),e=E.wallet,t=O0(E,n);if(t&&!Z.cheatTipSeen&&(Z.cheatTipSeen=!0,$t(Z)),!!t){if(t==="caught")if(Ce.playCounterSlam(),H==null||H.triggerCounterSlam(),document.body.classList.remove("counter-slam"),document.body.offsetWidth,document.body.classList.add("counter-slam"),window.setTimeout(()=>document.body.classList.remove("counter-slam"),420),n)Ce.playRelicSpark(),zn("COUNTER SLAMMED!","Cheat caught! He flinches back from the glass.","gold"),rt("...You caught me. Name your price.",!0);else{Ce.playCashOut();const i=Hr(E),s=Dr+(E.trinkets.includes("bell")?2:0);zn("COUNTER SLAMMED!","Cheat caught! −$"+s+" off his number · +$"+i+" cash.","gold"),rt("...Tch. Fine. −$"+s+" off my number, and here's $"+i+".",!0)}else{Ce.playMockSting(),H==null||H.triggerCollectorMock();const i=Cl(E),s=Math.min(e,i),a=i-s;if(a===0){const r=rp[ap%rp.length](i);ap++,zn("FALSE CALL · −$"+i,"He laughs behind the glass.","red"),rt(r,!0)}else s===0?(zn("FALSE CALL · −$"+a+" OWED","Carried on your tab — deducted from your next cash.","red"),rt("Empty pockets, clerk? That $"+a+" comes out of your next win.",!0)):(zn("FALSE CALL · −$"+s+" (−$"+a+" OWED)","$"+a+" carried on your tab from your next cash.","red"),rt("Short on cash? I'll take the other $"+a+" out of your next win.",!0))}an(),Ye()}}function py(){var c;V2(),Z=Jh(),uy();const n=ie("ticket-canvas");H=new b2(ie("gl-host"),{ticketCanvas:n,ticketSize:()=>({w:8,h:8}),onThunder:()=>{is.sound&&Ce.playThunder()}}),H.setInputLocked(!0),H.setTitleCamera(!0),Un(),Y2(),window.addEventListener("pointerdown",()=>Ce.unlock(),{once:!0}),ie("start-btn").addEventListener("click",()=>{H==null||H.setTitleCamera(!0),oh(!1)}),ie("intro-skip-btn").addEventListener("click",d=>{d.stopPropagation(),ah()}),ie("intro-overlay").addEventListener("click",()=>{rh()}),ie("continue-btn").addEventListener("click",()=>{H==null||H.setTitleCamera(!0),hy()}),ie("settings-btn").addEventListener("click",()=>{Es=!1,gr(),ie("settings-modal").hidden=!1}),ie("settings-close").addEventListener("click",()=>{Es=!1,ie("settings-modal").hidden=!0}),ie("settings-sfx").addEventListener("click",()=>{is.sound=!is.sound,Ce.setMuted(!is.sound),W2(),gr()}),ie("settings-replay-intro").addEventListener("click",()=>{ie("settings-modal").hidden=!0,dy()}),ie("settings-replay-lessons").addEventListener("click",()=>{Es=!0,gr()}),ie("rl-no").addEventListener("click",()=>{Es=!1,gr()}),ie("rl-yes").addEventListener("click",()=>{Es=!1,ie("settings-modal").hidden=!0,oh(!0)}),ie("settings-skip-lessons").addEventListener("click",()=>{E0(E),Z.tutorialDone=!0,Z.openingV2Seen=!0,$t(Z),an(),ie("settings-modal").hidden=!0,rt("Lessons skipped. Full shift starts next round.",!1),Ye()}),ie("settings-main-menu").addEventListener("click",()=>{ie("settings-modal").hidden=!0,an(),lh()}),ie("to-menu-btn").addEventListener("click",()=>{Es=!1,an(),gr(),ie("settings-modal").hidden=!1}),ie("lock-btn").addEventListener("click",()=>{var d,h;if(Xl(),ci=!1,ti=null,di=!1,E.teachingRun&&E.night===1&&E.round===2&&E.teachVoidHit&&!E.teachR2ScratchAnotherSaid&&ia(E).score<=E.roundInfo.target&&E.played.length<er(E)&&E.hand.length>0){E.teachR2ScratchAnotherSaid=!0,rt("Scratch another.",!0),an(),Ye();return}U0(E)&&((d=E.lastRound)!=null&&d.won&&Ce.playCashOut(),E.teachingRun&&E.night===1&&E.round===1&&((h=E.lastRound)!=null&&h.won)?rt("Win two of three and you pay me tonight.",!0):os(),an(),Ye())}),ie("call-btn").addEventListener("click",()=>{Vl(E)&&(ci=!1,ti=null,di=!di,Ye())});const e=()=>{const d=window.visualViewport?window.visualViewport.height:window.innerHeight;document.documentElement.style.setProperty("--app-h",Math.round(d)+"px")};e(),window.addEventListener("resize",()=>{e(),Ye()}),(c=window.visualViewport)==null||c.addEventListener("resize",()=>{e(),Ye()}),lh(),ie("stand-left-btn").addEventListener("click",()=>{!Ht||Pt||(H==null||H.stepStandingWall(-1),xn())}),ie("stand-right-btn").addEventListener("click",()=>{!Ht||Pt||(H==null||H.stepStandingWall(1),xn())});const t=ie("stand-drag");let i=null,s=0,a=0,r=0,o=!1;t.addEventListener("pointerdown",d=>{!Ht||Pt||Xn||(i=d.pointerId,s=d.clientX,a=d.clientY,r=0,o=!1,t.setPointerCapture(d.pointerId))}),t.addEventListener("pointermove",d=>{if(!Ht||Pt||i!==d.pointerId)return;const h=d.clientX-s,u=d.clientY-a;r=Math.max(r,Math.hypot(h,u)),!o&&Math.abs(h)>=38&&Math.abs(h)>Math.abs(u)*1.15&&(o=!0,H==null||H.stepStandingWall(h<0?1:-1),xn())});const l=d=>{if(i===d.pointerId&&(i=null,Ht&&!Pt&&!Xn&&!o&&r<12)){const h=(H==null?void 0:H.pickStandingObject(d.clientX,d.clientY))??null;h&&sh(h)}};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),ie("stand-back-btn").addEventListener("click",()=>{Ht&&(Pt=null,H==null||H.focusStandingObject(null),xn())}),ie("stand-sit-btn").addEventListener("click",()=>td()),window.addEventListener("keydown",d=>{if(Xn&&(d.key==="Escape"||d.key==="Enter"||d.key===" ")){d.preventDefault(),um();return}!Ht||Xn||(!Pt&&d.key==="ArrowLeft"?(d.preventDefault(),H==null||H.stepStandingWall(-1),xn()):!Pt&&d.key==="ArrowRight"?(d.preventDefault(),H==null||H.stepStandingWall(1),xn()):d.key==="Escape"&&(d.preventDefault(),Pt?(Pt=null,H==null||H.focusStandingObject(null),xn()):td()))}),window.__duel={getState:()=>JSON.parse($h(E)),getMeta:()=>JSON.parse(JSON.stringify(Z)),getIntroBeat:()=>zt,skipIntro:()=>ah(),advanceIntro:()=>rh(),setMeta:d=>{Object.assign(Z,d),$t(Z),Un(),Ye()},coverage:d=>(rn==null?void 0:rn.coverageOf(d))??0,set:d=>{Object.assign(E,d),Ye()},clearLine:()=>{os()},getEndingScene:()=>ns,dismissEndingScene:()=>{ns=null,Ml(),Ua()},setLightning:d=>H==null?void 0:H.setLightningOverride(d),standUp:()=>fm(),sitDown:()=>td(),getWall:()=>(H==null?void 0:H.getStandingWall())??"window",setWall:(d,h=!0)=>{H==null||H.setStandingWall(d,h),xn()},stepWall:d=>{const h=H==null?void 0:H.stepStandingWall(d);return xn(),h},setStandingLook:d=>{H==null||H.setStandingLook(d),xn()},focusObject:d=>{const h=(H==null?void 0:H.focusStandingObject(d))??null;return h?sh(h):(Pt=null,xn()),Pt},isStanding:()=>Ht,focusedObject:()=>Pt,hotspots:()=>(H==null?void 0:H.getStandingHotspots())??[],setRoomState:d=>H==null?void 0:H.setRoomState(d),engine:O2,metaApi:G2}}py();
