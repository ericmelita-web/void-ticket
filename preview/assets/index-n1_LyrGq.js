var Fg=Object.defineProperty;var Bg=(n,e,t)=>e in n?Fg(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var X=(n,e,t)=>Bg(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wh="188",Gg=0,Tf=1,Hg=2,zg=0,hl=1,Vg=2,Ir=3,ca=0,Kn=1,un=2,Xa=0,Fr=1,Ef=2,Af=3,Rf=4,Wg=5,za=100,qg=101,Xg=102,Yg=103,Kg=104,$g=200,Zg=201,Jg=202,Qg=203,o0=204,l0=205,jg=206,ev=207,tv=208,nv=209,iv=210,sv=211,av=212,rv=213,ov=214,Dd=0,Nd=1,Od=2,Kr=3,Ud=4,Fd=5,Bd=6,Gd=7,c0=0,lv=1,cv=2,hs=0,d0=1,h0=2,u0=3,f0=4,p0=5,m0=6,g0=7,v0=300,Gs=301,da=302,ul=303,fl=304,os=1e3,Ci=1001,Hd=1002,st=1003,Xc=1004,Cf=1005,An=1006,dv=1007,er=1008,oi=1009,x0=1010,_0=1011,$r=1012,qh=1013,Yi=1014,Ai=1015,Ki=1016,Xh=1017,Yh=1018,tr=1020,S0=35902,y0=35899,b0=1021,M0=1022,qi=1023,ms=1026,rs=1027,w0=1028,Kh=1029,ha=1030,$h=1031,Zh=1033,pl=33776,ml=33777,gl=33778,vl=33779,zd=35840,Vd=35841,Wd=35842,qd=35843,Xd=36196,Yd=37492,Kd=37496,$d=37488,Zd=37489,Cl=37490,Jd=37491,Qd=37808,jd=37809,eh=37810,th=37811,nh=37812,ih=37813,sh=37814,ah=37815,rh=37816,oh=37817,lh=37818,ch=37819,dh=37820,hh=37821,uh=36492,fh=36494,ph=36495,mh=36283,gh=36284,kl=36285,vh=36286,hv=3200,xh=0,uv=1,Os="",Je="srgb",Ll="srgb-linear",Pl="linear",Ut="srgb",Yc=7680,fv=519,pv=512,mv=513,gv=514,T0=515,vv=516,xv=517,E0=518,A0=519,_v=35044,kf="300 es",ki=2e3,Zr=2001;function Sv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yv(){const n=Jr("canvas");return n.style.display="block",n}const Lf={};function Pf(...n){const e="THREE."+n.shift();console.log(e,...n)}function R0(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=R0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=R0(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ls(...n){const e=n.join(" ");e in Lf||(Lf[e]=!0,Qe(...n))}function bv(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Mv={[Dd]:Dd,[Od]:Bd,[Ud]:Ud,[Kr]:Fd,[Nd]:Nd,[Bd]:Od,[Gd]:Gd,[Fd]:Kr};class pa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=Math.PI/180,Il=180/Math.PI;function so(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function wv(n,e){return(n%e+e)%e}function $c(n,e,t){return(1-t)*n+t*e}function _h(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ev(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Du=class Du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;let Fe=Du;class cr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],u=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(h!==x||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),E=Math.sin(S);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E,l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+x*o}else{l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+x*o;const S=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=S,c*=S,d*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-o*f,e[t+2]=c*g+d*f+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(a/2),u=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Nu=class Nu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),d=2*(o*t-a*s),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*d,this.y=i+l*d+o*c-a*h,this.z=s+l*h+a*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;let R=Nu;const Zc=new R,If=new cr,Ou=class Ou{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],S=s[1],E=s[4],_=s[7],A=s[2],b=s[5],v=s[8];return a[0]=r*x+o*S+l*A,a[3]=r*p+o*E+l*b,a[6]=r*m+o*_+l*v,a[1]=c*x+d*S+h*A,a[4]=c*p+d*E+h*b,a[7]=c*m+d*_+h*v,a[2]=u*x+f*S+g*A,a[5]=u*p+f*E+g*b,a[8]=u*m+f*_+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*r*d-t*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*r-o*c,u=o*l-d*a,f=c*a-r*l,g=t*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(s*c-d*i)*x,e[2]=(o*i-s*r)*x,e[3]=u*x,e[4]=(d*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;let at=Ou;const Jc=new at,Df=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Av(){const n={enabled:!0,workingColorSpace:Ll,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ut&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ut&&(s.r=Ya(s.r),s.g=Ya(s.g),s.b=Ya(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Pl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ll]:{primaries:e,whitePoint:i,transfer:Pl,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:Df,fromXYZ:Nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}const wt=Av();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ya(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Aa;class Rv{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Aa===void 0&&(Aa=Jr("canvas")),Aa.width=e.width,Aa.height=e.height;const s=Aa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Aa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Jr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=us(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(us(t[i]/255)*255):t[i]=us(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cv=0;class Qh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Qc(s[r].image)):a.push(Qc(s[r]))}else a=Qc(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rv.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let kv=0;const jc=new R;class Ln extends pa{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,i=Ci,s=Ci,a=An,r=er,o=qi,l=oi,c=Ln.DEFAULT_ANISOTROPY,d=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=so(),this.name="",this.source=new Qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Hd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Hd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=v0;Ln.DEFAULT_ANISOTROPY=1;const Uu=class Uu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=vt(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,_=(f+1)/2,A=(m+1)/2,b=(d+u)/4,v=(h+x)/4,T=(g+p)/4;return E>_&&E>A?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=b/i,a=v/i):_>A?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=b/s,a=T/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=v/a,s=T/a),this.set(i,s,a,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(u-d)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;let Jt=Uu;class Lv extends pa{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Ln({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Lv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class C0 extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=st,this.minFilter=st,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pv extends Ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=st,this.minFilter=st,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $l=class $l{constructor(e,t,i,s,a,r,o,l,c,d,h,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,d,h,u,f,g,x,p)}set(e,t,i,s,a,r,o,l,c,d,h,u,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ra.setFromMatrixColumn(e,0).length(),a=1/Ra.setFromMatrixColumn(e,1).length(),r=1/Ra.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=r*d,f=r*h,g=o*d,x=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,x=c*h;t[0]=u+x*o,t[4]=g*o-f,t[8]=r*c,t[1]=r*h,t[5]=r*d,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,x=c*h;t[0]=u-x*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*d,t[9]=x-u*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*d,f=r*h,g=o*d,x=o*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-u*h,t[8]=g*h+f,t[1]=h,t[5]=r*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-x*h}else if(e.order==="XZY"){const u=r*l,f=r*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+x,t[5]=r*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iv,e,Dv)}lookAt(e,t,i){const s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Ts.crossVectors(i,ii),Ts.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Ts.crossVectors(i,ii)),Ts.normalize(),No.crossVectors(ii,Ts),s[0]=Ts.x,s[4]=No.x,s[8]=ii.x,s[1]=Ts.y,s[5]=No.y,s[9]=ii.y,s[2]=Ts.z,s[6]=No.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],S=i[3],E=i[7],_=i[11],A=i[15],b=s[0],v=s[4],T=s[8],L=s[12],C=s[1],U=s[5],N=s[9],P=s[13],W=s[2],K=s[6],te=s[10],V=s[14],re=s[3],G=s[7],ie=s[11],se=s[15];return a[0]=r*b+o*C+l*W+c*re,a[4]=r*v+o*U+l*K+c*G,a[8]=r*T+o*N+l*te+c*ie,a[12]=r*L+o*P+l*V+c*se,a[1]=d*b+h*C+u*W+f*re,a[5]=d*v+h*U+u*K+f*G,a[9]=d*T+h*N+u*te+f*ie,a[13]=d*L+h*P+u*V+f*se,a[2]=g*b+x*C+p*W+m*re,a[6]=g*v+x*U+p*K+m*G,a[10]=g*T+x*N+p*te+m*ie,a[14]=g*L+x*P+p*V+m*se,a[3]=S*b+E*C+_*W+A*re,a[7]=S*v+E*U+_*K+A*G,a[11]=S*T+E*N+_*te+A*ie,a[15]=S*L+E*P+_*V+A*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],S=l*f-c*u,E=o*f-c*h,_=o*u-l*h,A=r*f-c*d,b=r*u-l*d,v=r*h-o*d;return t*(x*S-p*E+m*_)-i*(g*S-p*A+m*b)+s*(g*E-x*A+m*v)-a*(g*_-x*b+p*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(r*d-o*c)-i*(a*d-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],S=t*o-i*r,E=t*l-s*r,_=t*c-a*r,A=i*l-s*o,b=i*c-a*o,v=s*c-a*l,T=d*x-h*g,L=d*p-u*g,C=d*m-f*g,U=h*p-u*x,N=h*m-f*x,P=u*m-f*p,W=S*P-E*N+_*U+A*C-b*L+v*T;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/W;return e[0]=(o*P-l*N+c*U)*K,e[1]=(s*N-i*P-a*U)*K,e[2]=(x*v-p*b+m*A)*K,e[3]=(u*b-h*v-f*A)*K,e[4]=(l*C-r*P-c*L)*K,e[5]=(t*P-s*C+a*L)*K,e[6]=(p*_-g*v-m*E)*K,e[7]=(d*v-u*_+f*E)*K,e[8]=(r*N-o*C+c*T)*K,e[9]=(i*C-t*N-a*T)*K,e[10]=(g*b-x*_+m*S)*K,e[11]=(h*_-d*b-f*S)*K,e[12]=(o*L-r*U-l*T)*K,e[13]=(t*U-i*L+s*T)*K,e[14]=(x*E-g*A-p*S)*K,e[15]=(d*A-h*E+u*S)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,d=r+r,h=o+o,u=a*c,f=a*d,g=a*h,x=r*d,p=r*h,m=o*h,S=l*c,E=l*d,_=l*h,A=i.x,b=i.y,v=i.z;return s[0]=(1-(x+m))*A,s[1]=(f+_)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+m))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(g+E)*v,s[9]=(p-S)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Ra.set(s[0],s[1],s[2]).length();const o=Ra.set(s[4],s[5],s[6]).length(),l=Ra.set(s[8],s[9],s[10]).length();a<0&&(r=-r),bi.copy(this);const c=1/r,d=1/o,h=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=d,bi.elements[5]*=d,bi.elements[6]*=d,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=ki,l=!1){const c=this.elements,d=2*a/(t-e),h=2*a/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===ki)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Zr)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ki,l=!1){const c=this.elements,d=2/(t-e),h=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===ki)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Zr)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$l.prototype.isMatrix4=!0;let Yt=$l;const Ra=new R,bi=new Yt,Iv=new R(0,0,0),Dv=new R(1,1,1),Ts=new R,No=new R,ii=new R,Of=new Yt,Uf=new cr;class Hs{constructor(e=0,t=0,i=0,s=Hs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hs.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nv=0;const Ff=new R,Ca=new cr,ji=new Yt,Oo=new R,Tr=new R,Ov=new R,Uv=new cr,Bf=new R(1,0,0),Gf=new R(0,1,0),Hf=new R(0,0,1),zf={type:"added"},Fv={type:"removed"},ka={type:"childadded",child:null},ed={type:"childremoved",child:null};let td=!0,nd=!0;class $n extends pa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const e=new R,t=new Hs,i=new cr,s=new R(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new at}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.multiply(Ca),this}rotateOnWorldAxis(e,t){return Ca.setFromAxisAngle(e,t),this.quaternion.premultiply(Ca),this}rotateX(e){return this.rotateOnAxis(Bf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Ff.copy(e).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Tr,Oo,this.up):ji.lookAt(Oo,Tr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Ca.setFromRotationMatrix(ji),this.quaternion.premultiply(Ca.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),ka.child=e,this.dispatchEvent(ka),ka.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fv),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),ka.child=e,this.dispatchEvent(ka),ka.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Uv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),h=r(e.shapes),u=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}}$n.DEFAULT_UP=new R(0,1,0);class lt extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class id{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function sd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class xt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=wt.workingColorSpace){if(e=wv(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=sd(r,a,e+1/3),this.g=sd(r,a,e),this.b=sd(r,a,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Je){function i(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){const i=k0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return wt.workingToColorSpace(On.copy(this),e),Math.round(vt(On.r*255,0,255))*65536+Math.round(vt(On.g*255,0,255))*256+Math.round(vt(On.b*255,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(On.copy(this),t);const i=On.r,s=On.g,a=On.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Je){wt.workingToColorSpace(On.copy(this),e);const t=On.r,i=On.g,s=On.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Zs),Mi.s===0&&(Mi.h=Zs.h),Zs.s===0&&(Zs.h=Mi.h);const i=$c(Mi.h,Zs.h,t),s=$c(Mi.s,Zs.s,t),a=$c(Mi.l,Zs.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new xt;xt.NAMES=k0;class eu{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=t,this.far=i}clone(){return new eu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Vf extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hs,this.environmentIntensity=1,this.environmentRotation=new Hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wi=new R,es=new R,ad=new R,ts=new R,La=new R,Pa=new R,Wf=new R,rd=new R,od=new R,ld=new R,cd=new Jt,dd=new Jt,hd=new Jt;class Us{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){wi.subVectors(s,t),es.subVectors(i,t),ad.subVectors(e,t);const r=wi.dot(wi),o=wi.dot(es),l=wi.dot(ad),c=es.dot(es),d=es.dot(ad),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,g=(r*d-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ts.x),l.addScaledVector(r,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return cd.setScalar(0),dd.setScalar(0),hd.setScalar(0),cd.fromBufferAttribute(e,t),dd.fromBufferAttribute(e,i),hd.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(cd,a.x),r.addScaledVector(dd,a.y),r.addScaledVector(hd,a.z),r}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),es.subVectors(e,t),wi.cross(es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),wi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Us.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Us.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Us.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Us.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Us.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;La.subVectors(s,i),Pa.subVectors(a,i),rd.subVectors(e,i);const l=La.dot(rd),c=Pa.dot(rd);if(l<=0&&c<=0)return t.copy(i);od.subVectors(e,s);const d=La.dot(od),h=Pa.dot(od);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),t.copy(i).addScaledVector(La,r);ld.subVectors(e,a);const f=La.dot(ld),g=Pa.dot(ld);if(g>=0&&f<=g)return t.copy(a);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Pa,o);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Wf.subVectors(a,s),o=(h-d)/(h-d+(f-g)),t.copy(s).addScaledVector(Wf,o);const m=1/(p+x+u);return r=x*m,o=u*m,t.copy(i).addScaledVector(La,r).addScaledVector(Pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ao{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Ti):Ti.fromBufferAttribute(a,r),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Fo.subVectors(this.max,Er),Ia.subVectors(e.a,Er),Da.subVectors(e.b,Er),Na.subVectors(e.c,Er),!ud(Gv,Ia,Da,Na,Fo)))return!1;Es.subVectors(Da,Ia),As.subVectors(Na,Da),Js.subVectors(Ia,Na);let t=[0,-Es.z,Es.y,0,-As.z,As.y,0,-Js.z,Js.y,Es.z,0,-Es.x,As.z,0,-As.x,Js.z,0,-Js.x,-Es.y,Es.x,0,-As.y,As.x,0,-Js.y,Js.x,0];return ud(t,Ia,Da,Na,Fo)?(Bo.crossVectors(Es,As),t=[Bo.x,Bo.y,Bo.z],ud(t,Ia,Da,Na,Fo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ns=[new R,new R,new R,new R,new R,new R,new R,new R],Ti=new R,Uo=new ao,Ia=new R,Da=new R,Na=new R,Es=new R,As=new R,Js=new R,Er=new R,Fo=new R,Bo=new R,Qs=new R,Gv=[1,0,0,0,1,0,0,0,1];function ud(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Qs.fromArray(n,a);const o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),d=i.dot(Qs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const fn=new R,Go=new Fe;let Hv=0;class fs extends pa{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_v,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tv(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ev(e,this.array)}}class L0 extends fs{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class P0 extends fs{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class _t extends fs{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zv=new ao,Ar=new R,fd=new R;class Zl{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zv.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);const t=Ar.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(fd)),this.expandByPoint(Ar.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vv=0;const hi=new Yt,pd=new $n,Oa=new R,si=new ao,Rr=new ao,Gi=new R,Ho=new R,zo=new R;class pn extends pa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sv(e)?P0:L0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new at().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return pd.lookAt(e),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];si.setFromBufferAttribute(a),this.morphTargetsRelative?(Ho.addVectors(this.boundingBox.min,si.min),zo.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ho),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ho.addVectors(si.min,Rr.min),zo.addVectors(si.max,Rr.max),si.expandByPoint(Ho),si.expandByPoint(zo)):(si.expandByPoint(Rr.min),si.expandByPoint(Rr.max))}si.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Gi.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Gi));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Gi.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(e,c),Gi.add(Oa)),s=Math.max(s,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new fs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new R,l[L]=new R;const d=new R,h=new R,u=new R,f=new Fe,g=new Fe,x=new Fe,p=new R,m=new R;function S(L,C,U){c[L]=c[C]=c[U]=1,d.fromBufferAttribute(i,L),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),f.fromBufferAttribute(a,L),g.fromBufferAttribute(a,C),x.fromBufferAttribute(a,U),h.sub(d),u.sub(d),g.sub(f),x.sub(f);const N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(N),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(N),o[L].add(p),o[C].add(p),o[U].add(p),l[L].add(m),l[C].add(m),l[U].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,C=E.length;L<C;++L){const U=E[L],N=U.start,P=U.count;for(let W=N,K=Math.min(e.count,N+P);W<K;W+=3)S(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const _=new R,A=new R,b=new R,v=new R;function T(L){b.fromBufferAttribute(s,L),v.copy(b);const C=o[L];_.copy(C),_.sub(b.multiplyScalar(b.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),A.crossVectors(v,C);const N=A.dot(l[L])<0?-1:1;r.setXYZW(L,_.x,_.y,_.z,N)}for(let L=0,C=i.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fs(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new R,a=new R,r=new R,o=new R,l=new R,c=new R,d=new R,h=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),d.subVectors(r,a),h.subVectors(s,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new fs(u,d,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],h=a[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const md=new R,Wv=new R,qv=new at;class Ps{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=md.subVectors(i,t).cross(Wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(md),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qv.getNormalMatrix(e),s=this.coplanarPoint(md).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xv=0;class dr extends pa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Fr,this.side=ca,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o0,this.blendDst=l0,this.blendEquation=za,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ps().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const is=new R,gd=new R,Vo=new R,Wo=new R;class tu{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gd.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(gd);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Vo),o=Wo.dot(this.direction),l=-Wo.dot(Vo),c=Wo.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*l-o,u=r*o-l,g=a*d,h>=0)if(u>=-g)if(u<=g){const x=1/d;h*=x,u*=x,f=h*(h+r*u+2*o)+u*(r*h+u+2*l)+c}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-l),a),f=-h*h+u*(u+2*l)+c);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gd).addScaledVector(Vo,u),f}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);const i=is.dot(this.direction),s=is.dot(is)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(a=(e.min.y-u.y)*d,r=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,r=(e.min.y-u.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-r.x,u=e.y-r.y,f=e.z-r.z,g=t.x-r.x,x=t.y-r.y,p=t.z-r.z,m=i.x-r.x,S=i.y-r.y,E=i.z-r.z,_=Math.abs(l),A=Math.abs(c),b=Math.abs(d);let v,T,L,C,U,N,P,W,K,te,V,re;if(_>=A&&_>=b?(L=l,N=h,K=g,re=m,l>=0?(v=c,T=d,C=u,U=f,P=x,W=p,te=S,V=E):(v=d,T=c,C=f,U=u,P=p,W=x,te=E,V=S)):A>=b?(L=c,N=u,K=x,re=S,c>=0?(v=d,T=l,C=f,U=h,P=p,W=g,te=E,V=m):(v=l,T=d,C=h,U=f,P=g,W=p,te=m,V=E)):(L=d,N=f,K=p,re=E,d>=0?(v=l,T=c,C=h,U=u,P=g,W=x,te=m,V=S):(v=c,T=l,C=u,U=h,P=x,W=g,te=S,V=m)),L===0)return null;const G=v/L,ie=T/L,se=1/L,Ee=C-G*N,Ie=U-ie*N,Q=P-G*K,ge=W-ie*K,be=te-G*re,ze=V-ie*re,Me=be*ge-ze*Q,$e=Ee*ze-Ie*be,Wt=Q*Ie-ge*Ee;if(s){if(Me<0||$e<0||Wt<0)return null}else if((Me<0||$e<0||Wt<0)&&(Me>0||$e>0||Wt>0))return null;const Ue=Me+$e+Wt;if(Ue===0)return null;const mt=se*(Me*N+$e*K+Wt*re);return(Ue>0?mt<0:mt>0)?null:this.at(mt/Ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.combine=c0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qf=new Yt,js=new tu,qo=new Zl,Xf=new R,Xo=new R,Yo=new R,Ko=new R,Yf=new R,Kf=new R,$f=new R,$o=new Fe,Zo=new Fe,Jo=new Fe,vd=new Jt,Qo=new Jt,Zf=new R,jo=new R;class O extends $n{constructor(e=new pn,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){Qo.setScalar(0);for(let c=0,d=r.length;c<d;c++){const h=l[c];h!==0&&(vd.fromBufferAttribute(r[c],t),o?Qo.addScaledVector(vd,h):Qo.addScaledVector(vd.sub(i),h))}i.add(Qo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(a),js.copy(e.ray).recast(e.near),!(qo.containsPoint(js.origin)===!1&&(js.intersectSphere(qo,Xf)===null||js.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(qf.copy(a).invert(),js.copy(e.ray).applyMatrix4(qf),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,A=E;_<A;_+=3){const b=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);s=el(this,m,e,i,c,d,h,b,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);s=el(this,r,e,i,c,d,h,S,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=r[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,A=E;_<A;_+=3){const b=_,v=_+1,T=_+2;s=el(this,m,e,i,c,d,h,b,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const S=p,E=p+1,_=p+2;s=el(this,r,e,i,c,d,h,S,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Yv(n,e,t,i,s,a,r,o){let l;if(e.side===Kn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ca,o),l===null)return null;jo.copy(o),jo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:n}}function el(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,Xo),n.getVertexAttribute("position",l,Yo),n.getVertexAttribute("position",c,Ko);const d=Yv(n,e,t,i,Xo,Yo,Ko,Zf);if(d){const h=new R;Us.getBarycoord(Zf,Xo,Yo,Ko,h),s&&(n.getVertexAttribute("uv",o,$o),n.getVertexAttribute("uv",l,Zo),n.getVertexAttribute("uv",c,Jo),d.uv=new Fe().addScaledVector($o,h.x).addScaledVector(Zo,h.y).addScaledVector(Jo,h.z)),a&&(n.getVertexAttribute("uv1",o,$o),n.getVertexAttribute("uv1",l,Zo),n.getVertexAttribute("uv1",c,Jo),d.uv1=new Fe().addScaledVector($o,h.x).addScaledVector(Zo,h.y).addScaledVector(Jo,h.z)),r&&(n.getVertexAttribute("normal",o,Yf),n.getVertexAttribute("normal",l,Kf),n.getVertexAttribute("normal",c,$f),d.normal=new R().addScaledVector(Yf,h.x).addScaledVector(Kf,h.y).addScaledVector($f,h.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};Us.getNormal(Xo,Yo,Ko,u.normal),d.face=u,d.barycoord=h}return d}class Kv extends Ln{constructor(e=null,t=1,i=1,s,a,r,o,l,c=st,d=st,h,u){super(null,r,o,l,c,d,s,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ea=new Zl,$v=new Fe(.5,.5),tl=new R;class Qr{constructor(e=new Ps,t=new Ps,i=new Ps,s=new Ps,a=new Ps,r=new Ps){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],d=a[4],h=a[5],u=a[6],f=a[7],g=a[8],x=a[9],p=a[10],m=a[11],S=a[12],E=a[13],_=a[14],A=a[15];if(s[0].setComponents(c-r,f-d,m-g,A-S).normalize(),s[1].setComponents(c+r,f+d,m+g,A+S).normalize(),s[2].setComponents(c+o,f+h,m+x,A+E).normalize(),s[3].setComponents(c-o,f-h,m-x,A-E).normalize(),i)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,A-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,A-_).normalize(),t===ki)s[5].setComponents(c+l,f+u,m+p,A+_).normalize();else if(t===Zr)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(e){ea.center.set(0,0,0);const t=$v.distanceTo(e.center);return ea.radius=.7071067811865476+t,ea.applyMatrix4(e.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Jf=new Yt;class nu{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Jf.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qr),i[s].setFromProjectionMatrix(Jf,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new nu().copy(this)}}class I0 extends dr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dl=new R,Nl=new R,Qf=new Yt,Cr=new tu,nl=new Zl,xd=new R,jf=new R;class Zv extends $n{constructor(e=new pn,t=new I0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Dl.fromBufferAttribute(t,s-1),Nl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Nl);e.setAttribute("lineDistance",new _t(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=a,e.ray.intersectsSphere(nl)===!1)return;Qf.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Qf);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=d.getX(x),S=d.getX(x+1),E=il(this,e,Cr,l,m,S,x);E&&t.push(E)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=il(this,e,Cr,l,x,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=f,p=g-1;x<p;x+=c){const m=il(this,e,Cr,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=il(this,e,Cr,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function il(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(Dl.fromBufferAttribute(o,s),Nl.fromBufferAttribute(o,a),t.distanceSqToSegment(Dl,Nl,xd,jf)>i)return;xd.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(xd);if(!(c<e.near||c>e.far))return{distance:c,point:jf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const ep=new R,tp=new R;class Jv extends Zv{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)ep.fromBufferAttribute(t,s),tp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ep.distanceTo(tp);e.setAttribute("lineDistance",new _t(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class D0 extends Ln{constructor(e=[],t=Gs,i,s,a,r,o,l,c,d){super(e,t,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mt extends Ln{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends Ln{constructor(e,t,i=Yi,s,a,r,o=st,l=st,c,d=ms,h=1){if(d!==ms&&d!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class N0 extends nr{constructor(e,t=Yi,i=Gs,s,a,r=st,o=st,l,c=ms){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class O0 extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class je extends pn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(h,2));function g(x,p,m,S,E,_,A,b,v,T,L){const C=_/v,U=A/T,N=_/2,P=A/2,W=b/2,K=v+1,te=T+1;let V=0,re=0;const G=new R;for(let ie=0;ie<te;ie++){const se=ie*U-P;for(let Ee=0;Ee<K;Ee++){const Ie=Ee*C-N;G[x]=Ie*S,G[p]=se*E,G[m]=W,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=b>0?1:-1,d.push(G.x,G.y,G.z),h.push(Ee/v),h.push(1-ie/T),V+=1}}for(let ie=0;ie<T;ie++)for(let se=0;se<v;se++){const Ee=u+se+K*ie,Ie=u+se+K*(ie+1),Q=u+(se+1)+K*(ie+1),ge=u+(se+1)+K*ie;l.push(Ee,Ie,ge),l.push(Ie,Q,ge),re+=6}o.addGroup(f,re,L),f+=re,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ai extends pn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new R,d=new Fe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[u]/e+1)/2,d.y=(r[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class De extends pn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],h=[],u=[],f=[];let g=0;const x=[],p=i/2;let m=0;S(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function S(){const _=new R,A=new R;let b=0;const v=(t-e)/i;for(let T=0;T<=a;T++){const L=[],C=T/a,U=C*(t-e)+e;for(let N=0;N<=s;N++){const P=N/s,W=P*l+o,K=Math.sin(W),te=Math.cos(W);A.x=U*K,A.y=-C*i+p,A.z=U*te,h.push(A.x,A.y,A.z),_.set(K,v,te).normalize(),u.push(_.x,_.y,_.z),f.push(P,1-C),L.push(g++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<a;L++){const C=x[L][T],U=x[L+1][T],N=x[L+1][T+1],P=x[L][T+1];(e>0||L!==0)&&(d.push(C,U,P),b+=3),(t>0||L!==a-1)&&(d.push(U,N,P),b+=3)}c.addGroup(m,b,0),m+=b}function E(_){const A=g,b=new Fe,v=new R;let T=0;const L=_===!0?e:t,C=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;const U=g;for(let N=0;N<=s;N++){const W=N/s*l+o,K=Math.cos(W),te=Math.sin(W);v.x=L*te,v.y=p*C,v.z=L*K,h.push(v.x,v.y,v.z),u.push(0,C,0),b.x=K*.5+.5,b.y=te*.5*C+.5,f.push(b.x,b.y),g++}for(let N=0;N<s;N++){const P=A+N,W=U+N;_===!0?d.push(W,W+1,P):d.push(W+1,W,P),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class aa extends De{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new aa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class iu extends pn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const E=new R,_=new R,A=new R;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],_),f(t[b+2],A),l(E,_,A,S)}function l(S,E,_,A){const b=A+1,v=[];for(let T=0;T<=b;T++){v[T]=[];const L=S.clone().lerp(_,T/b),C=E.clone().lerp(_,T/b),U=b-T;for(let N=0;N<=U;N++)N===0&&T===b?v[T][N]=L:v[T][N]=L.clone().lerp(C,N/U)}for(let T=0;T<b;T++)for(let L=0;L<2*(b-T)-1;L++){const C=Math.floor(L/2);L%2===0?(u(v[T][C+1]),u(v[T+1][C]),u(v[T][C])):(u(v[T][C+1]),u(v[T+1][C+1]),u(v[T+1][C]))}}function c(S){const E=new R;for(let _=0;_<a.length;_+=3)E.x=a[_+0],E.y=a[_+1],E.z=a[_+2],E.normalize().multiplyScalar(S),a[_+0]=E.x,a[_+1]=E.y,a[_+2]=E.z}function d(){const S=new R;for(let E=0;E<a.length;E+=3){S.x=a[E+0],S.y=a[E+1],S.z=a[E+2];const _=p(S)/2/Math.PI+.5,A=m(S)/Math.PI+.5;r.push(_,1-A)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const E=r[S+0],_=r[S+2],A=r[S+4],b=Math.max(E,_,A),v=Math.min(E,_,A);b>.9&&v<.1&&(E<.2&&(r[S+0]+=1),_<.2&&(r[S+2]+=1),A<.2&&(r[S+4]+=1))}}function u(S){a.push(S.x,S.y,S.z)}function f(S,E){const _=S*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function g(){const S=new R,E=new R,_=new R,A=new R,b=new Fe,v=new Fe,T=new Fe;for(let L=0,C=0;L<a.length;L+=9,C+=6){S.set(a[L+0],a[L+1],a[L+2]),E.set(a[L+3],a[L+4],a[L+5]),_.set(a[L+6],a[L+7],a[L+8]),b.set(r[C+0],r[C+1]),v.set(r[C+2],r[C+3]),T.set(r[C+4],r[C+5]),A.copy(S).add(E).add(_).divideScalar(3);const U=p(A);x(b,C+0,S,U),x(v,C+2,E,U),x(T,C+4,_,U)}}function x(S,E,_,A){A<0&&S.x===1&&(r[E]=S.x-1),_.x===0&&_.z===0&&(r[E]=A/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.vertices,e.indices,e.radius,e.detail)}}class _s{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const d=i[s],u=i[s+1]-d,f=(r-d)/u;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Fe:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,s=[],a=[],r=[],o=new R,l=new Yt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new R)}a[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(vt(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(vt(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class U0 extends _s{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Fe){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qv extends U0{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function su(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,h){let u=(r-a)/c-(o-a)/(c+d)+(o-r)/d,f=(o-r)/d-(l-r)/(d+h)+(l-o)/h;u*=d,f*=d,s(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const np=new R,ip=new R,_d=new su,Sd=new su,yd=new su;class ks extends _s{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(ip.subVectors(s[0],s[1]).add(s[0]),c=ip);const h=s[o%a],u=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(np.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=np),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),_d.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,x,p),Sd.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,x,p),yd.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,x,p)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Sd.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),yd.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(_d.calc(l),Sd.calc(l),yd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sp(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function jv(n,e){const t=1-n;return t*t*e}function e1(n,e){return 2*(1-n)*n*e}function t1(n,e){return n*n*e}function Br(n,e,t,i){return jv(n,e)+e1(n,t)+t1(n,i)}function n1(n,e){const t=1-n;return t*t*t*e}function i1(n,e){const t=1-n;return 3*t*t*n*e}function s1(n,e){return 3*(1-n)*n*n*e}function a1(n,e){return n*n*n*e}function Gr(n,e,t,i,s){return n1(n,e)+i1(n,t)+s1(n,i)+a1(n,s)}class r1 extends _s{constructor(e=new Fe,t=new Fe,i=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Fe){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Gr(e,s.x,a.x,r.x,o.x),Gr(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class o1 extends _s{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Gr(e,s.x,a.x,r.x,o.x),Gr(e,s.y,a.y,r.y,o.y),Gr(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l1 extends _s{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c1 extends _s{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d1 extends _s{constructor(e=new Fe,t=new Fe,i=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Fe){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F0 extends _s{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Br(e,s.x,a.x,r.x),Br(e,s.y,a.y,r.y),Br(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h1 extends _s{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(sp(o,l.x,c.x,d.x,h.x),sp(o,l.y,c.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}}var u1=Object.freeze({__proto__:null,ArcCurve:Qv,CatmullRomCurve3:ks,CubicBezierCurve:r1,CubicBezierCurve3:o1,EllipseCurve:U0,LineCurve:l1,LineCurve3:c1,QuadraticBezierCurve:d1,QuadraticBezierCurve3:F0,SplineCurve:h1});class Ol extends iu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ol(e.radius,e.detail)}}class gt extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const S=m*u-r;for(let E=0;E<c;E++){const _=E*h-a;g.push(_,-S,0),x.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const E=S+c*m,_=S+c*(m+1),A=S+1+c*(m+1),b=S+1+c*m;f.push(E,_,b),f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.widthSegments,e.heightSegments)}}class au extends pn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/s,f=new R,g=new Fe;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){const m=a+p/i*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let x=0;x<s;x++){const p=x*(i+1);for(let m=0;m<i;m++){const S=m+p,E=S,_=S+i+1,A=S+i+2,b=S+1;o.push(E,_,b),o.push(_,A,b)}}this.setIndex(o),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new au(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zt extends pn{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new R,u=new R,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const S=[],E=m/i,_=r+E*o,A=e*Math.cos(_),b=Math.sqrt(e*e-A*A);let v=0;m===0&&r===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const L=T/t,C=s+L*a;h.x=-b*Math.cos(C),h.y=A,h.z=b*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),p.push(L+v,1-E),S.push(c++)}d.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){const E=d[m][S+1],_=d[m][S],A=d[m+1][S],b=d[m+1][S+1];(m!==0||r>0)&&f.push(E,_,b),(m!==i-1||l<Math.PI)&&f.push(_,A,b)}this.setIndex(f),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Un extends pn{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new R,f=new R,g=new R;for(let x=0;x<=i;x++){const p=r+x/i*o;for(let m=0;m<=s;m++){const S=m/s*a;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){const m=(s+1)*x+p-1,S=(s+1)*(x-1)+p-1,E=(s+1)*(x-1)+p,_=(s+1)*x+p;l.push(m,S,_),l.push(S,E,_)}this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Is extends pn{constructor(e=new F0(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:a};const r=e.computeFrenetFrames(t,a);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new R,l=new R,c=new Fe;let d=new R;const h=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function x(){for(let E=0;E<t;E++)p(E);p(a===!1?t:0),S(),m()}function p(E){d=e.getPointAt(E/t,d);const _=r.normals[E],A=r.binormals[E];for(let b=0;b<=s;b++){const v=b/s*Math.PI*2,T=Math.sin(v),L=-Math.cos(v);l.x=L*_.x+T*A.x,l.y=L*_.y+T*A.y,l.z=L*_.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=t;E++)for(let _=1;_<=s;_++){const A=(s+1)*(E-1)+(_-1),b=(s+1)*E+(_-1),v=(s+1)*E+_,T=(s+1)*(E-1)+_;g.push(A,b,T),g.push(b,v,T)}}function S(){for(let E=0;E<=t;E++)for(let _=0;_<=s;_++)c.x=E/t,c.y=_/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Is(new u1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(ap(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ap(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Vn(n){const e={};for(let t=0;t<n.length;t++){const i=ir(n[t]);for(const s in i)e[s]=i[s]}return e}function ap(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function f1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function B0(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const p1={clone:ir,merge:Vn};var m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zs extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=f1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class v1 extends zs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class x1 extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _1 extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const bd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(rp(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!rp(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function rp(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class S1{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const y1=new S1;class ru{constructor(e){this.manager=e!==void 0?e:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ru.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ua=new WeakMap;class b1 extends ru{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=bd.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let h=Ua.get(r);h===void 0&&(h=[],Ua.set(r,h)),h.push({onLoad:t,onError:s})}return r}const o=Jr("img");function l(){d(),t&&t(this);const h=Ua.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Ua.delete(this),a.manager.itemEnd(e)}function c(h){d(),s&&s(h),bd.remove(`image:${e}`);const u=Ua.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}Ua.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bd.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class M1 extends ru{constructor(e){super(e)}load(e,t,i,s){const a=new Ln,r=new b1(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class ou extends $n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class w1 extends ou{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Md=new Yt,op=new R,lp=new R;class G0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Md,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Zr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sl=new R,al=new cr,Hi=new R;class H0 extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(sl,al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,al,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Rs=new R,cp=new Fe,dp=new Fe;class ri extends H0{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,cp,dp),t.subVectors(dp,cp)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class T1 extends G0{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Il*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class hp extends ou{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new T1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class E1 extends G0{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}}class Pt extends ou{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new E1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class z0 extends H0{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fa=-90,Ba=1;class lu extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ri(Fa,Ba,e,t);s.layers=this.layers,this.add(s);const a=new ri(Fa,Ba,e,t);a.layers=this.layers,this.add(a);const r=new ri(Fa,Ba,e,t);r.layers=this.layers,this.add(r);const o=new ri(Fa,Ba,e,t);o.layers=this.layers,this.add(o);const l=new ri(Fa,Ba,e,t);l.layers=this.layers,this.add(l);const c=new ri(Fa,Ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class A1 extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const up=new Yt;class R1{constructor(e,t,i=0,s=1/0){this.ray=new tu(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):At("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(up),this}intersectObject(e,t=!0,i=[]){return Sh(e,this,i,t),i.sort(fp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Sh(e[s],this,i,t);return i.sort(fp),i}}function fp(n,e){return n.distance-e.distance}function Sh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Sh(a[r],e,t,!0)}}class C1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function pp(n,e,t,i){const s=k1(i);switch(t){case b0:return n*e;case w0:return n*e/s.components*s.byteLength;case Kh:return n*e/s.components*s.byteLength;case ha:return n*e*2/s.components*s.byteLength;case $h:return n*e*2/s.components*s.byteLength;case M0:return n*e*3/s.components*s.byteLength;case qi:return n*e*4/s.components*s.byteLength;case Zh:return n*e*4/s.components*s.byteLength;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vd:case qd:return Math.max(n,16)*Math.max(e,8)/4;case zd:case Wd:return Math.max(n,8)*Math.max(e,8)/2;case Xd:case Yd:case $d:case Zd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kd:case Cl:case Jd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uh:case fh:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k1(n){switch(n){case oi:case x0:return{byteLength:1,components:1};case $r:case _0:case Ki:return{byteLength:2,components:1};case Xh:case Yh:return{byteLength:2,components:4};case Yi:case qh:case Ai:return{byteLength:4,components:1};case S0:case y0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wh}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function V0(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function L1(n){const e=new WeakMap;function t(l,c){const d=l.array,h=l.usage,u=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,h),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=n.HALF_FLOAT;else if(d instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){const h=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,h);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){const x=u[f],p=u[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,x=u.length;g<x;g++){const p=u[g];n.bufferSubData(d,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:a,remove:r,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,X1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ANISOTROPY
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
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Cx=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform float backgroundBlurriness;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,B_=`#define DISTANCE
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
}`,G_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,K_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,j_=`#define PHONG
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
}`,eS=`#define PHONG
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
}`,tS=`#define STANDARD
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
}`,nS=`#define STANDARD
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
}`,iS=`#define TOON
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
}`,sS=`#define TOON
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
}`,aS=`uniform float size;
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
}`,rS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,lS=`uniform vec3 color;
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
}`,cS=`uniform float rotation;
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
}`,dS=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:P1,alphahash_pars_fragment:I1,alphamap_fragment:D1,alphamap_pars_fragment:N1,alphatest_fragment:O1,alphatest_pars_fragment:U1,aomap_fragment:F1,aomap_pars_fragment:B1,batching_pars_vertex:G1,batching_vertex:H1,begin_vertex:z1,beginnormal_vertex:V1,bsdfs:W1,iridescence_fragment:q1,bumpmap_pars_fragment:X1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:Z1,color_fragment:J1,color_pars_fragment:Q1,color_pars_vertex:j1,color_vertex:ex,common:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:ax,emissivemap_pars_fragment:rx,colorspace_fragment:ox,colorspace_pars_fragment:lx,envmap_fragment:cx,envmap_common_pars_fragment:dx,envmap_pars_fragment:hx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:fx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:vx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:_x,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:yx,lights_pars_begin:bx,lights_toon_fragment:wx,lights_toon_pars_fragment:Tx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Ax,lights_physical_fragment:Rx,lights_physical_pars_fragment:Cx,lights_fragment_begin:kx,lights_fragment_maps:Lx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Nx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Ux,map_fragment:Fx,map_pars_fragment:Bx,map_particle_fragment:Gx,map_particle_pars_fragment:Hx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Wx,morphcolor_vertex:qx,morphnormal_vertex:Xx,morphtarget_pars_vertex:Yx,morphtarget_vertex:Kx,normal_fragment_begin:$x,normal_fragment_maps:Zx,normal_pars_fragment:Jx,normal_pars_vertex:Qx,normal_vertex:jx,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:a_,packing:r_,premultiplied_alpha_fragment:o_,project_vertex:l_,dithering_fragment:c_,dithering_pars_fragment:d_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:f_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:v_,skinning_pars_vertex:x_,skinning_vertex:__,skinnormal_vertex:S_,specularmap_fragment:y_,specularmap_pars_fragment:b_,tonemapping_fragment:M_,tonemapping_pars_fragment:w_,transmission_fragment:T_,transmission_pars_fragment:E_,uv_pars_fragment:A_,uv_pars_vertex:R_,uv_vertex:C_,worldpos_vertex:k_,background_vert:L_,background_frag:P_,backgroundCube_vert:I_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:O_,depth_vert:U_,depth_frag:F_,distance_vert:B_,distance_frag:G_,equirect_vert:H_,equirect_frag:z_,linedashed_vert:V_,linedashed_frag:W_,meshbasic_vert:q_,meshbasic_frag:X_,meshlambert_vert:Y_,meshlambert_frag:K_,meshmatcap_vert:$_,meshmatcap_frag:Z_,meshnormal_vert:J_,meshnormal_frag:Q_,meshphong_vert:j_,meshphong_frag:eS,meshphysical_vert:tS,meshphysical_frag:nS,meshtoon_vert:iS,meshtoon_frag:sS,points_vert:aS,points_frag:rS,shadow_vert:oS,shadow_frag:lS,sprite_vert:cS,sprite_frag:dS};class cu extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new D0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),a=new zs({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kn,blending:Xa});a.uniforms.tEquirect.value=t;const r=new O(s,a),o=t.minFilter;return t.minFilter===er&&(t.minFilter=An),new lu(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class W0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lu(1,10,null),this._boxMesh=new O(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gs||e.mapping===da?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ul(n,e,t){return new cu(n,{minFilter:er,generateMipmaps:e,type:Ki,colorSpace:Ll,depthBuffer:t})}function hr(n,e,t){return new zs({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Kn,blending:Xa,depthTest:!1,depthWrite:!1})}function mp(n){return hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(n){return hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const hS=256,vp=256,uS=512;class fS{constructor(e){this._cubeMapGenerator=new W0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(_h(6/a),16),hS),o=Math.min(2*r,vp),l=2/o,c=2/r,d=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Ul(r,!1,!1),i.texture.minFilter=An);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pS());const u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Gs||e.mapping===da?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(_h(s),vp),uS);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function pS(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ce={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Vi={basic:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Vn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Vn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new xt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Vn([Ce.points,Ce.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Vn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Vn([Ce.common,Ce.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Vn([Ce.sprite,Ce.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Vn([Ce.common,Ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Vn([Ce.lights,Ce.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Vi.physical={uniforms:Vn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const rl={r:0,b:0,g:0},mS=new Yt,q0=new at;q0.set(-1,0,0,0,1,0,0,0,1);function gS(n,e,t,i,s,a){const r=new xt(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null,f=new WeakMap,g=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const v=b.mapping;(v===Gs||v===da||v===ul||v===fl)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=e.get(b)}return b}function p(A){const b=A.background;let v=f.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(A,v));const T=A.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==T){const L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new fS(n)),v.renderTarget=g.fromTexture(b,T,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function m(A){let b=!1;const v=x(A);v===null?E(r,o):v&&v.isColor&&(E(v,1),b=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,b){const v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new O(new je(1,1,1),new zs({name:"BackgroundCubeMaterial",uniforms:ir(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mS.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(q0),c.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ut,(d!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new O(new gt(2,2),new zs({name:"BackgroundMaterial",uniforms:ir(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ca,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,b){A.getRGB(rl,B0(n)),t.buffers.color.setClear(rl.r,rl.g,rl.b,b,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),o=b,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(r,o)},render:m,addToRenderList:S,dispose:_}}function vS(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let a=s,r=!1;function o(U,N,P,W,K){let te=!1;const V=h(U,W,P,N);a!==V&&(a=V,c(a.object)),te=f(U,W,P,K),te&&g(U,W,P,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(te||r)&&(r=!1,_(U,N,P,W),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function h(U,N,P,W){const K=W.wireframe===!0;let te=i[N.id];te===void 0&&(te={},i[N.id]=te);const V=U.isInstancedMesh===!0?U.id:0;let re=te[V];re===void 0&&(re={},te[V]=re);let G=re[P.id];G===void 0&&(G={},re[P.id]=G);let ie=G[K];return ie===void 0&&(ie=u(l()),G[K]=ie),ie}function u(U){const N=[],P=[],W=[];for(let K=0;K<t;K++)N[K]=0,P[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:W,object:U,attributes:{},index:null}}function f(U,N,P,W){const K=a.attributes,te=N.attributes;let V=0;const re=P.getAttributes();for(const G in re)if(re[G].location>=0){const se=K[G];let Ee=te[G];if(Ee===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),se===void 0||se.attribute!==Ee||Ee&&se.data!==Ee.data)return!0;V++}return a.attributesNum!==V||a.index!==W}function g(U,N,P,W){const K={},te=N.attributes;let V=0;const re=P.getAttributes();for(const G in re)if(re[G].location>=0){let se=te[G];se===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));const Ee={};Ee.attribute=se,se&&se.data&&(Ee.data=se.data),K[G]=Ee,V++}a.attributes=K,a.attributesNum=V,a.index=W}function x(){const U=a.newAttributes;for(let N=0,P=U.length;N<P;N++)U[N]=0}function p(U){m(U,0)}function m(U,N){const P=a.newAttributes,W=a.enabledAttributes,K=a.attributeDivisors;P[U]=1,W[U]===0&&(n.enableVertexAttribArray(U),W[U]=1),K[U]!==N&&(n.vertexAttribDivisor(U,N),K[U]=N)}function S(){const U=a.newAttributes,N=a.enabledAttributes;for(let P=0,W=N.length;P<W;P++)N[P]!==U[P]&&(n.disableVertexAttribArray(P),N[P]=0)}function E(U,N,P,W,K,te,V){V===!0?n.vertexAttribIPointer(U,N,P,K,te):n.vertexAttribPointer(U,N,P,W,K,te)}function _(U,N,P,W){x();const K=W.attributes,te=P.getAttributes(),V=N.defaultAttributeValues;for(const re in te){const G=te[re];if(G.location>=0){let ie=K[re];if(ie===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),ie!==void 0){const se=ie.normalized,Ee=ie.itemSize,Ie=e.get(ie);if(Ie===void 0)continue;const Q=Ie.buffer,ge=Ie.type,be=Ie.bytesPerElement,ze=ge===n.INT||ge===n.UNSIGNED_INT||ie.gpuType===qh;if(ie.isInterleavedBufferAttribute){const Me=ie.data,$e=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Wt=ie.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ue=0;Ue<G.locationSize;Ue++)m(G.location+Ue,Me.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)p(G.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Ue=0;Ue<G.locationSize;Ue++)E(G.location+Ue,Ee/G.locationSize,ge,se,$e*be,(Wt+Ee/G.locationSize*Ue)*be,ze)}else{if(ie.isInstancedBufferAttribute){for(let Me=0;Me<G.locationSize;Me++)m(G.location+Me,ie.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<G.locationSize;Me++)p(G.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Me=0;Me<G.locationSize;Me++)E(G.location+Me,Ee/G.locationSize,ge,se,Ee*be,Ee/G.locationSize*Me*be,ze)}}else if(V!==void 0){const se=V[re];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(G.location,se);break;case 3:n.vertexAttrib3fv(G.location,se);break;case 4:n.vertexAttrib4fv(G.location,se);break;default:n.vertexAttrib1fv(G.location,se)}}}}S()}function A(){L();for(const U in i){const N=i[U];for(const P in N){const W=N[P];for(const K in W){const te=W[K];for(const V in te)d(te[V].object),delete te[V];delete W[K]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;const N=i[U.id];for(const P in N){const W=N[P];for(const K in W){const te=W[K];for(const V in te)d(te[V].object),delete te[V];delete W[K]}}delete i[U.id]}function v(U){for(const N in i){const P=i[N];for(const W in P){const K=P[W];if(K[U.id]===void 0)continue;const te=K[U.id];for(const V in te)d(te[V].object),delete te[V];delete K[U.id]}}}function T(U){for(const N in i){const P=i[N],W=U.isInstancedMesh===!0?U.id:0,K=P[W];if(K!==void 0){for(const te in K){const V=K[te];for(const re in V)d(V[re].object),delete V[re];delete K[te]}delete P[W],Object.keys(P).length===0&&delete i[N]}}}function L(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function xS(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function _S(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==qi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const T=v===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==oi&&v!==Ai&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Qe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:_,maxSamples:A,samples:b}}function SS(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new Ps,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||a&&!p)a?d(null):c();else{const S=a?0:i,E=S*4;let _=m.clippingState||null;l.value=_,_=d(g,u,E,f);for(let A=0;A!==E;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==x;++E,_+=4)r.copy(h[E]).applyMatrix4(S,o),r.normal.toArray(p,_),p[_+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const xp=256,yS=3,bS=20,X0=256,Y0=16,MS=3,wS=new R,TS=new xt;class Fl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new W0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=wS}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(TS));const p=new lu(i,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xp,_h(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===da?this._setSize(e.image.length===0?xp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ul(e,!1,!1),i=Math.log2(e)-yS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ES(),this._integrationMaterial=AS());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Y0);for(let r=0;r<=i;r++){const o=Fl.lodToRoughness(r,i);if(r>i-MS)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(X0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=RS());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function ES(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${X0}u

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
	`)}function AS(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Y0}},`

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
	`)}function RS(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bS}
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
	`)}function CS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===ul||f===fl)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new cu(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===ul||f===fl,x=f===Gs||f===da;if(g||x){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Fl(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const S=u.image;return g&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Fl(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,f){return f===ul?u.mapping=Gs:f===fl&&(u.mapping=da),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function kS(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ls("WebGLRenderer: "+i+" extension not supported."),s}}}function LS(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);const x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function d(g){const x=g.attributes;for(const p in x)e.update(x[p],n.ARRAY_BUFFER)}function h(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const S=x!==null?x.count:p.count-1,E=p.count>=65535?P0:L0,_=new E(Math.ceil(S/3)*6,1),A=_.array;if(x!==null){const v=x.array;m=x.version;for(let T=0,L=0;T<S;T+=3){const C=v[T+0],U=v[T+1],N=v[T+2];A[L++]=C,A[L++]=U,A[L++]=U,A[L++]=N,A[L++]=N,A[L++]=C}}else{m=p.version;for(let v=0,T=0;v<S;v+=3){const L=v+0,C=v+1,U=v+2;A[T++]=L,A[T++]=C,A[T++]=C,A[T++]=U,A[T++]=U,A[T++]=L}}_.version=m;const b=a.get(g);b&&e.remove(b),a.set(g,_)}function u(g){const x=a.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return a.get(g)}function f(){for(const g in s){const x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function PS(n,e,t){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,u){n.drawElements(i,u,a,h*r),t.update(u,i,1)}function c(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,a,h*r,f),t.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function IS(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:At("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function DS(n,e,t){const i=new WeakMap,s=new Jt;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let A=o.attributes.position.count*_,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const v=new Float32Array(A*b*4*h),T=new C0(v,A,b,h);T.type=Ai,T.needsUpdate=!0;const L=_*4;for(let U=0;U<h;U++){const N=m[U],P=S[U],W=E[U],K=A*b*4*U;for(let te=0;te<N.count;te++){const V=te*L;g===!0&&(s.fromBufferAttribute(N,te),v[K+V+0]=s.x,v[K+V+1]=s.y,v[K+V+2]=s.z,v[K+V+3]=0),x===!0&&(s.fromBufferAttribute(P,te),v[K+V+4]=s.x,v[K+V+5]=s.y,v[K+V+6]=s.z,v[K+V+7]=0),p===!0&&(s.fromBufferAttribute(W,te),v[K+V+8]=s.x,v[K+V+9]=s.y,v[K+V+10]=s.z,v[K+V+11]=W.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new Fe(A,b)},i.set(o,u),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function NS(n,e,t,i,s){let a=new WeakMap;function r(c){const d=s.render.frame,h=c.geometry,u=e.get(c,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:o}}const OS={[d0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[u0]:"CINEON_TONE_MAPPING",[f0]:"ACES_FILMIC_TONE_MAPPING",[m0]:"AGX_TONE_MAPPING",[g0]:"NEUTRAL_TONE_MAPPING",[p0]:"CUSTOM_TONE_MAPPING"};function US(n,e,t,i,s,a){const r=new Pi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new pn;d.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new _t([0,2,0,0,2,0],2));const h=new v1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new O(d,h),f=new z0(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,S=null,E=[],_=!1,A=performance.now();this.setSize=function(b,v){r.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let T=0;T<E.length;T++){const L=E[T];L.setSize&&L.setSize(b,v)}},this.setEffects=function(b){E=b,_=E.length>0&&E[0].isRenderPass===!0;const v=r.width,T=r.height;E.length>0&&o===null&&(o=new Pi(v,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(v,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&E.some(C=>C.needsDepthTexture===!0);L!==(r.depthTexture!==null)&&(L===!0&&c===null&&(c=new nr(v,T),a===!0&&(c.format=rs,c.type=tr)),r.dispose(),r.depthTexture=L?c:null,r.resolveDepthBuffer=L,r.storeMultisampledDepthBuffer=L);for(let C=0;C<E.length;C++){const U=E[C];U.setSize&&U.setSize(v,T),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===hs&&E.length===0)return!1;if(S=v,v!==null){const T=v.width,L=v.height;(r.width!==T||r.height!==L)&&this.setSize(T,L)}return _===!1&&b.setRenderTarget(r),m=b.toneMapping,b.toneMapping=hs,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=m,p=!0;const v=performance.now(),T=(v-A)/1e3;A=v;let L=r,C=o;for(let U=0;U<E.length;U++){const N=E[U];N.enabled!==!1&&(N.render(b,C,L,T),N.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,h.defines={},wt.getTransfer(g)===Ut&&(h.defines.SRGB_TRANSFER="");const U=OS[x];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(S),b.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const K0=new Ln,$0=new nr(1,1),Z0=new N0(1),J0=new C0,Q0=new Pv,j0=new D0,_p=[],Sp=[],yp=new Float32Array(16),bp=new Float32Array(9),Mp=new Float32Array(4);function ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=_p[s];if(a===void 0&&(a=new Float32Array(s),_p[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jl(n,e){let t=Sp[e];t===void 0&&(t=new Int32Array(e),Sp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FS(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function BS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function GS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function HS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function zS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),yn(t,i)}}function VS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),yn(t,i)}}function WS(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(Sn(t,i))return;yp.set(i),n.uniformMatrix4fv(this.addr,!1,yp),yn(t,i)}}function qS(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function XS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function YS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function KS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function $S(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function JS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function QS(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function Ql(n){return n.version===0&&(n.compareFunction=A0,n.needsUpdate=!0),n}function jS(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Ql($0):a=K0,t.setTexture2D(e||a,s)}function e2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Q0,s)}function t2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ql(Z0):a=j0,t.setTextureCube(e||a,s)}function n2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||J0,s)}function i2(n){switch(n){case 5126:return FS;case 35664:return BS;case 35665:return GS;case 35666:return HS;case 35674:return zS;case 35675:return VS;case 35676:return WS;case 5124:case 35670:return qS;case 35667:case 35671:return XS;case 35668:case 35672:return YS;case 35669:case 35673:return KS;case 5125:return $S;case 36294:return ZS;case 36295:return JS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return t2;case 36289:case 36303:case 36311:case 36292:return n2}}function s2(n,e){n.uniform1fv(this.addr,e)}function a2(n,e){const t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function r2(n,e){const t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function o2(n,e){const t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function l2(n,e){const t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function c2(n,e){const t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function d2(n,e){const t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function h2(n,e){n.uniform1iv(this.addr,e)}function u2(n,e){n.uniform2iv(this.addr,e)}function f2(n,e){n.uniform3iv(this.addr,e)}function p2(n,e){n.uniform4iv(this.addr,e)}function m2(n,e){n.uniform1uiv(this.addr,e)}function g2(n,e){n.uniform2uiv(this.addr,e)}function v2(n,e){n.uniform3uiv(this.addr,e)}function x2(n,e){n.uniform4uiv(this.addr,e)}function _2(n,e,t){const i=this.cache,s=e.length,a=Jl(t,s);Sn(i,a)||(n.uniform1iv(this.addr,a),yn(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Ql($0):r=K0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function S2(n,e,t){const i=this.cache,s=e.length,a=Jl(t,s);Sn(i,a)||(n.uniform1iv(this.addr,a),yn(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Q0,a[r])}function y2(n,e,t){const i=this.cache,s=e.length,a=Jl(t,s);Sn(i,a)||(n.uniform1iv(this.addr,a),yn(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ql(Z0):r=j0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function b2(n,e,t){const i=this.cache,s=e.length,a=Jl(t,s);Sn(i,a)||(n.uniform1iv(this.addr,a),yn(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||J0,a[r])}function M2(n){switch(n){case 5126:return s2;case 35664:return a2;case 35665:return r2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return d2;case 5124:case 35670:return h2;case 35667:case 35671:return u2;case 35668:case 35672:return f2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return b2}}class w2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=i2(t.type)}}class T2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M2(t.type)}}class E2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const wd=/(\w+)(\])?(\[|\.)?/g;function wp(n,e){n.seq.push(e),n.map[e.id]=e}function A2(n,e,t){const i=n.name,s=i.length;for(wd.lastIndex=0;;){const a=wd.exec(i),r=wd.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){wp(t,c===void 0?new w2(o,n,e):new T2(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new E2(o),wp(t,h)),t=h}}}class xl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);A2(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Tp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const R2=37297;let C2=0;function k2(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Ep=new at;function L2(n){wt._getMatrix(Ep,wt.workingColorSpace,n);const e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case Pl:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ap(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+k2(n.getShaderSource(e),o)}else return a}function P2(n,e){const t=L2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const I2={[d0]:"Linear",[h0]:"Reinhard",[u0]:"Cineon",[f0]:"ACESFilmic",[m0]:"AgX",[g0]:"Neutral",[p0]:"Custom"};function D2(n,e){const t=I2[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ol=new R;function N2(){wt.getLuminanceCoefficients(ol);const n=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function U2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function F2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function Dr(n){return n!==""}function Rp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(n){return n.replace(B2,G2)}function G2(n,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(n){return n.replace(H2,z2)}function z2(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Lp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const V2={[hl]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function W2(n){return V2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q2={[da]:"ENVMAP_MODE_REFRACTION"};function X2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":q2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Y2={[c0]:"ENVMAP_BLENDING_MULTIPLY",[lv]:"ENVMAP_BLENDING_MIX",[cv]:"ENVMAP_BLENDING_ADD"};function K2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y2[n.combine]||"ENVMAP_BLENDING_NONE"}function $2(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=W2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=X2(t),h=K2(t),u=O2(t),f=U2(a),g=s.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(x=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?dt.tonemapping_pars_fragment:"",t.toneMapping!==hs?D2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,P2("linearToOutputTexel",t.outputColorSpace),N2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),r=yh(r),r=Rp(r,t),r=Cp(r,t),o=yh(o),o=Rp(o,t),o=Cp(o,t),r=kp(r),o=kp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+x+r,E=m+p+o,_=Tp(s,s.VERTEX_SHADER,S),A=Tp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(n.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(A)||"",W=U.trim(),K=N.trim(),te=P.trim();let V=!0,re=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,A);else{const G=Ap(s,_,"vertex"),ie=Ap(s,A,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+G+`
`+ie)}else W!==""?Qe("WebGLProgram: Program Info Log:",W):(K===""||te==="")&&(re=!1);re&&(C.diagnostics={runnable:V,programLog:W,vertexShader:{log:K,prefix:x},fragmentShader:{log:te,prefix:p}})}s.deleteShader(_),s.deleteShader(A),v=new xl(s,g),T=F2(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,R2)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=A,this}let Z2=0;class J2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Q2(e),t.set(e,i)),i}}class Q2{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}}function j2(n){return n===ha||n===Cl||n===kl}function ey(n,e,t,i,s,a){const r=new jh,o=new J2,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,L,C,U,N){const P=C.fog,W=U.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||K,te),re=u[v.type];let G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=ie!==void 0?ie.length:0;let Ee=0;W.morphAttributes.position!==void 0&&(Ee=1),W.morphAttributes.normal!==void 0&&(Ee=2),W.morphAttributes.color!==void 0&&(Ee=3);let Ie,Q,ge,be;if(re){const we=Vi[re];Ie=we.vertexShader,Q=we.fragmentShader}else{Ie=v.vertexShader,Q=v.fragmentShader;const we=o.getVertexShaderStage(v),nt=o.getFragmentShaderStage(v);o.update(v,we,nt),ge=we.id,be=nt.id}const ze=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),$e=U.isInstancedMesh===!0,Wt=U.isBatchedMesh===!0,Ue=!!v.map,mt=!!v.matcap,yt=!!V,Ge=yt&&V.isPMREMTexture===!0,Ht=!!v.aoMap,Ve=!!v.lightMap,sn=!!v.bumpMap&&v.wireframe===!1,Rt=!!v.normalMap,cn=!!v.displacementMap,jt=!!v.emissiveMap,qt=!!v.metalnessMap,bn=!!v.roughnessMap,Rn=v.anisotropy>0,F=v.clearcoat>0,Cn=v.diffuseRoughness>0,Nt=v.dispersion>0,Ct=v.retroreflectivity>0,fe=v.iridescence>0,en=v.sheen>0,Xe=v.transmission>0,Ye=Rn&&!!v.anisotropyMap,k=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,oe=Cn&&!!v.diffuseRoughnessMap,ne=fe&&!!v.iridescenceMap,pe=fe&&!!v.iridescenceThicknessMap,ve=en&&!!v.sheenColorMap,j=en&&!!v.sheenRoughnessMap,ee=!!v.specularMap,me=!!v.specularColorMap,Pe=!!v.specularIntensityMap,I=Xe&&!!v.transmissionMap,J=Xe&&!!v.thicknessMap,le=!!v.gradientMap,he=!!v.alphaMap,ye=v.alphaTest>0,_e=!!v.alphaHash,qe=!!v.extensions;let ce=hs;v.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ce=n.toneMapping);const et=Ge?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ne={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:Q,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Wt,batchingColor:Wt&&U._colorsTexture!==null,instancing:$e,instancingColor:$e&&U.instanceColor!==null,instancingMorph:$e&&U.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:mt,envMap:yt,envMapMode:yt&&V.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?et.length-1:null,envMapSize:Ge?et[0].width:null,aoMap:Ht,lightMap:Ve,bumpMap:sn,normalMap:Rt,displacementMap:cn,emissiveMap:jt,normalMapObjectSpace:Rt&&v.normalMapType===uv,normalMapTangentSpace:Rt&&v.normalMapType===xh,packedNormalMap:Rt&&v.normalMapType===xh&&j2(v.normalMap.format),metalnessMap:qt,roughnessMap:bn,anisotropy:Rn,anisotropyMap:Ye,clearcoat:F,clearcoatMap:k,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:Cn,diffuseRoughnessMap:oe,dispersion:Nt,retroreflection:Ct,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:en,sheenColorMap:ve,sheenRoughnessMap:j,specularMap:ee,specularColorMap:me,specularIntensityMap:Pe,transmission:Xe,transmissionMap:I,thicknessMap:J,gradientMap:le,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:ye,alphaHash:_e,combine:v.combine,mapUv:Ue&&f(v.map.channel),aoMapUv:Ht&&f(v.aoMap.channel),lightMapUv:Ve&&f(v.lightMap.channel),bumpMapUv:sn&&f(v.bumpMap.channel),normalMapUv:Rt&&f(v.normalMap.channel),displacementMapUv:cn&&f(v.displacementMap.channel),emissiveMapUv:jt&&f(v.emissiveMap.channel),metalnessMapUv:qt&&f(v.metalnessMap.channel),roughnessMapUv:bn&&f(v.roughnessMap.channel),anisotropyMapUv:Ye&&f(v.anisotropyMap.channel),clearcoatMapUv:k&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:Pe&&f(v.specularIntensityMap.channel),transmissionMapUv:I&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Rt||Rn),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Ue||he),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&Rt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(we=>we.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&wt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:jt&&v.emissiveMap.isVideoTexture===!0&&wt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===un,flipSided:v.side===Kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function x(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(T,v),m(T,v)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function S(v){const T=u[v.type];let L;if(T){const C=Vi[T];L=p1.clone(C.uniforms)}else L=v.uniforms;return L}function E(v,T){let L=d.get(T);return L!==void 0?++L.usedTimes:(L=new $2(n,T,v,s),c.push(L),d.set(T,L)),L}function _(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:E,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:b}}function ty(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function ny(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ip(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,m){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:f,material:g,materialVariant:r(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[e]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=g,S.materialVariant=r(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=p,S.group=m),e++,S}function l(u,f,g,x,p,m,S){S.reversedDepth===!0&&(p=-p);const E=o(u,f,g,x,p,m);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,x,p,m){const S=o(u,f,g,x,p,m);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function d(u,f){t.length>1&&t.sort(u||ny),i.length>1&&i.sort(f||Pp),s.length>1&&s.sort(f||Pp)}function h(){for(let u=e,f=n.length;u<f;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:h,sort:d}}function iy(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Ip,n.set(i,[r])):s>=a.length?(r=new Ip,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function sy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new xt};break;case"SpotLight":t={position:new R,direction:new R,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function ay(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ry=0;function oy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ly(n){const e=new sy,t=ay(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,a=new Yt,r=new Yt;function o(c){let d=0,h=0,u=0,f=0,g=0,x=0,p=0,m=0,S=0,E=0,_=0,A=0,b=0,v=0,T=0,L=0;c.sort(oy);for(let U=0,N=c.length;U<N;U++){const P=c[U],W=P.color,K=P.intensity,te=P.distance;let V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ha?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=W.r*K,h+=W.g*K,u+=W.b*K;else if(P.isSunLight){const re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,ie=t.get(P);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=ie,i.sunShadowMap[g]=V;const se=G.getViewportCount();for(let Ee=0;Ee<se;Ee++)i.sunShadowMatrix[x+Ee]=G.getMatrix(Ee),i.sunShadowCascade[x+Ee]=G._cascadeData[Ee];x+=se,g++}i.sun[f]=re,f++}else if(P.isDirectionalLight){const re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,ie=t.get(P);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,A++}i.directional[p]=re,p++}else if(P.isSpotLight){const re=e.get(P);re.position.setFromMatrixPosition(P.matrixWorld),re.color.copy(W).multiplyScalar(K),re.distance=te,re.coneCos=Math.cos(P.angle),re.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),re.decay=P.decay,i.spot[S]=re;const G=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[S]=G.matrix,P.castShadow){const ie=t.get(P);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=V,v++}S++}else if(P.isRectAreaLight){const re=e.get(P);re.color.copy(W).multiplyScalar(K),re.halfWidth.set(P.width*.5,0,0),re.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=re,E++}else if(P.isPointLight){const re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),re.distance=P.distance,re.decay=P.decay,P.castShadow){const G=P.shadow,ie=t.get(P);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,ie.shadowCameraNear=G.camera.near,ie.shadowCameraFar=G.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=re,m++}else if(P.isHemisphereLight){const re=e.get(P);re.skyColor.copy(P.color).multiplyScalar(K),re.groundColor.copy(P.groundColor).multiplyScalar(K),i.hemi[_]=re,_++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==S||C.rectAreaLength!==E||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=p,i.spot.length=S,i.rectArea.length=E,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=S,C.rectAreaLength=E,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=T,i.version=ry++)}function l(c,d){let h=0,u=0,f=0,g=0,x=0,p=0;const m=d.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){const _=c[S];if(_.isSunLight){const A=i.sun[h];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(_.isSpotLight){const A=i.spot[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const A=i.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){const A=i.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Dp(n){const e=new ly(n),t=[],i=[],s=[];function a(h){d.camera=h,t.length=0,i.length=0,s.length=0}function r(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function cy(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Dp(n),e.set(s,[o])):a>=r.length?(o=new Dp(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`,uy=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],fy=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Np=new Yt,kr=new R,Td=new R;function py(n,e,t){let i=new Qr;const s=new Fe,a=new Fe,r=new Jt,o=new x1,l=new _1,c={},d=t.maxTextureSize,h={[ca]:Kn,[Kn]:ca,[un]:un},u=new zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:dy,fragmentShader:hy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new pn;g.setAttribute("position",new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new O(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let m=this.type;this.render=function(b,v,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Vg&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hl);const L=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Xa),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const P=m!==this.type;P&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(K=>K.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,K=b.length;W<K;W++){const te=b[W],V=te.shadow;if(V===void 0){Qe("WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const re=V.getFrameExtents();s.multiply(re),a.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/re.x),s.x=a.x*re.x,V.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/re.y),s.y=a.y*re.y,V.mapSize.y=a.y));const G=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ir){if(te.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Pi(s.x,s.y,{format:ha,type:Ki,minFilter:An,magFilter:An,generateMipmaps:!1}),V.map.texture.name=te.name+".shadowMap",V.map.depthTexture=new nr(s.x,s.y,Ai),V.map.depthTexture.name=te.name+".shadowMapDepth",V.map.depthTexture.format=ms,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=st,V.map.depthTexture.magFilter=st}else te.isPointLight?(V.map=new cu(s.x),V.map.depthTexture=new N0(s.x,Yi)):(V.map=new Pi(s.x,s.y),V.map.depthTexture=new nr(s.x,s.y,Yi)),V.map.depthTexture.name=te.name+".shadowMap",V.map.depthTexture.format=ms,this.type===hl?(V.map.depthTexture.compareFunction=G?E0:T0,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=st,V.map.depthTexture.magFilter=st);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const ie=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();te.isPointLight!==!0&&V.updateMatrices(te,T);const se=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Ee=0;Ee<ie;Ee++){const Ie=V.getCamera(Ee);if(te.isPointLight){const Q=V.camera,ge=V.matrix,be=te.distance||Q.far;be!==Q.far&&(Q.far=be,Q.updateProjectionMatrix()),kr.setFromMatrixPosition(te.matrixWorld),Q.position.copy(kr),Td.copy(Q.position),Td.add(uy[Ee]),Q.up.copy(fy[Ee]),Q.lookAt(Td),Q.updateMatrixWorld(),ge.makeTranslation(-kr.x,-kr.y,-kr.z),Np.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Np,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(V.map),n.clear());const Q=V.getViewport(Ee);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),N.viewport(r)}i=V.getFrustum(Ee),_(v,T,Ie,te,se,this.type)}V.isPointLightShadow!==!0&&this.type===Ir&&S(V,T),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(L,C,U)};function S(b,v){const T=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Pi(s.x,s.y,{format:ha,type:Ki}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,T,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,T,f,x,null)}function E(b,v,T,L){let C=null;const U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=C.uuid,P=v.uuid;let W=c[N];W===void 0&&(W={},c[N]=W);let K=W[P];K===void 0&&(K=C.clone(),W[P]=K,v.addEventListener("dispose",A)),C=K}if(C.visible=v.visible,C.wireframe=v.wireframe,L===Ir?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const N=n.properties.get(C);N.light=T}return C}function _(b,v,T,L,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Ir)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const W=e.update(b),K=b.material;if(Array.isArray(K)){const te=W.groups;for(let V=0,re=te.length;V<re;V++){const G=te[V],ie=K[G.materialIndex];if(ie&&ie.visible){const se=E(b,ie,L,U);b.onBeforeShadow(n,b,v,T,W,se,G),n.renderBufferDirect(T,null,W,se,b,G),b.onAfterShadow(n,b,v,T,W,se,G)}}}else if(K.visible){const te=E(b,K,L,U);b.onBeforeShadow(n,b,v,T,W,te,null),n.renderBufferDirect(T,null,W,te,b,null),b.onAfterShadow(n,b,v,T,W,te,null)}}const P=b.children;for(let W=0,K=P.length;W<K;W++)_(P[W],v,T,L,C,U)}function A(b){b.target.removeEventListener("dispose",A);for(const T in c){const L=c[T],C=b.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function my(n,e){function t(){let I=!1;const J=new Jt;let le=null;const he=new Jt(0,0,0,0);return{setMask:function(ye){le!==ye&&!I&&(n.colorMask(ye,ye,ye,ye),le=ye)},setLocked:function(ye){I=ye},setClear:function(ye,_e,qe,ce,et){et===!0&&(ye*=ce,_e*=ce,qe*=ce),J.set(ye,_e,qe,ce),he.equals(J)===!1&&(n.clearColor(ye,_e,qe,ce),he.copy(J))},reset:function(){I=!1,le=null,he.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,le=null,he=null,ye=null;return{setReversed:function(_e){if(J!==_e){const qe=e.get("EXT_clip_control");_e?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),J=_e;const ce=ye;ye=null,this.setClear(ce)}},getReversed:function(){return J},setTest:function(_e){_e?Me(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(_e){le!==_e&&!I&&(n.depthMask(_e),le=_e)},setFunc:function(_e){if(J&&(_e=Mv[_e]),he!==_e){switch(_e){case Dd:n.depthFunc(n.NEVER);break;case Nd:n.depthFunc(n.ALWAYS);break;case Od:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case Ud:n.depthFunc(n.EQUAL);break;case Fd:n.depthFunc(n.GEQUAL);break;case Bd:n.depthFunc(n.GREATER);break;case Gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=_e}},setLocked:function(_e){I=_e},setClear:function(_e){ye!==_e&&(ye=_e,J&&(_e=1-_e),n.clearDepth(_e))},reset:function(){I=!1,le=null,he=null,ye=null,J=!1}}}function s(){let I=!1,J=null,le=null,he=null,ye=null,_e=null,qe=null,ce=null,et=null;return{setTest:function(Ne){I||(Ne?Me(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!I&&(n.stencilMask(Ne),J=Ne)},setFunc:function(Ne,we,nt){(le!==Ne||he!==we||ye!==nt)&&(n.stencilFunc(Ne,we,nt),le=Ne,he=we,ye=nt)},setOp:function(Ne,we,nt){(_e!==Ne||qe!==we||ce!==nt)&&(n.stencilOp(Ne,we,nt),_e=Ne,qe=we,ce=nt)},setLocked:function(Ne){I=Ne},setClear:function(Ne){et!==Ne&&(n.clearStencil(Ne),et=Ne)},reset:function(){I=!1,J=null,le=null,he=null,ye=null,_e=null,qe=null,ce=null,et=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,S=null,E=null,_=null,A=null,b=null,v=null,T=new xt(0,0,0),L=0,C=!1,U=null,N=null,P=null,W=null,K=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,re=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=re>=1):G.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=re>=2);let ie=null,se={};const Ee=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Q=new Jt().fromArray(Ee),ge=new Jt().fromArray(Ie);function be(I,J,le,he){const ye=new Uint8Array(4),_e=n.createTexture();n.bindTexture(I,_e),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<le;qe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(J+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return _e}const ze={};ze[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),r.setFunc(Kr),Rt(!1),cn(Tf),Me(n.CULL_FACE),Ve(Xa);function Me(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function $e(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Wt(I,J){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===J&&u[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),u[n.DRAW_FRAMEBUFFER]=J,u[n.READ_FRAMEBUFFER]=J,!0):u[I]===J?!1:(n.bindFramebuffer(I,J),u[I]=J,!0)}function Ue(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function mt(I,J){let le=g,he=!1;if(I){le=f.get(J),le===void 0&&(le=[],f.set(J,le));const ye=I.textures;if(le.length!==ye.length||le[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,qe=ye.length;_e<qe;_e++)le[_e]=n.COLOR_ATTACHMENT0+_e;le.length=ye.length,he=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,he=!0);he&&n.drawBuffers(le)}function yt(I){return x!==I?(n.useProgram(I),x=I,!0):!1}const Ge={[za]:n.FUNC_ADD,[qg]:n.FUNC_SUBTRACT,[Xg]:n.FUNC_REVERSE_SUBTRACT};Ge[Yg]=n.MIN,Ge[Kg]=n.MAX;const Ht={[$g]:n.ZERO,[Zg]:n.ONE,[Jg]:n.SRC_COLOR,[o0]:n.SRC_ALPHA,[iv]:n.SRC_ALPHA_SATURATE,[tv]:n.DST_COLOR,[jg]:n.DST_ALPHA,[Qg]:n.ONE_MINUS_SRC_COLOR,[l0]:n.ONE_MINUS_SRC_ALPHA,[nv]:n.ONE_MINUS_DST_COLOR,[ev]:n.ONE_MINUS_DST_ALPHA,[sv]:n.CONSTANT_COLOR,[av]:n.ONE_MINUS_CONSTANT_COLOR,[rv]:n.CONSTANT_ALPHA,[ov]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(I,J,le,he,ye,_e,qe,ce,et,Ne){if(I===Xa){p===!0&&($e(n.BLEND),p=!1);return}if(p===!1&&(Me(n.BLEND),p=!0),I!==Wg){if(I!==m||Ne!==C){if((S!==za||A!==za)&&(n.blendEquation(n.FUNC_ADD),S=za,A=za),Ne)switch(I){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ef:n.blendFunc(n.ONE,n.ONE);break;case Af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",I);break}else switch(I){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ef:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Af:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",I);break}E=null,_=null,b=null,v=null,T.set(0,0,0),L=0,m=I,C=Ne}return}ye=ye||J,_e=_e||le,qe=qe||he,(J!==S||ye!==A)&&(n.blendEquationSeparate(Ge[J],Ge[ye]),S=J,A=ye),(le!==E||he!==_||_e!==b||qe!==v)&&(n.blendFuncSeparate(Ht[le],Ht[he],Ht[_e],Ht[qe]),E=le,_=he,b=_e,v=qe),(ce.equals(T)===!1||et!==L)&&(n.blendColor(ce.r,ce.g,ce.b,et),T.copy(ce),L=et),m=I,C=!1}function sn(I,J){I.side===un?$e(n.CULL_FACE):Me(n.CULL_FACE);let le=I.side===Kn;J&&(le=!le),Rt(le),I.blending===Fr&&I.transparent===!1?Ve(Xa):Ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);const he=I.stencilWrite;o.setTest(he),he&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),qt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function cn(I){I!==Gg?(Me(n.CULL_FACE),I!==N&&(I===Tf?n.cullFace(n.BACK):I===Hg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),N=I}function jt(I){I!==P&&(V&&n.lineWidth(I),P=I)}function qt(I,J,le){I?(Me(n.POLYGON_OFFSET_FILL),(W!==J||K!==le)&&(W=J,K=le,r.getReversed()&&(J=-J,le=-le),n.polygonOffset(J,le))):$e(n.POLYGON_OFFSET_FILL)}function bn(I){I?Me(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function Rn(I){I===void 0&&(I=n.TEXTURE0+te-1),ie!==I&&(n.activeTexture(I),ie=I)}function F(I,J,le){le===void 0&&(ie===null?le=n.TEXTURE0+te-1:le=ie);let he=se[le];he===void 0&&(he={type:void 0,texture:void 0},se[le]=he),(he.type!==I||he.texture!==J)&&(ie!==le&&(n.activeTexture(le),ie=le),n.bindTexture(I,J||ze[I]),he.type=I,he.texture=J)}function Cn(){const I=se[ie];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Nt(){try{n.compressedTexImage2D(...arguments)}catch(I){At("WebGLState:",I)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(I){At("WebGLState:",I)}}function fe(){try{n.texSubImage2D(...arguments)}catch(I){At("WebGLState:",I)}}function en(){try{n.texSubImage3D(...arguments)}catch(I){At("WebGLState:",I)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){At("WebGLState:",I)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(I){At("WebGLState:",I)}}function k(){try{n.texStorage2D(...arguments)}catch(I){At("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){At("WebGLState:",I)}}function z(){try{n.texImage2D(...arguments)}catch(I){At("WebGLState:",I)}}function oe(){try{n.texImage3D(...arguments)}catch(I){At("WebGLState:",I)}}function ne(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function pe(I,J){h[I]!==J&&(n.pixelStorei(I,J),h[I]=J)}function ve(I){Q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function j(I){ge.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ge.copy(I))}function ee(I,J){let le=c.get(J);le===void 0&&(le=new WeakMap,c.set(J,le));let he=le.get(I);he===void 0&&(he=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,he,he),le.set(I,he))}function me(I,J,le){const ye=c.get(J).get(I);l[ye]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,le),l[ye]=le)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},ie=null,se={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,S=null,E=null,_=null,A=null,b=null,v=null,T=new xt(0,0,0),L=0,C=!1,U=null,N=null,P=null,W=null,K=null,Q.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Me,disable:$e,bindFramebuffer:Wt,getBoundFramebuffer:Ue,drawBuffers:mt,useProgram:yt,setBlending:Ve,setMaterial:sn,setFlipSided:Rt,setCullFace:cn,setLineWidth:jt,setPolygonOffset:qt,setScissorTest:bn,activeTexture:Rn,bindTexture:F,unbindTexture:Cn,compressedTexImage2D:Nt,compressedTexImage3D:Ct,texImage2D:z,texImage3D:oe,pixelStorei:pe,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:me,texStorage2D:k,texStorage3D:M,texSubImage2D:fe,texSubImage3D:en,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ye,scissor:ve,viewport:j,reset:Pe}}function gy(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,d=new WeakMap,h=new Set;let u;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(k=>g.delete(k));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,M){return p?new OffscreenCanvas(k,M):Jr("canvas")}function S(k,M,z){let oe=1;const ne=Ye(k);if((ne.width>z||ne.height>z)&&(oe=z/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const pe=Math.floor(oe*ne.width),ve=Math.floor(oe*ne.height);u===void 0&&(u=m(pe,ve));const j=M?m(pe,ve):u;return j.width=pe,j.height=ve,j.getContext("2d").drawImage(k,0,0,pe,ve),Qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+ve+")."),j}else return"data"in k&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),k;return k}function E(k){return k.type===Ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function _(k){n.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(k,M,z,oe,ne,pe=!1){if(k!==null){if(n[k]!==void 0)return n[k];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.R16_EXT),z===n.SHORT&&ve&&(j=ve.R16_SNORM_EXT)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),M===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.RG16_EXT),z===n.SHORT&&ve&&(j=ve.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),M===n.RGB&&(z===n.UNSIGNED_SHORT&&ve&&(j=ve.RGB16_EXT),z===n.SHORT&&ve&&(j=ve.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),M===n.RGBA){const ee=pe?Pl:wt.getTransfer(ne);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=ee===Ut?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ve&&(j=ve.RGBA16_EXT),z===n.SHORT&&ve&&(j=ve.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(k,M){let z;return k?M===null||M===Yi||M===tr?z=n.DEPTH24_STENCIL8:M===Ai?z=n.DEPTH32F_STENCIL8:M===$r&&(z=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Yi||M===tr?z=n.DEPTH_COMPONENT24:M===Ai?z=n.DEPTH_COMPONENT32F:M===$r&&(z=n.DEPTH_COMPONENT16),z}function T(k,M){return E(k)===!0||k.isFramebufferTexture&&k.minFilter!==st&&k.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?M.mipmaps.length:1}function L(k){const M=new WeakRef(k);i.get(k).__ref=M,g.add(M),x.register(k,M,M)}function C(k){const M=i.get(k).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function U(k){P(k.target)}function N(k){W(k.target)}function P(k){k.removeEventListener("dispose",U),C(k),te(k),k.isVideoTexture&&d.delete(k),k.isHTMLTexture&&h.delete(k)}function W(k){k.removeEventListener("dispose",N),C(k),re(k)}function K(){for(const k of g){const M=k.deref();M!==void 0&&(M.isRenderTarget===!0?W(M):P(M))}g.clear(),h.clear()}function te(k){const M=i.get(k);if(M.__webglInit===void 0)return;const z=k.source,oe=f.get(z);if(oe){const ne=oe[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&V(k),Object.keys(oe).length===0&&f.delete(z)}i.remove(k)}function V(k){const M=i.get(k);n.deleteTexture(M.__webglTexture);const z=k.source,oe=f.get(z);delete oe[M.__cacheKey],r.memory.textures--}function re(k){const M=i.get(k);M.__depthDisposeCallback&&M.__depthDisposeCallback();const z=k.depthTexture;if(z&&z.renderTarget===k&&P(z),k.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let pe=0;pe<M.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(M.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)n.deleteFramebuffer(M.__webglFramebuffer[ne]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const oe=k.textures;for(let ne=0,pe=oe.length;ne<pe;ne++){const ve=i.get(oe[ne]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(oe[ne])}i.remove(k)}let G=0;function ie(){G=0}function se(){return G}function Ee(k){G=k}function Ie(){const k=G;return k>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,k}function Q(k){const M=[];return M.push(k.wrapS),M.push(k.wrapT),M.push(k.wrapR||0),M.push(k.magFilter),M.push(k.minFilter),M.push(k.anisotropy),M.push(k.internalFormat),M.push(k.format),M.push(k.type),M.push(k.generateMipmaps),M.push(k.mipmapsAutoUpdate),M.push(k.premultiplyAlpha),M.push(k.flipY),M.push(k.unpackAlignment),M.push(k.colorSpace),M.join()}function ge(k,M){const z=i.get(k);if(k.isVideoTexture&&en(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&z.__version!==k.version){const oe=k.image;if(oe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,k,M);return}}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function be(k,M){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){Ve(z,k,M);return}else k.isExternalTexture&&(z.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function ze(k,M){const z=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&z.__version!==k.version){Ve(z,k,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function Me(k,M){const z=i.get(k);if(k.version>0&&z.__version!==k.version){sn(z,k,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}const $e={[os]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Hd]:n.MIRRORED_REPEAT},Wt={[st]:n.NEAREST,[Xc]:n.NEAREST_MIPMAP_NEAREST,[Cf]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[dv]:n.LINEAR_MIPMAP_NEAREST,[er]:n.LINEAR_MIPMAP_LINEAR},Ue={[pv]:n.NEVER,[A0]:n.ALWAYS,[mv]:n.LESS,[T0]:n.LEQUAL,[gv]:n.EQUAL,[E0]:n.GEQUAL,[vv]:n.GREATER,[xv]:n.NOTEQUAL};function mt(k,M){let z=M.magFilter,oe=M.minFilter;if(M.type===Ai&&M.format!==ms&&M.format!==rs&&e.has("OES_texture_float_linear")===!1&&((z!==st||oe!==st&&oe!==Xc)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=st,oe=oe!==st&&oe!==An&&M.mipmaps.length>0?Xc:st),n.texParameteri(k,n.TEXTURE_WRAP_S,$e[M.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,$e[M.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,$e[M.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Wt[z]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Wt[oe]),M.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===st||M.minFilter!==Cf&&M.minFilter!==er||M.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function yt(k,M){let z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,M.addEventListener("dispose",U),L(M));const oe=M.source;let ne=f.get(oe);ne===void 0&&(ne={},f.set(oe,ne));const pe=Q(M);if(pe!==k.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ne[pe].usedTimes++;const ve=ne[k.__cacheKey];ve!==void 0&&(ne[k.__cacheKey].usedTimes--,ve.usedTimes===0&&V(M)),k.__cacheKey=pe,k.__webglTexture=ne[pe].texture}return z}function Ge(k,M,z){return Math.floor(Math.floor(k/z)/M)}function Ht(k,M,z,oe){const pe=k.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,z,oe,M.data);else{pe.sort((Pe,I)=>Pe.start-I.start);let ve=0;for(let Pe=1;Pe<pe.length;Pe++){const I=pe[ve],J=pe[Pe],le=I.start+I.count,he=Ge(J.start,M.width,4),ye=Ge(I.start,M.width,4);J.start<=le+1&&he===ye&&Ge(J.start+J.count-1,M.width,4)===he?I.count=Math.max(I.count,J.start+J.count-I.start):(++ve,pe[ve]=J)}pe.length=ve+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,I=pe.length;Pe<I;Pe++){const J=pe[Pe],le=Math.floor(J.start/4),he=Math.ceil(J.count/4),ye=le%M.width,_e=Math.floor(le/M.width),qe=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,ye,_e,qe,ce,z,oe,M.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function Ve(k,M,z){let oe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=n.TEXTURE_3D);const ne=yt(k,M),pe=M.source;t.bindTexture(oe,k.__webglTexture,n.TEXTURE0+z);const ve=i.get(pe);if(pe.version!==ve.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ce=wt.getPrimaries(wt.workingColorSpace),et=M.colorSpace===Os?null:wt.getPrimaries(M.colorSpace),Ne=M.colorSpace===Os||ce===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ee=S(M.image,!1,s.maxTextureSize);ee=Xe(M,ee);const me=a.convert(M.format,M.colorSpace),Pe=a.convert(M.type);let I=b(M.internalFormat,me,Pe,M.normalized,M.colorSpace,M.isVideoTexture);mt(oe,M);let J;const le=M.mipmaps,he=M.isVideoTexture!==!0,ye=ve.__version===void 0||ne===!0,_e=pe.dataReady,qe=T(M,ee);if(M.isDepthTexture)I=v(M.format===rs,M.type),ye&&(he?t.texStorage2D(n.TEXTURE_2D,1,I,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,I,ee.width,ee.height,0,me,Pe,null));else if(M.isDataTexture)if(le.length>0){he&&ye&&t.texStorage2D(n.TEXTURE_2D,qe,I,le[0].width,le[0].height);for(let ce=0,et=le.length;ce<et;ce++)J=le[ce],he?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,J.width,J.height,me,Pe,J.data):t.texImage2D(n.TEXTURE_2D,ce,I,J.width,J.height,0,me,Pe,J.data);M.generateMipmaps=!1}else he?(ye&&t.texStorage2D(n.TEXTURE_2D,qe,I,ee.width,ee.height),_e&&Ht(M,ee,me,Pe)):t.texImage2D(n.TEXTURE_2D,0,I,ee.width,ee.height,0,me,Pe,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,I,le[0].width,le[0].height,ee.depth);for(let ce=0,et=le.length;ce<et;ce++)if(J=le[ce],M.format!==qi)if(me!==null)if(he){if(_e)if(M.layerUpdates.size>0){const Ne=pp(J.width,J.height,M.format,M.type);for(const we of M.layerUpdates){const nt=J.data.subarray(we*Ne/J.data.BYTES_PER_ELEMENT,(we+1)*Ne/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,we,J.width,J.height,1,me,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,me,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,ee.depth,0,J.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,ee.depth,me,Pe,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,I,J.width,J.height,ee.depth,0,me,Pe,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&ye&&t.texStorage2D(n.TEXTURE_2D,qe,I,le[0].width,le[0].height);for(let ce=0,et=le.length;ce<et;ce++)J=le[ce],M.format!==qi?me!==null?he?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,I,J.width,J.height,0,J.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,J.width,J.height,me,Pe,J.data):t.texImage2D(n.TEXTURE_2D,ce,I,J.width,J.height,0,me,Pe,J.data)}else if(M.isDataArrayTexture)if(he){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,I,ee.width,ee.height,ee.depth),_e)if(M.layerUpdates.size>0){const ce=pp(ee.width,ee.height,M.format,M.type);for(const et of M.layerUpdates){const Ne=ee.data.subarray(et*ce/ee.data.BYTES_PER_ELEMENT,(et+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,me,Pe,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,Pe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,ee.width,ee.height,ee.depth,0,me,Pe,ee.data);else if(M.isData3DTexture)he?(ye&&t.texStorage3D(n.TEXTURE_3D,qe,I,ee.width,ee.height,ee.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,Pe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,I,ee.width,ee.height,ee.depth,0,me,Pe,ee.data);else if(M.isFramebufferTexture){if(ye)if(he)t.texStorage2D(n.TEXTURE_2D,qe,I,ee.width,ee.height);else{let ce=ee.width,et=ee.height;for(let Ne=0;Ne<qe;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,I,ce,et,0,me,Pe,null),ce>>=1,et>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),h.add(M),ce.onpaint=nt=>{const Kt=nt.changedElements;for(const In of h)Kt.includes(In.image)&&(In.needsUpdate=!0)},ce.requestPaint();return}let et;try{et=ce.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ce.requestPaint();return}const Ne=Math.ceil(et.width),we=Math.ceil(et.height);if(Ne===0||we===0)return;(ye||k.__width!==Ne||k.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,we,0,n.RGBA,n.UNSIGNED_BYTE,null),k.__width=Ne,k.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ne,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(he&&ye){const ce=Ye(le[0]);t.texStorage2D(n.TEXTURE_2D,qe,I,ce.width,ce.height)}for(let ce=0,et=le.length;ce<et;ce++)J=le[ce],he?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,Pe,J):t.texImage2D(n.TEXTURE_2D,ce,I,me,Pe,J);M.generateMipmaps=!1}else if(he){if(ye){const ce=Ye(ee);t.texStorage2D(n.TEXTURE_2D,qe,I,ce.width,ce.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Pe,ee)}else t.texImage2D(n.TEXTURE_2D,0,I,me,Pe,ee);E(M)&&M.mipmapsAutoUpdate===!0&&_(oe),ve.__version=pe.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function sn(k,M,z){if(M.image.length!==6)return;const oe=yt(k,M),ne=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+z);const pe=i.get(ne);if(ne.version!==pe.__version||oe===!0){t.activeTexture(n.TEXTURE0+z);const ve=wt.getPrimaries(wt.workingColorSpace),j=M.colorSpace===Os?null:wt.getPrimaries(M.colorSpace),ee=M.colorSpace===Os||ve===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const me=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,I=[];for(let we=0;we<6;we++)!me&&!Pe?I[we]=S(M.image[we],!0,s.maxCubemapSize):I[we]=Pe?M.image[we].image:M.image[we],I[we]=Xe(M,I[we]);const J=I[0],le=a.convert(M.format,M.colorSpace),he=a.convert(M.type);let ye=b(M.internalFormat,le,he,M.normalized,M.colorSpace);const _e=M.isVideoTexture!==!0,qe=pe.__version===void 0||oe===!0,ce=ne.dataReady;let et=T(M,J);mt(n.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(ye=v(M.format===rs,M.type),qe)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,J.width,J.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,J.width,J.height,0,le,he,null)}else if(me){_e&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,ye,J.width,J.height);for(let we=0;we<6;we++){Ne=I[we].mipmaps;for(let nt=0;nt<Ne.length;nt++){const Kt=Ne[nt];M.format!==qi?le!==null?_e?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Kt.width,Kt.height,le,Kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,ye,Kt.width,Kt.height,0,Kt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Kt.width,Kt.height,le,he,Kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,ye,Kt.width,Kt.height,0,le,he,Kt.data)}}}else{if(Ne=M.mipmaps,_e&&qe){Ne.length>0&&et++;const we=Ye(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,ye,we.width,we.height)}for(let we=0;we<6;we++)if(Pe){_e?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,I[we].width,I[we].height,le,he,I[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,I[we].width,I[we].height,0,le,he,I[we].data);for(let nt=0;nt<Ne.length;nt++){const In=Ne[nt].image[we].image;_e?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,In.width,In.height,le,he,In.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,ye,In.width,In.height,0,le,he,In.data)}}else{_e?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,le,he,I[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ye,le,he,I[we]);for(let nt=0;nt<Ne.length;nt++){const Kt=Ne[nt];_e?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,le,he,Kt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,ye,le,he,Kt.image[we])}}}E(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function Rt(k,M,z,oe,ne,pe){const ve=a.convert(z.format,z.colorSpace),j=a.convert(z.type),ee=b(z.internalFormat,ve,j,z.normalized,z.colorSpace),me=i.get(M),Pe=i.get(z);if(Pe.__renderTarget=M,!me.__hasExternalTextures){const I=Math.max(1,M.width>>pe),J=Math.max(1,M.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,ee,I,J,M.depth,0,ve,j,null):t.texImage2D(ne,pe,ee,I,J,0,ve,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),fe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ne,Pe.__webglTexture,0,Ct(M)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ne,Pe.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(k,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,k),M.depthBuffer){const oe=M.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,pe=v(M.stencilBuffer,ne),ve=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),pe,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),pe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,pe,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,k)}else{const oe=M.textures;for(let ne=0;ne<oe.length;ne++){const pe=oe[ne],ve=a.convert(pe.format,pe.colorSpace),j=a.convert(pe.type),ee=b(pe.internalFormat,ve,j,pe.normalized,pe.colorSpace);fe(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),ee,M.width,M.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),ee,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ee,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(k,M,z){const oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(M.depthTexture);ne.__renderTarget=M;const pe=oe?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),oe?Me(M.depthTexture,0):ge(M.depthTexture,0);const ve=ne.__webglTexture,j=Ct(M),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,me=M.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ms)fe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else if(M.depthTexture.format===rs)fe(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ee,ve,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,ee,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(k){const M=i.get(k),z=k.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==k.depthTexture){const oe=k.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=oe}if(k.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)jt(M.__webglFramebuffer[oe],k,oe);else k.texture.mipmaps.length>0?jt(M.__webglFramebuffer[0],k,0):jt(M.__webglFramebuffer,k,0);else if(z){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=n.createRenderbuffer(),cn(M.__webglDepthbuffer[oe],k,!1);else{const ne=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),cn(M.__webglDepthbuffer,k,!1);else{const ne=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(k,M,z){const oe=i.get(k);M!==void 0&&Rt(oe.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&qt(k)}function Rn(k){const M=k.texture,z=i.get(k),oe=i.get(M);k.addEventListener("dispose",N),L(k);const ne=k.textures,pe=k.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=M.version,r.memory.textures++),pe){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let ee=0;ee<M.mipmaps.length;ee++)z.__webglFramebuffer[j][ee]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ve)for(let j=0,ee=ne.length;j<ee;j++){const me=i.get(ne[j]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(k.samples>0&&fe(k)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);const me=a.convert(ee.format,ee.colorSpace),Pe=a.convert(ee.type),I=b(ee.internalFormat,me,Pe,ee.normalized,ee.colorSpace,k.isXRRenderTarget===!0),J=Ct(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,I,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),cn(z.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),mt(n.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Rt(z.__webglFramebuffer[j][ee],k,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else Rt(z.__webglFramebuffer[j],k,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let j=0,ee=ne.length;j<ee;j++){const me=ne[j],Pe=i.get(me);let I=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(I=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Pe.__webglTexture),mt(I,me),Rt(z.__webglFramebuffer,k,me,n.COLOR_ATTACHMENT0+j,I,0),E(me)&&_(I)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(j=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),mt(j,M),M.mipmaps.length>0)for(let ee=0;ee<M.mipmaps.length;ee++)Rt(z.__webglFramebuffer[ee],k,M,n.COLOR_ATTACHMENT0,j,ee);else Rt(z.__webglFramebuffer,k,M,n.COLOR_ATTACHMENT0,j,0);E(M)?_(j):M.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&qt(k)}function F(k){const M=k.textures;for(let z=0,oe=M.length;z<oe;z++){const ne=M[z];if(E(ne)&&ne.mipmapsAutoUpdate===!0){const pe=A(k),ve=i.get(ne).__webglTexture;t.bindTexture(pe,ve),_(pe),t.unbindTexture()}}}const Cn=[];function Nt(k){if(k.samples>0){if(fe(k)===!1){const M=k.textures,z=k.width,oe=k.height;let ne=n.COLOR_BUFFER_BIT;const pe=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(k),j=M.length>1;if(j)for(let me=0;me<M.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<M.length;me++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const Pe=i.get(M[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,z,oe,0,0,z,oe,ne,n.NEAREST),l===!0&&(Cn.length=0,Cn.push(n.COLOR_ATTACHMENT0+me),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Cn.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<M.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);const Pe=i.get(M[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const M=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ct(k){return Math.min(s.maxSamples,k.samples)}function fe(k){const M=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function en(k){const M=r.render.frame;d.get(k)!==M&&(d.set(k,M),k.update())}function Xe(k,M){const z=k.colorSpace,oe=k.format,ne=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||z!==Ll&&z!==Os&&(wt.getTransfer(z)===Ut?(oe!==qi||ne!==oi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",z)),M}function Ye(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=ie,this.getTextureUnits=se,this.setTextureUnits=Ee,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=ze,this.setTextureCube=Me,this.rebindTextures=bn,this.setupRenderTarget=Rn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=fe,this.dispose=K}function vy(n,e){function t(i,s=Os){let a;const r=wt.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Xh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===S0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===y0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===x0)return n.BYTE;if(i===_0)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===qh)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Ki)return n.HALF_FLOAT;if(i===b0)return n.ALPHA;if(i===M0)return n.RGB;if(i===qi)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===w0)return n.RED;if(i===Kh)return n.RED_INTEGER;if(i===ha)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===pl||i===ml||i===gl||i===vl)if(r===Ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ml)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zd||i===Vd||i===Wd||i===qd)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===zd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xd||i===Yd||i===Kd||i===$d||i===Zd||i===Cl||i===Jd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Xd||i===Yd)return r===Ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Kd)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===$d)return a.COMPRESSED_R11_EAC;if(i===Zd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Cl)return a.COMPRESSED_RG11_EAC;if(i===Jd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qd||i===jd||i===eh||i===th||i===nh||i===ih||i===sh||i===ah||i===rh||i===oh||i===lh||i===ch||i===dh||i===hh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Qd)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jd)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hh)return r===Ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uh||i===fh||i===ph)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===uh)return r===Ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===kl||i===vh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===mh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`;class Sy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new O0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new zs({vertexShader:xy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new O(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yy extends pa{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new Sy,m={},S=t.getContextAttributes();let E=null,_=null;const A=[],b=[],v=new Fe;let T=null,L=null;const C=new ri;C.viewport=new Jt;const U=new ri;U.viewport=new Jt;const N=[C,U],P=new A1;let W=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ge=A[Q];return ge===void 0&&(ge=new id,A[Q]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Q){let ge=A[Q];return ge===void 0&&(ge=new id,A[Q]=ge),ge.getGripSpace()},this.getHand=function(Q){let ge=A[Q];return ge===void 0&&(ge=new id,A[Q]=ge),ge.getHandSpace()};function te(Q){const ge=b.indexOf(Q.inputSource);if(ge===-1)return;const be=A[ge];be!==void 0&&(be.update(Q.inputSource,Q.frame,c||r),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<A.length;Q++){const ge=b[Q];ge!==null&&(b[Q]=null,A[Q].disconnect(ge))}W=null,K=null,p.reset();for(const Q in m)delete m[Q];if(e.setRenderTarget(E),f=null,u=null,h=null,s=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",V),s.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ze=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?rs:ms,ze=S.stencil?tr:Yi);const $e={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pi(u.textureWidth,u.textureHeight,{format:qi,type:oi,depthTexture:new nr(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pi(f.framebufferWidth,f.framebufferHeight,{format:qi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(Q){for(let ge=0;ge<Q.removed.length;ge++){const be=Q.removed[ge],ze=b.indexOf(be);ze>=0&&(b[ze]=null,A[ze].disconnect(be))}for(let ge=0;ge<Q.added.length;ge++){const be=Q.added[ge];let ze=b.indexOf(be);if(ze===-1){for(let $e=0;$e<A.length;$e++)if($e>=b.length){b.push(be),ze=$e;break}else if(b[$e]===null){b[$e]=be,ze=$e;break}if(ze===-1)break}const Me=A[ze];Me&&Me.connect(be)}}function G(Q,ge){ge===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ge.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ge=Q.near,be=Q.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(be=p.depthFar)),P.near=U.near=C.near=ge,P.far=U.far=C.far=be,(W!==P.near||K!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),W=P.near,K=P.far),P.layers.mask=Q.layers.mask|6,C.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;const ze=Q.parent,Me=P.cameras;G(P,ze);for(let $e=0;$e<Me.length;$e++)G(Me[$e],ze);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),ie(Q,P,ze)};function ie(Q,ge,be){be===null?Q.matrix.copy(ge.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ge.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ge.projectionMatrix),Q.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Il*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Q){return m[Q]};let se=null;function Ee(Q,ge){if(d=ge.getViewerPose(c||r),g=ge,d!==null){const be=d.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ze=!1;be.length!==P.cameras.length&&(P.cameras.length=0,ze=!0);for(let Ue=0;Ue<be.length;Ue++){const mt=be[Ue];let yt=null;if(f!==null)yt=f.getViewport(mt);else{const Ht=h.getViewSubImage(u,mt);yt=Ht.viewport,Ue===0&&(e.setRenderTargetTextures(_,Ht.colorTexture,Ht.depthStencilTexture),e.setRenderTarget(_))}let Ge=N[Ue];Ge===void 0&&(Ge=new ri,Ge.layers.enable(Ue),Ge.viewport=new Jt,N[Ue]=Ge),Ge.matrix.fromArray(mt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(mt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(yt.x,yt.y,yt.width,yt.height),Ue===0&&(P.matrix.copy(Ge.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ze===!0&&P.cameras.push(Ge)}const Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const Ue=h.getDepthInformation(be[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<be.length;Ue++){const mt=be[Ue].camera;if(mt){let yt=m[mt];yt||(yt=new O0,m[mt]=yt);const Ge=h.getCameraImage(mt);yt.sourceTexture=Ge}}}}for(let be=0;be<A.length;be++){const ze=b[be],Me=A[be];ze!==null&&Me!==void 0&&Me.update(ze,ge,c||r)}se&&se(Q,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),g=null}const Ie=new V0;Ie.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){se=Q},this.dispose=function(){}}}const by=new Yt,em=new at;em.set(-1,0,0,0,1,0,0,0,1);function My(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,B0(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),h(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),x(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,_=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(em),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wy(n,e,t,i){let s={},a={};function r(S,E){const _=E.program;i.uniformBlockBinding(S,_,s[S.id])}function o(S,E){let _=s[S.id];_===void 0&&(g(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",p));const A=E.program;i.updateUBOMapping(S,A);const b=e.render.frame;a[S.id]!==b&&(c(S),a[S.id]=b)}function l(S){const E=n.createBuffer(),_=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(S){const E=s[S.id],_=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,v=_.length;b<v;b++){const T=_[b];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)d(T[L],b,L,A);else d(T,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,E,_,A){if(u(S,E,_,A)===!0){const b=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){const C=v[L],U=x(C,!0);h(C,S.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}function h(S,E,_){typeof S=="number"||typeof S=="boolean"?E[_]=S:S.isMatrix3?(E[_]=S.elements[0],E[_+1]=S.elements[1],E[_+2]=S.elements[2],E[_+3]=0,E[_+4]=S.elements[3],E[_+5]=S.elements[4],E[_+6]=S.elements[5],E[_+7]=0,E[_+8]=S.elements[6],E[_+9]=S.elements[7],E[_+10]=S.elements[8],E[_+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-_),_):S.toArray(E,_)}function u(S,E,_,A){const b=S.value,v=E+"_"+_;if(Array.isArray(b)){A[v]===void 0&&(A[v]=[]);const T=A[v];let L=!1;for(let C=0;C<b.length;C++)f(b[C],T,C)===!0&&(L=!0);return L}return f(b,A,v)}function f(S,E,_){if(E[_]===void 0)return typeof S=="number"||typeof S=="boolean"?E[_]=S:ArrayBuffer.isView(S)?E[_]=S.slice():E[_]=S.clone(),!0;{const A=E[_];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){const E=S.uniforms;let _=0;const A=16;for(let v=0,T=E.length;v<T;v++){const L=Array.isArray(E[v])?E[v]:[E[v]];for(let C=0,U=L.length;C<U;C++){const N=L[C],P=Array.isArray(N.value)?N.value:[N.value],W=Array.isArray(E[v])||Array.isArray(N.value);let K=_;for(let V=0,re=P.length;V<re;V++){const G=P[V],ie=x(G,W),se=_%A,Ee=se%ie.boundary,Ie=se+Ee;_+=Ee,Ie!==0&&A-Ie<ie.storage&&(_+=A-Ie),V===0&&(K=_),_+=ie.storage}const te=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new te((_-K)/Float32Array.BYTES_PER_ELEMENT),N.__offset=K}}const b=_%A;return b>0&&(_+=A-b),S.__size=_,S.__cache={},this}function x(S,E){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(S){const E=S.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function m(){for(const S in s)n.deleteBuffer(s[S]);s={},a={}}return{bind:r,update:o,dispose:m}}const Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function Ey(){return zi===null&&(zi=new Kv(Ty,16,16,ha,Ki),zi.name="DFG_LUT",zi.minFilter=An,zi.magFilter=An,zi.wrapS=Ci,zi.wrapT=Ci,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Ay{constructor(e={}){const{canvas:t=yv(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const x=f,p=new Set([Zh,$h,Kh]),m=new Set([oi,Yi,$r,tr,Xh,Yh]),S=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const v=[],T=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let U=!1,N=null,P=null,W=null,K=null;this._outputColorSpace=Je;let te=0,V=0,re=null,G=-1,ie=null;const se=new Jt,Ee=new Jt;let Ie=null;const Q=new xt(0);let ge=0,be=t.width,ze=t.height,Me=1,$e=null,Wt=null;const Ue=new Jt(0,0,be,ze),mt=new Jt(0,0,be,ze);let yt=!1;const Ge=new Qr,Ht=new nu;let Ve=!1,sn=!1;const Rt=new Yt,cn=new R,jt=new Jt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bn=!1;function Rn(){return re===null?Me:1}let F=i;function Cn(y,D){return t.getContext(y,D)}let Nt,Ct,fe,en,Xe,Ye,k,M,z,oe,ne,pe,ve,j,ee,me,Pe,I,J,le,he,ye,_e;try{const y={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wh}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",we,!1),F===null){const D="webgl2";if(F=Cn(D,y),F===null)throw Cn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),At("WebGLRenderer: "+y.message),y}function qe(){Nt=new kS(F),Nt.init(),he=new vy(F,Nt),Ct=new _S(F,Nt,e,he),fe=new my(F,Nt),Ct.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),P=F.createFramebuffer(),W=F.createFramebuffer(),K=F.createFramebuffer(),en=new IS(F),Xe=new ty,Ye=new gy(F,Nt,fe,Xe,Ct,he,en),k=new CS(C),M=new L1(F),ye=new vS(F,M),z=new LS(F,M,en,ye),oe=new NS(F,z,M,ye,en),I=new DS(F,Ct,Ye),ee=new SS(Xe),ne=new ey(C,k,Nt,Ct,ye,ee),pe=new My(C,Xe),ve=new iy,j=new cy(Nt),Pe=new gS(C,k,fe,oe,g,l),me=new py(C,oe,Ct),_e=new wy(F,en,Ct,fe),J=new xS(F,Nt,en),le=new PS(F,Nt,en),en.programs=ne.programs,C.capabilities=Ct,C.extensions=Nt,C.properties=Xe,C.renderLists=ve,C.shadowMap=me,C.state=fe,C.info=en}x!==oi&&(L=new US(x,t.width,t.height,o,s,a));const ce=new yy(C,F);this.xr=ce,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const y=Nt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Nt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(y){y===void 0||y===Me||(Me=y,this.setSize(be,ze,!1))},this.getSize=function(y){return y.set(be,ze)},this.setSize=function(y,D,Z=!0){if(ce.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=y,ze=D,t.width=Math.floor(y*Me),t.height=Math.floor(D*Me),Z===!0&&(t.style.width=y+"px",t.style.height=D+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(be*Me,ze*Me).floor()},this.setDrawingBufferSize=function(y,D,Z){be=y,ze=D,Me=Z,t.width=Math.floor(y*Z),t.height=Math.floor(D*Z),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(x===oi){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(se)},this.getViewport=function(y){return y.copy(Ue)},this.setViewport=function(y,D,Z,H){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,D,Z,H),fe.viewport(se.copy(Ue).multiplyScalar(Rn()).round())},this.getScissor=function(y){return y.copy(mt)},this.setScissor=function(y,D,Z,H){y.isVector4?mt.set(y.x,y.y,y.z,y.w):mt.set(y,D,Z,H),fe.scissor(Ee.copy(mt).multiplyScalar(Rn()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(y){fe.setScissorTest(yt=y)},this.setOpaqueSort=function(y){$e=y},this.setTransparentSort=function(y){Wt=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Z=!0){let H=0;if(y){let q=!1;if(re!==null){const ue=re.texture.format;q=p.has(ue)}if(q){const ue=re.texture.type,ke=m.has(ue),Se=Pe.getClearColor(),Re=Pe.getClearAlpha(),Be=Se.r,He=Se.g,ct=Se.b;ke?(S[0]=Be,S[1]=He,S[2]=ct,S[3]=Re,F.clearBufferuiv(F.COLOR,0,S)):(E[0]=Be,E[1]=He,E[2]=ct,E[3]=Re,F.clearBufferiv(F.COLOR,0,E))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L!==null&&L.dispose(),Pe.dispose(),ve.dispose(),j.dispose(),Ye.dispose(),Xe.dispose(),k.dispose(),oe.dispose(),z.dispose(),ye.dispose(),_e.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ys),ce.removeEventListener("sessionend",Mn),rt.stop()};function et(y){y.preventDefault(),Pf("WebGLRenderer: Context Lost."),U=!0}function Ne(){Pf("WebGLRenderer: Context Restored."),U=!1;const y=en.autoReset,D=me.enabled,Z=me.autoUpdate,H=me.needsUpdate,q=me.type;qe(),en.autoReset=y,me.enabled=D,me.autoUpdate=Z,me.needsUpdate=H,me.type=q}function we(y){At("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nt(y){const D=y.target;D.removeEventListener("dispose",nt),Kt(D)}function Kt(y){In(y),Xe.remove(y)}function In(y){const D=Xe.get(y).programs;D!==void 0&&(D.forEach(function(Z){ne.releaseProgram(Z)}),(y.isShaderMaterial||y.isNodeMaterial)&&ne.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Z,H,q,ue){D===null&&(D=qt);const ke=q.isMesh&&q.matrixWorld.determinantAffine()<0,Se=Ys(y,D,Z,H,q);fe.setMaterial(H,ke);let Re=Z.index,Be=1;if(H.wireframe===!0){if(Re=z.getWireframeAttribute(Z),Re===void 0)return;Be=2}const He=Z.drawRange,ct=Z.attributes.position;let Oe=He.start*Be,ot=(He.start+He.count)*Be;ue!==null&&(Oe=Math.max(Oe,ue.start*Be),ot=Math.min(ot,(ue.start+ue.count)*Be)),Re!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Re.count)):ct!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,ct.count));const Gt=ot-Oe;if(Gt<0||Gt===1/0)return;ye.setup(q,H,Se,Z,Re);let Tt,Ot=J;if(Re!==null&&(Tt=M.get(Re),Ot=le,Ot.setIndex(Tt)),q.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*Rn()),Ot.setMode(F.LINES)):Ot.setMode(F.TRIANGLES);else if(q.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),fe.setLineWidth(dn*Rn()),q.isLineSegments?Ot.setMode(F.LINES):q.isLineLoop?Ot.setMode(F.LINE_LOOP):Ot.setMode(F.LINE_STRIP)}else q.isPoints?Ot.setMode(F.POINTS):q.isSprite&&Ot.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const dn=q._multiDrawStarts,xe=q._multiDrawCounts,mn=q._multiDrawCount,bt=Re?M.get(Re).bytesPerElement:1,gn=Xe.get(H).currentProgram.getUniforms();for(let wn=0;wn<mn;wn++)gn.setValue(F,"_gl_DrawID",wn),Ot.render(dn[wn]/bt,xe[wn])}else if(q.isInstancedMesh)Ot.renderInstances(Oe,Gt,q.count);else if(Z.isInstancedBufferGeometry){const dn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xe=Math.min(Z.instanceCount,dn);Ot.renderInstances(Oe,Gt,xe)}else Ot.render(Oe,Gt)};function $i(y,D,Z,H){N!==null&&y.isNodeMaterial&&N.setObject(H,y),Ve===!0&&ee.setState(y,Z,!1),y.transparent===!0&&y.side===un&&y.forceSinglePass===!1?(y.side=Kn,y.needsUpdate=!0,jn(y,D,H),y.side=ca,y.needsUpdate=!0,jn(y,D,H),y.side=un):jn(y,D,H)}this.compile=function(y,D,Z=null){Z===null&&(Z=y),N!==null&&N.renderStart(y,D,Z),b=j.get(Z),b.init(D),T.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),y!==Z&&y.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),sn=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,sn),Ve===!0&&ee.setGlobalState(this.clippingPlanes,D),N!==null&&me.render(b.state.shadowsArray,Z,D);const H=new Set;return y.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ue=q.material;if(ue)if(Array.isArray(ue))for(let ke=0;ke<ue.length;ke++){const Se=ue[ke];$i(Se,Z,D,q),H.add(Se)}else $i(ue,Z,D,q),H.add(ue)}),b=T.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(y,D,Z=null){const H=this.compile(y,D,Z);return new Promise(q=>{function ue(){if(H.forEach(function(ke){const Re=Xe.get(ke).currentProgram;(Re===void 0||Re.isReady())&&H.delete(ke)}),H.size===0){q(y);return}setTimeout(ue,10)}Nt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Oi=null;function Xs(y){Oi&&Oi(y)}function ys(){rt.stop()}function Mn(){rt.start()}const rt=new V0;rt.setAnimationLoop(Xs),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(y){Oi=y,ce.setAnimationLoop(y),y===null?rt.stop():rt.start()},ce.addEventListener("sessionstart",ys),ce.addEventListener("sessionend",Mn),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(y,D);const Z=ce.enabled===!0&&ce.isPresenting===!0,H=L!==null&&(re===null||Z)&&L.begin(C,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(D),D=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,D,re),b=j.get(y,T.length),b.init(D),b.state.textureUnits=Ye.getTextureUnits(),T.push(b),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ht.setFromArrayCamera(D):Ge.setFromProjectionMatrix(Rt,ki,D.reversedDepth),sn=this.localClippingEnabled,Ve=ee.init(this.clippingPlanes,sn),A=ve.get(y,v.length),A.init(),v.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const ke=C.xr.getDepthSensingMesh();ke!==null&&Ze(ke,D,-1/0,C.sortObjects)}Ze(y,D,0,C.sortObjects),A.finish(),N!==null&&N.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort($e,Wt),bn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,bn&&Pe.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ee.beginShadows();const q=b.state.shadowsArray;if(me.render(q,y,D),Ve===!0&&ee.endShadows(),(H&&L.hasRenderPass())===!1){const ke=A.opaque,Se=A.transmissive;if(b.setupLights(),D.isArrayCamera){const Re=D.cameras;if(Se.length>0)for(let Be=0,He=Re.length;Be<He;Be++){const ct=Re[Be];bs(ke,Se,y,ct)}bn&&Pe.render(y);for(let Be=0,He=Re.length;Be<He;Be++){const ct=Re[Be];Zn(A,y,ct,ct.viewport)}}else Se.length>0&&bs(ke,Se,y,D),bn&&Pe.render(y),Zn(A,y,D)}re!==null&&V===0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re)),H&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,D),ye.resetDefaultState(),G=-1,ie=null,T.pop(),T.length>0?(b=T[T.length-1],Ye.setTextureUnits(b.state.textureUnits),Ve===!0&&ee.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,N!==null&&N.renderEnd()};function Ze(y,D,Z,H){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){const ke=D.isArrayCamera?Ht:Ge;if(!y.frustumCulled||y.intersectsFrustum(ke)){H&&jt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const Se=oe.update(y),Re=y.material;Re.visible&&A.push(y,Se,Re,Z,jt.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){const ke=D.isArrayCamera?Ht:Ge;if(!y.frustumCulled||y.intersectsFrustum(ke)){const Se=oe.update(y),Re=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),jt.copy(y.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),jt.copy(Se.boundingSphere.center)),jt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(Re)){const Be=Se.groups;for(let He=0,ct=Be.length;He<ct;He++){const Oe=Be[He],ot=Re[Oe.materialIndex];ot&&ot.visible&&A.push(y,Se,ot,Z,jt.z,Oe,D)}}else Re.visible&&A.push(y,Se,Re,Z,jt.z,null,D)}}}const ue=y.children;for(let ke=0,Se=ue.length;ke<Se;ke++)Ze(ue[ke],D,Z,H)}function Zn(y,D,Z,H){const{opaque:q,transmissive:ue,transparent:ke}=y;b.setupLightsView(Z),Ve===!0&&ee.setGlobalState(C.clippingPlanes,Z),H&&fe.viewport(se.copy(H)),q.length>0&&Jn(q,D,Z),ue.length>0&&Jn(ue,D,Z),ke.length>0&&Jn(ke,D,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function bs(y,D,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){const Oe=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Pi(1,1,{generateMipmaps:!0,type:Oe?Ki:oi,minFilter:er,samples:Math.max(4,Ct.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const ue=b.state.transmissionRenderTarget[H.id],ke=H.viewport||se;ue.setSize(ke.z*C.transmissionResolutionScale,ke.w*C.transmissionResolutionScale);const Se=C.getRenderTarget(),Re=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(ue),C.getClearColor(Q),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),bn&&Pe.render(Z);const He=C.toneMapping;C.toneMapping=hs;const ct=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Ve===!0&&ee.setGlobalState(C.clippingPlanes,H),Jn(y,Z,H),Ye.updateMultisampleRenderTarget(ue),Ye.updateRenderTargetMipmap(ue),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ot=0,Gt=D.length;ot<Gt;ot++){const Tt=D[ot],{object:Ot,geometry:dn,material:xe,group:mn}=Tt;if(xe.side===un&&Ot.layers.test(H.layers)){const bt=xe.side;xe.side=Kn,xe.needsUpdate=!0,Qn(Ot,Z,H,dn,xe,mn),xe.side=bt,xe.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ye.updateMultisampleRenderTarget(ue),Ye.updateRenderTargetMipmap(ue))}C.setRenderTarget(Se,Re,Be),C.setClearColor(Q,ge),ct!==void 0&&(H.viewport=ct),C.toneMapping=He}function Jn(y,D,Z){const H=D.isScene===!0?D.overrideMaterial:null;for(let q=0,ue=y.length;q<ue;q++){const ke=y[q],{object:Se,geometry:Re,group:Be}=ke;let He=ke.material;He.allowOverride===!0&&H!==null&&(He=H),Se.layers.test(Z.layers)&&Qn(Se,D,Z,Re,He,Be)}}function Qn(y,D,Z,H,q,ue){N!==null&&q.isNodeMaterial&&N.setObject(y,q),y.onBeforeRender(C,D,Z,H,q,ue),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),q.onBeforeRender(C,D,Z,H,y,ue),q.transparent===!0&&q.side===un&&q.forceSinglePass===!1?(q.side=Kn,q.needsUpdate=!0,C.renderBufferDirect(Z,D,H,q,y,ue),q.side=ca,q.needsUpdate=!0,C.renderBufferDirect(Z,D,H,q,y,ue),q.side=un):C.renderBufferDirect(Z,D,H,q,y,ue),y.onAfterRender(C,D,Z,H,q,ue)}function Xt(y){let D=0;for(const Z of y)Z.texture!==null&&D++;return D}function jn(y,D,Z){D.isScene!==!0&&(D=qt);const H=Xe.get(y),q=b.state.lights,ue=b.state.shadowsArray,ke=q.state.version,Se=ne.getParameters(y,q.state,ue,D,Z,b.state.lightProbeGridArray),Re=ne.getProgramCacheKey(Se);let Be=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;const He=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=k.get(y.envMap||H.environment,He),H.envMapRotation=H.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Be===void 0&&(y.addEventListener("dispose",nt),Be=new Map,H.programs=Be,H.programVariants=new Map);let ct=Be.get(Re);if(ct!==void 0){if(H.currentProgram===ct&&H.lightsStateVersion===ke)return Dn(y,Se),ct}else Se.uniforms=ne.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,Z,Se),y.onBeforeCompile(Se,C),ct=ne.acquireProgram(Se,Re),Be.set(Re,ct),H.uniforms=Se.uniforms;const Oe=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),Dn(y,Se),H.needsLights=Ke(y),H.lightsStateVersion=ke,H.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Xt(b.state.lightProbeGridArray),H.currentProgram=ct,H.uniformsList=null,ct}function Ms(y,D,Z,H,q){const ue=Xe.get(y),ke=ue.currentProgram.id+","+H+","+q;let Se=ue.programVariants.get(ke);return Se===void 0?(Se=jn(y,D,Z),ue.programVariants.set(ke,Se)):(ue.currentProgram=Se,ue.uniformsList=null,ue.outputColorSpace=H,ue.toneMapping=q),Se}function xi(y){if(y.uniformsList===null){const D=y.currentProgram.getUniforms();y.uniformsList=xl.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Dn(y,D){const Z=Xe.get(y);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function Ys(y,D,Z,H,q){D.isScene!==!0&&(D=qt),Ye.resetTextureUnits();const ue=D.fog,ke=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,Se=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:wt.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Be=k.get(H.envMap||ke,Re),He=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ct=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,Gt=!!Z.morphAttributes.color;let Tt=hs;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Tt=C.toneMapping);const Ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dn=Ot!==void 0?Ot.length:0,xe=Xe.get(H),mn=b.state.lights;if(Ve===!0&&(sn===!0||y!==ie)){const Dt=y===ie&&H.id===G;ee.setState(H,y,Dt)}let bt=!1,gn=!1;H.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==mn.state.version||q.isBatchedMesh&&xe.batching===!1||!q.isBatchedMesh&&xe.batching===!0||q.isBatchedMesh&&xe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&xe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&xe.instancing===!1||!q.isInstancedMesh&&xe.instancing===!0||q.isSkinnedMesh&&xe.skinning===!1||!q.isSkinnedMesh&&xe.skinning===!0||q.isInstancedMesh&&xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&xe.instancingMorph===!1&&q.morphTexture!==null||xe.envMap!==Be||H.fog===!0&&xe.fog!==ue||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ee.numPlanes||xe.numIntersection!==ee.numIntersection)||xe.vertexAlphas!==He||xe.vertexTangents!==ct||xe.morphTargets!==Oe||xe.morphNormals!==ot||xe.morphColors!==Gt||xe.morphTargetsCount!==dn||xe.numLightProbeGrids!==Xt(b.state.lightProbeGridArray)?bt=!0:(xe.outputColorSpace!==Se||xe.toneMapping!==Tt)&&(gn=!0):(bt=!0,xe.__version=H.version);let wn=xe.currentProgram;(bt===!0||gn===!0)&&(wn=gn===!0?Ms(H,D,q,Se,Tt):jn(H,D,q),N&&H.isNodeMaterial&&N.onUpdateProgram(H,wn,xe));let Ks=!1,Tn=!1,Ui=!1;const St=wn.getUniforms(),an=xe.uniforms;if(fe.useProgram(wn.program)&&(Ks=!0,Tn=!0,Ui=!0),H.id!==G&&(G=H.id,Tn=!0),Ks||ie!==y){fe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),St.setValue(F,"projectionMatrix",y.projectionMatrix),St.setValue(F,"viewMatrix",y.matrixWorldInverse);const tn=St.map.cameraPosition;tn!==void 0&&tn.setValue(F,cn.setFromMatrixPosition(y.matrixWorld)),Ct.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),ie!==y&&(ie=y,Tn=!0,Ui=!0)}if(xe.needsLights&&(mn.state.sunShadowMap.length>0&&St.setValue(F,"sunShadowMap",mn.state.sunShadowMap,Ye),mn.state.directionalShadowMap.length>0&&St.setValue(F,"directionalShadowMap",mn.state.directionalShadowMap,Ye),mn.state.spotShadowMap.length>0&&St.setValue(F,"spotShadowMap",mn.state.spotShadowMap,Ye),mn.state.pointShadowMap.length>0&&St.setValue(F,"pointShadowMap",mn.state.pointShadowMap,Ye)),q.isSkinnedMesh){St.setOptional(F,q,"bindMatrix"),St.setOptional(F,q,"bindMatrixInverse");const Dt=q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),St.setValue(F,"boneTexture",Dt.boneTexture,Ye))}q.isBatchedMesh&&(St.setOptional(F,q,"batchingTexture"),St.setValue(F,"batchingTexture",q._matricesTexture,Ye),St.setOptional(F,q,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",q._indirectTexture,Ye),St.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",q._colorsTexture,Ye));const de=Z.morphAttributes;if((de.position!==void 0||de.normal!==void 0||de.color!==void 0)&&I.update(q,Z,wn),(Tn||xe.receiveShadow!==q.receiveShadow)&&(xe.receiveShadow=q.receiveShadow,St.setValue(F,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(an.envMapIntensity.value=D.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Ey()),Tn){if(St.setValue(F,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Te(an,Ui),ue&&H.fog===!0&&pe.refreshFogUniforms(an,ue),pe.refreshMaterialUniforms(an,H,Me,ze,b.state.transmissionRenderTarget[y.id]),xe.needsLights&&xe.numLightProbeGrids>0){const Dt=_;let tn=0;for(const ei of b.state.lightProbeGridArray)ei.texture!==null&&(Dt.textures[tn]=ei.texture,Dt.min[tn]=ei.boundingBox.min,Dt.max[tn]=ei.boundingBox.max,Dt.resolution[tn]=ei.resolution,Dt.intensity[tn]=ei.intensity,tn++);for(const ei in Dt)Dt[ei].length=tn;an.probesSH.value=Dt.textures,an.probesMin.value=Dt.min,an.probesMax.value=Dt.max,an.probesResolution.value=Dt.resolution,an.probesIntensity.value=Dt.intensity}xl.upload(F,xi(xe),an,Ye)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(xl.upload(F,xi(xe),an,Ye),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(F,"center",q.center),St.setValue(F,"modelViewMatrix",q.modelViewMatrix),St.setValue(F,"normalMatrix",q.normalMatrix),St.setValue(F,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){const Dt=H.uniformsGroups;for(let tn=0,ei=Dt.length;tn<ei;tn++){const _i=Dt[tn];_e.update(_i,wn),_e.bind(_i,wn)}}return wn}function Te(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Ke(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,D,Z){const H=Xe.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xe.get(y.texture).__webglTexture=D,Xe.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){const Z=Xe.get(y);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Z=0){re=y,te=D,V=Z;let H=null,q=!1,ue=!1;if(y){const Se=Xe.get(y);if(Se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),se.copy(y.viewport),Ee.copy(y.scissor),Ie=y.scissorTest,fe.viewport(se),fe.scissor(Ee),fe.setScissorTest(Ie),G=-1;return}else if(Se.__webglFramebuffer===void 0)Ye.setupRenderTarget(y);else if(Se.__hasExternalTextures)Ye.rebindTextures(y,Xe.get(y.texture).__webglTexture,Xe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const He=y.depthTexture;if(Se.__boundDepthTexture!==He){if(He!==null&&Xe.has(He)&&(y.width!==He.image.width||y.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(y)}}const Re=y.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ue=!0);const Be=Xe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Be[D])?H=Be[D][Z]:H=Be[D],q=!0):y.samples>0&&Ye.useMultisampledRTT(y)===!1?H=Xe.get(y).__webglMultisampledFramebuffer:Array.isArray(Be)?H=Be[Z]:H=Be,se.copy(y.viewport),Ee.copy(y.scissor),Ie=y.scissorTest}else se.copy(Ue).multiplyScalar(Me).round(),Ee.copy(mt).multiplyScalar(Me).round(),Ie=yt;if(Z!==0&&(H=P),fe.bindFramebuffer(F.FRAMEBUFFER,H)&&fe.drawBuffers(y,H),fe.viewport(se),fe.scissor(Ee),fe.setScissorTest(Ie),q){const Se=Xe.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Se.__webglTexture,Z)}else if(ue){const Se=D;for(let Re=0;Re<y.textures.length;Re++){const Be=Xe.get(y.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Be.__webglTexture,Z,Se)}}else if(y!==null&&Z!==0){const Se=Xe.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,Z)}G=-1};function it(y){const D=Xe.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=Ct.textureFormatReadable(y.format),D.__typeReadable=Ct.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Z,H,q,ue,ke,Se=0){if(!(y&&y.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ke!==void 0&&(Re=Re[ke]),Array.isArray(Re)&&(Re=Re[0]),Re){const Be=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Re);try{const He=y.textures[Se],ct=He.format,Oe=He.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const ot=it(He);if(ot.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-H&&Z>=0&&Z<=y.height-q&&F.readPixels(D,Z,H,q,he.convert(ct),he.convert(Oe),ue)}finally{fe.bindFramebuffer(F.READ_FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(y,D,Z,H,q,ue,ke,Se=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Xe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ke!==void 0&&(Re=Re[ke]),Array.isArray(Re)&&(Re=Re[0]),Re)if(D>=0&&D<=y.width-H&&Z>=0&&Z<=y.height-q){const Be=fe.getBoundFramebuffer(F.READ_FRAMEBUFFER);fe.bindFramebuffer(F.READ_FRAMEBUFFER,Re);const He=y.textures[Se],ct=He.format,Oe=He.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);const ot=it(He);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Gt),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(D,Z,H,q,he.convert(ct),he.convert(Oe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(F.READ_FRAMEBUFFER,Be);const Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bv(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Gt),F.deleteSync(Tt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Z=0){const H=Math.pow(2,-Z),q=Math.floor(y.image.width*H),ue=Math.floor(y.image.height*H),ke=D!==null?D.x:0,Se=D!==null?D.y:0;Ye.setTexture2D(y,0),fe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,ke,Se,q,ue),fe.unbindTexture()},this.copyTextureToTexture=function(y,D,Z=null,H=null,q=0,ue=0){let ke,Se,Re,Be,He,ct,Oe,ot,Gt;const Tt=y.isCompressedTexture?y.mipmaps[ue]:y.image;if(Z!==null)ke=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Be=Z.min.x,He=Z.min.y,ct=Z.isBox3?Z.min.z:0;else{const St=Math.pow(2,-q);ke=Math.floor(y.width*St),Se=Math.floor(y.height*St),y.isDataArrayTexture?Re=Tt.depth:y.isData3DTexture?Re=Math.floor(Tt.depth*St):Re=1,Be=0,He=0,ct=0}H!==null?(Oe=H.x,ot=H.y,Gt=H.z):(Oe=0,ot=0,Gt=0);const Ot=he.convert(D.format),dn=he.convert(D.type);let xe;D.isData3DTexture?(Ye.setTexture3D(D,0),xe=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ye.setTexture2DArray(D,0),xe=F.TEXTURE_2D_ARRAY):(Ye.setTexture2D(D,0),xe=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const mn=fe.getParameter(F.UNPACK_ROW_LENGTH),bt=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),gn=fe.getParameter(F.UNPACK_SKIP_PIXELS),wn=fe.getParameter(F.UNPACK_SKIP_ROWS),Ks=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),fe.pixelStorei(F.UNPACK_SKIP_ROWS,He),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,ct);const Tn=y.isDataArrayTexture||y.isData3DTexture,Ui=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){const St=Xe.get(y),an=Xe.get(D),de=Xe.get(St.__renderTarget),Dt=Xe.get(an.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,de.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let tn=0;tn<Re;tn++)Tn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(y).__webglTexture,q,ct+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,ue,Gt+tn)),F.blitFramebuffer(Be,He,Be+ke,He+Se,Oe,ot,Oe+ke,ot+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||y.isRenderTargetTexture||Xe.has(y)){const St=Xe.get(y),an=Xe.get(D);fe.bindFramebuffer(F.READ_FRAMEBUFFER,W),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let de=0;de<Re;de++)Tn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,q,ct+de):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,q),Ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,ue,Gt+de):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,ue),q!==0?F.blitFramebuffer(Be,He,Be+ke,He+Se,Oe,ot,Oe+ke,ot+Se,F.COLOR_BUFFER_BIT,F.NEAREST):Ui?F.copyTexSubImage3D(xe,ue,Oe,ot,Gt+de,Be,He,ke,Se):F.copyTexSubImage2D(xe,ue,Oe,ot,Be,He,ke,Se);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ui?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(xe,ue,Oe,ot,Gt,ke,Se,Re,Ot,dn,Tt.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(xe,ue,Oe,ot,Gt,Tt.width,Tt.height,Re,Ot,Tt.data):F.texSubImage3D(xe,ue,Oe,ot,Gt,ke,Se,Re,Ot,dn,Tt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,Oe,ot,ke,Se,Ot,dn,Tt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,Oe,ot,Tt.width,Tt.height,Ot,Tt.data):F.texSubImage2D(F.TEXTURE_2D,ue,Oe,ot,ke,Se,Ot,dn,Tt);fe.pixelStorei(F.UNPACK_ROW_LENGTH,mn),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,bt),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,gn),fe.pixelStorei(F.UNPACK_SKIP_ROWS,wn),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ks),ue===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(xe),fe.unbindTexture()},this.initRenderTarget=function(y){Xe.get(y).__webglFramebuffer===void 0&&Ye.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ye.setTextureCube(y,0):y.isData3DTexture?Ye.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ye.setTexture2DArray(y,0):Ye.setTexture2D(y,0),fe.unbindTexture()},this.resetState=function(){te=0,V=0,re=null,fe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const Ga=["window","right","back","left"],Cs={secret_clock:"back",secret_notice:"window",secret_lamp:"right",secret_mug:"window",secret_cage:"back",ticket_window:"window",drawer:"window",receipt_board:"right",ticket_shelf:"right",terminal:"right",door:"back",ticket_door:"back",shift_log:"back",jacket:"back",breaker:"left",extinguisher:"left",safe:"left"},Lr={ticket:{pos:new R(.18,2.28,1.18),look:new R(0,.98,.18)},booth:{pos:new R(-.15,1.78,3.55),look:new R(-.18,1.18,-1.15)},safe:{pos:new R(-1.15,1.62,1.85),look:new R(-1.55,1.36,.15)},shelf:{pos:new R(1.72,1.58,2.15),look:new R(1.72,1.78,-.32)}};function Ry(n){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");let i=17;const s=()=>(i=(i*16807+n.length*13)%2147483647,i%1e3/1e3),a={laminate:"#8a6840",metal:"#6d7578",rust:"#5c6568",wood:"#4a301e",glass:"#9bb8b0",asphalt:"#1a1e22",wall:"#3a3a32",ceiling:"#6a6758",pump:"#8a342c",tray:"#9aa3a8"};if(t.fillStyle=a[n],t.fillRect(0,0,128,128),n==="wood"){for(let o=0;o<128;o+=3)t.fillStyle=o%6===0?"rgba(20,10,6,0.35)":"rgba(90,55,28,0.28)",t.fillRect(0,o,128,1+o%2);t.strokeStyle="rgba(18,8,4,0.55)";for(let o=0;o<8;o++)t.beginPath(),t.moveTo(s()*128,s()*128),t.lineTo(s()*128,s()*128),t.stroke();t.fillStyle="rgba(210,190,140,0.28)",t.fillRect(18,40,22,8),t.fillRect(78,86,16,6)}if(n==="ceiling"){t.strokeStyle="rgba(30,28,22,0.7)",t.lineWidth=2;for(let o=0;o<=128;o+=32)t.beginPath(),t.moveTo(o,0),t.lineTo(o,128),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(128,o),t.stroke();for(let o=0;o<7;o++)t.fillStyle="rgba(90, 70, 28, 0.35)",t.beginPath(),t.ellipse(s()*128,s()*128,10+s()*16,6+s()*10,s(),0,Math.PI*2),t.fill()}if(n==="laminate"){t.fillStyle="rgba(40, 24, 10, 0.28)",t.fillRect(0,0,128,8),t.fillRect(0,120,128,8),t.fillRect(0,0,8,128),t.fillRect(120,0,8,128);for(let o=0;o<7;o++){const l=14+s()*100,c=14+s()*100;t.strokeStyle="rgba(32, 16, 6, 0.9)",t.lineWidth=3,t.beginPath(),t.arc(l,c,8+s()*10,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(70, 38, 12, 0.55)",t.beginPath(),t.arc(l,c,5+s()*6,0,Math.PI*2),t.stroke()}for(let o=0;o<6;o++)t.fillStyle="rgba(18, 10, 6, 0.75)",t.beginPath(),t.arc(s()*128,s()*128,1.5+s()*2,0,Math.PI*2),t.fill()}if(n==="tray"){const o=t.createLinearGradient(0,0,0,128);o.addColorStop(0,"#5e6366"),o.addColorStop(.28,"#72787b"),o.addColorStop(.72,"#686e71"),o.addColorStop(1,"#52575a"),t.fillStyle=o,t.fillRect(0,0,128,128);for(let c=0;c<128;c+=2)t.fillStyle=c%4===0?"rgba(255, 250, 240, 0.045)":"rgba(18, 16, 14, 0.06)",t.fillRect(0,c,128,1);for(let c=0;c<42;c++){t.strokeStyle=c%3===0?"rgba(210, 206, 196, 0.11)":"rgba(20, 18, 16, 0.14)",t.lineWidth=.8;const d=s()*128,h=s()*128;t.beginPath(),t.moveTo(d,h),t.lineTo(d+(s()-.5)*28,h+(s()-.5)*9),t.stroke()}const l=t.createRadialGradient(64,64,24,64,64,86);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(12,10,8,0.28)"),t.fillStyle=l,t.fillRect(0,0,128,128)}else if(n==="rust"||n==="metal"||n==="pump"){for(let o=0;o<10;o++)t.fillStyle="rgba(56, 50, 44, 0.34)",t.fillRect(s()*114,s()*114,10+s()*18,6+s()*14),t.fillStyle="rgba(32, 30, 28, 0.26)",t.fillRect(s()*116,s()*116,8+s()*12,5+s()*10);t.fillStyle="rgba(20, 16, 12, 0.35)",t.fillRect(0,0,128,6),t.fillRect(0,122,128,6)}if(n==="glass"){t.clearRect(0,0,128,128);const o=t.createRadialGradient(64,64,20,64,64,90);o.addColorStop(0,"rgba(180, 200, 190, 0.02)"),o.addColorStop(.7,"rgba(40, 36, 24, 0.18)"),o.addColorStop(1,"rgba(22, 24, 12, 0.85)"),t.fillStyle=o,t.fillRect(0,0,128,128),t.fillStyle="rgba(50, 58, 30, 0.35)",t.fillRect(0,0,18,128),t.fillRect(110,0,18,128),t.fillRect(0,0,128,14),t.fillRect(0,114,128,14)}if(n==="asphalt")for(let o=0;o<12;o++)t.fillStyle="rgba(8, 6, 4, 0.55)",t.beginPath(),t.ellipse(s()*128,s()*128,6+s()*14,3+s()*8,s()*2,0,Math.PI*2),t.fill();if(n==="wall"){for(let o=0;o<18;o++)t.fillStyle=s()>.5?"rgba(20,16,12,0.28)":"rgba(80,70,50,0.18)",t.fillRect(s()*128,s()*128,4+s()*16,2+s()*8);t.fillStyle="rgba(70, 58, 30, 0.3)",t.fillRect(10,0,16,50)}for(let o=0;o<40;o++)t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(Math.floor(s()*128),Math.floor(s()*128),1,1);if(n!=="glass"){t.strokeStyle="rgba(230,220,190,0.18)";for(let o=0;o<14;o++){t.beginPath();const l=s()*128,c=s()*128;t.moveTo(l,c),t.lineTo(l+8+s()*18,c+(s()-.5)*6),t.stroke()}}const r=new Mt(e);return r.colorSpace=Je,r.magFilter=st,r.minFilter=st,r.generateMipmaps=!1,r.wrapS=os,r.wrapT=os,r.needsUpdate=!0,r}function Ed(n){const e=new Mt(n);return e.colorSpace=Je,e.minFilter=An,e.magFilter=An,e.generateMipmaps=!1,e}function Cy(){const n=document.createElement("canvas");return n.width=256,n.height=96,n}function ky(){const n=new pn,e=new Float32Array([-.05,0,-.02,.05,0,-.02,.04,.018,.02,-.05,0,-.02,.04,.018,.02,-.045,.022,.025,-.045,.022,.025,.04,.018,.02,0,.04,.045]);return n.setAttribute("position",new fs(e,3)),n.computeVertexNormals(),n}class Ly{constructor(e,t){X(this,"renderer");X(this,"canvas");X(this,"scene",new Vf);X(this,"camera");X(this,"hooks");X(this,"station","ticket");X(this,"cinematic",!1);X(this,"counterCam",!1);X(this,"introBeat",null);X(this,"introTicketGroup",null);X(this,"introTicketTex",null);X(this,"introTicketCanvas",null);X(this,"introTicketSlide",0);X(this,"standing",!1);X(this,"standPos",new R(0,1.54,.72));X(this,"standingWall","window");X(this,"focusedId",null);X(this,"interactables",[]);X(this,"secretDefs",[]);X(this,"clockCanvas",null);X(this,"clockTex",null);X(this,"clockAnim",0);X(this,"noticeCorner",null);X(this,"noticeAnim",0);X(this,"lampDip",0);X(this,"lampTape",null);X(this,"glassTapAmt",0);X(this,"backWallGroup",null);X(this,"sideWallsGroup",null);X(this,"menuLegacyGroup",null);X(this,"drawerReceiptMesh",null);X(this,"breakerLever",null);X(this,"breakerLedMat",null);X(this,"breakerSignCanvas",null);X(this,"breakerSignTex",null);X(this,"rightWallBulbMat",null);X(this,"rightWallSpot",null);X(this,"pinnedReceiptMesh",null);X(this,"safeKeypadLedMat",null);X(this,"termSwitchMeshes",[]);X(this,"termScreenMat",null);X(this,"doorChainMesh",null);X(this,"oldTicketMeshes",{});X(this,"activeMarker",null);X(this,"counterTopMesh",null);X(this,"counterTrayMeshes",[]);X(this,"seatedCounterMeshes",[]);X(this,"seatedLedgeGroup",null);X(this,"collectorGloveMat",null);X(this,"collectorGloveSeatedHex",8027778);X(this,"collectorCuffMat",null);X(this,"collectorCuffSeatedHex",6975090);X(this,"collectorCoatCuffs",[]);X(this,"collectorHands",[]);X(this,"doorLeafPivot",null);X(this,"stoolGroup",null);X(this,"dawnPortalMesh",null);X(this,"dawnLight",null);X(this,"endingMode","none");X(this,"collectorLean",!1);X(this,"collectorLeanAmt",0);X(this,"cheatTellOn",!1);X(this,"cheatTells",[]);X(this,"cheatTellStrong",!1);X(this,"collectorHood",null);X(this,"mugSkin",null);X(this,"mugSkinAnim",0);X(this,"cageBulbMat",null);X(this,"cageAnim",0);X(this,"flinchAmt",0);X(this,"breakerOn",!1);X(this,"pumpValanceMats",[]);X(this,"pumpValancePulse",0);X(this,"doorUnderLightMat",null);X(this,"doorUnderLightPulse",0);X(this,"mockAmt",0);X(this,"collectorBaseZ",-2.02);X(this,"seatedTopMat",null);X(this,"seatedTrayMat",null);X(this,"standCounterMat",null);X(this,"standTrayMat",null);X(this,"windowPanelsGroup",null);X(this,"pendantForced",!1);X(this,"inputLocked",!1);X(this,"punch",0);X(this,"camPos",Lr.ticket.pos.clone());X(this,"camLook",Lr.ticket.look.clone());X(this,"targetPos",Lr.ticket.pos.clone());X(this,"targetLook",Lr.ticket.look.clone());X(this,"ticketMesh");X(this,"ticketTex");X(this,"coin");X(this,"coinVisible",!1);X(this,"coinHold",0);X(this,"fluoro");X(this,"fluoroTube");X(this,"uvLight");X(this,"uvBulbMesh");X(this,"neonSign");X(this,"neonLight");X(this,"laser");X(this,"laserT",-1);X(this,"rain");X(this,"rainPos");X(this,"headL");X(this,"headR");X(this,"headMesh");X(this,"intercomLamp");X(this,"intercomGroup");X(this,"speakPulse",0);X(this,"intercomSpeaking",!1);X(this,"safeLedCanvas",Cy());X(this,"safeLedTex");X(this,"priceStickers",[]);X(this,"shavings",[]);X(this,"shavingGeo",ky());X(this,"raycaster",new R1);X(this,"pointer",new Fe);X(this,"draggingTicket",!1);X(this,"activePointer",null);X(this,"downX",0);X(this,"downY",0);X(this,"moved",!1);X(this,"clock",new C1);X(this,"rt");X(this,"postScene",new Vf);X(this,"postCam",new z0(-1,1,1,-1,0,1));X(this,"postMat");X(this,"lowScale",.82);X(this,"grime",{});X(this,"routeMan",null);X(this,"routeManBaseY",.3);X(this,"rimUniform",{value:.44});X(this,"lightningKey",null);X(this,"lightningBack",null);X(this,"lightningSkyMat",null);X(this,"lightningCooldown",7.5);X(this,"lightningAge",-1);X(this,"thunderDelay",-1);X(this,"lightningOverride",null);this.hooks=t,this.renderer=new Ay({antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zg,this.renderer.outputColorSpace=Je,this.canvas=this.renderer.domElement,this.canvas.id="booth-gl",this.canvas.style.touchAction="none",this.canvas.style.display="block",this.canvas.style.width="100%",this.canvas.style.height="100%",e.appendChild(this.canvas),this.camera=new ri(48,1,.05,40),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook),this.ticketTex=Ed(t.ticketCanvas),this.safeLedTex=Ed(this.safeLedCanvas),this.rt=new Pi(320,480,{minFilter:st,magFilter:st,depthBuffer:!0}),this.postMat=new zs({uniforms:{tDiffuse:{value:this.rt.texture},uRes:{value:new Fe(320,480)},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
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
      `,depthTest:!1,depthWrite:!1});const i=new O(new gt(2,2),this.postMat);this.postScene.add(i),this.buildWorld(),this.bindPointer(),this.resize(),window.addEventListener("resize",()=>this.resize()),this.renderer.setAnimationLoop(()=>this.frame())}punchCamera(){this.punch=1}setCollectorLean(e){this.collectorLean=e}setCheatTell(e,t=[],i=!1){this.cheatTellOn=e,this.cheatTells=e?t.length?t.slice():["twitch"]:[],this.cheatTellStrong=i}projectTellPoint(e){var a;let t=null;if(e==="head")t=this.collectorHood;else{const r=e==="left"?-1:1;t=((a=this.collectorHands.find(o=>o.side===r))==null?void 0:a.obj)??null}if(!t)return null;const i=new R;t.getWorldPosition(i),e==="head"&&(i.y+=.02),i.project(this.camera);const s=this.canvas.getBoundingClientRect();return{x:(i.x*.5+.5)*s.width,y:(-i.y*.5+.5)*s.height}}triggerCounterSlam(){this.flinchAmt=1,this.punch=1.45}tapCollectorGlass(){this.glassTapAmt=1}startSecretAnim(e){e==="secret_clock"&&(this.clockAnim=1),e==="secret_notice"&&(this.noticeAnim=1),e==="secret_lamp"&&(this.lampDip=1),e==="secret_mug"&&(this.mugSkinAnim=1),e==="secret_cage"&&(this.cageAnim=1)}updateCycle8SecretAnims(e){if(this.mugSkinAnim>0&&this.mugSkin){this.mugSkinAnim=Math.max(0,this.mugSkinAnim-e*.8);const t=1-this.mugSkinAnim,i=this.mugSkinAnim>0?Math.sin(t*Math.PI*6)*(1-t):0;this.mugSkin.scale.set(1+i*.06,1,1-i*.06),this.mugSkin.position.y=.935+.1345+Math.abs(i)*.0015}if(this.cageAnim>0&&this.cageBulbMat){this.cageAnim=Math.max(0,this.cageAnim-e*.7);const t=1-this.cageAnim,i=t<.25?Math.sin(t*40)*.6:0;this.cageBulbMat.emissiveIntensity=Math.max(.15,1.25+i-(t>.25?.7:0)),this.cageAnim===0&&(this.cageBulbMat.emissiveIntensity=1.25)}}drawClockFace(e){const t=this.clockCanvas;if(!t||!this.clockTex)return;const i=t.getContext("2d");i.fillStyle="#7e7664",i.beginPath(),i.arc(48,48,44,0,Math.PI*2),i.fill(),i.strokeStyle="#22201c",i.lineWidth=4,i.stroke();for(let a=0;a<12;a++){const r=a/12*Math.PI*2;i.beginPath(),i.moveTo(48+Math.cos(r)*34,48+Math.sin(r)*34),i.lineTo(48+Math.cos(r)*40,48+Math.sin(r)*40),i.stroke()}i.lineWidth=4;const s=-Math.PI/2+e;i.beginPath(),i.moveTo(48,48),i.lineTo(48+Math.cos(s)*30,48+Math.sin(s)*30),i.stroke(),i.beginPath(),i.moveTo(48,48),i.lineTo(72,48),i.stroke(),this.clockTex.needsUpdate=!0}updateSecretAnims(e){if(this.clockAnim>0){this.clockAnim=Math.max(0,this.clockAnim-e*.9);const t=1-this.clockAnim,i=t<.35?Math.sin(t/.35*Math.PI)*.16:0;this.drawClockFace(this.clockAnim>0?i:0)}if(this.noticeAnim>0&&this.noticeCorner){this.noticeAnim=Math.max(0,this.noticeAnim-e*.55);const t=1-this.noticeAnim,i=Math.sin(Math.min(1,t)*Math.PI);this.noticeCorner.rotation.y=-i*2.6}else this.noticeCorner&&this.noticeCorner.rotation.y!==0&&(this.noticeCorner.rotation.y=0);if(this.lampDip>0&&this.rightWallBulbMat){this.lampDip=Math.max(0,this.lampDip-e*1.4);const t=Math.sin((1-this.lampDip)*Math.PI);this.breakerOn&&(this.rightWallBulbMat.emissiveIntensity=2.2*(1-t*.75))}}triggerComboRecoil(){this.flinchAmt=.72,this.punch=.58}pulsePumpValance(){this.pumpValancePulse=1}pulseDoorUnderLight(){this.doorUnderLightPulse=1}triggerCollectorMock(){this.mockAmt=1}setTicketMeshVisible(e){this.ticketMesh&&(this.ticketMesh.visible=e),this.scene.traverse(t=>{t.name==="ticket"&&(t.visible=e)})}getStation(){return this.station}setInputLocked(e){this.inputLocked=e}setCounterCamera(e){if(e&&(this.standing=!1,this.focusedId=null),this.counterCam===e)return;this.counterCam=e,this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=e&&!this.standing);for(const o of this.seatedCounterMeshes)o.visible=!e&&!this.standing;this.routeMan&&(this.routeMan.visible=e);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=e);const i=this.scene.getObjectByName("glass");i&&(i.visible=!e);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!e),this.rain&&(this.rain.visible=!e);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=e);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=e),e?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}applyIntroCamera(e,t=!1){const i=this.canvas.clientHeight>this.canvas.clientWidth*1.15;e===0?(this.targetPos.set(0,i?1.94:1.98,i?.56:.95),this.targetLook.set(0,i?1.44:1.5,-1.55)):e===1?(this.targetPos.set(0,i?1.88:1.94,i?.34:.72),this.targetLook.set(0,i?1.56:1.6,-1.55)):(this.targetPos.set(0,i?1.96:2,i?.52:.92),this.targetLook.set(0,i?1.34:1.44,-1.45)),t&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}paintIntroTicket(e,t){const i=this.introTicketCanvas;if(!i)return;const s=i.getContext("2d"),a=i.width,r=i.height,o=s.createLinearGradient(0,0,a,r);o.addColorStop(0,"#d7c59d"),o.addColorStop(.55,"#bfa77b"),o.addColorStop(1,"#a48a5e"),s.fillStyle=o,s.fillRect(0,0,a,r);for(let c=0;c<900;c++){const d=c*97%a,h=(c*53+c%7*19)%r;s.fillStyle=c%2===0?"rgba(42,26,10,0.08)":"rgba(255,248,228,0.07)",s.fillRect(d,h,3,2)}s.strokeStyle="#5c1a16",s.lineWidth=8,s.strokeRect(8,8,a-16,r-16),s.fillStyle="#5a1614",s.font="900 28px 'Courier New', monospace",s.textAlign="left",s.fillText("THE COLLECTOR'S TICKET",26,52),s.textAlign="right",s.font="800 20px 'Courier New', monospace",s.fillStyle="#4a321a",s.fillText("EXIT 44",a-26,50),s.strokeStyle="rgba(74, 46, 20, 0.55)",s.lineWidth=3,s.setLineDash([8,6]),s.beginPath(),s.moveTo(24,70),s.lineTo(a-24,70),s.stroke(),s.setLineDash([]);const l=(c,d,h,u)=>{const p=s.createLinearGradient(c,92,c,268);p.addColorStop(0,"#b2b8bc"),p.addColorStop(.5,"#949ca0"),p.addColorStop(1,"#7b8388"),s.fillStyle=p,s.fillRect(c,92,216,176),s.strokeStyle="#36332c",s.lineWidth=5,s.strokeRect(c,92,216,176),s.fillStyle="#261d12",s.font="900 22px 'Courier New', monospace",s.textAlign="center",s.fillText(d,c+216/2,128),s.fillStyle=u,s.font="900 76px Impact, 'Arial Black', sans-serif",s.fillText("$"+h,c+216/2,224)};l(26,"BEAT THIS",String(e),"#6e1214"),l(270,"YOU WIN",String(t),"#124c26"),this.introTicketTex&&(this.introTicketTex.needsUpdate=!0)}setIntroTicketValues(e,t){this.paintIntroTicket(e,t)}setIntroBeat(e){const t=this.introBeat;if(this.introBeat=e,e===2&&t!==2&&(this.introTicketSlide=0),this.introTicketGroup&&(this.introTicketGroup.visible=e===2,e===2&&t!==2&&(this.introTicketGroup.position.set(0,1.43,-1.44),this.introTicketGroup.rotation.set(.05,-.02,0))),e!==null)this.setCounterCamera(!0),this.applyIntroCamera(e,t===null);else if(this.counterCam)if(this.canvas.clientHeight>this.canvas.clientWidth*1.15){const s=this.canvas.clientHeight<=670;this.targetPos.set(0,1.88,s?.96:.78),this.targetLook.set(0,s?.98:1.18,-1.5)}else this.targetPos.set(0,1.9,1.38),this.targetLook.set(0,1.38,-1.45)}applyCounterCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(0,1.86,.62),this.targetLook.set(0,1.06,-1.5)):(this.targetPos.set(0,1.84,.92),this.targetLook.set(0,1.14,-1.45)),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook)}setTitleCamera(e){this.cinematic=e,this.backWallGroup&&(this.backWallGroup.visible=!e),this.sideWallsGroup&&(this.sideWallsGroup.visible=!e),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!e),e?(this.standing=!1,this.focusedId=null,this.applyTitleCamera()):this.standing||this.setStation(this.station)}getWallView(e){const t=this.canvas.clientHeight>this.canvas.clientWidth*1.1;return e==="window"?t?{pos:new R(0,1.68,.86),look:new R(0,1.2,-1.25),fov:70}:{pos:new R(0,1.52,.72),look:new R(0,1.24,-1.35),fov:54}:e==="right"?t?{pos:new R(-.04,1.48,1.28),look:new R(3.02,1.46,1.28),fov:68}:{pos:new R(.24,1.48,1.3),look:new R(3.02,1.46,1.3),fov:54}:e==="back"?t?{pos:new R(.12,1.44,.72),look:new R(.12,1.3,3.92),fov:70}:{pos:new R(-.02,1.48,1.28),look:new R(-.02,1.3,3.92),fov:56}:t?{pos:new R(-.46,1.52,1.4),look:new R(-3.02,1.5,1.4),fov:68}:{pos:new R(-.22,1.5,1.4),look:new R(-3.02,1.5,1.4),fov:54}}setStandingMode(e){if(this.standing!==e){this.standing=e,this.focusedId=null;for(const t of this.seatedCounterMeshes)t.visible=!e&&!this.counterCam;this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!e&&this.counterCam),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(e?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=e?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(e?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=e?0:.12);for(const t of this.collectorCoatCuffs)t.visible=!e;for(const t of this.collectorHands)e?(t.obj.position.y=t.seatedY+.042,t.obj.position.z=t.seatedZ-.088,t.obj.rotation.set(.24,-t.side*.22,t.side*.04)):(t.obj.position.y=t.seatedY,t.obj.position.z=t.seatedZ,t.obj.rotation.set(.18,-t.side*.26,t.side*.04));if(this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!e),!e){this.backWallGroup&&(this.backWallGroup.visible=!1),this.sideWallsGroup&&(this.sideWallsGroup.visible=!1),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!1);const t=this.canvas.clientHeight>this.canvas.clientWidth*1.15;this.camera.fov=t?72:46,this.camera.updateProjectionMatrix()}if(e){this.counterCam=!1,this.cinematic=!1,this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),this.routeMan&&(this.routeMan.visible=!0);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=!0);const i=this.scene.getObjectByName("glass");i&&(i.visible=!1);const s=this.scene.getObjectByName("glass-dirt");s&&(s.visible=!1),this.rain&&(this.rain.visible=!1);const a=this.scene.getObjectByName("route-man-lamp");a&&(a.visible=!0);const r=this.scene.getObjectByName("route-man-rim");r&&(r.visible=!0),this.standingWall="window",this.updateStandingTarget(!0)}}}setEndingMode(e){if(this.endingMode=e,e==="none"){this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.doorChainMesh&&(this.doorChainMesh.visible=!0),this.stoolGroup&&(this.stoolGroup.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(this.standing?6449262:this.collectorGloveSeatedHex),this.collectorGloveMat.emissiveIntensity=this.standing?.14:.15),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(this.standing?2369322:this.collectorCuffSeatedHex),this.collectorCuffMat.emissiveIntensity=this.standing?0:.12),this.standing?this.updateStandingTarget(!0):this.introBeat!==null?this.applyIntroCamera(this.introBeat,!0):this.counterCam&&this.applyCounterCamera();return}this.counterCam=!1,this.cinematic=!1;for(const t of this.seatedCounterMeshes)t.visible=!1;if(this.seatedLedgeGroup&&(this.seatedLedgeGroup.visible=!1),this.menuLegacyGroup&&(this.menuLegacyGroup.visible=!1),this.backWallGroup&&(this.backWallGroup.visible=!0),this.sideWallsGroup&&(this.sideWallsGroup.visible=!0),this.windowPanelsGroup&&(this.windowPanelsGroup.visible=!0),e==="void")this.routeMan&&(this.routeMan.visible=!1),this.doorChainMesh&&(this.doorChainMesh.visible=!1),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=-1.48,this.doorLeafPivot.visible=!1),this.stoolGroup&&(this.stoolGroup.visible=!1),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!0),this.dawnLight&&(this.dawnLight.intensity=3.6),this.targetPos.set(-.28,1.52,1.78),this.targetLook.set(-.28,1.5,3.92),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook);else if(e==="dawn"){this.stoolGroup&&(this.stoolGroup.visible=!0),this.doorLeafPivot&&(this.doorLeafPivot.rotation.y=0,this.doorLeafPivot.visible=!0),this.dawnPortalMesh&&(this.dawnPortalMesh.visible=!1),this.dawnLight&&(this.dawnLight.intensity=0),this.routeMan&&(this.routeMan.visible=!0),this.collectorGloveMat&&(this.collectorGloveMat.color.setHex(2764080),this.collectorGloveMat.emissiveIntensity=.015),this.collectorCuffMat&&(this.collectorCuffMat.color.setHex(1579548),this.collectorCuffMat.emissiveIntensity=0);const t=this.scene.getObjectByName("teller-window");t&&(t.visible=!0),this.rain&&(this.rain.visible=!0),this.targetPos.set(0,1.62,.72),this.targetLook.set(0,1.58,-1.55),this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook),this.camera.position.copy(this.camPos),this.camera.fov=64,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.camLook)}}isStanding(){return this.standing}getFocusedId(){return this.focusedId}getStandingWall(){return this.standingWall}setStandingWall(e,t=!1){this.standing&&(this.focusedId=null,this.standingWall=e,this.updateStandingTarget(t))}stepStandingWall(e){const t=Ga.indexOf(this.standingWall),i=Ga[(t+e+Ga.length)%Ga.length];return this.setStandingWall(i,!1),i}setStandingLook(e){if(!this.standing)return;const t=Math.atan2(Math.sin(e),Math.cos(e));let i="window";t>Math.PI*.25&&t<=Math.PI*.75?i="left":t<-Math.PI*.25&&t>=-Math.PI*.75?i="right":Math.abs(t)>Math.PI*.75&&(i="back"),this.setStandingWall(i,!0)}getArrowDotDirection(){if(!this.standing||this.focusedId||!this.activeMarker)return null;const e=Cs[this.activeMarker];if(!e||e===this.standingWall)return null;const t=Ga.indexOf(this.standingWall);return(Ga.indexOf(e)-t+4)%4===3?"left":"right"}updateStandingTarget(e){if(this.focusedId){const t=this.interactables.find(i=>i.id===this.focusedId);if(t)this.targetPos.copy(t.focusPos),this.targetLook.copy(t.focusLook);else{const i=this.secretDefs.find(s=>s.id===this.focusedId);i&&(this.targetPos.copy(i.focusPos),this.targetLook.copy(i.focusLook))}}else{const t=this.getWallView(this.standingWall);this.standPos.copy(t.pos),this.targetPos.copy(t.pos),this.targetLook.copy(t.look),Math.abs(this.camera.fov-t.fov)>.05&&(this.camera.fov=t.fov,this.camera.updateProjectionMatrix())}e&&(this.camPos.copy(this.targetPos),this.camLook.copy(this.targetLook))}focusStandingObject(e){if(!this.standing)return null;if(!e)return this.focusedId=null,this.updateStandingTarget(!1),null;const t=this.interactables.find(s=>s.id===e)??this.secretDefs.find(s=>s.id===e);if(!t||t.id==="extinguisher"&&!this.breakerOn||t.id==="secret_lamp"&&!this.breakerOn)return null;const i=Cs[t.id];return i&&(this.standingWall=i),this.focusedId=t.id,this.updateStandingTarget(!1),this.secretDefs.includes(t)&&this.startSecretAnim(t.id),{id:t.id,label:t.label,note:t.note}}pickStandingObject(e,t){if(!this.standing)return null;const i=this.canvas.getBoundingClientRect();this.pointer.x=(e-i.left)/i.width*2-1,this.pointer.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=[],a=new Map;for(const o of this.interactables)if(!(Cs[o.id]&&Cs[o.id]!==this.standingWall)&&!(o.id==="extinguisher"&&!this.breakerOn))for(const l of o.meshes)s.push(l),l.traverse(c=>a.set(c,o));for(const o of this.secretDefs)if(!(Cs[o.id]&&Cs[o.id]!==this.standingWall)&&!(o.id==="secret_lamp"&&!this.breakerOn))for(const l of o.meshes)s.push(l),l.traverse(c=>a.set(c,o));const r=this.raycaster.intersectObjects(s,!0);for(const o of r){const l=a.get(o.object);if(l)return this.focusStandingObject(l.id)}return null}getStandingHotspots(){if(!this.standing||this.focusedId)return[];const e=this.canvas.getBoundingClientRect(),t=new R;this.camera.getWorldDirection(t);const i=[];for(const s of this.interactables){if(Cs[s.id]&&Cs[s.id]!==this.standingWall)continue;const a=s.anchor.clone().sub(this.camera.position),r=a.length(),o=a.normalize().dot(t),l=s.anchor.clone().project(this.camera),c=(l.x*.5+.5)*e.width,d=(-l.y*.5+.5)*e.height,h=o>.35&&r<5.2&&l.z<1&&c>18&&c<e.width-18&&d>54&&d<e.height-90,u=this.activeMarker!==null&&this.activeMarker===s.id;i.push({id:s.id,label:s.label,x:c,y:d,visible:h&&u})}return i}setRoomState(e){var t;if(e.breakerOn!==void 0&&(this.breakerOn=e.breakerOn,this.breakerLever&&(this.breakerLever.rotation.x=e.breakerOn?-.58:.58),this.breakerLedMat&&(this.breakerLedMat.color.setHex(e.breakerOn?5826680:14694444),this.breakerLedMat.emissive.setHex(e.breakerOn?3725408:13116440)),this.redrawBreakerSign(e.breakerOn)),e.rightLampOn!==void 0&&(this.rightWallSpot&&(this.rightWallSpot.intensity=e.rightLampOn?16:0),this.rightWallBulbMat&&(this.rightWallBulbMat.emissiveIntensity=e.rightLampOn?2.2:0,this.rightWallBulbMat.color.setHex(e.rightLampOn?16773312:460550))),e.receiptInDrawer!==void 0&&this.drawerReceiptMesh&&(this.drawerReceiptMesh.visible=e.receiptInDrawer),e.receiptPinned!==void 0&&this.pinnedReceiptMesh&&(this.pinnedReceiptMesh.visible=e.receiptPinned),e.safeUnlocked!==void 0&&(this.safeKeypadLedMat&&(this.safeKeypadLedMat.color.setHex(e.safeUnlocked?5826680:16726831),this.safeKeypadLedMat.emissive.setHex(e.safeUnlocked?3725408:14690332)),this.redrawSafeLed(e.safeUnlocked)),e.terminalSwitches)for(let i=0;i<Math.min(3,this.termSwitchMeshes.length);i++)this.termSwitchMeshes[i].rotation.x=e.terminalSwitches[i]?-.42:.42;if(e.terminalDark!==void 0&&this.termScreenMat&&(this.termScreenMat.emissiveIntensity=e.terminalDark?0:.9,this.termScreenMat.color.setHex(e.terminalDark?1448472:16777215)),e.doorUnlocked!==void 0&&this.doorChainMesh&&(this.doorChainMesh.visible=!e.doorUnlocked),e.scratchedTickets!==void 0||e.receiptPinned!==void 0){const i=!!e.receiptPinned;for(const s of["window","shelf","door"]){const a=(t=e.scratchedTickets)==null?void 0:t[s],r=this.oldTicketMeshes[s];if(r){const o=a!==void 0&&i?a:i?"scratchable":"stuck",l=this.createOldTicketCanvas(s,o),c=new Mt(l);c.magFilter=st,c.minFilter=st,c.colorSpace=Je,r.material.map=c,r.material.needsUpdate=!0}}}e.activeMarker!==void 0&&(this.activeMarker=e.activeMarker)}setPendantForced(e){if(this.pendantForced=e,e){this.uvBulbMesh.visible=!0;const t=this.scene.getObjectByName("uvcord");t&&(t.visible=!0);const i=this.scene.getObjectByName("uvpendant");i&&(i.visible=!0)}}applyTitleCamera(){this.canvas.clientHeight>this.canvas.clientWidth*1.15?(this.targetPos.set(.05,2.12,4.45),this.targetLook.set(-.05,1.22,-1.05)):(this.targetPos.set(-.42,1.82,3.85),this.targetLook.set(-.02,1.16,-1.25))}setStation(e){this.cinematic=!1,this.station=e;const t=this.canvas.clientHeight>this.canvas.clientWidth*1.15,i=Lr[e];this.targetPos.copy(i.pos),this.targetLook.copy(i.look),t&&e==="ticket"&&(this.targetPos.set(0,2.92,1.28),this.targetLook.set(0,.98,.24)),t&&e==="booth"&&(this.targetPos.set(0,2.05,4.2),this.targetLook.set(0,1.25,-1)),t&&e==="safe"&&(this.targetPos.set(-1.2,1.85,2.45),this.targetLook.set(-1.55,1.38,.1)),t&&e==="shelf"&&(this.targetPos.set(1.72,1.62,2.35),this.targetLook.set(1.72,1.42,-.32))}pulseIntercom(){this.speakPulse=1}setIntercomSpeaking(e){this.intercomSpeaking=e,e&&(this.speakPulse=1)}sweepLaser(){this.laserT=0}burstShavings(e){const t=this.coin.position;for(let i=0;i<e;i++)this.spawnShaving(t.x,t.y+.02,t.z)}grimeMap(e){return this.grime[e]||(this.grime[e]=Ry(e)),this.grime[e]}mat(e,t){return new Lt({color:e,map:t==null?void 0:t.map,roughness:(t==null?void 0:t.rough)??.82,metalness:(t==null?void 0:t.metal)??.08,emissive:(t==null?void 0:t.emissive)??0,emissiveIntensity:(t==null?void 0:t.emissiveIntensity)??1})}box(e,t,i,s,a,r,o,l=!0){const c=new O(new je(e,t,i),s);return c.position.set(a,r,o),c.castShadow=l,c.receiveShadow=l,c}buildWorld(){this.scene.background=new xt(461068),this.scene.fog=new eu(461068,6,16);const e=new w1(9347224,2759702,.72);this.scene.add(e),this.fluoro=new Pt(13172696,26,11,1.35),this.fluoro.position.set(0,2.55,.2),this.fluoro.castShadow=!0,this.fluoro.shadow.mapSize.set(512,512),this.scene.add(this.fluoro);const t=new Pt(16731558,6,7,1.8);t.position.set(-1.4,2.4,-.4),this.scene.add(t),this.uvLight=new Pt(10771711,0,3.2,1.4),this.uvLight.position.set(.15,1.7,.35),this.scene.add(this.uvLight),this.uvBulbMesh=new O(new Zt(.07,8,6),new Lt({color:14203135,emissive:10114559,emissiveIntensity:2.2})),this.uvBulbMesh.position.set(.42,1.55,-.15),this.uvBulbMesh.visible=!1,this.scene.add(this.uvBulbMesh);const i=new lt;i.name="uvpendant";const s=new O(new aa(.13,.09,8,1,!0),this.mat(1711134,{metal:.75,rough:.35}));s.position.set(.42,1.64,-.15),i.add(s);const a=new O(new De(.028,.034,.045,8),this.mat(2764338,{metal:.8,rough:.3}));a.position.set(.42,1.69,-.15),i.add(a),i.visible=!1,this.scene.add(i);const r=this.box(.012,.62,.012,this.mat(2236962),.42,2.08,-.15,!1);r.name="uvcord",this.uvCordMesh=r,r.visible=!1,this.scene.add(r),this.neonLight=new Pt(16727434,0,4,1.6),this.neonLight.position.set(1.15,2.2,-1.1),this.scene.add(this.neonLight);const o=new Pt(16761994,7,2.6,1.3);o.position.set(2.15,1.9,.15),this.scene.add(o);const l=new Pt(10117887,3.2,2.2,1.4);l.position.set(1.25,1.7,.05),this.scene.add(l);const c=new Pt(16765600,8,3.2,1.5);c.position.set(1.7,2.15,.35),this.scene.add(c);const d=new Pt(16746598,5,2.8,1.5);d.position.set(-1.55,2.05,.7),this.scene.add(d);const h=this.mat(6971988,{rough:.95,map:this.grimeMap("wall")}),u=this.box(8,.08,9.2,this.mat(1841686,{rough:.92,map:this.grimeMap("asphalt")}),0,-.04,.6);this.scene.add(u),this.scene.add(this.box(.12,3.2,7.6,h,-3.1,1.6,.4,!1)),this.scene.add(this.box(.12,3.2,7.6,h,3.1,1.6,.4,!1)),this.scene.add(this.box(8,.1,7.6,this.mat(9077868,{rough:.9,map:this.grimeMap("ceiling")}),0,3.05,.4,!1));const f=this.mat(2763822,{metal:.7,rough:.45});this.scene.add(this.box(.05,.05,4.6,f,-1.8,2.92,.1,!1)),this.scene.add(this.box(.05,.05,4.6,f,1.9,2.92,-.2,!1)),this.scene.add(this.box(3.8,.035,.035,f,.1,2.9,1.3,!1));const g=this.box(.018,.55,.018,this.mat(1709072),-1.8,2.62,.8,!1);g.rotation.z=.18,this.scene.add(g);const x=this.box(7.2,.02,2.4,this.mat(790034),0,.02,-3.3,!1);this.scene.add(x);const p=this.box(.06,2.2,.06,this.mat(2764852,{metal:.6}),-2.2,1.1,-3.4,!1);this.scene.add(p);const m=new O(new Zt(.12,8,6),new Lt({color:16767392,emissive:16763e3,emissiveIntensity:2.2}));m.position.set(-2.2,2.25,-3.4),this.scene.add(m);const S=new Pt(16763e3,4,6,2);S.position.copy(m.position),this.scene.add(S);const E=this.box(6.4,.015,.06,this.mat(13153386,{emissive:6969890,emissiveIntensity:.6}),0,.04,-3.5,!1);this.scene.add(E);const _=new O(new Zt(.08,6,5),new $t({color:16769192}));_.position.set(1.8,1.35,-3.6),this.scene.add(_);const A=new O(new gt(16,6),new $t({color:461586}));A.position.set(0,2.2,-6.4),this.scene.add(A);const b=new O(new gt(14,8),new Lt({color:2763816,roughness:.55,metalness:.35,map:this.grimeMap("asphalt")}));b.rotation.x=-Math.PI/2,b.position.set(0,.01,-4.4),b.receiveShadow=!0,this.scene.add(b);for(const[Te,Ke,it,y]of[[-1.6,-3.2,.08,16757082],[-.9,-3.6,.05,16765066],[.6,-3.4,.07,10147839],[1.5,-3.8,.06,16747082],[-2.3,-4.1,.05,16763e3]]){const D=new O(new gt(it,1.8),new $t({color:y,transparent:!0,opacity:.38}));D.rotation.x=-Math.PI/2,D.position.set(Te,.03,Ke),this.scene.add(D)}const v=this.box(3.6,.1,1.1,this.mat(2761760,{rough:.6}),.2,2.35,-3.6,!1);this.scene.add(v);const T=new O(new je(3.4,.05,.9),new Lt({color:16773572,emissive:16765562,emissiveIntensity:2.6}));T.position.set(.2,2.26,-3.6),this.scene.add(T);const L=new Pt(16767392,10,7,1.4);L.position.set(.2,2.05,-3.3),this.scene.add(L),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),-1.3,1.05,-4.3,!1)),this.scene.add(this.box(.08,2.1,.08,this.mat(3815992,{metal:.4}),1.6,1.05,-4.3,!1));const C=-3.48,U=this.mat(4603444,{rough:.82,emissive:1446155,emissiveIntensity:.22});this.scene.add(this.box(2.86,1.38,.7,U,.02,.69,C,!1));for(const Te of[-1.36,1.38])this.scene.add(this.box(.068,.34,.068,this.mat(10389556,{rough:.72,emissive:2366726,emissiveIntensity:.28}),Te,1.54,C+.16,!1)),this.scene.add(this.box(.072,.045,.072,this.mat(1447446),Te,1.64,C+.16,!1));const N=(Te,Ke)=>{const it=document.createElement("canvas");it.width=128,it.height=64;const y=it.getContext("2d");y.fillStyle="#06120c",y.fillRect(0,0,128,64),y.fillStyle=Ke,y.font="900 36px Courier New, monospace",y.textAlign="center",y.textBaseline="middle",y.fillText(Te,64,34);const D=new Mt(it);return D.magFilter=st,D.colorSpace=Je,D};for(const[Te,Ke,it,y]of[[-.96,"3.49","#6cd484",-1],[.98,"3.89","#dca84e",1]]){const D=this.box(.38,.42,.28,this.mat(7222059,{rough:.82,emissive:2362377,emissiveIntensity:.24,map:this.grimeMap("pump")}),Te,1.59,C,!1);this.scene.add(D),this.scene.add(this.box(.4,.12,.3,this.mat(11708562,{rough:.72,emissive:2235926,emissiveIntensity:.22,map:this.grimeMap("wall")}),Te,1.84,C,!1)),this.scene.add(this.box(.41,.032,.31,this.mat(8949908,{metal:.55,rough:.52}),Te,1.915,C,!1));const Z=this.mat(13150822,{rough:.55,emissive:11961916,emissiveIntensity:.78});this.pumpValanceMats.push(Z);const H=this.box(.43,.075,.31,Z,Te,1.965,C,!1);this.scene.add(H),this.scene.add(this.box(.44,.025,.32,this.mat(3025444,{rough:.85}),Te,2.012,C,!1));const q=N(Ke,it),ue=new O(new gt(.24,.115),new Lt({map:q,emissive:16777215,emissiveIntensity:.68,emissiveMap:q}));ue.position.set(Te,1.72,C+.155),this.scene.add(ue);const ke=Te+y*.2;this.scene.add(this.box(.05,.11,.07,this.mat(2237478,{metal:.45,rough:.65}),ke,1.7,C+.07,!1));const Se=this.box(.034,.1,.034,this.mat(9081494,{metal:.65,rough:.48}),ke+y*.035,1.7,C+.1,!1);Se.rotation.z=y*.28,this.scene.add(Se);const Re=new ks([new R(ke+y*.015,1.78,C+.06),new R(ke+y*.14,1.63,C+.12),new R(ke+y*.12,1.46,C+.12),new R(ke+y*.03,1.41,C+.08)]);this.scene.add(new O(new Is(Re,12,.017,6,!1),this.mat(1447962,{rough:.78})));const Be=new Pt(15248988,2.7,2.8,1.5);Be.position.set(Te,1.98,C+.55),this.scene.add(Be)}const P=new O(new gt(5.4,2.35),new Lt({color:9418928,transparent:!0,opacity:.16,roughness:.15,metalness:.05,side:un}));P.position.set(0,1.55,-1.55),P.name="glass",this.scene.add(P);const W=new O(new gt(5.4,2.35),new $t({map:this.grimeMap("glass"),transparent:!0,depthWrite:!1,opacity:1}));W.position.set(0,1.55,-1.53),W.name="glass-dirt",this.scene.add(W);const K=this.mat(2896696,{metal:.55,rough:.45});this.scene.add(this.box(5.6,.08,.08,K,0,2.72,-1.55,!1)),this.scene.add(this.box(5.6,.08,.08,K,0,.4,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,K,-2.75,1.55,-1.55,!1)),this.scene.add(this.box(.08,2.4,.08,K,2.75,1.55,-1.55,!1));const te=90;this.rainPos=new Float32Array(te*6);for(let Te=0;Te<te;Te++){const Ke=(Math.random()-.5)*5.1,it=Math.random()*2.2+.45,y=-1.52;this.rainPos[Te*6]=Ke,this.rainPos[Te*6+1]=it,this.rainPos[Te*6+2]=y,this.rainPos[Te*6+3]=Ke+.015,this.rainPos[Te*6+4]=it-.16-Math.random()*.12,this.rainPos[Te*6+5]=y}const V=new pn;V.setAttribute("position",new fs(this.rainPos,3)),this.rain=new Jv(V,new I0({color:9077872,transparent:!0,opacity:.55})),this.scene.add(this.rain),this.headL=new hp(16773576,0,12,.38,.45,1.2),this.headR=new hp(16773576,0,12,.38,.45,1.2),this.headL.position.set(-4,.7,-3.2),this.headR.position.set(-4,.7,-2.9),this.headL.target.position.set(0,1.1,-1.4),this.headR.target.position.set(.2,1,-1.4),this.scene.add(this.headL,this.headR,this.headL.target,this.headR.target),this.headMesh=new O(new je(.7,.28,1.3),new Lt({color:1711136,emissive:3352600,emissiveIntensity:.2})),this.headMesh.position.set(-5,.45,-3.1),this.scene.add(this.headMesh);const re=this.mat(6968376,{rough:.78,metal:.04,map:this.grimeMap("laminate")}),G=this.box(4.6,.9,2.15,re,0,.45,.15);G.name="counter",this.scene.add(G),this.seatedTopMat=this.mat(8020544,{rough:.62,map:this.grimeMap("laminate")});const ie=this.box(4.7,.05,2.25,this.seatedTopMat,0,.92,.15);this.counterTopMesh=ie,this.scene.add(ie),this.seatedCounterMeshes.push(G,ie);for(let Te=0;Te<14;Te++){const Ke=this.box(.35+Te%4*.12,.004,.012,this.mat(2761756),-1.6+Te*.27%3.2,.948,-.5+Te%5*.28,!1);Ke.rotation.y=0,this.seatedCounterMeshes.push(Ke),this.scene.add(Ke)}const se=this.mat(9080980,{metal:.42,rough:.64,map:this.grimeMap("tray")});this.seatedTrayMat=se;const Ee=document.createElement("canvas");Ee.width=512,Ee.height=512;const Ie=Ee.getContext("2d"),Q=Ie.createLinearGradient(0,0,0,512);Q.addColorStop(0,"#241e18"),Q.addColorStop(.25,"#3a3127"),Q.addColorStop(.75,"#332a21"),Q.addColorStop(1,"#1e1914"),Ie.fillStyle=Q,Ie.fillRect(0,0,512,512);let ge=419;const be=()=>(ge=ge*1664525+1013904223>>>0,ge/4294967296);for(let Te=0;Te<4200;Te++){const Ke=Math.floor(24+be()*52);Ie.fillStyle="rgba("+Ke+","+Math.floor(Ke*.86)+","+Math.floor(Ke*.68)+","+(.08+be()*.18).toFixed(2)+")",Ie.fillRect(be()*512,be()*512,2+be()*12,1+be()*5)}for(let Te=0;Te<18;Te++){const Ke=be()*512,it=be()*512,y=28+be()*64,D=Ie.createRadialGradient(Ke,it,2,Ke,it,y);D.addColorStop(0,"rgba(12,9,6,0.36)"),D.addColorStop(1,"rgba(12,9,6,0)"),Ie.fillStyle=D,Ie.fillRect(Ke-y,it-y,y*2,y*2)}for(let Te=0;Te<140;Te++){Ie.strokeStyle=be()>.35?"rgba(16,12,8,0.42)":"rgba(116,102,82,0.22)",Ie.lineWidth=.8+be()*1.2;const Ke=be()*512,it=be()*512;Ie.beginPath(),Ie.moveTo(Ke,it),Ie.lineTo(Ke+(be()-.5)*68,it+(be()-.5)*18),Ie.stroke()}for(const[Te,Ke,it]of[[126,178,26],[362,194,22],[218,310,30]])Ie.strokeStyle="rgba(42,24,10,0.42)",Ie.lineWidth=3.5,Ie.beginPath(),Ie.arc(Te,Ke,it,0,Math.PI*2),Ie.stroke();Ie.fillStyle="rgba(108,94,64,0.20)",Ie.fillRect(156,98,46,14),Ie.fillRect(320,266,38,12);const ze=Ie.createLinearGradient(0,0,0,95);ze.addColorStop(0,"rgba(4,3,2,0.78)"),ze.addColorStop(1,"rgba(4,3,2,0)"),Ie.fillStyle=ze,Ie.fillRect(0,0,512,95);const Me=new Mt(Ee);Me.colorSpace=Je,this.standCounterMat=this.mat(7234132,{rough:.86,metal:.08,map:Me}),this.standTrayMat=this.mat(4606022,{rough:.82,metal:.24,map:Me});const $e=this.box(1.55,.04,1.72,se,0,.965,.22);$e.name="tray";const Wt=this.box(1.62,.06,.05,se,0,.99,-.64),Ue=this.box(1.62,.06,.05,se,0,.99,1.08),mt=this.box(.05,.06,1.72,se,-.8,.99,.22),yt=this.box(.05,.06,1.72,se,.8,.99,.22);this.counterTrayMeshes=[$e,Wt,Ue,mt,yt],this.seatedCounterMeshes.push($e,Wt,Ue,mt,yt),this.scene.add($e,Wt,Ue,mt,yt);const Ge=new lt;Ge.name="seated-counter-ledge";const Ht=document.createElement("canvas");Ht.width=512,Ht.height=512;const Ve=Ht.getContext("2d"),sn=Ve.createLinearGradient(0,0,0,512);sn.addColorStop(0,"#4a3520"),sn.addColorStop(.18,"#6a4d30"),sn.addColorStop(.65,"#5c4228"),sn.addColorStop(1,"#3b2918"),Ve.fillStyle=sn,Ve.fillRect(0,0,512,512);let Rt=811;const cn=()=>(Rt=Rt*1664525+1013904223>>>0,Rt/4294967296);for(let Te=0;Te<512;Te+=2){const Ke=.04+cn()*.08;Ve.fillStyle=cn()>.5?"rgba(210,175,125,"+Ke.toFixed(2)+")":"rgba(24,14,6,"+(Ke*1.35).toFixed(2)+")",Ve.fillRect(0,Te,512,1+Te%2)}for(let Te=0;Te<65;Te++){Ve.strokeStyle=Te%3===0?"rgba(218,194,154,0.14)":"rgba(22,13,6,0.22)",Ve.lineWidth=.9;const Ke=cn()*512,it=cn()*512;Ve.beginPath(),Ve.moveTo(Ke,it),Ve.lineTo(Ke+(cn()-.5)*46,it+(cn()-.5)*14),Ve.stroke()}Ve.strokeStyle="rgba(38,20,8,0.30)",Ve.lineWidth=3,Ve.beginPath(),Ve.arc(108,250,22,0,Math.PI*2),Ve.stroke();const jt=Ve.createLinearGradient(0,0,0,48);jt.addColorStop(0,"rgba(8,5,3,0.62)"),jt.addColorStop(1,"rgba(8,5,3,0)"),Ve.fillStyle=jt,Ve.fillRect(0,0,512,48);const qt=new Mt(Ht);qt.colorSpace=Je,this.mat(9334604,{rough:.62,metal:.04,map:qt,emissive:1708554,emissiveIntensity:.24}),this.mat(2499102,{rough:.55,metal:.35});const bn=this.mat(9344666,{rough:.38,metal:.72});qt.wrapS=os,qt.wrapT=os,qt.repeat.set(1.2,.8);const Rn=this.mat(11044186,{rough:.56,metal:.04,map:qt,emissive:3417106,emissiveIntensity:.38});Ge.add(this.box(3.4,.056,1.12,Rn,0,1.357,-1,!1)),Ge.add(this.box(3.44,.068,.048,this.mat(4600350,{rough:.58,emissive:1971210,emissiveIntensity:.42}),0,1.352,-.43,!1)),Ge.add(this.box(3.44,.014,.052,this.mat(11712184,{rough:.38,metal:.55,emissive:2894374,emissiveIntensity:.3}),0,1.374,-.426,!1)),Ge.add(this.box(3.38,.038,.06,this.mat(2037004,{rough:.92}),0,1.305,-.475,!1));const F=this.mat(9333829,{rough:.68,metal:.04,map:qt,emissive:4074262,emissiveIntensity:.62}),Cn=this.mat(11569756,{rough:.62,metal:.04,map:qt,emissive:4994332,emissiveIntensity:.66}),Nt=this.mat(6440747,{rough:.76,emissive:2628366,emissiveIntensity:.48}),Ct=this.mat(2168590,{rough:.94}),fe=this.mat(3812382,{rough:.58,metal:.48}),en=this.mat(13151874,{metal:.6,rough:.34,emissive:4601375,emissiveIntensity:.42});Ge.add(this.box(3.36,1.24,.24,F,0,.68,-.59,!1));const Xe=[-1.04,-.52,0,.52,1.04],Ye=[1.13,.77,.41];for(const Te of Xe)for(const Ke of Ye)Ge.add(this.box(.49,.32,.02,Ct,Te,Ke,-.47,!1)),Ge.add(this.box(.46,.29,.024,Nt,Te,Ke,-.464,!1)),Ge.add(this.box(.42,.25,.026,Cn,Te,Ke,-.456,!1)),Ge.add(this.box(.15,.038,.012,fe,Te,Ke+.012,-.44,!1)),Ge.add(this.box(.11,.016,.02,en,Te,Ke+.012,-.428,!1));const k=new Pt(16770748,2.3,4.2,1.3);k.position.set(0,2.28,-1.05),Ge.add(k);const M=new Pt(16769720,2.1,4,1.25);M.position.set(0,1.05,.48),Ge.add(M);const z=new lt,oe=new O(new ai(.072,16),new $t({color:394243,transparent:!0,opacity:.52,depthWrite:!1}));oe.rotation.x=-Math.PI/2,oe.position.y=.002;const ne=new O(new De(.052,.039,.132,14),this.mat(14208176,{rough:.82,emissive:2103824,emissiveIntensity:.2}));ne.position.y=.066;const pe=new O(new De(.051,.045,.056,14),this.mat(8147758,{rough:.9}));pe.position.y=.068;const ve=new O(new De(.056,.055,.018,14),this.mat(1973532,{rough:.55}));ve.position.y=.138,z.add(oe,ne,pe,ve),z.position.set(-.58,1.385,-1.1),Ge.add(z);const j=this.mat(14081248,{metal:.82,rough:.28,emissive:2501166,emissiveIntensity:.25});for(const[Te,Ke]of[[-.47,-1.04],[-.43,-1.1]]){const it=new O(new De(.02,.02,.004,12),j);it.position.set(Te,1.387,Ke),Ge.add(it)}const ee=new lt,me=new O(new gt(.15,.19),new $t({color:394243,transparent:!0,opacity:.48,depthWrite:!1}));me.rotation.x=-Math.PI/2,me.position.set(.005,.002,.005);const Pe=this.box(.13,.016,.17,this.mat(14667946,{rough:.86,emissive:2234894,emissiveIntensity:.22}),0,.008,0,!1),I=this.box(.062,.02,.02,bn,0,.012,-.075,!1);ee.add(me,Pe,I),ee.position.set(.58,1.385,-1.1),ee.rotation.y=-.24,Ge.add(ee);const J=new O(new De(.0065,.0065,.16,8),this.mat(13935656,{rough:.38,metal:.15,emissive:2628614,emissiveIntensity:.24}));J.rotation.z=Math.PI/2,J.rotation.y=.62,J.position.set(.46,1.391,-1.04),Ge.add(J),Ge.visible=!1,this.seatedLedgeGroup=Ge,this.scene.add(Ge);const le=document.createElement("canvas");le.width=512,le.height=300,this.introTicketCanvas=le,this.introTicketTex=new Mt(le),this.introTicketTex.colorSpace=Je,this.introTicketTex.anisotropy=4,this.paintIntroTicket(11,22);const he=new lt,ye=new Lt({map:this.introTicketTex,roughness:.78,metalness:.04,emissive:new xt(3023896),emissiveIntensity:.34}),_e=new Lt({color:9337172,roughness:.9}),qe=new O(new je(.56,.01,.34),[_e,_e,ye,_e,_e,_e]),ce=new O(new gt(.62,.4),new $t({color:328707,transparent:!0,opacity:.52,depthWrite:!1}));ce.rotation.x=-Math.PI/2,ce.position.set(.015,-.008,.02),he.add(ce,qe),he.visible=!1,he.name="intro-drawer-ticket",this.introTicketGroup=he,this.scene.add(he);const et=new gt(1.28,1.48),Ne=new Lt({map:this.ticketTex,roughness:.55,metalness:.18});this.ticketMesh=new O(et,Ne),this.ticketMesh.rotation.x=-Math.PI/2,this.ticketMesh.position.set(0,.995,.22),this.ticketMesh.name="ticket",this.scene.add(this.ticketMesh),this.coin=new lt;const we=new O(new De(.115,.115,.028,18),new Lt({color:14135642,metalness:.85,roughness:.28,emissive:3811848,emissiveIntensity:.25})),nt=new O(new Un(.108,.012,6,18),new Lt({color:15783050,metalness:.9,roughness:.22}));nt.rotation.x=Math.PI/2,this.coin.add(we,nt),this.coin.visible=!1,this.coin.position.set(.2,1.03,.3),this.scene.add(this.coin),this.fluoroTube=new O(new De(.035,.035,1.8,8),new Lt({color:15131296,emissive:13030506,emissiveIntensity:2.2})),this.fluoroTube.rotation.z=Math.PI/2,this.fluoroTube.position.set(0,2.78,.15),this.scene.add(this.fluoroTube),this.scene.add(this.box(1.95,.04,.12,this.mat(2764850,{metal:.4}),0,2.86,.15,!1)),this.intercomGroup=new lt;const Kt=this.mat(11569736,{metal:.7,rough:.5,emissive:3811856,emissiveIntensity:.3,map:this.grimeMap("rust")}),In=this.box(.34,.26,.16,Kt,0,.02,0,!1);this.intercomGroup.add(In);for(let Te=0;Te<5;Te++)this.intercomGroup.add(this.box(.22,.014,.02,this.mat(2760980,{metal:.45}),-.02,-.06+Te*.032,.085,!1));this.intercomLamp=new O(new Zt(.012,8,6),new Lt({color:2498584,emissive:1708554,emissiveIntensity:0,roughness:.85})),this.intercomLamp.position.set(.1,.08,.084),this.intercomLamp.visible=!1,this.intercomGroup.add(this.intercomLamp);const $i=new O(new De(.012,.012,.16,6),this.mat(2764338,{metal:.7,rough:.35}));$i.position.set(-.12,.16,.02),$i.rotation.z=.45,this.intercomGroup.add($i);const Oi=new O(new Zt(.028,7,5),this.mat(1842720,{metal:.4,rough:.5}));Oi.position.set(-.18,.24,.02),this.intercomGroup.add(Oi);const Xs=[];for(let Te=0;Te<=28;Te++){const Ke=Te/28*Math.PI*6;Xs.push(new R(.16+Math.cos(Ke)*.035,-.12-Te*.006,.04+Math.sin(Ke)*.035))}const ys=new O(new Is(new ks(Xs),40,.008,5,!1),this.mat(1316376,{rough:.6}));this.intercomGroup.add(ys),this.intercomGroup.position.set(-1.22,1.07,-.82),this.intercomGroup.rotation.y=.25,this.intercomGroup.scale.setScalar(.9),this.intercomGroup.name="intercom",this.intercomGroup.traverse(Te=>{Te.name="intercom"}),this.scene.add(this.intercomGroup);const Mn=new lt;Mn.name="menu-legacy-props",this.menuLegacyGroup=Mn;const rt=this.mat(6976118,{metal:.62,rough:.55,map:this.grimeMap("rust")}),Ze=this.box(.85,.78,.7,rt,-1.55,1.37,.05);Ze.name="safe",Mn.add(Ze);const Zn=this.box(.72,.64,.04,this.mat(7634048,{metal:.6,rough:.52,map:this.grimeMap("rust")}),-1.55,1.37,.41);Zn.name="safe",Mn.add(Zn);const bs=this.box(.34,.035,.05,this.mat(658446),-1.55,1.57,.44,!1);bs.name="safe",Mn.add(bs);const Jn=new O(new gt(.7,.27),new $t({map:this.safeLedTex}));Jn.position.set(-1.55,1.3,.438),Jn.name="safe",Mn.add(Jn);for(const[Te,Ke]of[[-1.86,1.63],[-1.24,1.63],[-1.86,1.11],[-1.24,1.11]]){const it=new O(new De(.025,.025,.03,6),this.mat(9080982,{metal:.8}));it.rotation.x=Math.PI/2,it.position.set(Te,Ke,.44),it.name="safe",Mn.add(it)}const Qn=this.mat(6964784,{rough:.88,map:this.grimeMap("wood")}),Xt=this.box(1.15,1.15,.08,Qn,1.72,1.55,-.55);Xt.name="shelf",Mn.add(Xt);const jn=this.box(.05,1.2,.46,Qn,1.14,1.55,-.32);jn.name="shelf",Mn.add(jn);const Ms=this.box(.05,1.2,.46,Qn,2.3,1.55,-.32);Ms.name="shelf",Mn.add(Ms);for(let Te=0;Te<3;Te++){const Ke=this.box(1.15,.04,.42,Qn,1.72,1.05+Te*.38,-.32);Ke.name="shelf",Mn.add(Ke)}this.scene.add(Mn),this.priceStickers=[];const xi=document.createElement("canvas");xi.width=256,xi.height=128;const Dn=xi.getContext("2d");Dn.fillStyle="#12080e",Dn.fillRect(0,0,256,128),Dn.font="900 78px Impact, sans-serif",Dn.textAlign="center",Dn.textBaseline="middle",Dn.fillStyle="#ff4f9a",Dn.shadowColor="#ff4f9a",Dn.shadowBlur=18,Dn.fillText("7s",128,68);const Ys=Ed(xi);this.neonSign=new O(new gt(.62,.31),new Lt({map:Ys,emissive:16723834,emissiveIntensity:.15,emissiveMap:Ys,roughness:.4})),this.neonSign.position.set(1.72,2.02,-.48),this.neonSign.visible=!1,this.scene.add(this.neonSign),this.laser=new O(new je(1.35,.012,.02),new $t({color:16720452,transparent:!0,opacity:.9})),this.laser.visible=!1,this.laser.position.set(0,1.02,.22),this.scene.add(this.laser),this.buildRouteMan(),this.buildExplorationRoom(),this.paintSafeLed()}makeRelicProp(e){const t=new lt,i=(a,r)=>new Lt({color:a,metalness:(r==null?void 0:r.metal)??.15,roughness:(r==null?void 0:r.rough)??.6,emissive:(r==null?void 0:r.emissive)??0,emissiveIntensity:(r==null?void 0:r.ei)??1,transparent:(r==null?void 0:r.opacity)!==void 0,opacity:(r==null?void 0:r.opacity)??1}),s=(a,r=0,o=0,l=0)=>(a.position.set(r,o+.03,l),t.add(a),a);if(e==="rigged_scanner"){t.scale.setScalar(1.18);const a=s(new O(new je(.045,.11,.04),i(1711134,{rough:.7})),-.01,.05,.01);a.rotation.x=.35,s(new O(new je(.018,.03,.02),i(12859954)),.012,.07,.03),s(new O(new je(.07,.045,.11),i(1316376,{metal:.35,rough:.45})),0,.115,-.01);const r=s(new O(new je(.078,.05,.04),i(789775,{metal:.3})),0,.12,-.07);r.rotation.x=-.2,s(new O(new je(.07,.016,.018),i(16720452,{emissive:16715816,ei:4.2})),0,.118,.062)}else if(e==="blacklight_bulb")s(new O(new De(.008,.008,.08,5),i(1710618)),0,.16,0),s(new O(new De(.028,.032,.045,8),i(12103840,{metal:.85,rough:.28})),0,.105,0),s(new O(new De(.03,.03,.012,8),i(9077880,{metal:.8,rough:.3})),0,.078,0),s(new O(new Zt(.048,8,6),i(4857984,{emissive:8011263,ei:1.6,rough:.35})),0,.03,0).scale.set(1,1.25,1),s(new O(new Zt(.012,6,4),i(14731519,{emissive:13213951,ei:3})),0,.03,0);else if(e==="magnetic_quarter"){const a=s(new O(new Un(.045,.014,6,10,Math.PI),i(9313832,{metal:.35,rough:.45})),0,.03,0);a.rotation.z=Math.PI,s(new O(new je(.022,.03,.022),i(13686492,{metal:.8,rough:.25})),-.045,.02,0),s(new O(new je(.022,.03,.022),i(13686492,{metal:.8,rough:.25})),.045,.02,0);const r=s(new O(new De(.042,.042,.01,14),i(14015972,{metal:.9,rough:.22})),0,.07,.01);r.rotation.x=Math.PI/2-.45;const o=s(new O(new Un(.04,.005,5,14),i(15922936,{metal:.95,rough:.18})),0,.07,.012);o.rotation.x=-.45}else if(e==="neon_7s"){s(new O(new je(.15,.1,.025),i(1709080,{metal:.45,rough:.4})),0,.07,0),s(new O(new je(.13,.08,.01),i(2756632,{emissive:3803156,ei:.4})),0,.07,.016);const a=i(16732042,{emissive:16723834,ei:2.6,rough:.3});s(new O(new je(.055,.01,.012),a),-.012,.1,.026);const r=s(new O(new je(.01,.055,.012),a),.012,.072,.026);r.rotation.z=-.35,s(new O(new je(.028,.008,.01),a),.038,.055,.026),s(new O(new je(.04,.03,.03),i(2763310,{metal:.5})),0,.012,.01)}else if(e==="copper_penny")for(let a=0;a<4;a++){const r=s(new O(new De(.04,.042,.012,12),i(a%2?11889210:9260584,{metal:.75,rough:.38})),0,.012+a*.014,0);r.rotation.y=a*.3;const o=s(new O(new Un(.04,.004,4,12),i(13666898,{metal:.8,rough:.3})),0,.018+a*.014,0);o.rotation.x=Math.PI/2}else if(e==="razor_blade"){const a=s(new O(new je(.16,.01,.07),i(16054524,{metal:1,rough:.06,emissive:12044500,ei:.85})),0,.028,0);a.rotation.y=.2,a.rotation.z=.44;const r=s(new O(new je(.155,.004,.008),i(16777215,{metal:1,rough:.04,emissive:16777215,ei:1.4})),0,.034,.03);r.rotation.y=.2,r.rotation.z=.44,s(new O(new je(.018,.008,.012),i(1711650)),0,.022,0),s(new O(new je(.012,.008,.01),i(1711650)),-.032,.022,0),s(new O(new je(.012,.008,.01),i(1711650)),.032,.022,0),s(new O(new je(.13,.003,.006),i(16777215,{metal:.9,rough:.1})),0,.024,.026)}else if(e==="loaded_die"){s(new O(new je(.075,.075,.075),i(16052194,{rough:.45})),0,.045,0);const a=i(1709072,{rough:.5}),r=(o,l,c)=>s(new O(new Zt(.007,5,4),a),o,l,c);r(-.02,.062,.039),r(.02,.062,.039),r(0,.045,.039),r(-.02,.028,.039),r(.02,.028,.039),r(-.016,.084,-.014),r(.016,.084,.014),r(.039,.06,-.016),r(.039,.045,0),r(.039,.03,.016)}else if(e==="corner_hustler"){for(let a=0;a<3;a++){const r=s(new O(new je(.12,.006,.055),i(a===1?4164178:3108416,{rough:.7})),0,.012+a*.008,a*.004);r.rotation.y=(a-1)*.08}s(new O(new je(.028,.04,.07),i(13936714,{metal:.85,rough:.28})),0,.028,0),s(new O(new je(.05,.012,.03),i(15786672,{rough:.6})),.02,.036,0)}else if(e==="row_sweeper"){const a=s(new O(new je(.035,.03,.09),i(2761760,{rough:.75})),0,.03,.03);a.rotation.x=-.25,s(new O(new je(.13,.012,.028),i(12964054,{metal:.85,rough:.22})),0,.02,-.03),s(new O(new je(.13,.01,.012),i(1842206,{rough:.8})),0,.012,-.046)}else if(e==="counterfeit_stamp")s(new O(new De(.016,.022,.07,8),i(7029286,{rough:.55})),0,.09,0),s(new O(new Zt(.024,7,5),i(8014378,{rough:.5})),0,.13,0),s(new O(new De(.03,.03,.016,8),i(13214282,{metal:.85,rough:.28})),0,.05,0),s(new O(new je(.07,.022,.05),i(9052208,{rough:.7})),0,.028,0),s(new O(new je(.062,.01,.042),i(12855352,{emissive:5902360,ei:.4})),0,.012,0);else if(e==="ice_veins"){const a=s(new O(new De(.042,.034,.07,8),i(15921386,{rough:.85})),0,.04,0);a.castShadow=!0,s(new O(new De(.044,.044,.01,8),i(14999766,{rough:.8})),0,.076,0);const r=i(12577023,{rough:.15,metal:.05,emissive:4890840,ei:.35,opacity:.82});s(new O(new je(.028,.03,.028),r),-.012,.09,.004).rotation.set(.4,.5,.2),s(new O(new je(.024,.034,.024),r),.014,.095,-.006).rotation.set(-.3,.2,.5);const c=s(new O(new Ol(.018,0),r),0,.108,.01);c.rotation.y=.6}else if(e==="pawned_ring"){const a=s(new O(new Un(.038,.009,6,14),i(14727242,{metal:.9,rough:.22})),0,.05,0);a.rotation.x=Math.PI/2-.5,s(new O(new Ol(.022,0),i(6950944,{metal:.35,rough:.2,emissive:4851732,ei:.6})),0,.085,.012).scale.set(1,.8,1),s(new O(new De(.016,.02,.012,6),i(13938506,{metal:.85,rough:.25})),0,.07,.008)}else s(new O(new je(.08,.06,.06),i(8947848)),0,.04,0);return t}paintSafeLed(){const e=this.safeLedCanvas.getContext("2d");e.fillStyle="#1a0508",e.fillRect(0,0,256,96),e.strokeStyle="#5a141c",e.lineWidth=4,e.strokeRect(4,4,248,88),e.fillStyle="#ff4438",e.font="900 44px Courier New, monospace",e.textAlign="center",e.fillText("LOCKED",128,64),this.safeLedTex.needsUpdate=!0}setLightningOverride(e){this.lightningOverride=e}addRimOutline(e,t=1){const i=this.rimUniform;return e.onBeforeCompile=s=>{s.uniforms.uRimBoost=i,s.fragmentShader=`uniform float uRimBoost;
`+s.fragmentShader.replace("#include <dithering_fragment>",`float _fres = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 2.35);
          gl_FragColor.rgb += vec3(0.54, 0.62, 0.68) * _fres * (uRimBoost * ${t.toFixed(2)});
          #include <dithering_fragment>`)},e}makeRouteManTex(e){const t=document.createElement("canvas");t.width=128,t.height=128;const i=t.getContext("2d");let s=e==="coat"?41:e==="hood"?59:73;const a=()=>(s=s*16807%2147483647,s%1e3/1e3);if(e==="coat"||e==="hood"){i.fillStyle=e==="hood"?"#262829":"#2d3032",i.fillRect(0,0,128,128);for(let l=0;l<128;l+=2){const c=Math.floor(34+a()*24);i.fillStyle=`rgba(${c},${c},${c},0.42)`,i.fillRect(l,0,1,128)}for(let l=0;l<128;l+=2){const c=Math.floor(24+a()*20);i.fillStyle=`rgba(${c},${c},${c},0.34)`,i.fillRect(0,l,128,1)}for(let l=0;l<28;l++){const c=a()*128,d=a()*128,h=8+a()*24,u=5+a()*20;i.fillStyle=a()>.44?"rgba(84,86,88,0.28)":"rgba(12,13,14,0.48)",i.fillRect(c,d,h,u)}for(let l=0;l<12;l++){const c=a()*128,d=a()*128,h=(a()-.5)*46,u=16+a()*34;i.lineWidth=3,i.strokeStyle="rgba(10,11,12,0.72)",i.beginPath(),i.moveTo(c,d),i.lineTo(c+h,d+u),i.stroke(),i.lineWidth=1.5,i.strokeStyle="rgba(96,98,100,0.38)",i.beginPath(),i.moveTo(c+2,d),i.lineTo(c+h+2,d+u),i.stroke()}const o=(l,c,d,h)=>{i.strokeStyle="rgba(8,9,10,0.92)",i.lineWidth=3,i.beginPath(),i.moveTo(l,c),i.lineTo(d,h),i.stroke(),i.strokeStyle="rgba(162,165,166,0.80)",i.lineWidth=1.8,i.setLineDash([4,3]),i.beginPath(),i.moveTo(l+2.5,c),i.lineTo(d+2.5,h),i.stroke(),i.setLineDash([])};e==="coat"?(o(32,0,32,128),o(96,0,96,128),o(0,42,128,42),o(0,92,128,92)):(o(64,0,64,128),o(20,0,24,128),o(108,0,104,128));for(let l=0;l<280;l++){const c=Math.floor(18+a()*56);i.fillStyle=`rgba(${c},${c},${c},0.34)`,i.fillRect(a()*128,a()*128,2,2)}}else{i.fillStyle="#909392",i.fillRect(0,0,128,128);for(let o=0;o<420;o++){const l=Math.floor(114+a()*52);i.fillStyle=`rgba(${l},${l+2},${l+1},0.38)`,i.fillRect(a()*128,a()*128,2,2)}i.strokeStyle="rgba(34,35,34,0.68)",i.lineWidth=1.8;for(let o=0;o<12;o++){const l=10+o*10+a()*3;i.beginPath(),i.moveTo(0,l),i.quadraticCurveTo(64,l+(a()-.5)*6,128,l+(a()-.5)*4),i.stroke()}i.strokeStyle="rgba(42,43,42,0.72)",i.lineWidth=1.6;for(const o of[38,64,90])i.beginPath(),i.moveTo(o,12),i.lineTo(o,116),i.stroke();for(let o=0;o<10;o++)i.fillStyle="rgba(176,178,176,0.20)",i.fillRect(a()*96,a()*108,14+a()*18,5+a()*6)}const r=new Mt(t);return r.magFilter=st,r.minFilter=st,r.wrapS=os,r.wrapT=os,r.colorSpace=Je,r}makeLoftGeo(e,t=16,i=!1,s=!1){const a=[],r=[],o=[],l=t+1;for(let d=0;d<e.length;d++){const h=e[d],u=d/Math.max(1,e.length-1),f=h.cx??0,g=h.cz??0,x=h.shoulder??0,p=h.tiltZ??0,m=h.fold??0;for(let S=0;S<=t;S++){const E=S/t,_=E*Math.PI*2,A=Math.cos(_),b=Math.sin(_),v=m*(Math.sin(_*5+d*.85)*.55+Math.cos(_*3-d*.5)*.45),T=b>0?1+.05*b:1-.06*-b,L=f+A*(h.rx+v),C=g+b*(h.rz*T+v*.55),U=h.y-x*Math.pow(Math.abs(A),1.8)+p*A;a.push(L,U,C),r.push(E*2,u*2)}}for(let d=0;d<e.length-1;d++)for(let h=0;h<t;h++){const u=d*l+h,f=u+1,g=(d+1)*l+h,x=g+1;o.push(u,g,f,f,g,x)}if(i&&e.length>0){const d=e[e.length-1],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,1);const u=(e.length-1)*l;for(let f=0;f<t;f++)o.push(u+f,h,u+f+1)}if(s&&e.length>0){const d=e[0],h=a.length/3;a.push(d.cx??0,d.y,d.cz??0),r.push(.5,0);for(let u=0;u<t;u++)o.push(u+1,h,u)}const c=new pn;return c.setAttribute("position",new _t(a,3)),c.setAttribute("uv",new _t(r,2)),c.setIndex(o),c.computeVertexNormals(),c}makeTaperedTubeGeo(e,t,i=12,s=10){const a=new ks(e),r=a.computeFrenetFrames(i,!1),o=[],l=[],c=[],d=s+1;for(let u=0;u<=i;u++){const f=u/i,g=a.getPointAt(f),x=r.normals[u],p=r.binormals[u];for(let m=0;m<=s;m++){const S=m/s,E=S*Math.PI*2,_=t(f,E),A=Math.sin(E),b=Math.cos(E),v=g.x+_*(b*x.x+A*p.x),T=g.y+_*(b*x.y+A*p.y),L=g.z+_*(b*x.z+A*p.z);o.push(v,T,L),l.push(S,f*2)}}for(let u=0;u<i;u++)for(let f=0;f<s;f++){const g=u*d+f,x=g+1,p=(u+1)*d+f,m=p+1;c.push(g,p,x,x,p,m)}const h=new pn;return h.setAttribute("position",new _t(o,3)),h.setAttribute("uv",new _t(l,2)),h.setIndex(c),h.computeVertexNormals(),h}buildGlovedHand(e,t,i,s){const a=new lt,r=new O(new De(.048,.062,.155,10),i);r.rotation.x=Math.PI/2,r.position.set(0,.008,-.072),a.add(r);const o=new O(new Un(.053,.0085,6,12),s);o.position.set(0,.008,-.03),a.add(o);const l=new je(.128,.044,.104,4,2,4),c=l.attributes.position;for(let x=0;x<c.count;x++){let p=c.getX(x),m=c.getY(x),S=c.getZ(x);const E=(S+.052)/.104;p*=.82+E*.22;const _=1-Math.pow(Math.abs(p)/.072,2)*.26;m*=_,m>0&&(m+=Math.sin(E*Math.PI)*.008),c.setXYZ(x,p,m,S)}l.computeVertexNormals();const d=new O(l,t);d.position.set(0,.008,.022),a.add(d);for(const x of[-.028,0,.028]){const p=new O(new je(.005,.006,.072),s);p.position.set(x,.031,.022),a.add(p)}const h=[{x:-.056*e,len:.082,r:.0112,splay:-.01*e,drop:.008},{x:-.019*e,len:.094,r:.0118,splay:-.003*e,drop:.01},{x:.019*e,len:.088,r:.0114,splay:.004*e,drop:.009},{x:.054*e,len:.072,r:.0102,splay:.012*e,drop:.007}];for(const x of h){const p=new O(new Zt(x.r*1.15,7,6),t);p.scale.set(1,.78,1),p.position.set(x.x,.018,.07),a.add(p);const m=[new R(x.x,.014,.07),new R(x.x+x.splay*.55,.006,.07+x.len*.55),new R(x.x+x.splay,-x.drop,.07+x.len)],S=this.makeTaperedTubeGeo(m,_=>x.r*(1-_*.18),6,8);a.add(new O(S,t));const E=new O(new Zt(x.r*.85,7,6),t);E.position.set(x.x+x.splay,-x.drop,.07+x.len),a.add(E)}const u=[new R(-.062*e,.008,.006),new R(-.098*e,.002,.048),new R(-.106*e,-.012,.088)],f=this.makeTaperedTubeGeo(u,x=>.0135*(1-x*.18),6,8);a.add(new O(f,t));const g=new O(new Zt(.0112,7,6),t);return g.position.set(-.106*e,-.012,.088),a.add(g),a}makeTellerGlassTex(){const e=document.createElement("canvas");e.width=512,e.height=384;const t=e.getContext("2d");let i=317;const s=()=>(i=i*16807%2147483647,i%1e3/1e3);t.fillStyle="rgba(18, 24, 22, 0.14)",t.fillRect(0,0,512,384);const a=t.createRadialGradient(256,184,116,256,192,312);a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(.78,"rgba(24, 30, 26, 0.16)"),a.addColorStop(1,"rgba(12, 16, 14, 0.48)"),t.fillStyle=a,t.fillRect(0,0,512,384),t.save(),t.fillStyle="rgba(218, 232, 222, 0.13)",t.beginPath(),t.moveTo(36,0),t.lineTo(108,0),t.lineTo(28,384),t.lineTo(-28,384),t.closePath(),t.fill(),t.fillStyle="rgba(226, 238, 228, 0.17)",t.beginPath(),t.moveTo(128,0),t.lineTo(156,0),t.lineTo(72,384),t.lineTo(48,384),t.closePath(),t.fill(),t.fillStyle="rgba(214, 228, 220, 0.11)",t.beginPath(),t.moveTo(328,0),t.lineTo(384,0),t.lineTo(284,384),t.lineTo(232,384),t.closePath(),t.fill(),t.fillStyle="rgba(232, 242, 236, 0.15)",t.beginPath(),t.moveTo(404,0),t.lineTo(424,0),t.lineTo(328,384),t.lineTo(310,384),t.closePath(),t.fill(),t.restore();const r=(l,c,d,h)=>{const u=t.createRadialGradient(l,c+d*.3,0,l,c+d*.25,d*1.45);u.addColorStop(0,`rgba(8, 12, 12, ${(h*.58).toFixed(2)})`),u.addColorStop(1,"rgba(8, 12, 12, 0)"),t.fillStyle=u,t.beginPath(),t.ellipse(l,c+d*.24,d*1.32,d*1.5,0,0,Math.PI*2),t.fill();const f=t.createRadialGradient(l-d*.16,c+d*.18,d*.08,l,c,d*1.15);f.addColorStop(0,`rgba(238, 248, 244, ${Math.min(.95,h*1.05).toFixed(2)})`),f.addColorStop(.52,`rgba(198, 214, 210, ${(h*.48).toFixed(2)})`),f.addColorStop(1,"rgba(186, 204, 200, 0)"),t.fillStyle=f,t.beginPath(),t.ellipse(l,c,d,d*1.24,0,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(248, 255, 252, ${Math.min(.92,h*.95).toFixed(2)})`,t.beginPath(),t.arc(l-d*.18,c+d*.26,Math.max(.8,d*.3),0,Math.PI*2),t.fill()};for(let l=0;l<36;l++){let c=16+s()*480;const d=s()*250,h=52+s()*112,u=8,f=[[c,d]];for(let m=1;m<=u;m++)c+=(s()-.46)*5.2,f.push([c,d+h*m/u]);const g=.3+s()*.22,x=1.7+s()*1.1;t.strokeStyle=`rgba(10, 14, 14, ${(g*.45).toFixed(2)})`,t.lineWidth=x+1.4,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(f[0][0]+1.2,f[0][1]);for(let m=1;m<f.length;m++)t.lineTo(f[m][0]+1.2,f[m][1]);t.stroke();const p=t.createLinearGradient(f[0][0],d,c,d+h);p.addColorStop(0,"rgba(208, 224, 220, 0)"),p.addColorStop(.28,`rgba(216, 232, 228, ${(g*.72).toFixed(2)})`),p.addColorStop(1,`rgba(238, 248, 244, ${Math.min(.85,g*1.32).toFixed(2)})`),t.strokeStyle=p,t.lineWidth=x,t.beginPath(),t.moveTo(f[0][0],f[0][1]);for(let m=1;m<f.length;m++)t.lineTo(f[m][0],f[m][1]);t.stroke(),r(c,d+h,3.4+s()*2.6,.62+s()*.28)}for(let l=0;l<120;l++){const c=12+s()*488,d=10+s()*364,h=2+s()*2.8;r(c,d,h,.42+s()*.34)}const o=new Mt(e);return o.magFilter=An,o.minFilter=An,o.colorSpace=Je,o}buildTellerWindow(){const e=new lt;e.name="teller-window";const t=this.mat(3554109,{metal:.25,rough:.78,map:this.grimeMap("rust"),emissive:526859,emissiveIntensity:.25}),i=this.mat(5396571,{metal:.3,rough:.7,emissive:790032,emissiveIntensity:.22}),s=this.mat(1316376,{rough:.95}),a=this.mat(5001814,{metal:.36,rough:.66,map:this.grimeMap("rust"),emissive:790032,emissiveIntensity:.24}),r=this.mat(6449776,{metal:.42,rough:.58,map:this.grimeMap("rust"),emissive:1053462,emissiveIntensity:.24}),o=new $t({color:395016}),l=this.mat(3813928,{rough:.9,metal:.04,map:this.grimeMap("wall"),emissive:526085,emissiveIntensity:.18});this.mat(4475212,{metal:.2,rough:.88,emissive:658445,emissiveIntensity:.22});const c=-1.55,d=-1.04,h=1.04,u=1.6,f=2.5,g=h-d,x=f-u,p=(f+u)*.5;for(const b of[d,h])e.add(this.box(.095,x+.55,.12,t,b,p-.12,c,!1)),e.add(this.box(.016,x,.08,i,b+(b<0?.052:-.052),p,c+.025,!1)),e.add(this.box(.014,x,.04,s,b+(b<0?.062:-.062),p,c+.01,!1));e.add(this.box(g+.24,.09,.13,t,0,f+.032,c,!1)),e.add(this.box(g,.016,.08,i,0,f-.012,c+.025,!1)),e.add(this.box(g+.22,.03,.09,t,0,u,c,!1)),e.add(this.box(g,.008,.06,i,0,u+.016,c+.022,!1));const m=.54,S=Math.max(.1,h-m);for(const b of[-1,1]){const v=b*(m+S*.5);e.add(this.box(S,.3,.14,l,v,u-.165,c+.02,!1)),e.add(this.box(S,.028,.18,t,v,u-.02,c+.03,!1))}const E=this.makeTellerGlassTex(),_=new O(new gt(g-.06,x-.03),new $t({map:E,transparent:!0,depthWrite:!1,opacity:1}));_.position.set(0,p,c+.012),_.renderOrder=2,e.add(_),e.add(this.box(g+.26,.66,.26,l,0,u-.5,c+.06,!1));const A=m*2;e.add(this.box(A+.14,.036,.13,r,0,u-.03,c+.025,!1)),e.add(this.box(A-.02,.145,.06,o,0,u-.115,c-.01,!1));for(const b of[-1,1])e.add(this.box(.062,.195,.13,r,b*(m+.028),u-.115,c+.025,!1));e.add(this.box(A+.02,.038,.54,a,0,u-.195,c+.14,!1)),e.add(this.box(A+.1,.048,.056,r,0,u-.18,c+.4,!1));for(const b of[-1,1])e.add(this.box(.048,.088,.44,a,b*(m+.006),u-.152,c+.19,!1)),e.add(this.box(.018,.092,.44,r,b*(m+.024),u-.148,c+.19,!1));e.visible=!1,this.scene.add(e)}buildHeavyHood(e,t){const i=new lt,s=11,a=18,r=[],o=[],l=[],c=a+1;for(let f=0;f<s;f++){const g=f/(s-1),x=-.07+g*.44;let p,m;if(g<.25){const E=g/.25;p=.275-E*.085,m=.205-E*.045}else if(g<.72){const E=(g-.25)/.47;p=.19+Math.sin(E*Math.PI)*.025,m=.165+Math.sin(E*Math.PI)*.032}else{const E=(g-.72)/.28;p=.19*(1-E*.88),m=.165*(1-E*.75)}const S=.77*Math.PI+(g>.75?(g-.75)/.25*.23*Math.PI:0);for(let E=0;E<=a;E++){const _=E/a,A=-S+_*(S*2),b=Math.sin(A),v=Math.cos(A),T=Math.sin(A*5+g*2.2)*.013*(1-g*.5)+Math.cos(A*3-g*3)*.011;let L=b*(p+T),C=-v*(m+T*.7),U=x;const N=Math.pow(Math.abs(_-.5)*2,2.2);if(g>.18&&g<.92&&(C+=N*(.042+Math.sin(g*Math.PI)*.028)),L-=g*.014,g>.65){const P=(g-.65)/.35;U+=P*.024*(1-Math.abs(b)*.7),C-=P*.028*Math.max(0,v)}if(g<.28){const P=1-g/.28;U-=P*.045*Math.abs(b)}r.push(L,U,C),o.push(_*2,g*2)}}for(let f=0;f<s-1;f++)for(let g=0;g<a;g++){const x=f*c+g,p=x+1,m=(f+1)*c+g,S=m+1;l.push(x,p,m,p,S,m)}const d=new pn;d.setAttribute("position",new _t(r,3)),d.setAttribute("uv",new _t(o,2)),d.setIndex(l),d.computeVertexNormals(),i.add(new O(d,e));for(const f of[-1,1]){const g=[new R(f*.012-.01,.382,.142),new R(f*.115-.008,.305,.146),new R(f*.168-.005,.175,.128),new R(f*.175,.035,.118),new R(f*.215,-.055,.078)],x=this.makeTaperedTubeGeo(g,(p,m)=>(.03+p*.018)*(1+.26*Math.cos(m*2+p*4)),12,8);i.add(new O(x,e))}const h=new O(new Zt(.118,12,10),t);h.scale.set(.86,1.24,.96),h.position.set(0,.175,.015),i.add(h);const u=new O(new De(.125,.155,.24,10),t);return u.position.set(0,.06,0),i.add(u),i}buildRouteMan(){const e=new lt,t=this.makeRouteManTex("coat"),i=this.makeRouteManTex("hood"),s=this.makeRouteManTex("glove"),a=this.addRimOutline(this.mat(12895940,{rough:.9,metal:.02,map:t,emissive:789773,emissiveIntensity:.26}),.95),r=this.addRimOutline(this.mat(10132634,{rough:.92,metal:.02,map:t,emissive:526601,emissiveIntensity:.22}),.85),o=this.addRimOutline(this.mat(11711666,{rough:.9,metal:.02,map:i,emissive:592394,emissiveIntensity:.24}),1.15);o.side=un;const l=new $t({color:263430}),c=this.mat(10791079,{rough:.88,metal:0,map:s,emissive:2763820,emissiveIntensity:.38}),d=this.mat(8290945,{rough:.9,metal:0,map:s,emissive:1974304,emissiveIntensity:.32}),h=this.mat(5001296,{rough:.92,metal:0,emissive:1053202,emissiveIntensity:.22}),u=this.makeLoftGeo([{y:.56,rx:.305,rz:.168,cz:-.05,fold:.014},{y:.8,rx:.3,rz:.168,cz:-.035,fold:.012},{y:1.04,rx:.312,rz:.176,cz:-.01,fold:.011},{y:1.24,rx:.34,rz:.188,cz:.022,tiltZ:.014,fold:.009},{y:1.37,rx:.362,rz:.186,cz:.042,shoulder:.02,tiltZ:.022,fold:.007},{y:1.44,rx:.328,rz:.162,cz:.048,shoulder:.034,tiltZ:.02,fold:.005},{y:1.5,rx:.225,rz:.135,cz:.054,shoulder:.022,tiltZ:.012},{y:1.55,rx:.145,rz:.12,cz:.058}],16,!0,!1);e.add(new O(u,a));const f=[new R(.018,1.49,.172),new R(.014,1.32,.205),new R(.01,1.12,.192),new R(.008,.94,.172)],g=this.makeTaperedTubeGeo(f,(N,P)=>.034*(1+.45*Math.cos(P*2)),10,6);e.add(new O(g,r));const x=[new R(-.31,1.34,.07),new R(-.16,1.37,.175),new R(0,1.38,.195),new R(.16,1.39,.175),new R(.31,1.37,.07)],p=this.makeTaperedTubeGeo(x,()=>.014,12,6);e.add(new O(p,r));for(const N of[-1,1]){const P=N===1?.022:-.016,W=N===1?.024:0,K=N===1?-.015:0,te=new Zt(.114,10,8);te.scale(1.06,.94,1.08);const V=new O(te,a);V.position.set(N*.298,1.35+P,.032),e.add(V);const re=[new R(N*.284,1.36+P,.024),new R(N*.344,1.23+P*.5,.062),new R(N*.326,1.12,.145),new R(N*.264,1.115,.265+W*.4),new R(N*.222+K,1.12,.395+W*.5)],G=this.makeTaperedTubeGeo(re,(Ee,Ie)=>{const Q=.104*(1-Ee)+.066*Ee,ge=Math.exp(-Math.pow((Ee-.46)*5,2))*.012*Math.sin(Ie*3);return Q+ge},14,10);e.add(new O(G,a));const ie=new O(new De(.068,.074,.075,10),r);ie.position.set(N*.222+K,1.122,.405+W*.5),ie.rotation.set(Math.PI/2+.06,0,N*.22),this.collectorCoatCuffs.push(ie),e.add(ie),!this.collectorGloveMat&&c instanceof Lt&&(this.collectorGloveMat=c,this.collectorGloveSeatedHex=c.color.getHex()),!this.collectorCuffMat&&d instanceof Lt&&(this.collectorCuffMat=d,this.collectorCuffSeatedHex=d.color.getHex());const se=this.buildGlovedHand(N,c,d,h);se.position.set(N*.2+K,1.122,.562+W),se.rotation.set(.18,-N*.26,N*.04),se.scale.setScalar(1.18),this.collectorHands.push({obj:se,side:N,seatedX:N*.2+K,seatedY:1.122,seatedZ:.562+W}),e.add(se)}const m=this.buildHeavyHood(o,l);this.collectorHood=m,m.position.set(-.008,1.54,.068),m.rotation.set(.14,-.06,.055),e.add(m),e.rotation.y=.065,e.position.set(0,this.routeManBaseY,-2.02),e.scale.setScalar(1.04),e.visible=!1,e.name="route-man",this.routeMan=e,this.scene.add(e);const S=new Pt(14475486,1.35,2.2,1.65);S.position.set(0,1.52,-1.06),S.name="route-man-lamp",S.visible=!1,this.scene.add(S);const E=new Pt(15132902,6.2,4.6,1.25);E.position.set(.76,2.58,-2.38),E.name="route-man-rim",E.visible=!1,this.scene.add(E);const _=new Pt(15247464,1.8,2.8,1.5);_.position.set(-.95,2.02,-.45),e.add(_);const A=new Pt(15001316,2.45,3.6,1.35);A.position.set(-.52,1.72,.82),e.add(A),this.lightningKey=new Pt(14215418,0,1.45,2),this.lightningKey.position.set(-.38,1.98,.14),e.add(this.lightningKey),this.lightningBack=new Pt(13164799,0,2.6,1.6),this.lightningBack.position.set(.52,2.15,-.62),e.add(this.lightningBack);const b=document.createElement("canvas");b.width=128,b.height=128;const v=b.getContext("2d"),T=v.createLinearGradient(0,0,0,128);T.addColorStop(0,"rgba(196, 220, 246, 0.92)"),T.addColorStop(.45,"rgba(162, 192, 224, 0.78)"),T.addColorStop(.82,"rgba(110, 138, 168, 0.35)"),T.addColorStop(1,"rgba(60, 80, 102, 0.0)"),v.fillStyle=T,v.fillRect(0,0,128,128);const L=v.createRadialGradient(42,34,6,42,34,54);L.addColorStop(0,"rgba(235, 246, 255, 0.55)"),L.addColorStop(1,"rgba(235, 246, 255, 0)"),v.fillStyle=L,v.fillRect(0,0,128,128);const C=new Mt(b);C.colorSpace=Je,this.lightningSkyMat=new $t({map:C,transparent:!0,opacity:0,depthWrite:!1});const U=new O(new gt(4.8,2),this.lightningSkyMat);U.position.set(0,1.85,-1.65),e.add(U),this.buildTellerWindow()}registerInteractable(e,t,i,s,a,r,o){o.userData.interactId=e,o.traverse(l=>{l.userData.interactId=e}),this.interactables.push({id:e,label:t,note:i,anchor:s,focusPos:a,focusLook:r,meshes:[o]})}drawMarkOnCanvas(e,t,i,s,a){e.save(),e.strokeStyle="#621812",e.lineWidth=Math.max(2,a*.22),e.lineCap="round",e.lineJoin="round",t==="window"?(e.beginPath(),e.arc(i,s,a*.85,0,Math.PI*2),e.stroke(),e.lineWidth=Math.max(1.2,a*.12),e.beginPath(),e.arc(i-a*.15,s-a*.1,a*.45,Math.PI*.9,Math.PI*1.55),e.stroke()):t==="shelf"?(e.beginPath(),e.moveTo(i,s-a*.88),e.lineTo(i+a*.88,s+a*.78),e.lineTo(i-a*.88,s+a*.78),e.closePath(),e.stroke(),e.lineWidth=Math.max(1.2,a*.12),e.beginPath(),e.moveTo(i,s-a*.22),e.lineTo(i,s+a*.42),e.stroke()):(e.beginPath(),e.moveTo(i-a*.76,s-a*.76),e.lineTo(i+a*.76,s+a*.76),e.moveTo(i+a*.76,s-a*.76),e.lineTo(i-a*.76,s+a*.76),e.stroke()),e.restore()}redrawBreakerSign(e){if(!this.breakerSignCanvas||!this.breakerSignTex)return;const t=this.breakerSignCanvas.getContext("2d");t.fillStyle=e?"#5f8c54":"#c89b2a",t.fillRect(0,0,128,48),t.fillStyle="#141414",t.fillRect(4,4,120,40),t.fillStyle=e?"#4e7c44":"#987c2c",t.fillRect(8,8,112,32),t.fillStyle="#141311",t.font="bold 12px monospace",t.fillText("MAIN BREAKER",18,22),t.font="bold 10px monospace",t.fillText(e?"240V - LIVE":"240V - POWER CUT",e?28:14,36),this.breakerSignTex.needsUpdate=!0}redrawSafeLed(e){const t=this.safeLedCanvas.getContext("2d");t.fillStyle="#0e0a0c",t.fillRect(0,0,256,96),t.strokeStyle=e?"#1d5a2e":"#5a141c",t.lineWidth=4,t.strokeRect(4,4,248,88),t.fillStyle=e?"#52e87a":"#ff4438",t.font="900 44px Courier New, monospace",t.textAlign="center",t.textBaseline="middle",t.fillText(e?"OPEN":"LOCKED",128,50),this.safeLedTex.needsUpdate=!0}createOldTicketCanvas(e,t="stuck"){const i=document.createElement("canvas");i.width=192,i.height=108;const s=i.getContext("2d");if(s.fillStyle="#8a7e64",s.fillRect(0,0,192,108),s.fillStyle="rgba(38,28,16,0.24)",s.fillRect(0,0,192,14),s.fillRect(0,92,192,16),s.beginPath(),s.arc(36,86,28,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(164,24,24,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(28,20,12,0.35)",s.lineWidth=2,s.beginPath(),s.moveTo(118,0),s.lineTo(148,108),s.stroke(),s.fillStyle="#481f18",s.fillRect(6,6,180,24),s.strokeStyle="rgba(28,20,12,0.82)",s.lineWidth=3,s.strokeRect(3,3,186,102),s.fillStyle="#b8ab8e",s.font="bold 13px monospace",s.fillText("CASH DROP · VOID",14,23),t!=="stuck"&&t!=="scratchable")s.fillStyle="#cfc3a4",s.fillRect(14,38,86,48),s.strokeStyle="#3a2d1c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.fillStyle="#6e1c16",s.font="bold 36px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(t,57,63),s.textAlign="start",s.textBaseline="alphabetic";else if(t==="stuck"){s.fillStyle="#3a3833",s.fillRect(14,38,86,48),s.strokeStyle="#221e18",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(110,104,92,0.28)",s.lineWidth=3;for(let a=18;a<98;a+=11)s.beginPath(),s.moveTo(a,40),s.lineTo(a-8,84),s.stroke();s.fillStyle="#9c937f",s.font="bold 11px monospace",s.textAlign="center",s.textBaseline="middle",s.fillText("STUCK",57,62),s.textAlign="start",s.textBaseline="alphabetic"}else{s.fillStyle="#565a5c",s.fillRect(14,38,86,48),s.strokeStyle="#282b2c",s.lineWidth=2,s.strokeRect(14,38,86,48),s.strokeStyle="rgba(165,172,174,0.30)",s.lineWidth=2;for(let a=20;a<92;a+=12)s.beginPath(),s.moveTo(a,44),s.lineTo(a-6,80),s.stroke();s.fillStyle="#1e1913",s.font="bold 11px monospace",s.fillText("SCRATCH",32,66)}s.strokeStyle="rgba(98,24,18,0.58)",s.lineWidth=1.5,s.strokeRect(112,36,36,34),this.drawMarkOnCanvas(s,e,130,53,12),s.fillStyle="#261d14",s.font="bold 8px monospace",s.fillText("NO.0419",152,49),s.fillText("$50 MAX",152,62);for(let a=108;a<180;a+=4)s.fillRect(a,74,a%8===0?2.5:1.2,16);return i}makeOldTicketMesh(e,t){const i=new lt,s=this.createOldTicketCanvas(e,"stuck"),a=new Mt(s);a.magFilter=st,a.minFilter=st,a.colorSpace=Je;const r=new O(new je(.28,.005,.16),this.mat(9208426,{rough:.98,map:a}));i.add(r);const o=new O(new je(.056,.005,.02),this.mat(4932404,{rough:.99,metal:0}));return o.position.set(0,.004,-.076),o.rotation.y=.1,i.add(o),i}buildExplorationRoom(){const e=this.mat(6182988,{rough:.94,map:this.grimeMap("wall"),emissive:723464,emissiveIntensity:.22}),t=this.mat(2631202,{rough:.88}),i=this.mat(3159610,{metal:.45,rough:.65,map:this.grimeMap("rust")}),s=this.mat(6049072,{metal:.42,rough:.68}),a=this.mat(2761758,{rough:.92,map:this.grimeMap("wood")}),r=(Y,Ae)=>{const ut=new lt;ut.add(this.box(Y,Ae,.025,i,0,0,0,!1)),ut.add(this.box(Y-.04,Ae-.04,.015,this.mat(1316376,{rough:.95}),0,0,.008,!1));const zt=Math.max(3,Math.floor(Ae/.045));for(let on=0;on<zt;on++){const ws=Ae*.38-on/Math.max(1,zt-1)*(Ae*.76),Qi=this.box(Y-.05,.014,.022,this.mat(4607056,{metal:.4,rough:.6}),0,ws,.014,!1);Qi.rotation.x=.45,ut.add(Qi)}return ut},o=new lt;o.name="window-wall-panels",o.add(this.box(2.04,3.15,.14,e,-2.1,1.56,-1.56,!1)),o.add(this.box(2.04,3.15,.14,e,2.1,1.56,-1.56,!1)),o.add(this.box(2.26,.58,.14,e,0,2.83,-1.56,!1)),o.add(this.box(2.26,1.24,.14,e,0,.62,-1.56,!1)),o.add(this.box(2.04,.12,.16,t,-2.1,.06,-1.55,!1)),o.add(this.box(2.04,.12,.16,t,2.1,.06,-1.55,!1));const l=this.mat(4607314,{metal:.52,rough:.55});o.add(this.box(6.1,.045,.04,t,0,1.18,-1.48,!1)),o.add(this.box(6.2,.12,.18,a,0,2.98,-1.44,!1)),o.add(this.box(2.34,.065,.12,i,0,2.58,-1.48,!1)),o.add(this.box(2.6,.028,.028,l,0,2.84,-1.47,!1)),o.add(this.box(.028,.34,.028,l,-.58,2.74,-1.47,!1)),o.add(this.box(.028,.24,.028,l,0,2.92,-1.47,!1)),o.add(this.box(.11,.11,.05,i,0,2.84,-1.46,!1));const c=r(.42,.22);c.position.set(.56,2.74,-1.47),o.add(c);const d=new lt;d.add(this.box(.1,.08,.06,i,0,.04,0,!1));const h=this.box(.11,.09,.22,this.mat(5920848,{rough:.72,map:this.grimeMap("rust")}),0,-.02,.12,!1);h.rotation.x=.24,h.rotation.y=.16,d.add(h);const u=new O(new De(.026,.028,.04,8),this.mat(1447962,{metal:.5,rough:.3}));u.rotation.x=Math.PI/2+.24,u.position.set(.02,-.045,.23),d.add(u);const f=new O(new Zt(.009,6,6),new Lt({color:16724008,emissive:14687252,emissiveIntensity:1.8}));f.position.set(-.02,-.01,.23),d.add(f),d.position.set(-.56,2.74,-1.46),o.add(d);const g=document.createElement("canvas");g.width=192,g.height=40;const x=g.getContext("2d");x.fillStyle="#262824",x.fillRect(0,0,192,40),x.strokeStyle="#8a7e5c",x.lineWidth=3,x.strokeRect(3,3,186,34),x.fillStyle="#c8b88a",x.font="bold 15px monospace",x.textAlign="center",x.fillText("EXIT 44 · BOOTH 02",96,26);const p=new Mt(g);p.magFilter=st,p.colorSpace=Je;const m=new O(new gt(.56,.12),this.mat(12103836,{rough:.85,map:p}));m.position.set(0,2.52,-1.47),o.add(m);const S=document.createElement("canvas");S.width=512,S.height=160;const E=S.getContext("2d"),_=E.createLinearGradient(0,0,0,160);_.addColorStop(0,"#12100e"),_.addColorStop(.22,"#2a2621"),_.addColorStop(.85,"#23201c"),_.addColorStop(1,"#0d0b09"),E.fillStyle=_,E.fillRect(0,0,512,160);let A=773;const b=()=>(A=A*1664525+1013904223>>>0,A/4294967296);for(let Y=0;Y<1800;Y++){const Ae=Math.floor(18+b()*44);E.fillStyle="rgba("+Ae+","+Math.floor(Ae*.92)+","+Math.floor(Ae*.8)+",0.16)",E.fillRect(b()*512,b()*160,2+b()*10,1+b()*4)}for(let Y=0;Y<24;Y++){const Ae=100+b()*312,ut=24+b()*88;E.fillStyle="rgba(48,22,12,0.28)",E.fillRect(Ae,0,2+b()*5,ut)}E.fillStyle="rgba(8,7,6,0.72)";for(const Y of[138,374]){E.fillRect(Y,0,3,160);for(let Ae=18;Ae<150;Ae+=28)E.fillStyle="rgba(10,9,8,0.85)",E.beginPath(),E.arc(Y-9,Ae,2.5,0,Math.PI*2),E.fill(),E.beginPath(),E.arc(Y+11,Ae,2.5,0,Math.PI*2),E.fill()}const v=new Mt(S);v.colorSpace=Je;const T=new O(new gt(2.3,.42),this.mat(8156264,{rough:.88,metal:.22,map:v}));T.position.set(0,1.15,-1.356),o.add(T),o.add(this.box(2.32,.035,.14,this.mat(3552304,{metal:.35,rough:.78,map:this.grimeMap("rust")}),0,1.355,-1.38,!1));const L=document.createElement("canvas");L.width=128,L.height=96;const C=L.getContext("2d");C.fillStyle="#7a7058",C.fillRect(0,0,128,96),C.fillStyle="rgba(28,20,12,0.28)",C.fillRect(0,0,128,12),C.fillRect(0,82,128,14),C.fillStyle="#461b16",C.fillRect(6,6,116,22),C.fillStyle="#b8ae94",C.font="bold 11px monospace",C.fillText("EXACT CHANGE",16,21),C.fillStyle="#241d15",C.font="bold 9px monospace",C.fillText("NO BILLS OVER $20",12,46),C.fillText("AFTER MIDNIGHT",18,62),C.fillText("GLASS STAYS SHUT",14,78);const U=new Mt(L);U.magFilter=st,U.colorSpace=Je;const N=new O(new gt(.24,.18),this.mat(8156258,{rough:.96,map:U}));N.position.set(.38,1.18,-1.348),N.rotation.z=-.04,o.add(N);const P=this.makeOldTicketMesh("window","#8a7e64");P.position.set(-.38,1.18,-1.348),P.rotation.set(Math.PI/2,0,.05),o.add(P),this.oldTicketMeshes.window=P.children[0],this.registerInteractable("ticket_window","Old Ticket (Window)","A stained scratch-off ticket taped to the panel below the window.",new R(-.38,1.18,-1.33),new R(-.38,1.18,-.6),new R(-.38,1.07,-1.35),P);const W=new O(new je(1.08,.24,.46),new $t({visible:!1}));W.position.set(0,1.46,-1.3),o.add(W);const K=document.createElement("canvas");K.width=96,K.height=128;const te=K.getContext("2d");te.fillStyle="#9a9078",te.fillRect(0,0,96,128),te.fillStyle="#3a2e20",te.font="bold 10px monospace",te.fillText("REG #2",26,22),this.drawMarkOnCanvas(te,"window",48,46,10),this.drawMarkOnCanvas(te,"shelf",48,76,10),this.drawMarkOnCanvas(te,"door",48,106,10);const V=new Mt(K);V.magFilter=st,V.colorSpace=Je;const re=new O(new je(.18,.006,.24),this.mat(10129528,{rough:.94,map:V}));re.position.set(.08,1.425,-1.28),re.rotation.y=-.22,re.visible=!1,this.drawerReceiptMesh=re,o.add(re),this.registerInteractable("drawer","Pass-Through Drawer","The worn steel pass-through drawer under the glass.",new R(0,1.46,-1.2),new R(0,1.54,-.48),new R(0,1.32,-1.32),W);const G=.935;o.add(this.box(2.44,.058,.62,this.standCounterMat,0,.906,-1.07,!1)),o.add(this.box(2.45,.062,.028,this.mat(7238260,{metal:.45,rough:.56,map:this.grimeMap("rust")}),0,.906,-.752,!1));const ie=document.createElement("canvas");ie.width=512,ie.height=256;const se=ie.getContext("2d"),Ee=se.createLinearGradient(0,0,0,256);Ee.addColorStop(0,"#241e18"),Ee.addColorStop(.16,"#584a3b"),Ee.addColorStop(.84,"#463a2d"),Ee.addColorStop(1,"#221c16"),se.fillStyle=Ee,se.fillRect(0,0,512,256),se.strokeStyle="rgba(18,14,10,0.85)",se.lineWidth=4;for(const Y of[18,180,342])se.strokeRect(Y,22,148,206),se.fillStyle="rgba(255,235,205,0.06)",se.fillRect(Y+6,28,136,194);se.strokeStyle="rgba(14,11,8,0.88)",se.lineWidth=3;for(const Y of[24,186,348])se.fillStyle="rgba(32,26,20,0.34)",se.fillRect(Y,26,136,56),se.strokeRect(Y,26,136,56),se.fillStyle="#1d1b18",se.fillRect(Y+52,48,32,11),se.fillStyle="#7a7365",se.fillRect(Y+54,49,28,4),se.fillStyle="rgba(255,235,205,0.03)",se.fillRect(Y,92,136,132),se.strokeRect(Y,92,136,132),se.fillStyle="#221e1a",se.fillRect(Y+14,112,8,22),se.fillStyle="#6e6658",se.fillRect(Y+15,114,5,18);for(const Y of[24,186,348]){const Ae=se.createRadialGradient(Y+68,54,4,Y+68,54,34);Ae.addColorStop(0,"rgba(12,9,6,0.48)"),Ae.addColorStop(1,"rgba(12,9,6,0)"),se.fillStyle=Ae,se.fillRect(Y+28,22,80,62),se.fillStyle="rgba(168,144,108,0.34)",se.fillRect(Y+6,78,42,4),se.fillRect(Y+84,79,36,3),se.fillRect(Y+4,218,96,5)}for(const Y of[62,148,214,318,392,456])se.fillStyle="rgba(16,12,8,0.42)",se.fillRect(Y,14,3+Y%3,48+Y%75);for(let Y=0;Y<220;Y++)se.fillStyle=Y%3===0?"rgba(12,9,6,0.48)":Y%3===1?"rgba(156,136,106,0.28)":"rgba(28,22,16,0.36)",se.fillRect(10+Y*73%492,118+Y*29%130,8+Y%34,2+Y%4);const Ie=new Mt(ie);Ie.colorSpace=Je,o.add(this.box(2.4,.72,.52,this.mat(10128762,{rough:.88,map:Ie}),0,.52,-1.1,!1)),o.add(this.box(2.38,.16,.36,this.mat(1775636,{rough:.94}),0,.08,-1.18,!1));const Q=document.createElement("canvas");Q.width=512,Q.height=512;const ge=Q.getContext("2d");ge.fillStyle="#181614",ge.fillRect(0,0,512,512);for(let Y=0;Y<16;Y++)for(let Ae=0;Ae<16;Ae++)ge.fillStyle=(Ae+Y)%2===0?"#625c4d":"#26231e",ge.fillRect(Ae*32+1,Y*32+1,30,30);for(let Y=0;Y<1800;Y++)ge.fillStyle=Y%3===0?"rgba(12,10,8,0.34)":"rgba(78,72,60,0.14)",ge.fillRect(Y*197%512,Y*311%512,4+Y%12,2+Y%7);const be=new Mt(Q);be.colorSpace=Je;const ze=new O(new gt(3.8,2.8),this.mat(10130050,{rough:.9,map:be}));ze.rotation.x=-Math.PI/2,ze.position.set(0,.008,.42),o.add(ze);const Me=new Pt(14991238,6.2,4.6,1.25);Me.position.set(-.12,1.34,-.68),o.add(Me);const $e=new Pt(13154972,5.4,4.4,1.18);$e.position.set(0,.62,.24),o.add($e);const Wt=new $t({color:328707,transparent:!0,opacity:.72}),Ue=(Y,Ae,ut,zt)=>{const on=new O(new ai(1,12),Wt);on.rotation.x=-Math.PI/2,on.scale.set(ut,zt,1),on.position.set(Y,G+.002,Ae),o.add(on)},mt=document.createElement("canvas");mt.width=192,mt.height=96;const yt=mt.getContext("2d");yt.fillStyle="#222526",yt.fillRect(0,0,192,96),yt.strokeStyle="#484d4d",yt.lineWidth=4,yt.strokeRect(4,4,184,88);for(let Y=14;Y<84;Y+=7)yt.fillStyle="rgba(74,80,78,0.45)",yt.fillRect(10,Y,172,2);const Ge=new Mt(mt);Ge.colorSpace=Je,o.add(this.box(.58,.014,.3,this.mat(8948358,{rough:.92,map:Ge}),0,G+.007,-1.04,!1));const Ht=document.createElement("canvas");Ht.width=128,Ht.height=96;const Ve=Ht.getContext("2d"),sn=Ve.createLinearGradient(0,0,0,96);sn.addColorStop(0,"#786d5a"),sn.addColorStop(.45,"#92856e"),sn.addColorStop(1,"#423a2e"),Ve.fillStyle=sn,Ve.fillRect(0,0,128,96),Ve.fillStyle="#56241a",Ve.fillRect(0,26,128,22),Ve.fillStyle="#cfc2a2",Ve.font="bold 11px monospace",Ve.fillText("EXIT 44",36,41),Ve.fillStyle="#2e1808",Ve.fillRect(0,0,128,9),Ve.fillRect(22,9,7,38),Ve.fillRect(88,9,5,24),Ve.fillStyle="#241f18",Ve.fillRect(58,0,12,6);const Rt=new Mt(Ht);Rt.colorSpace=Je;const cn=this.mat(11576462,{rough:.8,map:Rt});Ue(-.44,-.92,.088,.088);const jt=new O(new De(.058,.05,.132,14),cn);jt.position.set(-.44,G+.066,-.92),o.add(jt);const qt=new O(new ai(.048,12),this.mat(1708040,{rough:.3}));qt.rotation.x=-Math.PI/2,qt.position.set(-.44,G+.133,-.92),o.add(qt);const bn=new O(new Un(.034,.009,6,10,Math.PI),cn);bn.rotation.z=-Math.PI/2,bn.position.set(-.388,G+.066,-.92),o.add(bn);const Rn=new O(new De(.068,.068,.005,12),this.mat(7233350,{rough:.96,map:this.grimeMap("wall")}));Rn.position.set(-.44,G+.003,-.92),o.add(Rn),Ue(-.54,-1.08,.072,.072);const F=new O(new De(.052,.058,.016,12),this.mat(2631202,{metal:.45,rough:.65}));F.position.set(-.54,G+.008,-1.08),o.add(F);const Cn=new O(new Zt(.044,12,8,0,Math.PI*2,0,Math.PI*.55),this.mat(10125896,{metal:.62,rough:.42}));Cn.position.set(-.54,G+.014,-1.08),o.add(Cn);const Nt=new O(new De(.011,.009,.015,8),this.mat(7367262,{metal:.6,rough:.4}));Nt.position.set(-.54,G+.06,-1.08),o.add(Nt);const Ct=document.createElement("canvas");Ct.width=64,Ct.height=48;const fe=Ct.getContext("2d");fe.fillStyle="#9e9274",fe.fillRect(0,0,64,48),fe.fillStyle="#5c5f62",fe.fillRect(8,14,48,20),fe.strokeStyle="#7a1d17",fe.lineWidth=3,fe.beginPath(),fe.moveTo(10,10),fe.lineTo(54,38),fe.moveTo(54,10),fe.lineTo(10,38),fe.stroke();const en=new Mt(Ct);en.colorSpace=Je;const Xe=this.box(.11,.006,.075,this.mat(11050632,{rough:.94,map:en}),-.34,G+.004,-1.16,!1);Xe.rotation.y=.32,o.add(Xe),Ue(.42,-1.18,.065,.065);const Ye=new O(new De(.036,.036,.062,12),this.mat(7893086,{rough:.95,map:this.grimeMap("wall")}));Ye.rotation.z=Math.PI/2,Ye.rotation.y=.42,Ye.position.set(.42,G+.036,-1.18),o.add(Ye);const k=new O(new De(.014,.014,.064,8),this.mat(2630686,{rough:.92}));k.rotation.z=Math.PI/2,k.rotation.y=.42,k.position.set(.42,G+.036,-1.18),o.add(k);const M=this.box(.09,.003,.056,this.mat(8287844,{rough:.96,map:this.grimeMap("wall")}),.35,G+.003,-1.16,!1);M.rotation.y=.35,o.add(M),Ue(.49,-.98,.06,.06);const z=new O(new De(.042,.036,.068,12),this.mat(5922656,{metal:.58,rough:.56,map:this.grimeMap("rust")}));z.position.set(.49,G+.034,-.98),o.add(z);for(const[Y,Ae]of[[.39,-.92],[.42,-.89],[-.14,-1.15]]){const ut=new O(new De(.013,.013,.004,10),this.mat(10126408,{metal:.65,rough:.42}));ut.position.set(Y,G+.003,Ae),o.add(ut)}Ue(-.2,-.87,.095,.115);const oe=document.createElement("canvas");oe.width=64,oe.height=96;const ne=oe.getContext("2d");ne.fillStyle="#988e76",ne.fillRect(0,0,64,96),ne.fillStyle="rgba(40,30,18,0.32)",ne.fillRect(0,0,64,12),ne.fillStyle="#2b241c";for(let Y=18;Y<86;Y+=9)ne.fillRect(8,Y,36+Y%14,2.5);const pe=new Mt(oe);pe.colorSpace=Je;const ve=this.box(.15,.01,.2,this.mat(11050630,{rough:.94,map:pe}),-.2,G+.006,-.87,!1);ve.rotation.y=.22,o.add(ve);const j=new O(new De(.0065,.0065,.18,6),this.mat(5394248,{rough:.65}));j.rotation.z=Math.PI/2,j.rotation.y=.38,j.position.set(-.08,G+.008,-.83),o.add(j),Ue(.38,-.92,.115,.115);const ee=this.mat(7106674,{metal:.5,rough:.62,map:this.grimeMap("rust")}),me=new O(new De(.105,.09,.028,14),ee);me.position.set(.38,G+.014,-.92),o.add(me);const Pe=new O(new ai(.086,12),this.mat(2500650,{rough:.8}));Pe.rotation.x=-Math.PI/2,Pe.position.set(.38,G+.029,-.92),o.add(Pe);for(const[Y,Ae]of[[.35,-.91],[.41,-.93],[.38,-.89]]){const ut=new O(new De(.017,.017,.006,8),this.mat(10126420,{metal:.6,rough:.52}));ut.position.set(Y,G+.032,Ae),o.add(ut)}Ue(.22,-1.14,.055,.055);const I=new O(new Un(.036,.014,6,14),this.mat(9338454,{rough:.9,map:this.grimeMap("wall")}));I.rotation.x=Math.PI/2,I.position.set(.22,G+.014,-1.14),o.add(I);for(const[Y,Ae,ut]of[[-.48,-1.16,.35],[-.42,-1.19,-.25],[.48,-1.12,.18]]){const zt=this.box(.11,.008,.075,this.mat(8155224,{rough:.95,map:this.grimeMap("wall")}),Y,G+.005,Ae,!1);zt.rotation.y=ut,o.add(zt)}const J=new Lt({color:2956044,roughness:.92,transparent:!0,opacity:.42}),le=new O(new au(.036,.044,16),J);le.rotation.x=-Math.PI/2,le.position.set(-.26,G+.002,-.94),o.add(le);const he=new lt,ye=new O(new De(.0055,.0055,.16,6),this.mat(12094254,{rough:.72}));ye.rotation.z=Math.PI/2,he.add(ye);const _e=new O(new aa(.0055,.022,6),this.mat(12757118,{rough:.85}));_e.rotation.z=-Math.PI/2,_e.position.x=.091,he.add(_e);const qe=new O(new aa(.0022,.008,6),this.mat(1842206,{rough:.6}));qe.rotation.z=-Math.PI/2,qe.position.x=.101,he.add(qe);const ce=new O(new De(.0058,.0058,.014,6),this.mat(9080460,{metal:.5,rough:.5}));ce.rotation.z=Math.PI/2,ce.position.x=-.086,he.add(ce);const et=new O(new De(.0054,.0054,.012,6),this.mat(10377300,{rough:.9}));et.rotation.z=Math.PI/2,et.position.x=-.098,he.add(et),he.position.set(-.04,G+.006,-.9),he.rotation.y=.42,o.add(he),Ue(.12,-.9,.06,.07);const Ne=this.box(.068,.016,.082,this.mat(10104866,{rough:.85,map:this.grimeMap("wall")}),.12,G+.008,-.9,!1);Ne.rotation.y=-.26,o.add(Ne);const we=this.box(.048,.003,.036,this.mat(14207132,{rough:.9}),.12,G+.0165,-.905,!1);we.rotation.y=-.26,o.add(we);const nt=this.box(.115,.006,.074,this.mat(12101244,{rough:.92,map:this.grimeMap("wall")}),.21,G+.004,-.98,!1);nt.rotation.y=.48,o.add(nt);const Kt=this.box(.062,.003,.026,this.mat(7238774,{metal:.35,rough:.65}),.21,G+.0075,-.98,!1);Kt.rotation.y=.48,o.add(Kt);const In=this.box(.095,.006,.064,this.mat(10390632,{rough:.95,map:this.grimeMap("wall")}),-.18,G+.004,-.99,!1);In.rotation.y=-.35,o.add(In),Ue(.02,-1.06,.07,.07);const $i=new O(new De(.062,.054,.024,10),this.mat(6053982,{metal:.4,rough:.68}));$i.position.set(.02,G+.012,-1.06),o.add($i);const Oi=new O(new ai(.048,10),this.mat(2631204,{rough:.95}));Oi.rotation.x=-Math.PI/2,Oi.position.set(.02,G+.025,-1.06),o.add(Oi);const Xs=new O(new De(.015,.015,.004,10),this.mat(11046740,{metal:.65,rough:.45}));Xs.position.set(.09,G+.003,-.97),o.add(Xs);const ys=new O(new Un(.018,.0035,6,12),this.mat(8944724,{metal:.6,rough:.5}));ys.rotation.x=Math.PI/2,ys.position.set(-.27,G+.004,-1.03),o.add(ys);const Mn=this.box(.044,.004,.012,this.mat(9602136,{metal:.6,rough:.5}),-.238,G+.004,-1.04,!1);Mn.rotation.y=-.35,o.add(Mn),o.visible=!1,this.windowPanelsGroup=o,this.scene.add(o);const rt=new lt;rt.name="back-wall-group";const Ze=3.92;rt.add(this.box(6.3,3.15,.14,e,0,1.56,Ze+.07,!1)),rt.add(this.box(6.3,.14,.16,t,0,.07,Ze+.04,!1)),rt.add(this.box(6.3,.12,.18,a,0,2.98,Ze-.02,!1));const Zn=new lt,bs=new O(new De(.14,.16,.06,12),i);bs.rotation.x=Math.PI/2,Zn.add(bs);const Jn=new O(new Zt(.1,10,8),new Lt({color:15116364,emissive:13929006,emissiveIntensity:1.25,roughness:.42}));Jn.scale.set(1,1.15,.65),Jn.position.set(0,0,-.04),Zn.add(Jn),this.cageBulbMat=Jn.material;for(const Y of[0,Math.PI/3,-Math.PI/3]){const Ae=new O(new Un(.112,.01,5,12,Math.PI),i);Ae.rotation.y=Math.PI/2,Ae.rotation.x=Y,Ae.position.set(0,0,-.03),Zn.add(Ae)}Zn.position.set(.24,2.66,Ze-.02),rt.add(Zn);const Qn=document.createElement("canvas");Qn.width=96,Qn.height=96;const Xt=Qn.getContext("2d");Xt.fillStyle="#7e7664",Xt.beginPath(),Xt.arc(48,48,44,0,Math.PI*2),Xt.fill(),Xt.strokeStyle="#22201c",Xt.lineWidth=4,Xt.stroke();for(let Y=0;Y<12;Y++){const Ae=Y/12*Math.PI*2;Xt.beginPath(),Xt.moveTo(48+Math.cos(Ae)*34,48+Math.sin(Ae)*34),Xt.lineTo(48+Math.cos(Ae)*40,48+Math.sin(Ae)*40),Xt.stroke()}Xt.lineWidth=4,Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(48,18),Xt.stroke(),Xt.beginPath(),Xt.moveTo(48,48),Xt.lineTo(72,48),Xt.stroke();const jn=new Mt(Qn);this.clockCanvas=Qn,this.clockTex=jn,jn.magFilter=st,jn.colorSpace=Je;const Ms=new O(new De(.16,.16,.045,16),i);Ms.rotation.x=Math.PI/2,Ms.position.set(-.28,2.48,Ze-.025),rt.add(Ms);const xi=new O(new ai(.145,16),this.mat(12761764,{rough:.85,map:jn}));xi.rotation.y=Math.PI,xi.position.set(-.28,2.48,Ze-.05),rt.add(xi);const Dn=r(.44,.22);Dn.rotation.y=Math.PI,Dn.position.set(.62,2.66,Ze-.02),rt.add(Dn);const Ys=new Pt(16767132,15,9.5,1.05);Ys.position.set(-.24,2.56,Ze-.72),rt.add(Ys);const Te=new Pt(15718834,26,13,.95);Te.position.set(0,2.68,2.05),rt.add(Te);const Ke=new Pt(12767176,16,11,.95);Ke.position.set(.28,1.25,2.2),rt.add(Ke);const it=new lt,y=this.mat(7240834,{metal:.3,rough:.62,map:this.grimeMap("rust"),emissive:1316890,emissiveIntensity:.34}),D=this.mat(5266272,{metal:.28,rough:.68,map:this.grimeMap("rust")});it.add(this.box(.07,2.18,.1,i,-.415,1.09,-.02,!1)),it.add(this.box(.07,2.18,.1,i,.415,1.09,-.02,!1)),it.add(this.box(.9,.08,.1,i,0,2.18,-.02,!1));const Z=new M1().load("./ending-void-sunrise.jpg");Z.colorSpace=Je,Z.wrapS=Ci,Z.wrapT=Ci,Z.offset.y=-.26;const H=new O(new gt(.76,2.12),new $t({map:Z,side:un}));H.rotation.y=Math.PI,H.position.set(0,1.06,-.012),H.visible=!1,this.dawnPortalMesh=H,it.add(H);const q=new Pt(16758886,0,5.5,1.6);q.position.set(0,1.32,-.35),this.dawnLight=q,it.add(q);const ue=new lt;ue.position.set(-.38,0,-.01),ue.add(this.box(.76,2.12,.05,y,.38,1.06,0,!1)),ue.add(this.box(.56,.76,.02,D,.38,1.56,-.026,!1)),ue.add(this.box(.56,.66,.02,D,.38,.68,-.026,!1)),ue.add(this.box(.74,.22,.02,this.mat(5397086,{metal:.6,rough:.5,map:this.grimeMap("tray")}),.38,.13,-.028,!1)),ue.add(this.box(.06,.14,.03,s,.66,1.02,-.035,!1)),ue.add(this.box(.12,.026,.03,s,.61,1.02,-.065,!1));const ke=new O(new De(.032,.032,.035,10),s);ke.rotation.x=Math.PI/2,ke.position.set(.66,1.18,-.04),ue.add(ke),ue.add(this.box(.14,.03,.025,s,.68,1.32,-.038,!1));const Se=[new R(.42,1.32,-.055),new R(.35,1.27,-.07),new R(.28,1.32,-.055)],Re=new O(new Is(new ks(Se),10,.008,5,!1),s);this.doorChainMesh=Re,it.add(Re);const Be=document.createElement("canvas");Be.width=128,Be.height=48;const He=Be.getContext("2d");He.fillStyle="#5e201a",He.fillRect(0,0,128,48),He.strokeStyle="#d8cdb4",He.lineWidth=3,He.strokeRect(4,4,120,40),He.fillStyle="#e6dcc2",He.font="bold 17px monospace",He.textAlign="center",He.fillText("LOCKED",64,22),He.font="bold 11px monospace",He.fillText("STAFF ONLY",64,38);const ct=new Mt(Be);ct.magFilter=st,ct.colorSpace=Je;const Oe=new O(new gt(.34,.13),this.mat(10130048,{rough:.92,map:ct}));Oe.rotation.y=Math.PI,Oe.position.set(.38,1.66,-.04),ue.add(Oe),this.doorLeafPivot=ue,it.add(ue),it.position.set(-.28,0,Ze),rt.add(it),this.doorUnderLightMat=new $t({color:12769508,transparent:!0,opacity:0,depthWrite:!1});const ot=new O(new gt(.84,.022),this.doorUnderLightMat);ot.position.set(-.34,.015,Ze-.055),ot.rotation.y=Math.PI,rt.add(ot),this.registerInteractable("door","Locked Back Door","Heavy steel door bolted from the inside.",new R(-.38,1.28,Ze-.08),new R(-.32,1.34,Ze-1.18),new R(-.38,1.12,Ze),it);const Gt=this.makeOldTicketMesh("door","#8a7e64");Gt.rotation.set(Math.PI/2,Math.PI,-.06),Gt.position.set(.38,1.24,Ze-.02),rt.add(Gt),this.oldTicketMeshes.door=Gt.children[0],this.registerInteractable("ticket_door","Old Ticket (Door)","A faded scratch-off ticket taped to the cinderblock beside the back door.",new R(.38,1.24,Ze-.04),new R(.38,1.24,Ze-.58),new R(.38,1.13,Ze),Gt);const Tt=new lt,Ot=this.mat(5387808,{rough:.88,map:this.grimeMap("wood")});Tt.add(this.box(.34,.44,.018,Ot,0,0,0,!1)),Tt.add(this.box(.12,.045,.028,i,0,.195,-.014,!1));const dn=document.createElement("canvas");dn.width=128,dn.height=160;const xe=dn.getContext("2d");xe.fillStyle="#988d72",xe.fillRect(0,0,128,160),xe.fillStyle="#2b241c",xe.font="bold 12px monospace",xe.fillText("SHIFT LOG",26,22),xe.fillRect(10,27,108,2),xe.strokeStyle="rgba(65,78,96,0.45)";for(let Y=40;Y<150;Y+=14)xe.beginPath(),xe.moveTo(10,Y),xe.lineTo(118,Y),xe.stroke();xe.fillStyle="#362b22",xe.font="9px monospace",xe.fillText("11/02  SHELF - OK",12,38),xe.fillText("11/03  DOOR  - LOCKED",12,52),xe.fillText("11/04  CNTR  - CHECK",12,66),xe.fillText("11/05  SAFE  - ???",12,80),xe.fillText("NOTE: CHECK ORDER",12,108),xe.strokeStyle="rgba(84,48,22,0.45)",xe.lineWidth=3,xe.beginPath(),xe.arc(92,126,18,0,Math.PI*2),xe.stroke();const mn=new Mt(dn);mn.magFilter=st,mn.colorSpace=Je;const bt=new O(new gt(.28,.36),this.mat(8156256,{rough:.98,metal:0,map:mn}));bt.rotation.y=Math.PI,bt.position.set(0,-.015,-.012),Tt.add(bt),Tt.position.set(.38,1.66,Ze-.02),Tt.rotation.z=-.03,rt.add(Tt),this.registerInteractable("shift_log","Shift Log","A stained clipboard listing the previous clerk's nightly checks.",new R(.38,1.66,Ze-.05),new R(.38,1.66,Ze-.72),new R(.38,1.56,Ze),Tt);const gn=new lt,wn=this.mat(10121802,{rough:.78,map:this.grimeMap("wood")}),Ks=this.mat(7371392,{metal:.55,rough:.45}),Tn=.74,Ui=new O(new De(.21,.2,.048,16),wn);Ui.position.set(0,Tn,0),gn.add(Ui);for(const[Y,Ae]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const ut=[new R(Y*.12,Tn-.02,Ae*.12),new R(Y*.18,.02,Ae*.18)];gn.add(new O(new Is(new ks(ut),4,.015,6,!1),Ks));const zt=new O(new De(.022,.024,.03,8),this.mat(1579548,{rough:.9}));zt.position.set(Y*.18,.015,Ae*.18),gn.add(zt)}const St=new O(new Un(.175,.012,6,16),Ks);St.rotation.x=Math.PI/2,St.position.set(0,.26,0),gn.add(St);const an=document.createElement("canvas");an.width=384,an.height=384;const de=an.getContext("2d");de.clearRect(0,0,384,384);const Dt=de.createLinearGradient(20,80,118,350);Dt.addColorStop(0,"#4c4a3a"),Dt.addColorStop(.6,"#3b3a2d"),Dt.addColorStop(1,"#29281f"),de.fillStyle=Dt,de.beginPath(),de.moveTo(116,76),de.quadraticCurveTo(58,102,40,194),de.lineTo(28,336),de.lineTo(86,332),de.quadraticCurveTo(92,214,128,138),de.closePath(),de.fill(),de.strokeStyle="rgba(18,16,12,0.45)",de.lineWidth=7,de.beginPath(),de.moveTo(76,122),de.quadraticCurveTo(56,212,58,318),de.stroke(),de.fillStyle="#2b2822",de.fillRect(28,322,58,22),de.strokeStyle="rgba(190,180,152,0.22)",de.lineWidth=2,de.strokeRect(28,322,58,22);const tn=de.createLinearGradient(110,48,330,290);tn.addColorStop(0,"#555240"),tn.addColorStop(.5,"#424032"),tn.addColorStop(1,"#2d2b22"),de.fillStyle=tn,de.beginPath(),de.moveTo(112,74),de.lineTo(156,48),de.lineTo(278,50),de.lineTo(324,82),de.quadraticCurveTo(334,152,304,246),de.lineTo(242,258),de.lineTo(222,244),de.lineTo(176,260),de.lineTo(106,242),de.quadraticCurveTo(102,148,112,74),de.closePath(),de.fill(),de.strokeStyle="rgba(20,18,14,0.42)",de.lineWidth=4,de.beginPath(),de.moveTo(216,112),de.lineTo(218,246),de.moveTo(132,92),de.quadraticCurveTo(144,176,136,246),de.moveTo(286,94),de.quadraticCurveTo(282,174,272,246),de.stroke(),de.strokeStyle="rgba(218,210,184,0.22)",de.lineWidth=6,de.beginPath(),de.moveTo(138,66),de.quadraticCurveTo(216,54,294,70),de.stroke(),de.fillStyle="#4d473a",de.beginPath(),de.moveTo(176,54),de.lineTo(256,54),de.lineTo(216,118),de.closePath(),de.fill(),de.fillStyle="#29251f",de.beginPath(),de.moveTo(154,44),de.quadraticCurveTo(216,26,278,46),de.lineTo(290,86),de.lineTo(244,116),de.lineTo(216,86),de.lineTo(188,116),de.lineTo(142,84),de.closePath(),de.fill(),de.strokeStyle="rgba(180,170,145,0.24)",de.lineWidth=2,de.stroke(),de.save(),de.translate(262,146),de.rotate(-.14),de.fillStyle="#7d745e",de.fillRect(-14,-16,26,22),de.strokeStyle="rgba(38,30,20,0.55)",de.lineWidth=1.5,de.strokeRect(-14,-16,26,22),de.beginPath(),de.moveTo(-10,-9),de.lineTo(8,-9),de.moveTo(-10,-4),de.lineTo(5,-4),de.stroke(),de.restore(),de.fillStyle="#363429",de.fillRect(240,150,44,48);for(let Y=0;Y<220;Y++)de.fillStyle=Y%2===0?"rgba(18,16,12,0.28)":"rgba(110,104,84,0.14)",de.fillRect(42+Y*67%270,58+Y*41%240,5,3);de.strokeStyle="rgba(22,20,16,0.55)",de.lineWidth=2,de.strokeRect(240,150,44,48);const ei=new Mt(an);ei.colorSpace=Je;const _i=new lt,bc=new gt(.72,.62,12,12),fo=bc.attributes.position;for(let Y=0;Y<fo.count;Y++){const Ae=fo.getX(Y),ut=fo.getY(Y);let zt=ut,on=0;if(ut>.06){const ws=(ut-.06)/.25;zt=.06+Math.sin(ws*.92)*.14,on=-Math.pow(ws,1.25)*.22}else on=Math.sin(Ae*9)*.016+(.06-ut)*.04;fo.setXYZ(Y,Ae,zt,on)}bc.computeVertexNormals();const Mc=new O(bc,new Lt({color:11709850,map:ei,transparent:!0,alphaTest:.35,roughness:.96,side:un}));Mc.rotation.y=Math.PI,Mc.position.set(.05,Tn-.06,-.215),_i.add(Mc);const po=this.mat(2630685,{rough:.96,map:this.grimeMap("wall")}),Fu=this.mat(4933688,{rough:.95,map:this.grimeMap("wall")}),mo=new O(new Un(.115,.026,7,14,Math.PI*1.15),po);mo.rotation.x=Math.PI/2-.22,mo.rotation.z=-.08,mo.position.set(.02,Tn+.042,-.04),_i.add(mo);const go=new O(new De(.048,.056,.34,8),Fu);go.rotation.z=Math.PI/2,go.scale.set(1,1,.58),go.position.set(.03,Tn+.028,-.1),_i.add(go);const Bu=this.box(.065,.018,.095,po,-.055,Tn+.034,-.135,!1);Bu.rotation.set(.32,.28,.14),_i.add(Bu);const Gu=this.box(.065,.018,.095,po,.11,Tn+.034,-.135,!1);Gu.rotation.set(.32,-.28,-.14),_i.add(Gu);const vo=new O(new De(.042,.034,.34,8),Fu);vo.scale.set(1,1,.52),vo.position.set(.245,Tn-.15,-.175),vo.rotation.z=.14,_i.add(vo);const xo=new O(new De(.036,.036,.036,8),po);xo.scale.set(1,1,.55),xo.position.set(.268,Tn-.325,-.172),xo.rotation.z=.14,_i.add(xo);const Hu=new Pt(13812898,.95,2.6,1.38);Hu.position.set(.16,1.02,-.82),gn.add(Hu),gn.add(_i),gn.position.set(.44,0,Ze-.3),gn.rotation.y=-.1,this.stoolGroup=gn,rt.add(gn),this.registerInteractable("jacket","Clerk's Jacket on Stool","A worn work jacket left draped over the shop stool. Something is tucked in the pocket.",new R(.44,.82,Ze-.36),new R(.42,1.18,Ze-1.16),new R(.44,.62,Ze-.3),gn);const wc=this.mat(4607314,{metal:.55,rough:.52});rt.add(this.box(.028,.34,.028,wc,.24,2.84,Ze-.025,!1)),rt.add(this.box(.78,.026,.026,wc,.62,2.66,Ze-.025,!1)),rt.add(this.box(.026,1.34,.026,wc,1,1.99,Ze-.025,!1)),rt.add(this.box(.08,.12,.035,i,1,1.32,Ze-.025,!1)),rt.add(this.box(.022,.038,.025,this.mat(13156264,{rough:.7}),1,1.32,Ze-.048,!1));const Sa=2.12,ya=.6;rt.add(this.box(.62,.03,.24,i,ya,Sa,Ze-.13,!1));for(const Y of[-.24,.24])rt.add(this.box(.03,.18,.2,i,ya+Y,Sa-.09,Ze-.11,!1));rt.add(this.box(.24,.13,.18,this.mat(8151620,{rough:.9,map:this.grimeMap("wood")}),ya+.18,Sa+.08,Ze-.13,!1)),rt.add(this.box(.18,.1,.16,this.mat(9335376,{rough:.9,map:this.grimeMap("wood")}),ya+.16,Sa+.19,Ze-.13,!1));const zu=new O(new De(.042,.046,.14,10),this.mat(3818038,{metal:.35,rough:.78,map:this.grimeMap("rust")}));zu.position.set(ya-.12,Sa+.085,Ze-.13),rt.add(zu);const Vu=new O(new De(.032,.026,.08,8),this.mat(5130302,{rough:.9,map:this.grimeMap("wall")}));Vu.position.set(ya-.26,Sa+.055,Ze-.12),rt.add(Vu);const _o=document.createElement("canvas");_o.width=128,_o.height=160;const Bn=_o.getContext("2d");Bn.fillStyle="#9c9178",Bn.fillRect(0,0,128,160),Bn.fillStyle="#6e2620",Bn.fillRect(8,10,112,26),Bn.fillStyle="#e0d6be",Bn.font="bold 12px monospace",Bn.fillText("NIGHT SHIFT",22,27),Bn.fillStyle="#2b241c",Bn.font="bold 10px monospace",Bn.fillText("1. LOCK BACK DOOR",10,56),Bn.fillText("2. LOG EVERY ROLL",10,76),Bn.fillText("3. NO REFUNDS",10,96),Bn.fillText("4. DROP CASH",10,116),Bn.fillStyle="rgba(55,40,24,0.28)",Bn.fillRect(0,132,128,28);const Tc=new Mt(_o);Tc.magFilter=st,Tc.colorSpace=Je;const So=new O(new gt(.32,.4),this.mat(10129528,{rough:.95,map:Tc}));So.rotation.y=Math.PI,So.rotation.z=.035,So.position.set(.76,1.56,Ze-.015),rt.add(So),rt.visible=!1,this.backWallGroup=rt,this.scene.add(rt);const We=new lt;We.name="side-walls-group";const ht=-3.02,kt=3.02,ba=this.mat(4870742,{metal:.56,rough:.5}),Wu=this.mat(4864554,{rough:.9,map:this.grimeMap("wood")});We.add(this.box(.04,.05,5.6,t,ht+.01,1.18,1.1,!1)),We.add(this.box(.05,.14,5.6,t,ht+.01,.07,1.1,!1)),We.add(this.box(.16,.12,5.6,a,ht+.06,2.98,1.1,!1)),We.add(this.box(.03,.03,5.4,ba,ht+.03,2.74,1.1,!1));const qu=new Pt(15652008,13,7.5,1.1);qu.position.set(-1.75,2.38,1.36),We.add(qu),We.add(this.box(.62,.05,2.04,Wu,ht+.32,.88,1.36,!1)),We.add(this.box(.58,.04,2,i,ht+.31,.84,1.36,!1));for(const Y of[.42,2.3])We.add(this.box(.05,.84,.05,i,ht+.08,.42,Y,!1)),We.add(this.box(.05,.84,.05,i,ht+.56,.42,Y,!1));We.add(this.box(.54,.035,1.92,this.mat(3813928,{rough:.92,map:this.grimeMap("wood")}),ht+.31,.24,1.36,!1));const Xu=new Pt(12363908,2.5,3.8,1.4);Xu.position.set(-1.58,.56,1.38),We.add(Xu);const yo=document.createElement("canvas");yo.width=128,yo.height=96;const li=yo.getContext("2d");li.fillStyle="#46392a",li.fillRect(0,0,128,96),li.fillStyle="#5c513e",li.fillRect(0,10,128,10),li.fillStyle="#8a8068",li.fillRect(18,34,92,40),li.fillStyle="#221b13",li.font="bold 12px monospace",li.fillText("TICKET",36,51),li.fillText("ROLLS #4",28,66);for(let Y=0;Y<160;Y++)li.fillStyle="rgba(18,14,10,0.28)",li.fillRect(Y*29%124,Y*43%92,6,3);const Yu=new Mt(yo);Yu.colorSpace=Je;const Ku=this.mat(7629144,{rough:.96,map:Yu});We.add(this.box(.32,.22,.38,Ku,ht+.32,.37,1.06,!1)),We.add(this.box(.28,.16,.32,Ku,ht+.3,.56,1.08,!1)),We.add(this.box(.28,.18,.3,this.mat(3554360,{metal:.35,rough:.8,map:this.grimeMap("rust")}),ht+.32,.35,1.46,!1));const $u=new O(new je(.13,.22,.13),this.mat(3686982,{rough:.82,map:this.grimeMap("wall")}));$u.position.set(ht+.38,.37,1.72),We.add($u);const Zu=new O(new De(.023,.026,.036,8),this.mat(4859938,{rough:.78}));Zu.position.set(ht+.38,.5,1.72),We.add(Zu);const Ju=new O(new De(.145,.115,.24,12),this.mat(4735796,{rough:.88,map:this.grimeMap("wall")}));Ju.position.set(ht+.36,.38,1.94),We.add(Ju);const Qu=new O(new De(.055,.08,.12,8),this.mat(4867644,{rough:.96}));Qu.position.set(ht+.36,.48,1.94),We.add(Qu);const Ec=new O(new De(.012,.012,.36,8),this.mat(5390379,{rough:.92}));Ec.position.set(ht+.36,.62,1.96),Ec.rotation.set(-.24,0,.1),We.add(Ec);const Ac=new O(new Un(.085,.014,7,14),this.mat(2040099,{rough:.88}));Ac.rotation.x=Math.PI/2,Ac.position.set(ht+.38,.275,1.54),We.add(Ac),We.add(this.box(.22,.16,.36,this.mat(7219748,{metal:.35,rough:.68,map:this.grimeMap("rust")}),ht+.3,.99,.96,!1)),We.add(this.box(.03,.04,.14,i,ht+.3,1.09,.96,!1)),We.add(this.box(.16,.022,.14,this.mat(3946032,{rough:.96,map:this.grimeMap("wall")}),ht+.4,.916,1.22,!1)),We.add(this.box(.22,.04,.28,this.mat(4866614,{rough:.92}),ht+.32,.925,1.98,!1)),We.add(this.box(.18,.025,.22,this.mat(8155742,{rough:.94}),ht+.34,.958,1.98,!1));const ju=new O(new De(.15,.12,.34,10,1,!0),new Lt({color:3159352,roughness:.85,side:un}));ju.position.set(ht+.34,.43,.92),We.add(ju);const ti=new lt,Tg=this.mat(5397086,{metal:.55,rough:.6,map:this.grimeMap("rust")}),Eg=this.mat(6186602,{metal:.55,rough:.56,map:this.grimeMap("rust")});ti.add(this.box(.42,.44,.46,Tg,0,0,0,!1)),ti.add(this.box(.03,.38,.4,Eg,.215,0,0,!1)),ti.add(this.box(.03,.024,.2,this.mat(658446),.23,.13,0,!1));const Rc=new O(new gt(.34,.095),new $t({map:this.safeLedTex}));Rc.rotation.y=Math.PI/2,Rc.position.set(.232,-.125,0),ti.add(Rc);for(const[Y,Ae]of[[.16,-.17],[.16,.17],[-.16,-.17],[-.16,.17]]){const ut=new O(new De(.016,.016,.022,6),this.mat(9080982,{metal:.8}));ut.rotation.z=Math.PI/2,ut.position.set(.232,Y,Ae),ti.add(ut)}const bo=document.createElement("canvas");bo.width=96,bo.height=128;const ci=bo.getContext("2d");ci.fillStyle="#1c2024",ci.fillRect(0,0,96,128),ci.fillStyle="#14261c",ci.fillRect(10,8,76,18),ci.fillStyle="#ff4433",ci.fillRect(76,13,6,6);const Ag=["1","2","3","4","5","6","7","8","9","*","0","#"];ci.font="bold 14px monospace",ci.textAlign="center";for(let Y=0;Y<12;Y++){const Ae=Y%3,ut=Math.floor(Y/3),zt=12+Ae*26,on=34+ut*22;ci.fillStyle="#485056",ci.fillRect(zt,on,20,17),ci.fillStyle="#d8e0e4",ci.fillText(Ag[Y],zt+10,on+13)}const Cc=new Mt(bo);Cc.magFilter=st,Cc.colorSpace=Je,ti.add(this.box(.032,.19,.15,i,.235,.03,-.09,!1));const kc=new O(new gt(.13,.17),this.mat(16777215,{rough:.65,map:Cc,emissive:1448476,emissiveIntensity:.25}));kc.rotation.y=Math.PI/2,kc.position.set(.253,.03,-.09),ti.add(kc),this.safeKeypadLedMat=new Lt({color:16726831,emissive:14690332,emissiveIntensity:1.6});const ef=new O(new Zt(.009,8,6),this.safeKeypadLedMat);ef.position.set(.256,.095,-.135),ti.add(ef),ti.add(this.box(.038,.12,.034,s,.24,.01,.12,!1)),ti.add(this.box(.032,.028,.085,s,.255,.055,.095,!1)),ti.position.set(ht+.3,1.125,1.54),We.add(ti),this.registerInteractable("safe","Drop Safe & Keypad","A heavy steel drop safe bolted to the workbench. The 12-key pad blinks red.",new R(ht+.56,1.15,1.54),new R(ht+1.38,1.24,1.54),new R(ht+.32,1,1.54),ti);const di=new lt,Rg=this.mat(5398106,{metal:.42,rough:.64,map:this.grimeMap("rust")}),Cg=this.mat(2633006,{metal:.45,rough:.72});di.add(this.box(.14,.6,.44,Rg,0,0,0,!1)),di.add(this.box(.04,.48,.32,Cg,.06,0,0,!1));const Mo=document.createElement("canvas");Mo.width=96,Mo.height=160;const Si=Mo.getContext("2d");Si.fillStyle="#343a38",Si.fillRect(0,0,96,160),Si.strokeStyle="#1c201e",Si.lineWidth=6,Si.strokeRect(3,3,90,154),Si.fillStyle="#8a826c",Si.fillRect(14,24,68,104),Si.fillStyle="#221c16",Si.font="bold 9px monospace",Si.fillText("CIRCUITS",22,40);for(let Y=52;Y<120;Y+=11)Si.fillRect(20,Y,56,2);const tf=new Mt(Mo);tf.colorSpace=Je;const nf=this.box(.022,.54,.28,this.mat(7370354,{metal:.35,rough:.72,map:tf}),.12,0,.3,!1);nf.rotation.y=.52,di.add(nf);const Sr=document.createElement("canvas");Sr.width=128,Sr.height=48;const yi=Sr.getContext("2d");yi.fillStyle="#c89b2a",yi.fillRect(0,0,128,48),yi.fillStyle="#141414",yi.fillRect(4,4,120,40),yi.fillStyle="#987c2c",yi.fillRect(8,8,112,32),yi.fillStyle="#161412",yi.font="bold 12px monospace",yi.fillText("MAIN BREAKER",18,22),yi.font="bold 10px monospace",yi.fillText("240V - POWER CUT",14,36);const wo=new Mt(Sr);wo.magFilter=st,wo.colorSpace=Je,this.breakerSignCanvas=Sr,this.breakerSignTex=wo;const Lc=new O(new gt(.3,.115),this.mat(9866872,{rough:.92,map:wo}));Lc.rotation.y=Math.PI/2,Lc.position.set(.082,.17,0),di.add(Lc);for(let Y=0;Y<6;Y++){const Ae=.04-Y*.044;di.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Ae,-.052,!1)),di.add(this.box(.03,.026,.072,this.mat(1579548,{rough:.8}),.085,Ae,.052,!1))}this.breakerLedMat=new Lt({color:14694444,emissive:13116440,emissiveIntensity:1.7});const sf=new O(new Zt(.017,8,6),this.breakerLedMat);sf.position.set(.085,.23,-.12),di.add(sf);const yr=new lt;yr.position.set(.03,.04,-.22),yr.rotation.x=.58;const kg=this.box(.05,.07,.04,i,.01,0,0,!1),Lg=this.box(.026,.18,.026,s,.02,-.09,-.01,!1),Pc=new O(new De(.022,.022,.09,8),this.mat(9316898,{rough:.7}));Pc.rotation.z=Math.PI/2,Pc.position.set(.035,-.17,-.01),yr.add(kg,Lg,Pc),this.breakerLever=yr,di.add(yr);for(const Y of[-.12,0,.12])di.add(this.box(.03,.92,.03,ba,-.01,.72,Y,!1));di.position.set(ht+.07,1.96,1.44),We.add(di),this.registerInteractable("breaker","Breaker Box","A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is pulled down.",new R(ht+.18,1.96,1.44),new R(ht+1.12,1.92,1.44),new R(ht+.08,1.8,1.44),di);const Ic=r(.42,.22);Ic.rotation.y=Math.PI/2,Ic.position.set(ht+.03,2.38,.68),We.add(Ic),We.add(this.box(.06,.14,.14,i,ht+.04,2.74,1.88,!1)),We.add(this.box(.026,.85,.026,ba,ht+.03,2.3,1.88,!1));const Gn=new lt,af=this.mat(9183771,{metal:.28,rough:.56,map:this.grimeMap("rust")}),To=this.mat(7896706,{metal:.65,rough:.44}),Pg=this.mat(10126408,{metal:.62,rough:.42}),rf=this.mat(3159096,{metal:.52,rough:.48}),Ig=new O(new De(.07,.07,.44,16),af);Gn.add(Ig);const of=new O(new Zt(.07,12,8,0,Math.PI*2,0,Math.PI/2),af);of.position.y=.22,Gn.add(of);const Eo=document.createElement("canvas");Eo.width=128,Eo.height=160;const kn=Eo.getContext("2d");kn.fillStyle="#9c937c",kn.fillRect(0,0,128,160),kn.strokeStyle="#1a1714",kn.lineWidth=4,kn.strokeRect(4,4,120,152),kn.fillStyle="#1b1815",kn.fillRect(8,10,112,34),kn.fillStyle="#c8be9e",kn.font="bold 20px monospace",kn.fillText("FIRE",36,34),kn.fillStyle="#6e221a",kn.fillRect(14,52,100,22),kn.fillStyle="#d0c6aa",kn.font="bold 14px monospace",kn.fillText("CLASS ABC",24,68),kn.fillStyle="#241e18";for(let Y=88;Y<144;Y+=11)kn.fillRect(16,Y,96,4);const lf=new Mt(Eo);lf.colorSpace=Je;const cf=new O(new De(.0725,.0725,.22,12,1,!0,Math.PI*.2,Math.PI*.6),this.mat(9998462,{rough:.84,map:lf}));cf.position.y=.01,Gn.add(cf),Gn.add(this.box(.03,.42,.07,To,-.082,0,0,!1));for(const Y of[.12,-.12]){const Ae=new O(new De(.076,.076,.026,16,1,!0),To);Ae.position.y=Y,Gn.add(Ae),Gn.add(this.box(.04,.03,.155,To,-.055,Y,0,!1))}const df=new O(new De(.022,.028,.082,10),Pg);df.position.y=.3,Gn.add(df);const hf=this.box(.022,.018,.145,rf,.012,.365,.062,!1);hf.rotation.x=-.26;const Dg=this.box(.022,.016,.132,rf,.012,.32,.058,!1);Gn.add(hf,Dg);const Dc=new O(new Un(.016,.004,6,12),To);Dc.rotation.y=Math.PI/2,Dc.position.set(.028,.342,.025),Gn.add(Dc);const Nc=new O(new De(.02,.02,.014,10),this.mat(14209208,{rough:.45}));Nc.rotation.z=Math.PI/2,Nc.position.set(.036,.305,0),Gn.add(Nc);const Ng=[new R(.02,.31,-.022),new R(.05,.25,-.105),new R(.055,.04,-.125),new R(.05,-.14,-.102)],uf=this.mat(2895925,{rough:.78});Gn.add(new O(new Is(new ks(Ng),16,.015,8,!1),uf));const ff=new O(new aa(.034,.092,10),uf);ff.position.set(.05,-.185,-.102),Gn.add(ff),Gn.position.set(ht+.11,1.62,1.96),We.add(Gn),this.registerInteractable("extinguisher","FIRE EXTINGUISHER","An inspection tag hangs from the pin.",new R(ht+.14,1.62,1.96),new R(ht+.96,1.62,1.96),new R(ht+.1,1.62,1.96),Gn),We.add(this.box(.04,.05,5.6,t,kt-.01,1.18,1.1,!1)),We.add(this.box(.05,.14,5.6,t,kt-.01,.07,1.1,!1)),We.add(this.box(.16,.12,5.6,a,kt-.06,2.98,1.1,!1)),We.add(this.box(.03,.03,5.4,ba,kt-.03,2.74,1.1,!1));const pf=new Pt(12108476,8,7.2,1.15);pf.position.set(1.75,2.22,1.36),We.add(pf),We.add(this.box(.62,.05,2.04,Wu,kt-.32,.88,1.36,!1)),We.add(this.box(.58,.04,2,i,kt-.31,.84,1.36,!1));for(const Y of[.42,2.3])We.add(this.box(.05,.84,.05,i,kt-.08,.42,Y,!1)),We.add(this.box(.05,.84,.05,i,kt-.56,.42,Y,!1));const Ao=document.createElement("canvas");Ao.width=128,Ao.height=96;const Zi=Ao.getContext("2d");Zi.fillStyle="#544430",Zi.fillRect(0,0,128,96),Zi.fillStyle="#2e2418",Zi.fillRect(0,38,128,10),Zi.fillStyle="#8a806a",Zi.fillRect(14,14,62,18),Zi.fillStyle="#1c1610",Zi.font="bold 9px monospace",Zi.fillText("ROLLS 40MM",18,26);const Ma=new Mt(Ao);Ma.colorSpace=Je,We.add(this.box(.24,.11,.22,this.mat(8155744,{rough:.94,map:Ma}),kt-.32,.96,.94,!1)),We.add(this.box(.22,.022,.28,this.mat(3812898,{rough:.94,map:this.grimeMap("wood")}),kt-.34,.916,1.92,!1)),We.add(this.box(.32,.24,.34,this.mat(6575166,{rough:.94,map:Ma}),kt-.3,.12,1.06,!1));const En=new lt,mf=this.mat(4604732,{rough:.9,metal:.05,map:this.grimeMap("wall")}),Oc=this.mat(2106146,{rough:.88,metal:.12}),Uc=this.mat(2961454,{rough:.82,metal:.1});En.add(this.box(.46,.12,.42,mf,0,.064,0,!1)),En.add(this.box(.44,.02,.4,Oc,0,.01,0,!1)),En.add(this.box(.44,.26,.28,mf,0,.245,-.05,!1)),En.add(this.box(.32,.2,.04,Uc,-.05,.245,.084,!1));const Ro=document.createElement("canvas");Ro.width=128,Ro.height=96;const Ji=Ro.getContext("2d");Ji.fillStyle="#06140c",Ji.fillRect(0,0,128,96),Ji.fillStyle="#46be68",Ji.font="bold 12px monospace",Ji.fillText("LOTTO TERM #04",10,22),Ji.fillText("ROLL: STANDBY",10,44),Ji.fillText("SW: [0] [0] [0]",10,66),Ji.fillStyle="#226236",Ji.fillText("READY_",10,84);const Co=new Mt(Ro);Co.magFilter=st,Co.colorSpace=Je,this.termScreenMat=new Lt({map:Co,emissive:3057748,emissiveMap:Co,emissiveIntensity:.68,roughness:.4});const gf=new O(new gt(.26,.16),this.termScreenMat);gf.position.set(-.05,.245,.106),En.add(gf),En.add(this.box(.082,.2,.042,Oc,.16,.245,.08,!1));for(let Y=0;Y<3;Y++){En.add(this.box(.03,.042,.02,Uc,.16,.3-Y*.058,.1,!1));const Ae=this.box(.015,.024,.032,this.mat(10106414,{rough:.64}),.16,.3-Y*.058,.116,!1);Ae.rotation.x=.42,this.termSwitchMeshes.push(Ae),En.add(Ae)}const vf=this.box(.42,.038,.15,Uc,0,.12,.14,!1);vf.rotation.x=.32,En.add(vf);for(let Y=0;Y<3;Y++)for(let Ae=0;Ae<5;Ae++){const ut=Ae===4&&Y===2?3562554:5525576,zt=this.box(.04,.016,.026,this.mat(ut,{rough:.82}),-.12+Ae*.06,.148-Y*.012,.11+Y*.036,!1);zt.rotation.x=.32,En.add(zt)}En.add(this.box(.2,.055,.13,Oc,-.05,.4,-.07,!1));const Fc=new O(new De(.032,.032,.13,10),this.mat(8287844,{rough:.92}));Fc.rotation.z=Math.PI/2,Fc.position.set(-.05,.42,-.07),En.add(Fc);const xf=this.box(.12,.058,.005,this.mat(8945774,{rough:.94}),-.05,.448,-.03,!1);xf.rotation.x=.35,En.add(xf);const _f=new Pt(14995622,13.8,7.5,1.08);_f.position.set(kt-1.15,1.92,1.22),We.add(_f),En.position.set(kt-.34,.905,1.56),En.rotation.y=-Math.PI/2,En.scale.setScalar(.94),We.add(En),this.registerInteractable("terminal","Lottery Terminal","An old countertop lottery terminal with three toggle switches beside the screen.",new R(kt-.44,1.14,1.56),new R(kt-1.26,1.24,1.56),new R(kt-.34,1,1.56),En);const Hn=new lt,br=this.mat(6045226,{rough:.9,map:this.grimeMap("wood")});Hn.add(this.box(.04,.62,.68,br,.14,0,0,!1)),Hn.add(this.box(.28,.032,.68,br,0,-.16,0,!1)),Hn.add(this.box(.28,.032,.68,br,0,.18,0,!1)),Hn.add(this.box(.28,.62,.035,br,0,0,-.34,!1)),Hn.add(this.box(.28,.62,.035,br,0,0,.34,!1)),Hn.add(this.box(.18,.14,.24,this.mat(6574138,{rough:.94,map:Ma}),.02,.265,-.18,!1)),Hn.add(this.box(.16,.11,.22,this.mat(4602410,{rough:.92,map:this.grimeMap("wood")}),.02,.25,.12,!1)),Hn.add(this.box(.14,.06,.16,this.mat(5648934,{rough:.9,map:this.grimeMap("wall")}),.02,.335,.12,!1)),Hn.add(this.box(.18,.16,.2,this.mat(6048310,{rough:.94,map:Ma}),.02,-.065,-.2,!1)),Hn.add(this.box(.14,.24,.06,this.mat(3818042,{rough:.92,map:this.grimeMap("wall")}),.05,-.025,.04,!1)),Hn.add(this.box(.14,.22,.06,this.mat(5387302,{rough:.92,map:this.grimeMap("wall")}),.05,-.035,.11,!1)),Hn.add(this.box(.14,.23,.06,this.mat(4603442,{rough:.92,map:this.grimeMap("wall")}),.05,-.03,.18,!1)),Hn.add(this.box(.16,.12,.1,this.mat(6574138,{rough:.94,map:Ma}),.02,-.085,.27,!1)),Hn.position.set(kt-.18,1.56,.9),We.add(Hn);const $s=this.makeOldTicketMesh("shelf","#8a7e64");this.oldTicketMeshes.shelf=$s.children[0],$s.position.set(kt-.22,1.495,.98),$s.rotation.order="YXZ",$s.rotation.y=-Math.PI/2,$s.rotation.x=1.24,We.add($s),this.registerInteractable("ticket_shelf","Old Ticket (Shelf)","An old half-scratched ticket propped on the wooden shelf.",new R(kt-.22,1.5,.98),new R(kt-.92,1.5,.98),new R(kt-.2,1.39,.98),$s);const Fi=new lt,Mr=this.mat(5388836,{rough:.88,map:this.grimeMap("wood")}),ko=document.createElement("canvas");ko.width=256,ko.height=176;const hn=ko.getContext("2d");hn.fillStyle="#483e32",hn.fillRect(0,0,256,176);let Bc=91;const wa=()=>(Bc=Bc*1664525+1013904223>>>0,Bc/4294967296);for(let Y=0;Y<1200;Y++)hn.fillStyle=wa()>.5?"rgba(38,26,14,0.28)":"rgba(140,112,74,0.20)",hn.fillRect(wa()*256,wa()*176,2+wa()*4,2+wa()*3);hn.fillStyle="#867b64",hn.fillRect(70,10,116,20),hn.fillStyle="#261d14",hn.font="bold 11px monospace",hn.fillText("BOOTH RECEIPTS",80,24);for(const[Y,Ae,ut,zt]of[[18,42,54,86],[184,38,52,92],[26,134,62,28]]){hn.fillStyle="#8a806c",hn.fillRect(Y,Ae,ut,zt),hn.fillStyle="#342b20";for(let on=Ae+10;on<Ae+zt-8;on+=8)hn.fillRect(Y+6,on,ut-14-Math.floor(wa()*12),2);hn.fillStyle="#7c221a",hn.beginPath(),hn.arc(Y+ut/2,Ae+5,3.5,0,Math.PI*2),hn.fill()}hn.strokeStyle="rgba(32,22,12,0.60)",hn.setLineDash([4,4]),hn.strokeRect(92,46,72,96),hn.setLineDash([]);const Gc=new Mt(ko);Gc.magFilter=st,Gc.colorSpace=Je,Fi.add(this.box(.03,.52,.68,Mr,0,0,0,!1)),Fi.add(this.box(.05,.038,.72,Mr,-.01,.27,0,!1)),Fi.add(this.box(.05,.038,.72,Mr,-.01,-.27,0,!1)),Fi.add(this.box(.05,.58,.038,Mr,-.01,0,-.34,!1)),Fi.add(this.box(.05,.58,.038,Mr,-.01,0,.34,!1));const Hc=new O(new gt(.64,.48),this.mat(8418916,{rough:.96,map:Gc}));Hc.rotation.y=-Math.PI/2,Hc.position.set(-.018,0,0),Fi.add(Hc);const Lo=document.createElement("canvas");Lo.width=96,Lo.height=128;const ni=Lo.getContext("2d");ni.fillStyle="#c2b698",ni.fillRect(0,0,96,128),ni.fillStyle="#4c3e2b",ni.font="bold 9px monospace",ni.fillText("EXIT 44 · #2",14,18),ni.fillStyle="#3a2d1e",ni.font="bold 11px monospace",ni.fillText("1",16,48),this.drawMarkOnCanvas(ni,"window",54,44,11),ni.fillText("2",16,79),this.drawMarkOnCanvas(ni,"shelf",54,75,11),ni.fillText("3",16,110),this.drawMarkOnCanvas(ni,"door",54,106,11);const zc=new Mt(Lo);zc.magFilter=st,zc.colorSpace=Je;const wr=new O(new gt(.2,.26),this.mat(12760728,{rough:.92,map:zc}));wr.rotation.y=-Math.PI/2,wr.position.set(-.024,-.01,0),wr.visible=!1,this.pinnedReceiptMesh=wr,Fi.add(wr),Fi.position.set(kt-.03,1.94,1.64),We.add(Fi),this.registerInteractable("receipt_board","Receipt Board","A corkboard crowded with yellowed receipts. An empty pinned space sits in the middle.",new R(kt-.14,1.94,1.64),new R(kt-1.06,1.92,1.64),new R(kt-.04,1.8,1.64),Fi);const Bi=new lt,Og=new ks([new R(0,0,0),new R(-.18,.1,0),new R(-.32,.04,0),new R(-.34,-.08,0)]);Bi.add(new O(new Is(Og,10,.015,6,!1),ba)),Bi.add(this.box(.04,.1,.1,i,0,0,0,!1));const Sf=new O(new aa(.16,.11,12,1,!0),new Lt({color:2506802,metalness:.35,roughness:.45,side:un}));Sf.position.set(-.34,-.14,0),Bi.add(Sf),this.rightWallBulbMat=new Lt({color:328964,emissive:16765562,emissiveIntensity:0,roughness:1,metalness:0});const yf=new O(new Zt(.046,8,6),this.rightWallBulbMat);yf.position.set(-.34,-.17,0),Bi.add(yf),this.rightWallSpot=new Pt(16765572,0,6.2,1.15),this.rightWallSpot.position.set(-.34,-.24,0),Bi.add(this.rightWallSpot),Bi.add(this.box(.026,.56,.026,ba,-.01,.3,0,!1)),Bi.position.set(kt-.02,2.48,1.64),We.add(Bi);{const Y=new $t({transparent:!0,opacity:0,depthWrite:!1}),Ae=new O(new ai(.2,16),Y);Ae.position.set(-.28,2.48,Ze-.06),Ae.rotation.y=Math.PI,rt.add(Ae),this.secretDefs.push({id:"secret_clock",label:"WALL CLOCK",note:"The hands sit on 3:00.",anchor:new R(-.28,2.48,Ze-.05),focusPos:new R(-.28,2.46,Ze-.92),focusLook:new R(-.28,2.48,Ze),meshes:[Ae]});const ut=new O(new gt(.3,.24),Y);ut.position.set(.38,1.18,-1.34),o.add(ut),this.secretDefs.push({id:"secret_notice",label:"EXACT CHANGE",note:"One corner has lifted off the steel.",anchor:new R(.38,1.18,-1.348),focusPos:new R(.38,1.2,-.62),focusLook:new R(.38,1.16,-1.35),meshes:[ut]});const zt=new lt,on=new O(new gt(.07,.07),new Lt({color:13483932,roughness:.95,side:un}));on.position.set(-.035,.035,.001),zt.add(on),zt.position.set(.38+.12,1.18-.09,-1.344),o.add(zt),this.noticeCorner=zt;const ws=new O(new Zt(.17,10,8),Y);ws.position.set(-.34,-.15,0),Bi.add(ws),this.secretDefs.push({id:"secret_lamp",label:"WORK LAMP",note:"A strip of masking tape is stuck under the shade.",anchor:new R(kt-.36,2.33,1.64),focusPos:new R(kt-1.05,2.12,1.64),focusLook:new R(kt-.36,2.36,1.64),meshes:[ws]});const Qi=new O(new gt(.12,.034),new $t({color:14272922,side:un}));Qi.geometry.dispose(),Qi.geometry=new gt(.12,.03),Qi.position.set(-.49,-.208,0),Qi.rotation.set(0,-Math.PI/2,.06),Bi.add(Qi),this.lampTape=Qi;const Wc=new O(new De(.085,.085,.16,10),Y);Wc.position.set(-.44,G+.07,-.92),o.add(Wc),this.secretDefs.push({id:"secret_mug",label:"COFFEE MUG",note:"The coffee has gone cold.",anchor:new R(-.44,G+.07,-.92),focusPos:new R(-.4,G+.5,-.5),focusLook:new R(-.44,G+.12,-.92),meshes:[Wc]});const Io=new O(new ai(.045,14),new Lt({color:3811868,roughness:.35,metalness:.05}));Io.rotation.x=-Math.PI/2,Io.position.set(-.44,G+.1345,-.92),o.add(Io),this.mugSkin=Io;const qc=new O(new Zt(.15,10,8),Y);qc.position.set(0,0,-.04),Zn.add(qc),this.secretDefs.push({id:"secret_cage",label:"CAGED LAMP",note:"A wire cage around a dull bulb.",anchor:new R(.24,2.66,Ze-.08),focusPos:new R(.24,2.62,Ze-.62),focusLook:new R(.24,2.66,Ze-.04),meshes:[qc]});const Ug=new $t({color:3877402,side:un}),Ea=new lt;for(const wf of[-1,1]){const Do=new O(new ai(.02,10),Ug);Do.scale.set(1.35,.62,1),Do.position.set(-.004,wf*.013,0),Do.rotation.z=wf*.25,Ea.add(Do)}const bf=new O(new ai(.006,8),new $t({color:1708298,side:un}));bf.scale.set(2.6,.55,1),Ea.add(bf);const Mf=new O(new ai(.0045,8),new $t({color:1708298,side:un}));Mf.position.set(.019,0,5e-4),Ea.add(Mf),Ea.position.set(-.042,-.004,-.104),Ea.rotation.z=Math.PI,Zn.add(Ea)}const Vc=r(.42,.22);Vc.rotation.y=-Math.PI/2,Vc.position.set(kt-.03,2.4,.94),We.add(Vc);const Ta=new lt,Po=this.mat(2369064,{metal:.2,rough:.55});Ta.add(this.box(.08,.24,.16,Po,0,0,0,!1)),Ta.add(this.box(.045,.26,.048,Po,-.055,.01,0,!1)),Ta.add(this.box(.06,.05,.055,Po,-.045,.11,0,!1)),Ta.add(this.box(.06,.05,.055,Po,-.045,-.09,0,!1)),Ta.position.set(kt-.05,1.44,2.85),We.add(Ta),We.visible=!1,this.sideWallsGroup=We,this.scene.add(We)}syncState(){this.ticketTex.needsUpdate=!0}bindPointer(){}onStationPropSafe(){}placeCoin(e){this.coin.position.set(e.x,e.y+.045,e.z),this.coin.rotation.x=-.55,this.coin.rotation.z+=.15,this.coin.visible=!0,this.coinVisible=!0}hit(e,t=!1){const i=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-i.left)/i.width*2-1,this.pointer.y=-((e.clientY-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const s=this.raycaster.intersectObjects(this.scene.children,!0);let a=null;for(const r of s){const o=r.object.name;if(o==="ticket"&&r.uv){const l=this.hooks.ticketSize();return{kind:"ticket",point:r.point.clone(),cx:r.uv.x*l.w,cy:(1-r.uv.y)*l.h}}if(!t&&(o==="safe"||o==="shelf"||o==="intercom")){let l=r.object.userData.relicId,c=r.object.parent;for(;!l&&c;)l=c.userData.relicId,c=c.parent;if(o==="shelf"&&!l){a??(a={kind:o,point:r.point.clone(),cx:0,cy:0});continue}return{kind:o,point:r.point.clone(),cx:0,cy:0,relicId:l}}}return a}projectTicketPoint(e,t){const i=this.hooks.ticketSize(),s=e/i.w,a=1-t/i.h,r=new R((s-.5)*1.28,(a-.5)*1.48,0),l=this.ticketMesh.localToWorld(r).project(this.camera),c=this.canvas.getBoundingClientRect();return{x:c.left+(l.x*.5+.5)*c.width,y:c.top+(-l.y*.5+.5)*c.height}}spawnShaving(e,t,i){if(this.shavings.length>140)return;const s=Math.random()<.35,a=new O(this.shavingGeo,new $t({color:s?16769162:15923195,side:un})),r=1.7+Math.random()*.8;a.scale.setScalar(r),a.position.set(e,t,i),a.rotation.set(Math.random(),Math.random(),Math.random()),this.scene.add(a),this.shavings.push({mesh:a,vx:(Math.random()-.5)*.7,vy:.12+Math.random()*.18,vz:(Math.random()-.5)*.55,life:1.4+Math.random()*.6,spin:(Math.random()-.5)*8})}resize(){const e=Math.max(1,this.canvas.clientWidth||window.innerWidth),t=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.renderer.setSize(e,t,!1),this.camera.aspect=e/t;const i=t>e*1.15;this.camera.fov=i?72:46,this.camera.updateProjectionMatrix();const s=Math.max(160,Math.round(e*this.lowScale)),a=Math.max(160,Math.round(t*this.lowScale));this.rt.setSize(s,a),this.postMat.uniforms.uRes.value.set(s,a),this.standing?this.updateStandingTarget(!0):this.counterCam?this.applyCounterCamera():this.cinematic?this.applyTitleCamera():this.setStation(this.station)}frame(){var f,g;const e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.camPos.lerp(this.targetPos,1-Math.pow(.001,e)),this.camLook.lerp(this.targetLook,1-Math.pow(.001,e)),this.camera.position.copy(this.camPos),this.cinematic&&(this.camera.position.x+=Math.sin(t*.22)*.07,this.camera.position.y+=Math.sin(t*.31)*.03),this.punch>0&&(this.punch=Math.max(0,this.punch-e*2.2),this.camera.position.z-=Math.sin(this.punch*Math.PI)*.08,this.camera.position.y+=Math.sin(this.punch*Math.PI*2)*.015),this.camera.lookAt(this.camLook);const i=.78+.22*Math.sin(t*17)*Math.sin(t*3.1),s=Math.sin(t*.7)>.96?.35:1,a=this.counterCam||this.standing;this.fluoro.intensity=(a?7:16)*i*s,a?this.fluoro.color.setHex(15266e3):this.fluoro.color.setHex(13172696);const r=this.fluoroTube.material;r.emissiveIntensity=1.6+i*1.4*s,Math.sin(t*11)>.2?r.emissive.setHex(14081144):r.emissive.setHex(12108890);for(let x=0;x<this.rainPos.length;x+=6)this.rainPos[x+1]-=e*(.55+x%5*.08),this.rainPos[x+4]-=e*(.55+x%5*.08),this.rainPos[x+1]<.4&&(this.rainPos[x+1]=2.6,this.rainPos[x+4]=2.6-.18);this.rain.geometry.getAttribute("position").needsUpdate=!0;const o=t%11/11,l=o>.62&&o<.92,c=l?(o-.62)/.3:0,d=-5+c*10;this.headMesh.position.x=d,this.headL.position.x=d,this.headR.position.x=d;const h=l?Math.sin(c*Math.PI)*28:0;this.headL.intensity=h,this.headR.intensity=h*.85,this.intercomSpeaking?this.speakPulse=1:this.speakPulse>0&&(this.speakPulse=Math.max(0,this.speakPulse-e*.7));const u=this.intercomLamp.material;if(u.emissiveIntensity=this.standing?0:this.speakPulse*1.4,this.intercomGroup.position.x=-1.22+(this.speakPulse>0?Math.sin(t*40)*.006*this.speakPulse:0),this.introTicketGroup&&this.introTicketGroup.visible){this.introTicketSlide=Math.min(1,this.introTicketSlide+e*1.5);const x=1-Math.pow(1-this.introTicketSlide,3),p=-1.42+x*.56,m=x<.45?1.425:1.425-(x-.45)/.55*.032,S=x<.45?.04:.04*(1-(x-.45)/.55);this.introTicketGroup.position.set(0,m,p),this.introTicketGroup.rotation.set(S,-.035*x,0)}if(this.doorUnderLightPulse>0&&this.doorUnderLightMat){this.doorUnderLightPulse=Math.max(0,this.doorUnderLightPulse-e*.72);const x=this.doorUnderLightPulse>.72?(1-this.doorUnderLightPulse)/.28:this.doorUnderLightPulse/.72;this.doorUnderLightMat.opacity=Math.max(0,Math.min(.88,x*.88))}if(this.updateSecretAnims(e),this.updateCycle8SecretAnims(e),this.glassTapAmt>0&&(this.glassTapAmt=Math.max(0,this.glassTapAmt-e*2.6)),this.routeMan&&this.routeMan.visible){const x=this.collectorLean&&!this.standing&&this.endingMode==="none"?1:0;if(this.collectorLeanAmt+=(x-this.collectorLeanAmt)*Math.min(1,e*6.5),this.flinchAmt>0&&(this.flinchAmt=Math.max(0,this.flinchAmt-e*.55)),this.pumpValancePulse>0){this.pumpValancePulse=Math.max(0,this.pumpValancePulse-e*1.35);const P=Math.sin(this.pumpValancePulse*Math.PI);for(const W of this.pumpValanceMats)W.emissiveIntensity=.78+P*2.1}this.mockAmt>0&&(this.mockAmt=Math.max(0,this.mockAmt-e*.45));const p=this.mockAmt>0?Math.abs(Math.sin(t*13))*.018*this.mockAmt:0;this.routeMan.position.x=this.mockAmt*.11-this.flinchAmt*.07,this.routeMan.position.y=this.routeManBaseY+Math.sin(t*1.35)*.005-this.collectorLeanAmt*.055+p,this.routeMan.position.z=this.collectorBaseZ+this.collectorLeanAmt*.1-this.flinchAmt*.62+this.mockAmt*.08,this.routeMan.rotation.x=this.collectorLeanAmt*.06-this.flinchAmt*.28+this.mockAmt*.05,this.routeMan.rotation.y=.065+this.mockAmt*.22-this.flinchAmt*.16,this.routeMan.rotation.z=this.mockAmt*.24-this.flinchAmt*.15;const m=this.cheatTellOn&&this.flinchAmt<.05&&!this.standing&&this.endingMode==="none",S=this.cheatTellStrong?1.3:1,E=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,_=m&&this.cheatTells.includes("twitch"),A=m&&this.cheatTells.includes("creep"),b=m&&this.cheatTells.includes("head"),v=t%2.4;let T=0;_&&(E?T=.04*S:v<.42&&(T=Math.sin(v*45)*.042*S));const L=T!==0?Math.abs(T)*.45:0;let C=0;if(A)if(E)C=-.075*S;else{const P=t%2.6;P<1.5&&(C=-Math.sin(P/1.5*Math.PI)*.075*S)}let U=0;if(b)if(E)U=.25*S;else{const P=t%2.5;P<.8&&(U=Math.sin(P/.8*Math.PI)*.25*S)}this.collectorHood&&(this.collectorHood.rotation.y=-.06+U);for(const P of this.collectorHands){const W=this.standing?1.075:P.seatedY,K=this.standing?.56:P.seatedZ,te=P.side===1?this.mockAmt*.065:0;P.obj.position.y=W+this.flinchAmt*.11+te+(P.side===1?L:0);const V=P.side===1&&this.glassTapAmt>0?Math.sin((1-this.glassTapAmt)*Math.PI)*.07:0;P.obj.position.z=K+this.collectorLeanAmt*.11-this.flinchAmt*.3+(P.side===1?this.mockAmt*.04:0)+V+(P.side===1?C:0),P.obj.position.x=P.seatedX+(P.side===1?T:0)}let N=0;if(this.lightningOverride!==null)N=Math.max(0,Math.min(1,this.lightningOverride));else{if(this.lightningAge>=0){this.lightningAge+=e;const P=this.lightningAge;P<.03?N=P/.03:P<.09?N=1-(P-.03)/.06*.72:P<.14?N=.28+(P-.09)/.05*.56:P<.32?N=.84*(1-(P-.14)/.18):(this.lightningAge=-1,N=0)}else this.lightningCooldown-=e,this.lightningCooldown<=0&&(this.lightningAge=0,this.thunderDelay=.3+Math.random()*.18,this.lightningCooldown=11.5+Math.random()*7.5);this.thunderDelay>=0&&(this.thunderDelay-=e,this.thunderDelay<=0&&(this.thunderDelay=-1,(g=(f=this.hooks).onThunder)==null||g.call(f)))}this.rimUniform.value=.44+N*.72,this.lightningKey&&(this.lightningKey.intensity=N*10.5),this.lightningBack&&(this.lightningBack.intensity=N*13),this.lightningSkyMat&&(this.lightningSkyMat.opacity=N*.58)}this.neonLight.intensity>0&&(this.neonLight.intensity=4.2+Math.sin(t*28)*.8),this.laserT>=0&&(this.laserT+=e*1.6,this.laser.visible=!0,this.laser.position.z=-.45+this.laserT*1.4,this.laserT>1.15&&(this.laserT=-1,this.laser.visible=!1)),!this.draggingTicket&&this.coinHold>0&&(this.coinHold-=e,this.coinHold<=0&&(this.coin.visible=!1,this.coinVisible=!1));for(let x=this.shavings.length-1;x>=0;x--){const p=this.shavings[x];p.life-=e,p.vy-=1.8*e,p.mesh.position.x+=p.vx*e,p.mesh.position.y+=p.vy*e,p.mesh.position.z+=p.vz*e,p.mesh.rotation.x+=p.spin*e,p.mesh.rotation.z+=p.spin*.6*e,p.mesh.position.y<.95&&(p.mesh.position.y=.95,p.vy*=-.25,p.vx*=.6),p.life<=0&&(this.scene.remove(p.mesh),this.shavings.splice(x,1))}this.ticketTex.needsUpdate=!0,this.postMat.uniforms.uTime.value=t,this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam)}}const Ka="The Collector",du=Ka.toUpperCase();class Py{constructor(){X(this,"ctx",null);X(this,"muted",!1);X(this,"noiseBuffer",null);X(this,"scrapeSource",null);X(this,"scrapeFilter",null);X(this,"scrapeGain",null);X(this,"lastScrapeTime",0);X(this,"humOsc",null);X(this,"humGain",null);X(this,"ambientGain",null);X(this,"ambientDucked",!1);X(this,"tenseDropOn",!1);X(this,"tensePulseTimer",null)}isMuted(){return this.muted}setMuted(e){this.muted=e,e&&(this.stopScrape(),this.setTension(0))}toggleMute(){return this.setMuted(!this.muted),this.muted}duckAmbient(e){if(this.ambientDucked=e,!this.ctx||!this.ambientGain)return;const t=this.ctx.currentTime,i=.035;this.ambientGain.gain.setTargetAtTime(e?i*.562:i,t,.2)}startAmbientBed(){if(!this.ctx||this.ambientGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=700;const i=this.ctx.createGain();i.gain.value=this.ambientDucked?.035*.562:.035,e.connect(t),t.connect(i),i.connect(this.ctx.destination),e.start(),this.ambientGain=i}unlock(){if(!this.muted){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.startAmbientBed()}}buildNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let s=0;s<e;s++){const a=Math.random()*2-1;i[s]=a*(.7+.3*Math.sin(s*.45))}this.noiseBuffer=t}updateScrape(e){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const t=this.ctx.currentTime;if(this.lastScrapeTime=t,!this.scrapeSource){const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2800,t),o.Q.setValueAtTime(2.6,t);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t),r.connect(o),o.connect(l),l.connect(this.ctx.destination),r.start(t),this.scrapeSource=r,this.scrapeFilter=o,this.scrapeGain=l}const i=Math.min(1,Math.max(.08,e/900)),s=1900+i*2800,a=.04+i*.11;this.scrapeFilter.frequency.setTargetAtTime(s,t,.025),this.scrapeGain.gain.setTargetAtTime(a,t,.02)}tickScrapeDecay(){if(!this.ctx||!this.scrapeGain)return;const e=this.ctx.currentTime;e-this.lastScrapeTime>.06&&this.scrapeGain.gain.setTargetAtTime(1e-4,e,.03)}stopScrape(){this.scrapeGain&&this.ctx&&this.scrapeGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.02)}setTension(e){if(this.muted||!this.ctx)return;const t=Math.max(0,Math.min(1,e)),i=this.ctx.currentTime;if(t<=.02){this.humGain&&this.humGain.gain.setTargetAtTime(1e-4,i,.12);return}if(!this.humOsc){const s=this.ctx.createOscillator();s.type="triangle",s.frequency.setValueAtTime(58,i);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,i),s.connect(a),a.connect(this.ctx.destination),s.start(i),this.humOsc=s,this.humGain=a}this.humOsc.frequency.setTargetAtTime(55+t*22,i,.2),this.humGain.gain.setTargetAtTime(t*.045,i,.15)}playReveal(e,t){if(this.muted||(this.unlock(),!this.ctx))return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(360,i),s.frequency.exponentialRampToValueAtTime(110,i+.055),a.gain.setValueAtTime(.12,i),a.gain.exponentialRampToValueAtTime(.001,i+.06),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.065);const r=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],o=r[Math.min(r.length-1,Math.max(0,e-1))];(t==="jackpot"?[o,o*1.25,o*1.5,o*2]:t==="mult"?[o*1.25,o*1.5]:[o]).forEach((c,d)=>{const h=i+.02+d*.055,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=t==="mult"||t==="jackpot"?"triangle":"sine",u.frequency.setValueAtTime(c,h),f.gain.setValueAtTime(.11,h),f.gain.exponentialRampToValueAtTime(.001,h+.22),u.connect(f),f.connect(this.ctx.destination),u.start(h),u.stop(h+.24)})}playCashRoll(e,t=!1){if(this.muted||(this.unlock(),!this.ctx))return;const i=this.ctx.currentTime,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="triangle";const r=(t?520:420)*Math.pow(1.12,Math.max(0,e));s.frequency.setValueAtTime(r,i),a.gain.setValueAtTime(.07,i),a.gain.exponentialRampToValueAtTime(.001,i+.09),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.1)}playCashOut(e=!1){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,i=s=>{const a=t+s,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(190,a),r.frequency.exponentialRampToValueAtTime(70,a+.06),o.gain.setValueAtTime(.11,a),o.gain.exponentialRampToValueAtTime(.001,a+.065),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.07),[1760,2637,3520].forEach((l,c)=>{const d=this.ctx.createOscillator(),h=this.ctx.createGain();d.type="sine",d.frequency.setValueAtTime(l,a+.045),h.gain.setValueAtTime(.1/(c+1),a+.045),h.gain.exponentialRampToValueAtTime(8e-4,a+.55),d.connect(h),h.connect(this.ctx.destination),d.start(a+.045),d.stop(a+.58)})};i(0),e&&([.14,.24].forEach(s=>{const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(2400,t+s),r.gain.setValueAtTime(.07,t+s),r.gain.exponentialRampToValueAtTime(.001,t+s+.07),a.connect(r),r.connect(this.ctx.destination),a.start(t+s),a.stop(t+s+.075)}),i(.32))}playStampSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(38,e+.14),i.gain.setValueAtTime(.32,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.17);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(920,e),a.Q.setValueAtTime(1.4,e);const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+.085),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.09)}playVoidBust(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1100,e),i.Q.setValueAtTime(.9,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.24,e),s.gain.exponentialRampToValueAtTime(.001,e+.42),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.45);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(120,e),a.frequency.exponentialRampToValueAtTime(42,e+.48),r.gain.setValueAtTime(.16,e),r.gain.exponentialRampToValueAtTime(.001,e+.5),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.52)}playDeadbolt(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(90,e),t.frequency.exponentialRampToValueAtTime(32,e+.22),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.28,e+.012),i.gain.exponentialRampToValueAtTime(.001,e+.28),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.3);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(420,e+.16),s.frequency.exponentialRampToValueAtTime(140,e+.28),a.gain.setValueAtTime(1e-4,e+.16),a.gain.exponentialRampToValueAtTime(.09,e+.17),a.gain.exponentialRampToValueAtTime(.001,e+.3),s.connect(a),a.connect(this.ctx.destination),s.start(e+.16),s.stop(e+.32)}playRadioSquelch(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=1800,i.Q.value=1.4;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.12,e+.02),s.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.24)}playSafeClunk(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(145,e),t.frequency.exponentialRampToValueAtTime(44,e+.14),i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.17);const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(620,e+.08),s.frequency.exponentialRampToValueAtTime(260,e+.12),a.gain.setValueAtTime(.08,e+.08),a.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(a),a.connect(this.ctx.destination),s.start(e+.08),s.stop(e+.14)}playComboChime(e){if(this.muted||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,i=this.ctx.createOscillator(),s=this.ctx.createGain(),a=520*Math.pow(1.16,Math.min(8,Math.max(0,e)));i.type="triangle",i.frequency.setValueAtTime(a,t),i.frequency.exponentialRampToValueAtTime(a*1.25,t+.11),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.14,t+.015),s.gain.exponentialRampToValueAtTime(.001,t+.18),i.connect(s),s.connect(this.ctx.destination),i.start(t),i.stop(t+.2)}playRelicSpark(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;[987.77,1318.51,1567.98].forEach((t,i)=>{const s=e+i*.045,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(t,s),r.gain.setValueAtTime(.09,s),r.gain.exponentialRampToValueAtTime(.001,s+.18),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.2)})}playThunder(){if(this.muted||!this.ctx||this.ctx.state!=="running"||!this.noiseBuffer)return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(360,e),i.frequency.exponentialRampToValueAtTime(140,e+.35),i.frequency.exponentialRampToValueAtTime(75,e+1.25),i.Q.setValueAtTime(1.4,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(.24,e+.045),s.gain.exponentialRampToValueAtTime(.11,e+.32),s.gain.exponentialRampToValueAtTime(.001,e+1.32),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+1.36);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(62,e),a.frequency.exponentialRampToValueAtTime(28,e+.65),r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.16,e+.04),r.gain.exponentialRampToValueAtTime(.001,e+.72),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.75)}setTenseDrop(e){if(this.tenseDropOn===e||(this.tenseDropOn=e,this.tensePulseTimer!==null&&(window.clearInterval(this.tensePulseTimer),this.tensePulseTimer=null),!this.ctx))return;const t=this.ctx.currentTime;if(this.ambientGain){const i=this.ambientDucked?.019670000000000003:.035;this.ambientGain.gain.setTargetAtTime(e?.0015:i,t,.14)}if(e&&!this.muted){this.setTension(.85);const i=()=>{if(!this.ctx||this.muted||!this.tenseDropOn)return;const s=this.ctx.currentTime,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(52,s),a.frequency.exponentialRampToValueAtTime(34,s+.18),r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)};i(),this.tensePulseTimer=window.setInterval(i,780)}else this.setTension(0)}playTenseWinPayoff(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(38,e+.28),i.gain.setValueAtTime(.28,e),i.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.34),[523.25,659.25,783.99,1046.5].forEach((s,a)=>{const r=e+.03+a*.045,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,r),l.gain.setValueAtTime(.14,r),l.gain.exponentialRampToValueAtTime(.001,r+.42),o.connect(l),l.connect(this.ctx.destination),o.start(r),o.stop(r+.45)}),this.playCashOut(!0)}playTenseVoidSnap(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noiseBuffer;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(1600,e);const s=this.ctx.createGain();s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(.001,e+.12),t.connect(i),i.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.14);const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(180,e),a.frequency.exponentialRampToValueAtTime(28,e+.36),r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+.4),a.connect(r),r.connect(this.ctx.destination),a.start(e),a.stop(e+.42)}playCounterSlam(){if(this.muted||(this.unlock(),!this.ctx||!this.noiseBuffer))return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),i=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(34,e+.18),i.gain.setValueAtTime(.34,e),i.gain.exponentialRampToValueAtTime(.001,e+.22),t.connect(i),i.connect(this.ctx.destination),t.start(e),t.stop(e+.24);const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(650,e),a.Q.setValueAtTime(1.1,e);const r=this.ctx.createGain();r.gain.setValueAtTime(.26,e),r.gain.exponentialRampToValueAtTime(.001,e+.14),s.connect(a),a.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.16)}playMockSting(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;[310,232].forEach((t,i)=>{const s=e+i*.14,a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(t,s),a.frequency.exponentialRampToValueAtTime(t*.92,s+.16);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=900,r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.2),a.connect(o),o.connect(r),r.connect(this.ctx.destination),a.start(s),a.stop(s+.22)})}playRerollCrank(){if(this.muted||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const i=e+t*.055,s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(260+t*75,i),a.gain.setValueAtTime(.07,i),a.gain.exponentialRampToValueAtTime(.001,i+.045),s.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+.05)}}playDoorKnock(){if(this.muted)return;this.unlock();const e=this.ctx;if(!e)return;const t=e.currentTime;for(const i of[.18,.56]){const s=t+i,a=e.createOscillator(),r=e.createGain();a.type="triangle",a.frequency.setValueAtTime(118,s),a.frequency.exponentialRampToValueAtTime(46,s+.09),r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(.18,s+.008),r.gain.exponentialRampToValueAtTime(1e-4,s+.14),a.connect(r).connect(e.destination),a.start(s),a.stop(s+.16)}}}const Iy=.5,Dy=7;class Op{constructor(e){X(this,"host");X(this,"masks",new Map);X(this,"key","");X(this,"strokeId",null);X(this,"strokeActive",!1);X(this,"rubbing",!1);X(this,"downX",0);X(this,"downY",0);X(this,"lastX",0);X(this,"lastY",0);X(this,"checks",0);this.host=e,this.bind()}cells(){return Array.from(this.host.surface.querySelectorAll("[data-scratch]"))}cell(e){return this.host.surface.querySelector('[data-scratch="'+e+'"]')}syncKey(){const e=this.host.ticketKey();e!==this.key&&(this.masks.clear(),this.key=e)}clearMasks(){this.masks.clear()}coverageOf(e){const t=this.masks.get(e);return t?Up(t.canvas):0}isCommitted(e){var t;return!!((t=this.masks.get(e))!=null&&t.committed)}paintAll(){this.syncKey();for(const e of this.cells()){const t=e.querySelector("canvas.foil-layer");if(!t)continue;const i=e.dataset.scratch,s=e.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1);t.width=Math.max(2,Math.round(s.width*a)),t.height=Math.max(2,Math.round(s.height*a));const r=e.dataset.foilTop??"",o=e.dataset.foilSub??"",l=e.dataset.foilDim==="1",c=this.maskFor(i,t.width,t.height,r,o,l);if(c.canvas.width!==t.width||c.canvas.height!==t.height){const h=document.createElement("canvas");h.width=t.width,h.height=t.height,h.getContext("2d").drawImage(c.canvas,0,0,h.width,h.height),c.canvas=h}const d=t.getContext("2d");d.clearRect(0,0,t.width,t.height),d.drawImage(c.canvas,0,0,t.width,t.height)}}maskFor(e,t,i,s="",a="",r=!1){const o=s+"|"+a+"|"+(r?"1":"0");let l=this.masks.get(e);if(l)!l.committed&&o!=="||0"&&l.labelKey!==o&&(Fp(l.canvas.getContext("2d"),l.canvas.width,l.canvas.height,s,a,r),l.labelKey=o);else{const c=document.createElement("canvas");c.width=Math.max(2,Math.round(t)),c.height=Math.max(2,Math.round(i)),Fp(c.getContext("2d"),c.width,c.height,s,a,r),l={canvas:c,committed:!1,labelKey:o},this.masks.set(e,l)}return l}rubAt(e,t,i){const s=this.cell(e),a=s==null?void 0:s.querySelector("canvas.foil-layer");if(!s||!a)return;const r=a.getBoundingClientRect(),o=this.maskFor(e,a.width,a.height);if(!o.committed)return;const l=o.canvas.getContext("2d"),c=Math.min(o.canvas.width,Math.max(0,(t-r.left)/r.width*o.canvas.width)),d=Math.min(o.canvas.height,Math.max(0,(i-r.top)/r.height*o.canvas.height)),h=Math.max(8,o.canvas.width*.15);l.globalCompositeOperation="destination-out",l.fillStyle="#000",l.beginPath();const u=18;for(let g=0;g<=u;g++){const x=g/u*Math.PI*2,m=(g%2===0?1.15:.55)*(.86+.18*Math.abs(Math.sin(x*2.7+c*.11+d*.09))),S=c+Math.cos(x)*h*m,E=d+Math.sin(x)*h*m;g===0?l.moveTo(S,E):l.lineTo(S,E)}l.closePath(),l.fill(),l.globalCompositeOperation="source-over",Ny(o.canvas);const f=a.getContext("2d");f.clearRect(0,0,a.width,a.height),f.drawImage(o.canvas,0,0,a.width,a.height),this.checks%4===0&&Oy(t,i),this.checks++,Up(o.canvas)>=Iy&&this.finish(e)}finish(e){const t=this.masks.get(e);!t||!t.committed||(t.committed=!1,this.masks.delete(e),this.strokeId=null,this.strokeActive=!1,this.rubbing=!1,this.host.finish(e))}bind(){const e=this.host.surface;e.addEventListener("pointerdown",i=>{var r,o;if(this.strokeActive)return;const s=(o=(r=i.target)==null?void 0:r.closest)==null?void 0:o.call(r,"[data-scratch]");if(!s)return;const a=s.dataset.scratch;if(this.host.canScratch(a)){this.strokeActive=!0,this.strokeId=a,this.rubbing=!1,this.downX=this.lastX=i.clientX,this.downY=this.lastY=i.clientY;try{e.setPointerCapture(i.pointerId)}catch{}}}),e.addEventListener("pointermove",i=>{var o,l;if(!this.strokeActive||this.strokeId==null)return;const s=this.strokeId;if(!this.rubbing){if(Math.hypot(i.clientX-this.downX,i.clientY-this.downY)<Dy)return;if(this.syncKey(),!this.host.commit(s)){this.strokeActive=!1,this.strokeId=null;return}this.rubbing=!0;const c=this.cell(s),d=c==null?void 0:c.querySelector("canvas.foil-layer"),h=c==null?void 0:c.getBoundingClientRect();this.maskFor(s,(d==null?void 0:d.width)||(h==null?void 0:h.width)||100,(d==null?void 0:d.height)||(h==null?void 0:h.height)||100).committed=!0,c==null||c.classList.add("committed"),this.rubAt(s,this.downX,this.downY)}const a=Math.hypot(i.clientX-this.lastX,i.clientY-this.lastY),r=Math.max(1,Math.ceil(a/6));for(let c=1;c<=r&&this.strokeId!=null;c++)this.rubAt(s,this.lastX+(i.clientX-this.lastX)*c/r,this.lastY+(i.clientY-this.lastY)*c/r);(l=(o=this.host).onScrape)==null||l.call(o,Math.max(80,a*40)),this.lastX=i.clientX,this.lastY=i.clientY});const t=()=>{var a,r,o;if((r=(a=this.host).onScrapeEnd)==null||r.call(a),!this.strokeActive)return;this.strokeActive=!1;const i=this.strokeId;this.strokeId=null;const s=this.rubbing;this.rubbing=!1,!(i==null||!s)&&(o=this.masks.get(i))!=null&&o.committed&&this.finish(i)};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t)}}function Up(n){const e=n.getContext("2d").getImageData(0,0,n.width,n.height).data;let t=0,i=0;for(let s=0;s<n.height;s+=3)for(let a=0;a<n.width;a+=3)i++,e[(s*n.width+a)*4+3]<40&&t++;return i?t/i:0}function Fp(n,e,t,i="",s="",a=!1){const r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#8e8c84"),r.addColorStop(.22,"#c9c6ba"),r.addColorStop(.38,"#7d7b73"),r.addColorStop(.55,"#bdbab0"),r.addColorStop(.72,"#74726a"),r.addColorStop(.88,"#cfccc2"),r.addColorStop(1,"#85837a"),n.globalCompositeOperation="source-over",n.fillStyle=r,n.fillRect(0,0,e,t);const o=3;for(let d=0;d<Math.round(e*t/42);d++){const h=(d*131+d*d*17%89)%Math.max(1,e),u=(d*197+d*37%61*7)%Math.max(1,t);n.fillStyle=d%3===0?"rgba(30, 26, 20, 0.30)":d%3===1?"rgba(195, 190, 174, 0.18)":"rgba(70, 52, 28, 0.24)",n.fillRect(h-h%o,u-u%o,o*(1+d%2),o)}const l=Math.min(2,window.devicePixelRatio||1),c=i||"?";if(n.textAlign="center",n.textBaseline="middle",s){const d=Math.max(Math.round(16*l),Math.round(Math.min(e*.28,t*.34)));n.font="900 "+d+"px 'Courier New', monospace",n.fillStyle="rgba(248, 240, 222, 0.72)",n.fillText(c,e/2+1,t*.34+1),n.fillStyle="#18120c",n.fillText(c,e/2,t*.34);let h=Math.max(Math.round(10.5*l),Math.round(Math.min(e*.145,t*.175)));n.font="900 "+h+"px 'Courier New', monospace";const u=e-Math.round(8*l);let f=n.measureText(s).width;for(;f>u-Math.round(8*l)&&h>Math.round(9.5*l);)h-=1,n.font="900 "+h+"px 'Courier New', monospace",f=n.measureText(s).width;const g=Math.min(u,Math.round(f+10*l)),x=Math.round(h+6*l),p=Math.round((e-g)/2),m=Math.round(t*.72-x/2);n.fillStyle="rgba(247, 239, 220, 0.93)",n.fillRect(p,m,g,x),n.strokeStyle=s.includes("VOID")?"rgba(128, 22, 18, 0.55)":"rgba(22, 82, 46, 0.55)",n.lineWidth=Math.max(1,Math.round(l)),n.strokeRect(p+.5,m+.5,g-1,x-1),n.fillStyle=s.includes("VOID")?"#7c1210":"#144d2a",n.fillText(s,e/2,m+x/2+.5)}else{const d=Math.max(Math.round(15*l),Math.round(Math.min(e*.27,t*.34)));if(n.font="900 "+d+"px 'Courier New', monospace",a){const h=n.measureText(c).width,u=Math.min(e-Math.round(10*l),Math.round(h+10*l)),f=Math.round(d+6*l);n.fillStyle="rgba(236, 228, 210, 0.42)",n.fillRect(Math.round((e-u)/2),Math.round(t/2-f/2),u,f),n.fillStyle="rgba(32, 26, 18, 0.72)",n.fillText(c,e/2,t/2+.5)}else n.fillStyle="rgba(255, 250, 236, 0.65)",n.fillText(c,e/2+1,t/2+1),n.fillStyle="rgba(24, 18, 12, 0.9)",n.fillText(c,e/2,t/2)}}function Ny(n){const e=n.getContext("2d"),t=n.width,i=n.height,s=e.getImageData(0,0,t,i),a=s.data,r=new Uint8ClampedArray(t*i);for(let l=0;l<t*i;l++)r[l]=a[l*4+3];const o=(l,c)=>{let d=l*374761393+c*668265263|0;return d=(d^d>>13)*1274126177,((d^d>>16)>>>0)/4294967296};for(let l=1;l<i-1;l++)for(let c=1;c<t-1;c++){const d=l*t+c;if(r[d]>=40)continue;const h=(g,x)=>{const p=c+g,m=l+x;return p<0||m<0||p>=t||m>=i?!1:r[m*t+p]>80},u=h(-1,0)||h(1,0)||h(0,-1)||h(0,1)||h(-2,0)||h(2,0)||h(0,-2)||h(0,2),f=d*4;u&&o(c,l)>.3?(a[f]=176+Math.floor(o(c+3,l)*50),a[f+1]=182+Math.floor(o(c,l+5)*40),a[f+2]=188+Math.floor(o(c+7,l+2)*36),a[f+3]=255):o(c,l)>.93&&(a[f]=150,a[f+1]=154,a[f+2]=158,a[f+3]=120)}e.putImageData(s,0,0)}function Oy(n,e){for(let t=0;t<3;t++){const i=document.createElement("i");i.className="foil-bit",i.style.left=n+"px",i.style.top=e+"px",i.style.setProperty("--dx",(Math.random()-.5)*46+"px"),i.style.setProperty("--dy",-8-Math.random()*36+"px"),document.body.appendChild(i),window.setTimeout(()=>i.remove(),480)}}const tm=[40,88,140],bh=[32,42,55],Mh=[-2,-1,0,1,2,3],wh=[-6,-5,-4,-3,-2],_l=[20,34,52],nm=[20,20,20],im=[2,2,2],hu=1,sm=20,am=40,rm=3,om=4,jl=2,Bl=4,lm=8,cm=5,dm=2,gs=3,ua=3,jr=5,hm=3,um=3,fm=.6,pm=2,mm=5,gm=3,Nr=5,uu=2,ec=1,vm=3,xm=40,_m=1,fu=2,tc="Symbol Ink",$a="Pick a symbol. Its squares pay +$1 and its matches pay +$2 more.",Uy="Overprint",Fy="Change one square on a ticket to a symbol you pick.",Sm=10,ym=90,By=2,bm=2,vi=["mug","pump","key","star"],Ni={mug:{id:"mug",name:"Mug",bonus:3},pump:{id:"pump",name:"Pump",bonus:4},key:{id:"key",name:"Key",bonus:4},star:{id:"star",name:"Star",bonus:5}},ta=[{num:1,den:4},{num:1,den:3},{num:1,den:2}],na=[{num:1,den:5},{num:1,den:4},{num:1,den:3}],Bp=[{num:1,den:5},{num:1,den:4},{num:1,den:3}],ll=[{num:0,den:1}],Gy=[{num:2,den:3}],Hy=[{num:1,den:2}],Qt={coffee:{kind:"coffee",name:"Coffee Run",squareCount:4,highRisk:!1,sq1:4,sqValues:[3,5,10],sqOdds:ta,sqCleanOdds:na,sqSymbols:["mug","mug","pump","star"],featuredSymbol:"mug",safeMin:4,safeMax:4,risky:!0,riskyAdd:3,riskyOutOf:4,shortPower:"",power:""},night:{kind:"night",name:"Night Shift",squareCount:2,highRisk:!1,sq1:3,sqValues:[3],sqOdds:ll,sqCleanOdds:ll,sqSymbols:["mug","key"],featuredSymbol:"key",safeMin:3,safeMax:3,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"",power:""},lucky:{kind:"lucky",name:"Lucky Strip",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,5],sqOdds:Bp,sqCleanOdds:Bp,sqSymbols:["mug","mug","mug","pump"],featuredSymbol:"mug",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:5,shortPower:"",power:""},backroom:{kind:"backroom",name:"Backroom Roll",squareCount:2,highRisk:!0,sq1:2,sqValues:[12],sqOdds:Gy,sqCleanOdds:Hy,sqSymbols:["key","star"],featuredSymbol:"star",safeMin:2,safeMax:2,risky:!0,riskyAdd:12,riskyOutOf:3,shortPower:"",power:""},pump:{kind:"pump",name:"Double Pump",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:ta,sqCleanOdds:na,sqSymbols:["pump","pump","key","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"",power:""},fuse:{kind:"fuse",name:"Spare Fuse",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:ta,sqCleanOdds:na,sqSymbols:["mug","key","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"",power:""},skim:{kind:"skim",name:"Skim",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:ta,sqCleanOdds:na,sqSymbols:["key","pump","star","key"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"",power:""},carbon:{kind:"carbon",name:"Carbon Copy",squareCount:4,highRisk:!1,sq1:2,sqValues:[1,3,6],sqOdds:ta,sqCleanOdds:na,sqSymbols:["key","mug","key","star"],featuredSymbol:"key",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"",power:""},overtime:{kind:"overtime",name:"Overtime",squareCount:4,highRisk:!1,sq1:2,sqValues:[2,3,7],sqOdds:ta,sqCleanOdds:na,sqSymbols:["pump","mug","pump","star"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!0,riskyAdd:2,riskyOutOf:4,shortPower:"",power:""},tab:{kind:"tab",name:"House Tab",squareCount:2,highRisk:!1,sq1:2,sqValues:[2],sqOdds:ll,sqCleanOdds:ll,sqSymbols:["mug","pump"],featuredSymbol:"pump",safeMin:2,safeMax:2,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"",power:""},hotroll:{kind:"hotroll",name:"Hot Roll",squareCount:4,highRisk:!1,sq1:1,sqValues:[3,5,9],sqOdds:ta,sqCleanOdds:na,sqSymbols:["star","pump","key","star"],featuredSymbol:"star",safeMin:1,safeMax:1,risky:!0,riskyAdd:4,riskyOutOf:4,shortPower:"",power:""},lastRoll:{kind:"lastRoll",name:"Last Roll",squareCount:1,highRisk:!1,sq1:0,sqValues:[],sqOdds:[],sqCleanOdds:[],sqSymbols:[],featuredSymbol:null,safeMin:0,safeMax:0,risky:!1,riskyAdd:0,riskyOutOf:1,shortPower:"Voids the debt",power:"Voids The Collector's ticket and breaks the debt."}},zy=["night","coffee","lucky","backroom"],nc=[{kind:"night",print:["mug","key"]},{kind:"night",print:["pump","star"]},{kind:"night",print:["key","star"]},{kind:"coffee",print:["mug","mug","pump","star"]},{kind:"coffee",print:["pump","pump","key","mug"]},{kind:"coffee",print:["key","key","star","pump"]},{kind:"coffee",print:["star","star","mug","key"]},{kind:"lucky",print:["mug","mug","mug","pump"]},{kind:"lucky",print:["star","star","star","key"]},{kind:"lucky",print:["mug","pump","key","star"]},{kind:"backroom",print:["star","star"]},{kind:"backroom",print:["key","star"]}],Vy=nc.map(n=>n.kind),Wy={tab:"night",pump:"coffee",fuse:"coffee",skim:"coffee",carbon:"coffee",overtime:"coffee",hotroll:"lucky"},Mm={plain:"Plain: no trick this round.",tax:"Tax: your first ticket pays half.",rush:"Rush: play only 2 tickets.",toll:"Toll: each ticket after the first adds $3.",crossed:"Crossed Out: slashed symbol's bonus halved."},ro=["penny","mirror","purse","roll","ashtray","quarter","loupe","ink","chain","bell","thermos","foil","matchbook","tipjar"],wm=["penny","purse","ink","ashtray","foil"];function ic(n){return wm.includes(n)?om:rm}function pu(n){return n>=am?2:n>=sm?1:0}const oo={penny:{name:"Lucky Penny",desc:"Once per night, a Void is blocked and the square pays.",price:4},mirror:{name:"Cracked Mirror",desc:"Shows two tells and makes his cheating tells stronger.",price:3},purse:{name:"Heavy Purse",desc:"Beating his number by $40 or more pays an extra $10.",price:4},roll:{name:"Spare Roll",desc:"Your hand holds 5 tickets.",price:3},ashtray:{name:"Void Ashtray",desc:"Every Void pays +$5 to your total and +$3 cash.",price:4},quarter:{name:"Weighted Quarter",desc:"Every clean risky square pays an extra +$2.",price:3},loupe:{name:"Scratched Loupe",desc:"Every match pays +$2 more. All 4 kinds pays +1.0×.",price:3},ink:{name:"Double Ink",desc:"Each 3 of a kind or 4 of a kind adds +0.5×.",price:4},chain:{name:"Chain Key",desc:"Bank 3 tickets with no Void: +1.0×.",price:3},bell:{name:"Counter Bell",desc:"Catching a cheat gives +1 extra Stub and drops his number $2 more.",price:3},thermos:{name:"Night Thermos",desc:"Every Night Shift ticket you bank pays +$4.",price:3},foil:{name:"Gold Foil",desc:"Backroom Roll's jackpot square pays +$8 and its Void drops to 1 in 2.",price:4},matchbook:{name:"Matchbook",desc:"Each 3 of a kind or 4 of a kind pays +$5.",price:3},tipjar:{name:"Tip Jar",desc:"Every ticket you bank adds +$2 to your score.",price:3}},qy={safe:8,void:8,ink:8,overprint:8};function fi(n){n.rngState=n.rngState+1831565813|0;let e=n.rngState;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ss(n,e){for(let t=e.length-1;t>0;t--){const i=Math.floor(fi(n)*(t+1));[e[t],e[i]]=[e[i],e[t]]}}function Tm(n){return(n<0?"-$":"$")+Math.abs(Math.round(n))}function Fs(n){return tm[Math.min(Math.max(n,1),gs)-1]}function mu(n){return n.trinkets.includes("roll")?5:4}function Ws(n,e){return Array.isArray(n.activeUpgrades)&&n.activeUpgrades.includes(e)}function sc(n){return Ws(n,"calm")?gm:mm}function fr(n){return pm+(n.trinkets.includes("bell")?1:0)}function gu(n,e){return n.markedTicketUid!==null&&n.markedTicketUid===e.uid}function ma(n,e){if(e<=0)return{num:0,den:1};const t=Qt[n.kind];return t?n.kind==="backroom"&&n.foilOdds?{num:1,den:2}:(n.voidUpgrade?t.sqCleanOdds:t.sqOdds)[e-1]??{num:0,den:1}:{num:0,den:1}}function eo(n,e,t){const i=ma(n,e);return i.num<=0?!1:t.roll<i.num/i.den}function Em(n){if(n.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};const e=Qt[n.kind];return e.risky?e.highRisk?{text:"HIGH RISK",cls:"vc-two"}:{text:"RISKY",cls:"vc-one"}:{text:"SAFE",cls:"vc-safe"}}function Xy(n,e){if(e.ticket.kind==="lastRoll")return{text:"VOID DEBT",cls:"vc-two"};if(e.voided)return{text:"VOIDED",cls:"vc-two"};if(!Qt[e.ticket.kind].risky)return{text:"SAFE",cls:"vc-safe"};const i=vu(e);if(!i)return{text:"ALL CLEAN",cls:"vc-safe"};const s=pr(i);if(s===0)return{text:"SQ 1 SAFE",cls:"vc-safe"};if(dc(n)==="penny")return{text:"SAFE · PENNY",cls:"vc-safe"};const r=ma(e.ticket,s);if(r.num<=0)return{text:"SAFE",cls:"vc-safe"};const o=r.num/r.den;return{text:r.num+" IN "+r.den+" VOID",cls:o>=.5?"vc-two":"vc-one"}}function Bs(n,e){var t;return n.kind==="lastRoll"?null:n.overprint&&n.overprint.sqIndex===e?n.overprint.symbol:n.print&&n.print[e]?n.print[e]:((t=Qt[n.kind])==null?void 0:t.sqSymbols[e])??null}function Va(n){if(n.kind==="lastRoll")return[];const e=Qt[n.kind],t=[];for(let i=0;i<e.squareCount;i++){const s=Bs(n,i);s&&t.push(s)}return t}function ga(n,e){return!!(e&&n&&n.includes(e))}function ac(n,e){return Ni[n].bonus+(ga(e,n)?fu:0)}function va(n){const e=n.symbolInks||[];return vi.some(t=>!e.includes(t))}function Yy(n){return n.collection.some(e=>e.kind!=="lastRoll"&&!e.overprint)}function fa(n,e,t,i,s){const a=Qt[n.kind],r=Bs(n,e),o=ga(s,r)?_m:0;if(e<=0)return a.sq1+(n.safeBonus||0)+o;const l=a.sqValues[e-1]??0,c=a.risky,d=t&&c?2:1,h=i&&c?bm:0,u=n.kind==="backroom"&&e===1&&n.foilOdds?lm:0;return l*d+h+o+u}function Am(n,e){if(n.kind==="lastRoll")return"VOID DEBT";const t=Qt[n.kind],i=fa(n,0,!1,!1,e);if(!t.risky&&t.squareCount===2){const s=fa(n,1,!1,!1,e);return"$"+(i+s)}return"$"+i}function Ky(n,e=!1,t=!1,i){if(n.kind==="lastRoll")return"VOIDS HIS TICKET & DEBT";const s=Qt[n.kind],a=[];for(let r=0;r<s.squareCount;r++){const o=fa(n,r,e,t,i);a.push(r===0?"$"+o:"+$"+o)}return a.join(" · ")}function pr(n){return n==="sq0"?0:n==="sq1"?1:n==="sq2"?2:n==="sq3"?3:-1}function rc(n){return"sq"+n}function mr(n){if(n.voided)return 0;let e=0;for(const t of n.squares)t.state==="revealed"&&(!t.isVoid||t.blocked)&&(e+=t.value);return e}function $y(n){return n.squares.filter(e=>e.state==="revealed").length}function lo(n){if(n.voided)return!1;for(let e=1;e<n.squares.length;e++)if(n.squares[e].state==="revealed"&&(!n.squares[e].isVoid||n.squares[e].blocked))return!0;return!1}function vu(n){if(n.done||n.voided)return null;for(let e=0;e<n.squares.length;e++){const t=n.squares[e].state;if(t==="committed")return null;if(t==="covered")return e===0||n.squares[e-1].state==="revealed"?rc(e):null}return null}function Gl(n){return n.squares.every(e=>e.state==="revealed")}function xu(n){var t;n.safe=((t=n.squares[0])==null?void 0:t.state)??"covered";const e=n.squares.slice(1);e.some(i=>i.state==="committed")?n.risky="committed":e.some(i=>i.state==="revealed")?n.risky="revealed":n.risky="covered"}function oc(n,e,t){const i={uid:++n.uidCounter,kind:e,safeBonus:0,voidUpgrade:!1};return t&&(i.print=t.slice()),i}function Zy(n){for(n.hand=n.hand.filter(e=>e.kind!=="lastRoll");n.hand.length<mu(n);){if(n.deck.length===0){if(n.discard.length===0)break;n.deck=n.discard.filter(t=>t.kind!=="lastRoll"),n.discard=[],Ss(n,n.deck)}const e=n.deck.pop();if(!e)break;n.hand.push(e)}}function sr(n,e){if(!e){n.markedTicketUid=null;return}if(n.markedNightAssigned===n.night&&n.markedTicketUid!==null){const s=n.hand.some(r=>r.uid===n.markedTicketUid),a=n.played.some(r=>r.ticket.uid===n.markedTicketUid);if(s||a)return}if(n.markedNightAssigned===n.night)return;const t=n.hand.filter(s=>Qt[s.kind].risky);if(t.length===0)return;const i=t[Math.floor(fi(n)*t.length)];n.markedTicketUid=i.uid,n.markedNightAssigned=n.night}function lc(n,e){e&&(n.night!==gs||n.round!==ua||n.hand.some(t=>t.kind==="lastRoll")||n.played.some(t=>t.ticket.kind==="lastRoll")||n.hand.push(oc(n,"lastRoll")))}function Jy(n){const e=fi(n);return n.night===1?e<.5?"plain":e<.75?"tax":e<.875?"toll":"crossed":n.night===2?e<.34?"plain":e<.56?"tax":e<.78?"toll":"crossed":e<.25?"plain":e<.5?"tax":e<.75?"toll":"crossed"}const Gp=["backroom"];function Wn(n){return!!(n.teachingRun&&n.night===1&&n.round===1)}function Pn(n){return!!(n.teachingRun&&n.night===1&&(n.round===1||n.round===2))}function ar(n){return!!(n.teachingRun&&n.night===1)}function Qy(n){return!n.teachingRun||n.night>=2}function Rm(n){return!n.teachingRun||n.night>=3||n.night===2&&n.round>=2}function Cm(n){return!n.teachingRun||n.night>=3||n.night===2&&n.round>=3}function km(n){n.teachingRun&&(n.teachSkipNextRound=!0)}function cl(n,e){const t=[...n.hand,...n.deck,...n.discard];n.hand=[],n.deck=[],n.discard=[];const i=[];for(const s of e){const a=t.findIndex(r=>r.kind===s);a>=0?i.push(t.splice(a,1)[0]):i.push(oc(n,s))}return n.deck=t,Ss(n,n.deck),i}function Lm(n,e){if(n.round=1,n.markedTicketUid=null,n.teachingRun&&n.night===1)n.cheatRound=0;else if(n.teachingRun&&n.night===2)n.cheatRound=2;else{const t=!!(e!=null&&e.forceCheat);n.cheatRound=t||fi(n)<fm?1+Math.floor(fi(n)*ua):0}Pm(n,e)}function Pm(n,e){if(n.teachingRun&&n.teachSkipNextRound&&(n.teachingRun=!1,n.teachSkipNextRound=!1,n.teachFirstCheatObvious=!1),n.teachingRun&&n.night>=3&&(n.teachingRun=!1,n.teachFirstCheatObvious=!1),n.played=[],n.current=-1,n.round===1&&(n.pennyUsedThisRound=!1),n.pendingCheatChoice=!1,n.phase="roundStart",n.teachFirstCheatObvious=!1,n.teachingRun&&n.night===1){const o=n.round<=2?11:20;n.roundInfo={target:o,baseTarget:o,prize:_l[0],move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},n.round===1?(n.teachStep=0,n.hand=cl(n,["night"])):n.round===2?(n.teachVoidHit=!1,n.teachR2ScratchAnotherSaid=!1,n.hand=cl(n,["coffee","night","coffee"])):(n.teachR3PairDone=!1,n.hand=cl(n,["coffee","coffee","night"]));return}if(n.teachingRun&&n.night===2){const o=n.round===2,l=o?wh:Mh,c=bh[1]+l[Math.floor(fi(n)*l.length)],d=n.round===3?"tax":"plain";if(n.teachFirstCheatObvious=o,n.roundInfo={target:c+(o?jr:0),baseTarget:c,prize:_l[1],move:d,cheated:o,cheatRemoved:!1,called:!1,callResult:null},n.round===1)n.hand=cl(n,["lucky","coffee","coffee","night"]);else{const h=[...n.hand,...n.deck,...n.discard];n.hand=[],n.deck=[],n.discard=[];const u=h.filter(x=>!Gp.includes(x.kind)),f=h.filter(x=>Gp.includes(x.kind));Ss(n,u);const g=mu(n);if(n.round===2){const x=u.findIndex(m=>m.kind==="lucky");x>=0&&n.hand.push(u.splice(x,1)[0]);const p=u.findIndex(m=>m.kind==="night");p>=0&&n.hand.push(u.splice(p,1)[0])}for(;n.hand.length<g&&u.length>0;)n.hand.push(u.pop());n.deck=[...u,...f]}e!=null&&e.assignMarked&&sr(n,!0);return}const t=n.cheatRound===n.round,i=t?wh:Mh,s=bh[n.night-1]+i[Math.floor(fi(n)*i.length)],a=Jy(n),r=a==="crossed"?vi[Math.floor(fi(n)*vi.length)]:null;n.roundInfo={crossedSymbol:r,target:s+(t?jr:0),baseTarget:s,prize:_l[n.night-1],move:a,cheated:t,cheatRemoved:!1,called:!1,callResult:null},Zy(n),e!=null&&e.assignMarked&&sr(n,!0),e!=null&&e.lastRollUnlocked&&lc(n,!0)}function _u(n=Math.random()*2**32>>>0,e){const t=((e==null?void 0:e.upgrades)??[]).slice(),i=t.includes("pocket")?3:0,s={version:1,ruleset:9,seed:n,rngState:n|0,uidCounter:0,night:1,round:1,wallet:i,stubs:0,unpaidPenalty:0,collection:[],deck:[],hand:[],discard:[],trinkets:[],roundInfo:{target:0,baseTarget:0,prize:0,move:"plain",cheated:!1,cheatRemoved:!1,called:!1,callResult:null},cheatRound:0,played:[],current:-1,phase:"roundStart",pennyUsedThisRound:!1,lastRound:null,lastNight:null,shop:[],symbolInks:[],freePickOffers:[],freePickTaken:!1,pendingFreePickInk:!1,pendingUpgrade:-1,pendingOverprintTicketUid:void 0,pendingOverprintSquare:void 0,introSaid:!1,activeUpgrades:t,markedTicketUid:null,markedNightAssigned:0,steadyUsedNight:0,secondLookUsedNight:0,pendingCheatChoice:!1,boughtAnythingInShop:!1,roundsWon:0,nightsCleared:0,stampsPaid:!1,lastStampBreakdown:null,endingOutcome:null,partFinishedThisRun:0,shutdownTarget:null,lastRollPlayed:!1,rerollsUsedThisShop:0,bigCombosThisRun:0,teachingRun:!!(e!=null&&e.teaching),teachStep:0,teachVoidHit:!1,teachR3PairDone:!1,teachR2ScratchAnotherSaid:!1,teachSkipNextRound:!1,teachFirstCheatObvious:!1};return s.collection=nc.map(a=>oc(s,a.kind,a.print)),s.deck=s.collection.slice(),Ss(s,s.deck),Lm(s,{forceCheat:e==null?void 0:e.forceCheat,assignMarked:e==null?void 0:e.assignMarked,lastRollUnlocked:e==null?void 0:e.lastRollUnlocked}),s}function gr(n){return n.roundInfo.move==="rush"?2:vm}function nn(n){return n.current>=0?n.played[n.current]:null}function Im(n){return(n.phase==="roundStart"||n.phase==="scratching")&&n.current===-1&&n.played.length<gr(n)&&!n.pendingCheatChoice}function Su(n,e){return n.phase!=="roundStart"&&n.phase!=="scratching"||n.current!==-1||n.pendingCheatChoice?!1:e.kind==="lastRoll"?!0:n.played.length<gr(n)}function yu(n){return Im(n)&&Ws(n,"second")&&n.secondLookUsedNight!==n.night&&n.hand.length>0&&(n.deck.length>0||n.discard.length>0)}function Dm(n,e){if(!yu(n))return!1;const t=n.hand[e];if(!t||t.kind==="lastRoll")return!1;n.deck.length===0&&(n.deck=n.discard.filter(s=>s.kind!=="lastRoll"),n.discard=[],Ss(n,n.deck));const i=n.deck.pop();return i?(n.hand[e]=i,n.discard.push(t),n.secondLookUsedNight=n.night,!0):!1}function Nm(n,e){const t=n.hand[e];if(!t||!Su(n,t))return!1;n.hand.splice(e,1);const i=Qt[t.kind],s=gu(n,t),a=n.trinkets.includes("quarter"),r=n.symbolInks||[];t.kind==="backroom"&&(t.foilOdds=n.trinkets.includes("foil"));let o=fa(t,0,s,a,r),l=!1;Ws(n,"steady")&&n.steadyUsedNight!==n.night&&!s&&t.kind!=="lastRoll"&&(o+=1,n.steadyUsedNight=n.night,l=!0);const c=[];for(let h=0;h<i.squareCount;h++){const u=Bs(t,h),f=h===0?o:fa(t,h,s,a,r),g=h===0?1:fi(n),x={state:"covered",value:f,roll:g,isVoid:!1,blocked:!1,symbol:u};n.teachingRun&&n.night===1&&h===1&&i.risky&&(n.round===1&&t.kind==="coffee"?x.roll=.99:n.round===2?x.roll=n.teachVoidHit?.99:.01:n.round===3&&t.kind==="coffee"&&(x.roll=.99)),x.isVoid=eo(t,h,x),c.push(x)}const d=t.kind!=="lastRoll"&&ps(n).score>n.roundInfo.target;return n.played.push({ticket:t,squares:c,voidCount:c.filter(h=>h.isVoid).length,safeValue:o,safe:"covered",risky:"covered",riskyVoid:!1,riskyBlocked:!1,voided:!1,done:!1,value:0,doubled:!1,halved:!1,marked:s,markedTriggered:!1,steadyApplied:l,note:"",openedWhileAhead:d}),n.current=n.played.length-1,n.roundInfo.move==="toll"&&n.played.length>=2&&t.kind!=="lastRoll"&&(n.roundInfo.target+=hm),n.phase="scratching",Wn(n)&&((n.teachStep??0)===0?n.teachStep=1:(n.teachStep??0)===4&&(n.teachStep=5)),!0}function cc(n,e){const t=nn(n);if(n.phase!=="scratching"||!t||t.done||t.voided||n.pendingCheatChoice)return!1;if(Wn(n)){const s=n.teachStep??0;if(s===1&&e!=="sq0"||s===2&&e!=="sq1"||s===5&&e!=="sq0"||s===6&&e!=="sq1"||s!==1&&s!==2&&s!==5&&s!==6)return!1}if(t.squares.some(s=>s.state==="committed"))return!1;const i=pr(e);return!(i<0||i>=t.squares.length||t.squares[i].state!=="covered"||i>0&&t.squares[i-1].state!=="revealed")}function Om(n,e){if(!cc(n,e))return!1;const t=nn(n),i=pr(e);return t.squares[i].state="committed",xu(t),!0}function Um(n){const e=nn(n);if(!e)return null;for(let t=0;t<e.squares.length;t++)if(e.squares[t].state==="committed")return rc(t);return null}function dc(n){return n.trinkets.includes("penny")&&!n.pennyUsedThisRound?"penny":null}function rr(n,e,t,i){const s=n.played[e];if(!s||s.ticket.kind==="lastRoll")return{value:0,targetDrop:0};let a=t;return s.ticket.kind==="night"&&n.trinkets.includes("thermos")&&(a+=Bl),e===0&&n.roundInfo.move==="tax"&&(a=Math.floor(a/2)),{value:a,targetDrop:0}}function hc(n){if(n.phase!=="scratching"||n.current<0)return null;const e=n.played[n.current];if(!e||e.done||e.voided||e.ticket.kind==="lastRoll"||!Qt[e.ticket.kind].risky)return null;const i=vu(e);if(!i||i==="sq0")return null;const s=pr(i),a=ma(e.ticket,s);if(a.num<=0)return null;const r=or(n),o=xa(n),l=_r(n),c={mug:o.mug+l.mug,pump:o.pump+l.pump,key:o.key+l.key,star:o.star+l.star},d=mr(e),h=rr(n,n.current,d,lo(e)),u=n.roundInfo.target-h.targetDrop,f=Pn(n)?[]:n.trinkets,g=vs(n,{includeOpen:!0,overkillOnly:!1}),x=Ii(r+h.value,c,n.symbolInks,f,g,pi(n),Di(n,!0)).score,p=e.squares[s].value,m=xr(e,s),S={...c};m&&S[m]++;const E=rr(n,n.current,d+p),_=n.roundInfo.target-E.targetDrop,A=Ii(r+E.value,S,n.symbolInks,f,g,pi(n),Di(n,!0)).score,b=x<=u&&A>_,v=s===3&&a.num/a.den>=.5;if(!b&&!v)return null;const T=Math.max(0,A-x);return{tense:!0,reason:b?"beat-target":"big-sq4",shortBy:Math.max(0,u-x+1),nextGain:T,odds:a,protectedBy:dc(n),target:u}}function Fm(n,e){const t=nn(n);if(!t)return null;const i=pr(e);if(i<0||i>=t.squares.length)return null;const s=t.squares[i];if(s.state!=="committed")return null;if(s.state="revealed",s.isVoid=eo(t.ticket,i,s),xu(t),i===0)return t.ticket.kind==="lastRoll"?(n.roundInfo.target=0,n.lastRollPlayed=!0,n.endingOutcome="void",t.note="The Collector's ticket is voided. The debt is broken.",{square:e,sqIndex:0,value:0,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!0,ashtrayTriggered:!1,allDone:!0}):(Wn(n)&&((n.teachStep??0)===1?n.teachStep=2:(n.teachStep??0)===5&&(n.teachStep=6)),{square:e,sqIndex:0,value:s.value,voided:!1,blocked:!1,markedLockOpened:!1,markedPenalty:0,lastRollTriggered:!1,ashtrayTriggered:!1,allDone:Gl(t)});let a=s.isVoid,r=!1;const o=Qt[t.ticket.kind].risky;o&&(a&&n.trinkets.includes("penny")&&!n.pennyUsedThisRound&&(a=!1,r=!0,s.blocked=!0,t.riskyBlocked=!0,t.note="Lucky Penny blocked the Void. It's spent tonight."),n.pennyUsedThisRound=!0);let l=!1,c=0,d=!1;if(t.marked&&!t.markedTriggered&&o&&(t.markedTriggered=!0,l=!0,n.markedTicketUid=null),a){if(t.riskyVoid=!0,t.voided=!0,n.trinkets.includes("ashtray")){d=!0;const h=Math.min(3,n.unpaidPenalty);n.unpaidPenalty-=h,n.wallet+=3-h}if(n.night>=2&&!n.teachingRun&&t.ticket.kind!=="lastRoll"&&(n.roundInfo.target+=um,n.roundInfo.voidRaises=(n.roundInfo.voidRaises||0)+1),t.marked){const h=Math.min(n.wallet,Nr),u=Nr-h;n.wallet-=h,n.unpaidPenalty+=u,c=Nr,u===0?t.note="Red Mark Void! Ticket wiped and −$"+Nr+" from wallet. Something clicked on the left wall.":h===0?t.note="Red Mark Void! Ticket wiped. −$"+u+" owed from next cash earned. Something clicked on the left wall.":t.note="Red Mark Void! −$"+h+" taken, −$"+u+" owed from next cash earned. Something clicked on the left wall."}else d&&(t.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")}else l&&(t.note=r?"Void blocked! Double marked bonus paid and breaker lock opened.":"Marked scratch! Double bonus paid and breaker lock opened.");if(Wn(n)){const h=n.teachStep??0;h===1&&i===0?n.teachStep=2:h===2&&i===1?n.teachStep=3:h===5&&i===0?n.teachStep=6:h===6&&i===1&&(n.teachStep=7)}else n.teachingRun&&n.night===1&&n.round===2&&i>=1&&t.voided?n.teachVoidHit=!0:n.teachingRun&&n.night===1&&n.round===3&&t.ticket.kind==="coffee"&&i===1&&!t.voided&&(n.teachR3PairDone=!0);return{square:e,sqIndex:i,value:a?0:s.value,voided:a,blocked:r,markedLockOpened:l,markedPenalty:c,lastRollTriggered:!1,ashtrayTriggered:d,allDone:a||Gl(t)}}function vr(n){var t;const e=nn(n);if(n.phase!=="scratching"||!e||Um(n))return!1;if(Wn(n)){const i=n.teachStep??0;return i===3||i===7}return((t=e.squares[0])==null?void 0:t.state)==="revealed"}function uc(n){if(!vr(n))return!1;const e=n.current,t=n.played[e];if(t.done=!0,t.ticket.kind==="lastRoll")return t.value=0,n.current=-1,n.roundsWon++,n.nightsCleared=gs,n.endingOutcome="void",n.phase="won",!0;if(t.voided){const i=[];let s=0;n.trinkets.includes("ashtray")?(s+=5,i.push("ASHTRAY +$5"),t.note||(t.note="Void Ashtray salvaged +$5 to your total and +$3 cash.")):t.note||(t.note="Void. This ticket is worth $0."),t.value=s,i.length&&(t.comboTag=i.join(" · "))}else{let i=mr(t);const s=[];t.ticket.kind==="night"&&n.trinkets.includes("thermos")&&(i+=Bl,s.push("THERMOS +$"+Bl)),e===0&&n.roundInfo.move==="tax"&&(i=Math.floor(i/2),t.halved=!0),t.value=i,s.length&&(t.comboTag=s.join(" · "))}if(n.current=-1,n.phase="roundStart",Wn(n)){const i=n.teachStep??0;if(i===3){n.teachStep=4;const s=n.deck.findIndex(r=>r.kind==="coffee"),a=s>=0?n.deck.splice(s,1)[0]:oc(n,"coffee");n.hand.push(a)}else i===7&&(n.teachStep=8)}return!0}function vs(n,e={}){var i;if(!n.trinkets.includes("chain")||Pn(n))return!1;let t=0;for(const s of n.played)if(s.done){if(s.voided)return!1;s.ticket.kind!=="lastRoll"&&(e.overkillOnly&&!xs(s)||t++)}if(e.includeOpen){const s=nn(n);s&&!s.done&&!s.voided&&s.ticket.kind!=="lastRoll"&&((i=s.squares[0])==null?void 0:i.state)==="revealed"&&(!e.overkillOnly||xs(s))&&t++}return t>=3}function or(n){return n.played.reduce((e,t)=>e+(t.done?t.value:0),0)}function qs(){return{mug:0,pump:0,key:0,star:0}}function xr(n,e){const t=n.squares[e];return t&&t.symbol!==void 0?t.symbol:Bs(n.ticket,e)}function xa(n){const e=qs();for(const t of n.played)if(!(!t.done||t.voided||t.ticket.kind==="lastRoll"))for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=xr(t,i);a&&e[a]++}return e}function _r(n){const e=qs(),t=nn(n);if(!t||t.done||t.voided||t.ticket.kind==="lastRoll")return e;for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=xr(t,i);a&&e[a]++}return e}function Hl(n){const e=Math.floor(n/2),t=n%2===1?".5":".0";return e+t+"×"}function pi(n){return n.roundInfo.move!=="crossed"||Pn(n)?null:n.roundInfo.crossedSymbol??null}function Ii(n,e,t=[],i=[],s=!1,a=null,r=0){const o=i.includes("loupe"),l=i.includes("ink"),c=i.includes("matchbook"),d=o?2:0,h=c?cm:0;let u=2,f=r;const g=[];for(const m of vi){const S=e[m]||0,E=ac(m,t);if(S>=4){const _=(a===m?Math.floor((E*3+d)/2):E*3+d)+h,A=4+(l?1:0);u+=A,f+=_,g.push({symbol:m,tier:"strip",count:S,bonus:_,multHalves:A})}else if(S===3){const _=(a===m?Math.floor((E*2+d)/2):E*2+d)+h,A=2+(l?1:0);u+=A,f+=_,g.push({symbol:m,tier:"triple",count:S,bonus:_,multHalves:A})}else if(S===2){const _=a===m?Math.floor((E+d)/2):E+d;u+=1,f+=_,g.push({symbol:m,tier:"pair",count:S,bonus:_,multHalves:1})}}const x=e.mug>=1&&e.pump>=1&&e.key>=1&&e.star>=1;x&&(u+=o?2:1),i.includes("chain")&&s&&(u+=2);const p=Math.floor((n+f)*u/2);return{bankedCash:n,matchBonus:f,multHalves:u,multiplier:u/2,matches:g,fullShift:x,counts:{...e},score:p}}function Di(n,e=!1,t=!1){var s;if(!n.trinkets.includes("tipjar")||Pn(n))return 0;let i=0;for(const a of n.played)a.ticket.kind==="lastRoll"||a.voided||t&&!xs(a)||(a.done||e&&((s=a.squares[0])==null?void 0:s.state)==="revealed")&&i++;return i*dm}function ps(n){if(Pn(n)){const e=or(n);return{bankedCash:e,matchBonus:0,multHalves:2,multiplier:1,matches:[],fullShift:!1,counts:qs(),score:e}}return Ii(or(n),xa(n),n.symbolInks,n.trinkets,vs(n,{includeOpen:!1,overkillOnly:!1}),pi(n),Di(n))}function to(n){var l;const e=xa(n),t=nn(n);if(!t||t.done||t.voided||t.ticket.kind==="lastRoll"||((l=t.squares[0])==null?void 0:l.state)!=="revealed")return{...ps(n),effectiveTarget:n.roundInfo.target,openCashAdd:0};const i=rr(n,n.current,mr(t),lo(t));if(Pn(n)){const c=or(n)+i.value;return{bankedCash:c,matchBonus:0,multHalves:2,multiplier:1,matches:[],fullShift:!1,counts:qs(),score:c,effectiveTarget:n.roundInfo.target-i.targetDrop,openCashAdd:i.value}}const s=_r(n),a={mug:e.mug+s.mug,pump:e.pump+s.pump,key:e.key+s.key,star:e.star+s.star},r=vs(n,{includeOpen:!0,overkillOnly:!1});return{...Ii(or(n)+i.value,a,n.symbolInks,n.trinkets,r,pi(n),Di(n,!0)),effectiveTarget:n.roundInfo.target-i.targetDrop,openCashAdd:i.value}}function jy(n,e,t){const i=Math.min(Math.max(t,1),gs)-1,s=nm[i],a=im[i];if(n<=e)return{overkill:0,capped:!1,cap:a,rate:s};const r=Math.floor((n-e)/s);return{overkill:Math.min(a,r),capped:r>=a,cap:a,rate:s}}function Bm(n){const e=Qt[n.ticket.kind];if(!e||!e.risky)return!1;for(let t=1;t<n.squares.length;t++)if(n.squares[t].state==="revealed"&&ma(n.ticket,t).num>0)return!0;return!1}function xs(n){return!n.openedWhileAhead||n.ticket.kind==="lastRoll"?!0:Bm(n)}function zl(n){return!n||n.done||n.voided||n.ticket.kind==="lastRoll"||!n.openedWhileAhead||xs(n)?null:Qt[n.ticket.kind].risky?"SCRATCH A RISKY SQUARE FOR OVERKILL":"NO OVERKILL ON THIS TICKET"}function Vl(n){return n.played.reduce((e,t)=>e+(t.done&&xs(t)?t.value:0),0)}function fc(n){const e=qs();for(const t of n.played)if(!(!t.done||t.voided||t.ticket.kind==="lastRoll"||!xs(t)))for(let i=0;i<t.squares.length;i++){const s=t.squares[i];if(s.state!=="revealed"||s.isVoid&&!s.blocked)continue;const a=xr(t,i);a&&e[a]++}return e}function Gm(n){if(Pn(n)){const e=Vl(n);return{bankedCash:e,matchBonus:0,multHalves:2,multiplier:1,matches:[],fullShift:!1,counts:qs(),score:e}}return Ii(Vl(n),fc(n),n.symbolInks,n.trinkets,vs(n,{includeOpen:!1,overkillOnly:!0}),pi(n),Di(n,!1,!0))}function Hm(n){var h;const e=Vl(n),t=fc(n),i=Pn(n)?[]:n.trinkets,s=vs(n,{includeOpen:!1,overkillOnly:!0}),a=nn(n);if(!a||a.done||a.voided||a.ticket.kind==="lastRoll"||((h=a.squares[0])==null?void 0:h.state)!=="revealed")return{...Ii(e,t,n.symbolInks,i,s,pi(n),Di(n,!1,!0)),effectiveTarget:n.roundInfo.target};const r=rr(n,n.current,mr(a),lo(a)),o=n.roundInfo.target-r.targetDrop;if(!xs(a))return{...Ii(e,t,n.symbolInks,i,s,pi(n),Di(n,!1,!0)),effectiveTarget:o};const l=_r(n),c={mug:t.mug+l.mug,pump:t.pump+l.pump,key:t.key+l.key,star:t.star+l.star},d=vs(n,{includeOpen:!0,overkillOnly:!0});return{...Ii(e+r.value,c,n.symbolInks,i,d,pi(n),Di(n,!0,!0)),effectiveTarget:o}}function bu(n){if(Wn(n)&&(n.teachStep??0)<8||n.phase!=="roundStart"&&n.phase!=="scratching"||n.pendingCheatChoice)return!1;if(n.current===-1)return!0;const e=nn(n);return!!e&&e.ticket.kind!=="lastRoll"&&vr(n)}function zm(n){if(!bu(n)||n.current>=0&&!uc(n))return!1;const e=n.played.reduce((h,u)=>h+(u.done?u.value:0),0),t=Pn(n)?{bankedCash:e,matchBonus:0,multHalves:2,matches:[],fullShift:!1,counts:qs(),score:e}:Ii(e,xa(n),n.symbolInks,n.trinkets,vs(n,{includeOpen:!1,overkillOnly:!1}),pi(n),Di(n)),i=t.score,s=n.played.reduce((h,u)=>h+(u.done&&xs(u)?u.value:0),0),a=ar(n)?n.roundInfo.target:Ii(s,fc(n),n.symbolInks,Pn(n)?[]:n.trinkets,vs(n,{includeOpen:!1,overkillOnly:!0}),pi(n),Di(n,!1,!0)).score,r=n.roundInfo.target,o=i>r,l=o&&i-r>=ym;l&&(n.bigCombosThisRun=(n.bigCombosThisRun||0)+1);let c=0,d=0;if(o){n.roundsWon++,c=n.roundInfo.prize;const h=ar(n)?0:pu(a-r),u=hu;n.stubs=(n.stubs||0)+u+h,n.trinkets.includes("purse")&&i-r>=xm&&(d=Sm);const f=c+d,g=Math.min(f,n.unpaidPenalty);n.unpaidPenalty-=g,n.wallet+=f-g,n.lastRound={won:o,total:i,bankedCash:t.bankedCash,matchBonus:t.matchBonus,multHalves:t.multHalves,matches:t.matches,fullShift:t.fullShift,counts:t.counts,target:r,paid:c,overkill:h,overkillCapped:h>=2,stubWin:u,stubOverkill:h,bonus:d,tabDeducted:g,bigCombo:l}}else n.lastRound={won:o,total:i,bankedCash:t.bankedCash,matchBonus:t.matchBonus,multHalves:t.multHalves,matches:t.matches,fullShift:t.fullShift,counts:t.counts,target:r,paid:c,overkill:0,overkillCapped:!1,stubWin:0,stubOverkill:0,bonus:d,tabDeducted:0,bigCombo:!1};for(const h of n.played)h.ticket.kind!=="lastRoll"&&n.discard.push(h.ticket);return n.phase="roundResult",!0}function Mu(n){return(n.phase==="roundStart"||n.phase==="scratching")&&!n.roundInfo.called&&!n.pendingCheatChoice}const co=Mu;function Vm(n,e=!1){if(!Mu(n))return null;const t=n.roundInfo;if(t.called=!0,t.cheated)t.target-=jr,n.trinkets.includes("bell")&&(t.target-=2),t.cheatRemoved=!0,t.callResult="caught",e?n.pendingCheatChoice=!0:n.stubs=(n.stubs||0)+fr(n);else{const i=sc(n),s=Math.min(n.wallet,i),a=i-s;n.wallet-=s,n.unpaidPenalty+=a,t.callResult="wrong"}return t.callResult}function Th(n,e){return n.pendingCheatChoice?(n.pendingCheatChoice=!1,e==="cash"&&(n.stubs=(n.stubs||0)+fr(n)),!0):!1}function Wm(n,e){if(n.phase!=="roundResult")return"round";if(n.round<ua)return n.round++,Pm(n,e),"round";const t=Fs(n.night);return n.wallet<t?(n.endingOutcome="dawn",n.phase="lost","lost"):(n.wallet-=t,n.nightsCleared++,n.lastNight={paid:t,carried:n.wallet},n.night>=gs?(n.endingOutcome=n.lastRollPlayed?"void":"paid",n.phase="won","won"):(n.phase="nightClear","nightClear"))}function qm(n,e){const t=Ws(n,"fair")?1:0,i=va(n)?{id:"up_ink",kind:"upgrade",upgrade:"ink",name:tc,desc:$a,price:Math.max(1,jl-t),sold:!1}:null,s=[];for(const o of ro){if(n.trinkets.includes(o))continue;const l=oo[o];s.push({id:o,kind:"trinket",trinket:o,name:l.name,desc:l.desc,price:Math.max(2,ic(o)-t),sold:!1})}Ss(n,s);const a=i?2:3;let r;if(e&&e.size>0){const o=s.filter(c=>!e.has(c.id)),l=s.filter(c=>e.has(c.id));r=[...o,...l].slice(0,a)}else r=s.slice(0,a);return i?[i,...r]:r}function Xm(n,e){let t;if(n.teachingRun&&n.night===1){const i=Ws(n,"fair")?1:0,s=ro.filter(a=>!n.trinkets.includes(a));if(Ss(n,s),t=[],s.length>0){const a=s[0],r=oo[a];t.push({id:a,kind:"trinket",trinket:a,name:r.name,desc:r.desc,price:Math.max(2,ic(a)-i),sold:!1})}va(n)&&t.push({id:"up_ink",kind:"upgrade",upgrade:"ink",name:tc,desc:$a,price:Math.max(1,jl-i),sold:!1})}else t=qm(n);return e&&t.push({id:"clerks_seal",kind:"seal",name:"Clerk's Seal",desc:"Heavy tarnished brass stamp. Does nothing for the duel.",price:uu,sold:!1}),t}function Ym(n,e=!1){if(n.phase!=="nightClear"||n.night>=gs)return!1;const t=ro.filter(a=>!n.trinkets.includes(a)),i=va(n);Ss(n,t);const s=[];return i?(s.push("symbol_ink"),s.push(...t.slice(0,2))):s.push(...t.slice(0,3)),s.length===0?(n.freePickOffers=[],n.freePickTaken=!0,n.pendingFreePickInk=!1,$m(n,e)):(n.freePickOffers=s,n.freePickTaken=!1,n.pendingFreePickInk=!1,n.phase="freePick",!0)}function Eh(n,e,t=!1,i){if(n.phase!=="freePick"||n.freePickTaken||!(n.freePickOffers||[]).includes(e))return!1;if(e==="symbol_ink"){if(!i)return va(n)?(n.pendingFreePickInk=!0,!0):!1;if(!vi.includes(i)||n.symbolInks.includes(i))return!1;n.symbolInks.push(i),n.pendingFreePickInk=!1}else n.trinkets.includes(e)||n.trinkets.push(e),n.pendingFreePickInk=!1;return n.freePickTaken=!0,n.freePickOffers=[],n.shop=Xm(n,t),n.rerollsUsedThisShop=0,n.pendingUpgrade=-1,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,n.phase="shop",!0}function Km(n){n.pendingFreePickInk=!1}function $m(n,e=!1){return n.phase!=="nightClear"?!1:(n.freePickOffers=[],n.freePickTaken=!0,n.shop=Xm(n,e),n.rerollsUsedThisShop=0,n.pendingUpgrade=-1,n.phase="shop",!0)}function wu(n){return n.phase==="shop"&&n.pendingUpgrade===-1&&(n.stubs||0)>=ec}function Zm(n){if(!wu(n))return!1;n.stubs=(n.stubs||0)-ec,n.boughtAnythingInShop=!0,n.rerollsUsedThisShop=(n.rerollsUsedThisShop||0)+1;const e=n.shop.find(s=>s.kind==="seal"),t=new Set(n.shop.filter(s=>s.kind!=="seal").map(s=>s.id)),i=qm(n,t);return e&&i.push(e),n.shop=i,!0}function Ah(n,e){if(n.phase!=="shop")return{ok:!1};const t=n.shop[e];return!t||t.sold||(n.stubs||0)<t.price?{ok:!1}:t.kind==="seal"?(n.stubs=(n.stubs||0)-t.price,t.sold=!0,n.boughtAnythingInShop=!0,{ok:!0,kind:"seal"}):t.kind==="trinket"&&t.trinket?(n.stubs=(n.stubs||0)-t.price,n.trinkets.push(t.trinket),t.sold=!0,n.boughtAnythingInShop=!0,{ok:!0,kind:"trinket",trinket:t.trinket}):t.kind==="upgrade"&&t.upgrade==="ink"?va(n)?(n.pendingUpgrade=e,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,{ok:!0,kind:"upgrade"}):{ok:!1}:{ok:!1}}function Jm(n,e){if(n.phase!=="shop"||n.pendingUpgrade<0)return!1;const t=n.shop[n.pendingUpgrade];return!t||t.sold||t.kind!=="upgrade"||t.upgrade!=="ink"||(n.stubs||0)<t.price||!vi.includes(e)||n.symbolInks.includes(e)?!1:(n.stubs=(n.stubs||0)-t.price,n.symbolInks.push(e),t.sold=!0,n.pendingUpgrade=-1,n.boughtAnythingInShop=!0,!0)}function Qm(n){n.pendingUpgrade=-1,n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0}function jm(n,e){return n.phase!=="shop"?!1:(n.pendingUpgrade=-1,n.night++,n.hand=[],n.discard=[],n.deck=n.collection.slice(),Ss(n,n.deck),Lm(n,e),!0)}function ho(n){return n.phase==="won"||n.phase==="lost"}function eg(n){return tg(n)}function tg(n){const e=n.roundsWon||0,t=n.nightsCleared||0,i=n.phase==="won"?1:0;return{rounds:e,nights:t,winBonus:i,total:e+t+i}}function pc(n){return!n.roundInfo.cheated||n.roundInfo.cheatRemoved?"none":n.teachFirstCheatObvious||n.trinkets.includes("mirror")?"obvious":"subtle"}function Tu(n){return JSON.stringify(n)}function eb(n,e){const t=Qt[e.ticket.kind]??Qt.coffee,i=Array.isArray(n.trinkets)&&n.trinkets.includes("quarter");if(!Array.isArray(e.squares)||e.squares.length===0){const s=e.safe==="revealed"?"revealed":e.safe==="committed"?"committed":"covered",a=e.risky==="revealed"?"revealed":e.risky==="committed"?"committed":"covered",r=[{state:s,value:typeof e.safeValue=="number"?e.safeValue:t.sq1,roll:1,isVoid:!1,blocked:!1,symbol:Bs(e.ticket,0)}];for(let o=1;o<t.squareCount;o++){const l=ma(e.ticket,o),c=o===1&&e.riskyVoid?.01:o===1&&a==="revealed"&&!e.riskyVoid?.99:fi(n),d={state:o===1?a:"covered",value:fa(e.ticket,o,!!e.marked,i),roll:c,isVoid:l.num>0&&c<l.num/l.den,blocked:o===1&&!!e.riskyBlocked,symbol:Bs(e.ticket,o)};r.push(d)}e.squares=r;return}e.squares.length>t.squareCount&&(e.squares=e.squares.slice(0,t.squareCount));for(let s=0;s<e.squares.length;s++){const a=e.squares[s];typeof a.roll!="number"?s===0?(a.roll=1,a.isVoid=!1):a.state==="revealed"?a.roll=a.isVoid?.001:.999:(a.roll=fi(n),a.isVoid=eo(e.ticket,s,a)):a.state!=="revealed"&&(a.isVoid=eo(e.ticket,s,a)),a.symbol===void 0&&(a.symbol=Bs(e.ticket,s))}}function ng(n){const e=[n.collection||[],n.deck||[],n.hand||[],n.discard||[]],t=new Set,i=[];for(const a of e)for(const r of a)r&&!t.has(r)&&(t.add(r),i.push(r));for(const a of n.played||[])a.ticket&&!t.has(a.ticket)&&(t.add(a.ticket),i.push(a.ticket));const s={};for(const a of i){if(a.kind==="lastRoll")continue;const r=Wy[a.kind];if(r&&(!a.print&&Qt[a.kind].squareCount===Qt[r].squareCount&&(a.print=Qt[a.kind].sqSymbols.slice()),a.kind=r),!a.print){const o=nc.filter(c=>c.kind===a.kind),l=s[a.kind]||0;s[a.kind]=l+1,a.print=(o.length?o[l%o.length].print:Qt[a.kind].sqSymbols).slice()}}if(typeof n.stubs!="number"&&(n.stubs=0),Array.isArray(n.shop)&&(n.shop=n.shop.filter(a=>!(a.kind==="upgrade"&&a.upgrade!=="ink")),n.ruleset!==9)){const a=Ws(n,"fair")?1:0;for(const r of n.shop)r.kind==="trinket"&&r.trinket?r.price=Math.max(2,ic(r.trinket)-a):r.kind==="seal"?r.price=uu:r.kind==="upgrade"&&r.upgrade==="ink"&&(r.price=Math.max(1,jl-a))}if(n.ruleset!==9)n.pendingUpgrade=-1;else if(n.pendingUpgrade>=0){const a=Array.isArray(n.shop)?n.shop[n.pendingUpgrade]:void 0;(!a||a.kind!=="upgrade"||a.upgrade!=="ink")&&(n.pendingUpgrade=-1)}n.pendingOverprintTicketUid=void 0,n.pendingOverprintSquare=void 0,n.ruleset=9}function ig(n){if(!n)return null;try{const e=JSON.parse(n);if(!e||e.version!==1||!Array.isArray(e.hand)||!Array.isArray(e.collection))return null;typeof e.unpaidPenalty!="number"&&(e.unpaidPenalty=0),typeof e.stubs!="number"&&(e.stubs=0),Array.isArray(e.activeUpgrades)||(e.activeUpgrades=[]),typeof e.rerollsUsedThisShop!="number"&&(e.rerollsUsedThisShop=0),typeof e.bigCombosThisRun!="number"&&(e.bigCombosThisRun=0),Array.isArray(e.symbolInks)||(e.symbolInks=[]),Array.isArray(e.freePickOffers)||(e.freePickOffers=[]),typeof e.freePickTaken!="boolean"&&(e.freePickTaken=e.phase==="shop"),typeof e.pendingFreePickInk!="boolean"&&(e.pendingFreePickInk=!1),Array.isArray(e.played)||(e.played=[]),e.teachingRun=!!e.teachingRun,ng(e);for(const t of e.played)eb(e,t);for(const t of e.played)if(!t.done){for(const i of t.squares)i.state==="committed"&&(i.state="covered");xu(t)}return e}catch{return null}}const tb=Object.freeze(Object.defineProperty({__proto__:null,BIG_COMBO_MARGIN:ym,CALL_PENALTY:mm,CALL_PENALTY_CALM:gm,CALL_REWARD:pm,CHARM_PRICE_STD:rm,CHARM_PRICE_TOP:om,CHEAT_AMOUNT:jr,CHEAT_BASE_SPREAD:wh,CHEAT_CHANCE:fm,DEBTS:tm,FOIL_BONUS:lm,HEAVY_PURSE_BONUS:Sm,HEAVY_PURSE_MARGIN:xm,MARKED_VOID_PENALTY:Nr,MATCHBOOK_BONUS:cm,MAX_PLAYS:vm,MOVE_TEXT:Mm,OVERKILL_CAPS:im,OVERKILL_RATES:nm,OVERPRINT_DESC:Fy,OVERPRINT_NAME:Uy,PRIZES:_l,QUARTER_SQUARE_BONUS:bm,REGULAR_TICKET_KINDS:zy,REROLL_PRICE:ec,ROUNDS_PER_NIGHT:ua,SEAL_PRICE:uu,STARTING_DECK:Vy,STARTING_ROLL:nc,STUB_OVERKILL_1:sm,STUB_OVERKILL_2:am,STUB_WIN:hu,SYMBOLS:Ni,SYMBOL_IDS:vi,SYMBOL_INK_DESC:$a,SYMBOL_INK_MATCH_BONUS:fu,SYMBOL_INK_NAME:tc,SYMBOL_INK_SQ_BONUS:_m,SYMBOL_INK_STUBS:jl,TARGETS:bh,TARGET_SPREAD:Mh,THERMOS_BONUS:Bl,TICKETS:Qt,TIPJAR_BONUS:dm,TOLL_STEP:hm,TOP_CHARMS:wm,TOTAL_NIGHTS:gs,TRINKETS:oo,TRINKET_IDS:ro,UPGRADE_PRICE:qy,UPGRADE_SAFE_BONUS:By,VOID_RAISE:um,afterRound:Wm,allSquaresRevealed:Gl,bankedSymbolCounts:xa,buyItem:Ah,calculateStamps:eg,callIt:Vm,callPenaltyFor:sc,callRewardFor:fr,canCall:co,canCallIt:Mu,canFinishTicket:vr,canLockIn:bu,canPlay:Im,canPlayTicket:Su,canRerollShop:wu,canScratchSquare:cc,canSecondLook:yu,cancelFreePickInk:Km,cancelUpgradePick:Qm,charmStubPrice:ic,commitSquare:Om,committedSquare:Um,computeOverkill:jy,computeRoundScore:Ii,computeStamps:tg,confirmShopSymbolInk:Jm,crossedFor:pi,currentCleanValue:mr,currentTicket:nn,debtFor:Fs,emptySymbolCounts:qs,ensureLastRollInHand:lc,ensureMarkedTicket:sr,finishTicket:uc,formatMultiplier:Hl,getTenseRiskyInfo:hc,handRiskBadge:Em,handSize:mu,hasRevealedBeyondSq1:lo,hasUpgrade:Ws,isChainKeyEligible:vs,isMarkedTicket:gu,isOverprintAvailable:Yy,isRiskyProtected:dc,isRunOver:ho,isSquareVoid:eo,isSymbolInkAvailable:va,isSymbolInked:ga,isTeachingCallCheatVisible:Rm,isTeachingNoOverkill:ar,isTeachingNoSymbols:Pn,isTeachingPowersVisible:Qy,isTeachingRound1:Wn,isTeachingTrickVisible:Cm,leaveShop:jm,liveTicketBadge:Xy,lockIn:zm,maxPlays:gr,migrateCycle9:ng,money:Tm,newRun:_u,nextScratchableSquare:vu,openFreePick:Ym,openShop:$m,openSymbolCounts:_r,overkillBankedCash:Vl,overkillBankedSymbolCounts:fc,overkillHintFor:zl,overkillScoreRound:Gm,overkillStubs:pu,parseRun:ig,playTicket:Nm,projectedOverkillScore:Hm,projectedRoundScore:to,projectedTicketOutcome:rr,rand:fi,rerollShop:Zm,resolveCheatChoice:Th,revealSquare:Fm,revealedCount:$y,rowPreviewText:Ky,safeRangeText:Am,scoreRound:ps,secondLookSwap:Dm,serializeRun:Tu,skipTeachingNextRound:km,squareBonusFor:fa,squareIdFor:rc,squareIndex:pr,squareSymbolFor:xr,squareVoidOdds:ma,symbolMatchBonusFor:ac,takeFreePick:Eh,tellLevel:pc,ticketCountsForOverkill:xs,ticketHasScratchedRiskySquare:Bm,ticketSymbolAt:Bs,ticketSymbols:Va,tipJarFlat:Di,yourTotal:or},Symbol.toStringTag,{value:"Module"})),Eu="void_ticket_duel_meta_v1",mc=[{id:"pocket",name:"Pocket Change",cost:4,desc:"Start each run with $3."},{id:"steady",name:"Steady Hand",cost:6,desc:"First ticket each night gets +$1 on its safe square. Not the marked ticket."},{id:"second",name:"Second Look",cost:6,desc:"Once per night, swap one ticket in hand for the next in the deck."},{id:"fair",name:"Fair Price",cost:8,desc:"Charms and Symbol Ink cost 1 Stub less. Not the Reroll or the Clerk's Seal."},{id:"calm",name:"Calm Call",cost:5,desc:"A wrong cheat call costs $3 instead of $5."}],sg=Object.fromEntries(mc.map(n=>[n.id,n])),gc=["window","shelf","door"],Vs=["ink","digit","crooked","twitch","head","creep"],Au={ink:"Wet ink under his number",digit:"Rewritten digit",crooked:"Crooked ticket",twitch:"Hand twitch",head:"Head turn",creep:"Hand creeping back"},ag={ink:"Wet ink",digit:"Rewritten digit",crooked:"Crooked ticket",twitch:"Hand twitch",head:"Head turn",creep:"Hand creeping back"};function Or(){return{version:1,part:1,jacketRead:!1,markedScratched:!1,breakerFlipped:!1,receiptInDrawer:!1,receiptTaken:!1,receiptPinned:!1,oldTicketsScratched:{window:!1,shelf:!1,door:!1},safeDigits:{window:4,shelf:7,door:2},safeUnlocked:!1,terminalPattern:[!0,!1,!0],sealOwned:!1,lastRollUnlocked:!1,standDotPending:!1,cheatTipSeen:!1,introSeen:!1,tutorialDone:!1,openingV2Seen:!1,voidLessonSeen:!1,overkillLessonSeen:!1,aheadHintLessonSeen:!1,inkLessonSeen:!1,overprintLessonSeen:!1,stamps:0,upgrades:[],endings:[],trinketsOwned:[],wonNoShop:!1,tellOrder:[],tellPos:0,tellLast:null,tellSeq:0,cheatsCaught:0,tellsCaught:{ink:!1,digit:!1,crooked:!1,twitch:!1,head:!1,creep:!1},tellMoveCueSeen:!1,stubsExplained:!1}}function nb(n){const e=Vs.slice();for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}if(n&&e[0]===n){const t=1+Math.floor(Math.random()*(e.length-1));[e[0],e[t]]=[e[t],e[0]]}return e}function Ad(n,e){for(let t=0;t<30;t++){(!Array.isArray(n.tellOrder)||n.tellOrder.length!==6||n.tellPos>=n.tellOrder.length)&&(n.tellOrder=nb(e.length?null:n.tellLast),n.tellPos=0);const i=n.tellOrder[n.tellPos];if(e.includes(i)||e.length===0&&n.tellPos===0&&i===n.tellLast){n.tellOrder.splice(n.tellPos,1),n.tellOrder.push(i);continue}return n.tellPos++,i}return Vs.find(t=>!e.includes(t))??"ink"}function rg(n,e,t){const i=[],s=(n.cheatsCaught??0)<2,a=n.tellSeq??0;return t?(i.push("ink"),e&&i.push(Ad(n,i.slice())),i):(s&&a<2?i.push(a===0?"ink":"twitch"):i.push(Ad(n,[])),n.tellSeq=a+1,e&&i.push(Ad(n,i.slice())),n.tellLast=i[i.length-1],i)}function Ru(){try{const n=localStorage.getItem(Eu);if(!n)return Or();const e=JSON.parse(n);if(!e||e.version!==1)return Or();const t=Or(),i=e.part!==void 0&&e.part>1||!!e.jacketRead||!!e.markedScratched||!!e.breakerFlipped||!!e.cheatTipSeen||(e.stamps??0)>0||Array.isArray(e.upgrades)&&e.upgrades.length>0||Array.isArray(e.endings)&&e.endings.length>0||Array.isArray(e.trinketsOwned)&&e.trinketsOwned.length>0;return{...t,...e,introSeen:e.introSeen!==void 0?!!e.introSeen:i,tutorialDone:e.tutorialDone!==void 0?!!e.tutorialDone:i,openingV2Seen:!!e.openingV2Seen,voidLessonSeen:!!e.voidLessonSeen,overkillLessonSeen:!!e.overkillLessonSeen,aheadHintLessonSeen:!!e.aheadHintLessonSeen,inkLessonSeen:!!e.inkLessonSeen,overprintLessonSeen:!!e.overprintLessonSeen,oldTicketsScratched:{...t.oldTicketsScratched,...e.oldTicketsScratched??{}},safeDigits:{...t.safeDigits,...e.safeDigits??{}},terminalPattern:Array.isArray(e.terminalPattern)&&e.terminalPattern.length===3?[!!e.terminalPattern[0],!!e.terminalPattern[1],!!e.terminalPattern[2]]:t.terminalPattern,upgrades:Array.isArray(e.upgrades)?e.upgrades:[],endings:Array.isArray(e.endings)?e.endings:[],trinketsOwned:Array.isArray(e.trinketsOwned)?e.trinketsOwned:[],tellOrder:Array.isArray(e.tellOrder)&&e.tellOrder.length===6&&e.tellOrder.every(s=>Vs.includes(s))?e.tellOrder:[],tellPos:typeof e.tellPos=="number"?e.tellPos:0,tellLast:e.tellLast&&Vs.includes(e.tellLast)?e.tellLast:null,tellSeq:typeof e.tellSeq=="number"?e.tellSeq:0,cheatsCaught:typeof e.cheatsCaught=="number"?e.cheatsCaught:0,tellsCaught:{...t.tellsCaught,...e.tellsCaught??{}},tellMoveCueSeen:!!e.tellMoveCueSeen}}catch{return Or()}}function Ft(n){try{localStorage.setItem(Eu,JSON.stringify(n))}catch{}}function Za(n){return n.oldTicketsScratched.window&&n.oldTicketsScratched.shelf&&n.oldTicketsScratched.door}function og(n){return gc.map(e=>String(n.safeDigits[e])).join("")}function Rh(n){return n.map(e=>e?"UP":"DOWN").join(" · ")}function lg(n,e){const t=sg[e];return!t||n.upgrades.includes(e)||n.stamps<t.cost?!1:(n.stamps-=t.cost,n.upgrades.push(e),!0)}function Ch(n,e){n.trinketsOwned.includes(e)||n.trinketsOwned.push(e)}function kh(n,e){n.endings.includes(e)||n.endings.push(e)}function ib(n,e){return n.part===1?n.jacketRead?n.markedScratched?n.breakerFlipped?null:"breaker":null:"jacket":n.part===2?e==="receipt_board"||!n.receiptInDrawer&&!n.receiptTaken&&!n.receiptPinned?null:n.receiptInDrawer?"drawer":n.receiptTaken&&!n.receiptPinned?"receipt_board":Za(n)?n.safeUnlocked?null:"safe":n.oldTicketsScratched.window?n.oldTicketsScratched.shelf?"ticket_door":"ticket_shelf":"ticket_window":n.part===3?e==="terminal"||!n.sealOwned||n.lastRollUnlocked?null:"terminal":null}function sb(n,e,t){if(n==="jacket")return e.markedScratched?e.breakerFlipped?"Power is back on the right wall.":"Flip the breaker on the left wall.":"Look for my red mark on a ticket at the counter.";if(n==="breaker")return e.jacketRead?e.markedScratched?e.breakerFlipped?t==="receipt_board"?"He locked the board. Wait until next shift.":"Catch him cheating at the counter and take his receipt.":"Throw the main handle to light the right wall.":"Scratch my red-marked ticket at the counter first.":"Check the jacket on the stool first.";if(n==="drawer")return e.receiptInDrawer?"Take his torn receipt and pin it to the receipt board.":e.part===2&&!e.receiptTaken&&!e.receiptPinned?"Catch him cheating at the counter to make him slide his receipt.":"Empty steel tray.";if(n==="receipt_board")return t==="receipt_board"?"Shut down by The Collector until your next run.":e.breakerFlipped?e.receiptTaken&&!e.receiptPinned?"Pin the torn receipt here.":e.receiptPinned?Za(e)?e.safeUnlocked?"Order matched: window, shelf, door.":"Enter window, shelf, door on the safe keypad.":"Scratch the three old tickets: window, shelf, door.":"Catch him cheating at the counter and take his receipt.":"Too dark to read. Cut the lock on the breaker first.";if(n==="ticket_window"||n==="ticket_shelf"||n==="ticket_door"){const i=n.replace("ticket_","");return e.receiptPinned?e.oldTicketsScratched[i]?Za(e)?e.safeUnlocked?"Digit logged: "+e.safeDigits[i]+".":"Enter window, shelf, door on the safe keypad.":"Scratch the remaining old ticket: "+gc.filter(a=>!e.oldTicketsScratched[a]).join(", ")+".":"Rub off the foil to reveal the hidden digit.":"Pin his torn receipt to the right-wall board first."}return n==="safe"?e.receiptPinned?Za(e)?e.safeUnlocked?t==="terminal"?"He locked the terminal. Buy the Clerk's Seal next shift.":e.sealOwned?e.lastRollUnlocked?"Ledger pattern: "+Rh(e.terminalPattern)+".":"Take the seal to the lottery terminal on the right wall.":"Buy the Clerk's Seal in the shop (2 Stubs).":"Enter window, shelf, door on the keypad.":"Scratch all three old tickets first.":"Find the ticket order on the receipt board first.":n==="terminal"?t==="terminal"?"Shut down by The Collector until your next run.":e.safeUnlocked?e.sealOwned?e.lastRollUnlocked?"Last Roll printed. Play it on Night 3, Round 3.":"Match the ledger switches ("+Rh(e.terminalPattern)+") to print Last Roll.":"Needs the Clerk's Seal from the shop (2 Stubs).":"Locked. Find the switch pattern in the drop safe.":n==="shift_log"?"Spend stamps on permanent upgrades, or check your progress.":n==="door"?e.lastRollUnlocked?"Play Last Roll on Night 3, Round 3 to break the debt.":"Bolted shut. Paying him won't unlock it.":""}function cg(n){const t=[...[["Read the clerk's jacket note",n.jacketRead],["Scratch the red-marked ticket",n.markedScratched],["Flip the left-wall breaker",n.breakerFlipped],["Take the torn receipt",n.receiptTaken||n.receiptPinned],["Pin the receipt to the board",n.receiptPinned],["Scratch all three old tickets",Za(n)],["Unlock the drop safe",n.safeUnlocked],["Acquire the Clerk's Seal",n.sealOwned],["Print Last Roll on the terminal",n.lastRollUnlocked]].map(([s,a])=>({group:"PUZZLE",label:a?s:"???",done:a})),{group:"ENDINGS",label:"Paid in Full (normal win)",done:n.endings.includes("paid")},{group:"ENDINGS",label:"Void the Debt (real ending)",done:n.endings.includes("void")},{group:"ENDINGS",label:"Dawn Never Comes (loss)",done:n.endings.includes("dawn")},{group:"CHARMS",label:"Lucky Penny",done:n.trinketsOwned.includes("penny")},{group:"CHARMS",label:"Cracked Mirror",done:n.trinketsOwned.includes("mirror")},{group:"CHARMS",label:"Heavy Purse",done:n.trinketsOwned.includes("purse")},{group:"CHARMS",label:"Spare Roll",done:n.trinketsOwned.includes("roll")},{group:"CHARMS",label:"Void Ashtray",done:n.trinketsOwned.includes("ashtray")},{group:"CHARMS",label:"Weighted Quarter",done:n.trinketsOwned.includes("quarter")},{group:"CHARMS",label:"Scratched Loupe",done:n.trinketsOwned.includes("loupe")},{group:"CHARMS",label:"Double Ink",done:n.trinketsOwned.includes("ink")},{group:"CHARMS",label:"Chain Key",done:n.trinketsOwned.includes("chain")},{group:"CHARMS",label:"Counter Bell",done:n.trinketsOwned.includes("bell")},{group:"CHARMS",label:"Matchbook",done:n.trinketsOwned.includes("matchbook")},{group:"CHARMS",label:"Gold Foil",done:n.trinketsOwned.includes("foil")},{group:"CHARMS",label:"Night Thermos",done:n.trinketsOwned.includes("thermos")},{group:"CHARMS",label:"Tip Jar",done:n.trinketsOwned.includes("tipjar")},...mc.map(s=>({group:"UPGRADES",label:s.name,done:n.upgrades.includes(s.id)})),{group:"CHALLENGE",label:"Win a run without buying anything",done:n.wonNoShop},...Vs.map(s=>{const a=!!(n.tellsCaught&&n.tellsCaught[s]);return{group:"TELLS",label:a?Au[s]:"???",done:a}})],i=t.filter(s=>s.done).length;return{items:t,done:i,total:t.length}}const ab=Object.freeze(Object.defineProperty({__proto__:null,META_KEY:Eu,SAFE_ORDER:gc,TELL_IDS:Vs,TELL_LABELS:Au,TELL_NAMES:ag,UPGRADES:mc,UPGRADE_BY_ID:sg,allOldTicketsScratched:Za,buildChecklist:cg,buyPermanentUpgrade:lg,chooseCheatTells:rg,clerkHintForObject:sb,defaultMeta:Or,getNextPuzzleMarker:ib,loadMeta:Ru,patternText:Rh,recordEnding:kh,recordTrinket:Ch,safeCodeString:og,saveMeta:Ft},Symbol.toStringTag,{value:"Module"}));function dg(n){return'<img class="tart ticket-img" src="./art/tickets/'+n+'.png" alt="" decoding="async" />'}function dl(n){return n==="seal"||n.kind==="seal"||n.id==="seal"?'<img class="shop-obj-img" src="./art/trinkets/seal.png" alt="" decoding="async" />':n.kind==="trinket"&&n.trinket?ob(n.trinket):n.upgrade==="ink"?'<div class="shop-art-comp comp-ink"><img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" /><span class="shop-art-emblem badge-ink" aria-hidden="true"><svg viewBox="0 0 24 24" class="emblem-svg"><path d="M12 2.5 C12 2.5 5.5 10.2 5.5 14.8 A6.5 6.5 0 0 0 18.5 14.8 C18.5 10.2 12 2.5 12 2.5 Z" fill="#f7e2a4" stroke="#3a1c04" stroke-width="1.8"/><path d="M9.5 14.5 A2.5 2.5 0 0 0 12 17" fill="none" stroke="#8a4408" stroke-width="1.6" stroke-linecap="round"/></svg><span>+$1/+$2</span></span></div>':n.upgrade==="overprint"?'<div class="shop-art-comp comp-overprint"><img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" /><span class="shop-art-emblem badge-overprint" aria-hidden="true"><svg viewBox="0 0 24 24" class="emblem-svg"><rect x="3" y="4" width="7" height="7" rx="1.2" fill="#f5deb3" stroke="#5e110c" stroke-width="1.5"/><path d="M11.5 8 H15.5 M13.8 5.8 L16 8 L13.8 10.2" fill="none" stroke="#ffdf9e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="13" width="7" height="7" rx="1.2" fill="#ffd166" stroke="#5e110c" stroke-width="1.5"/></svg><span>SWAP</span></span></div>':'<img class="shop-obj-img" src="./art/trinkets/upgrade.png" alt="" decoding="async" />'}function rb(){return'<img class="shop-obj-img" src="./art/trinkets/reroll.png" alt="" decoding="async" />'}function ob(n){return'<img class="shop-obj-img" src="./art/trinkets/'+n+'.png" alt="" decoding="async" />'}const Lh="void_ticket_duel_run_v1",hg="void_ticket_duel_settings_v1",ug="Beat my number. Lock in when you're done.",Le=new Py;let B=null,ln=null,Sl=null,$=Ru(),w=_u(),rn=!0;const Hr=[{kicker:"EXIT 44 · 3:00 AM",speaker:"",text:"Your first night shift. Rain on the glass.",durationMs:5e3,cta:"TAP TO CONTINUE"},{kicker:"CLUNK",speaker:"",text:"The back door locks itself behind you.",durationMs:4500,cta:"TAP TO CONTINUE"},{kicker:"PASS-THROUGH DRAWER",speaker:"THE COLLECTOR",text:`"You owe me. Three nights to pay. Beat my number and I'll pay you."`,quote:!0,showTicket:!0,showDebt:!0,durationMs:8500,cta:"TAP TO PLAY"}];let Vt=null,oa=!1,zr=0,Li=!1,Xi=!1,Ds=!1,Rd=!1,Bt=!1,It=null,Ri=0,qn=!1,Ja=!1,Ha="upgrades";function lb(){const n=$.tellsCaught??{};let t='<div class="tells-head"><span class="tells-head-main"><b>WHAT HE DOES</b><i>Watch his ticket. Watch his hands.</i></span><span class="stamps-pill">CAUGHT '+Vs.filter(i=>n[i]).length+" / 6</span></div>";t+='<div class="tells-list">';for(const i of Vs){const s=!!n[i];t+='<div class="tells-row'+(s?" done":"")+'"><span class="chk-box">'+(s?"✓":"□")+'</span><span class="tells-label">'+(s?ft(Au[i]):"")+"</span></div>"}return t+="</div>",t}let as="",ra="",yl=!1,Ls=[!1,!1,!1],Wa="",Yn=null,cs=null,ui=null,bl=0,Qa=!1,Ph=!1,Ih=0,Vr=0;function vc(){Vr&&(window.clearTimeout(Vr),Vr=0)}function Cd(n,e){vc(),Vr=window.setTimeout(()=>{Vr=0;const t=nn(w);t&&t.ticket.uid===e&&vr(w)&&mg()},n)}let Wl=null,Ml=null,wl=null,Wr=0,sa=0,Dh=[],ql=0,Hp=0,mi=null;const zn={bigWin:0,void:0,closeLoss:0,cheatCaught:0,finalWin:0,tenseSurvive:0,shopBuy:0},zp=["Enjoy it. The debt gets bigger.","Count it twice. I will.","Big score. Same booth."],Vp=["That one's mine now.","Greedy.","You pushed. I watched."],Wp=["Close. Close doesn't pay.","Short is short, clerk."],qp=["Last round. You took it.","Final round. Still my booth.","You finished it. I noticed.","Round's yours. I'm still here."],Xp=["You lived. This time.","Still clean. Barely.","Don't count on that again.","The foil held. I saw."],Yp=["Spend it. The debt stays hungry.","Buy what you like. I keep the rest.","Another thing on the counter.","You'll need more than that."],Kp=[n=>"Sharp eyes. Take "+n+" Stubs.",()=>"You saw the ink. Fine.",()=>"Don't get used to catching me."];function la(n,e){if(w.teachingRun)return null;if(mi===n)return mi=null,null;if(Math.random()>=.5)return null;if(mi=n,n==="bigWin"){const s=zp[zn.bigWin%zp.length];return zn.bigWin++,s}if(n==="finalWin"){const s=qp[zn.finalWin%qp.length];return zn.finalWin++,s}if(n==="tenseSurvive"){const s=Xp[zn.tenseSurvive%Xp.length];return zn.tenseSurvive++,s}if(n==="shopBuy"){const s=Yp[zn.shopBuy%Yp.length];return zn.shopBuy++,s}if(n==="void"){const s=Vp[zn.void%Vp.length];return zn.void++,s}if(n==="closeLoss"){if(e!=null&&e.tie)return"A tie is mine.";const s=Wp[zn.closeLoss%Wp.length];return zn.closeLoss++,s}let t=zn.cheatCaught%Kp.length;e!=null&&e.noInk&&t===1&&(t=2,zn.cheatCaught++);const i=Kp[t];return zn.cheatCaught++,i((e==null?void 0:e.reward)??0)}const cb={ink:["The ink ran. You saw it.",n=>"Wet ink. Fine. Take "+n+" Stubs."],digit:["One digit. You noticed.",()=>"I wrote it over. You caught it."],crooked:["It sat crooked. So what.",()=>"Straight would have fooled you."],twitch:["My hand. Not the ticket.",()=>"A twitch. You were watching."],head:["I looked away. You didn't.",()=>"The hood moved. Fine."],creep:["My hand came back. You saw.",n=>"Too slow. Take "+n+" Stubs."]},$p={};function db(n,e){if(w.teachingRun||!n.length)return null;if(mi==="cheatCaught")return mi=null,null;if(Math.random()>=.5)return null;mi="cheatCaught";const t=Pu.find(a=>n.includes(a))??n[0],i=$p[t]??0;$p[t]=i+1;const s=cb[t];return i%2===0?s[0]:s[1](e)}const Zp=["Three rounds. All yours.","A clean night. Don't smile.","You took every round. Noted."];let Jp=0;function hb(){if(w.teachingRun)return null;if(mi==="finalWin")return mi=null,null;if(Math.random()>=.5)return null;mi="finalWin";const n=Zp[Jp%Zp.length];return Jp++,n}const Qp=["Guessing again, clerk?","Twice. You still pay."];let jp=0,Ur=0,Xl=0,e0=0;function ub(){if(w.teachingRun||Math.random()>=.5)return null;const n=Qp[jp%Qp.length];return jp++,n}function fb(n,e){if(sa&&(cancelAnimationFrame(sa),sa=0),e<=n){Wr=e;return}const t=performance.now(),i=300,s=a=>{const r=Math.min(1,(a-t)/i),o=1-Math.pow(1-r,3),l=Math.round(n+(e-n)*o);Wr=l;const c=document.getElementById("rm-you-val");c&&(c.textContent=Et(l)),r<1?sa=requestAnimationFrame(s):(sa=0,Wr=e)};sa=requestAnimationFrame(s)}let qa=null,Ns=0,qr=null,Wi="";function Yl(){return typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}function uo(){const n=document.getElementById("rm-beat-val"),e=n?(n.textContent||"").match(/\$(\d+)/):null;return e?Number(e[1]):null}function fg(n,e=null){const t=w.roundInfo.target;if(t>n){const i=t-n,s=e!==null?e:n;qr={from:s,to:s+i}}}let Nh=!1;function t0(n,e,t=!1){Ns&&(cancelAnimationFrame(Ns),Ns=0);const i=document.getElementById("rm-beat-val");if(Yl()||!i||e===n||e<n&&!t){qa=null,i&&(i.textContent=Et(e));return}qa=n,i.textContent=Et(n);const s=performance.now(),a=350,r=o=>{const l=Math.min(1,(o-s)/a),c=1-Math.pow(1-l,3),d=Math.round(n+(e-n)*c);qa=d;const h=document.getElementById("rm-beat-val");h&&(h.textContent=Et(d)),l<1?Ns=requestAnimationFrame(r):(Ns=0,qa=null,h&&(h.textContent=Et(e)))};Ns=requestAnimationFrame(r)}function pb(){var e;if(!qr)return;const n=qr;if(qr=null,!w.lastRollPlayed){if(n.to<n.from){t0(n.from,n.to,!0),!Yl()&&Ns&&(window.__beatRollDown=(window.__beatRollDown??0)+1,Nh=!0,(e=document.getElementById("rm-beat-val"))==null||e.classList.add("beat-drop-flash"),window.setTimeout(()=>{var t;Nh=!1,(t=document.getElementById("rm-beat-val"))==null||t.classList.remove("beat-drop-flash")},420));return}t0(n.from,n.to),Yl()||B==null||B.tapCollectorGlass()}}function Cu(n,e){const t=w.roundInfo.target;if(t===n)return;const i=e!==null?e:n;i!==t&&(qr={from:i,to:t})}function kd(n){if(w.teachingRun)return;let e=null;if(n==="penny"?e="A penny won't hold forever.":n==="ashtray"?e="Saving the dead tickets. Cute.":n==="matchbook"?e="Three of a kind. I'll pay the extra.":n==="foil"?e="Gold on the jackpot. Still a gamble.":n==="thermos"?e="Keeps the Night Shift warm. Not you.":n==="tipjar"&&(e="Leave a tip. I'll count it."),e){if(mi==="shopBuy"){mi=null,Wi="";return}if(Math.random()>=.5){Wi="";return}mi="shopBuy",Wi=e;return}Wi=la("shopBuy")??""}let n0=0;const i0=[n=>"My ink's dry, clerk. That's $"+n+".",n=>"Seeing things, clerk? Pay me $"+n+".",n=>"Clean print. Sloppy eyes. Hand over $"+n+".",n=>"Jumpy tonight. That guess costs $"+n+"."],ds={sound:!0},ae=n=>document.getElementById(n),Et=Tm,ft=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");function mb(){try{const n=localStorage.getItem(hg);n&&Object.assign(ds,JSON.parse(n))}catch{}Le.setMuted(!ds.sound)}function gb(){try{localStorage.setItem(hg,JSON.stringify(ds))}catch{}}function pg(){try{const n=ig(localStorage.getItem(Lh));return n&&!ho(n)?n:null}catch{return null}}function _n(){try{ho(w)?localStorage.removeItem(Lh):localStorage.setItem(Lh,Tu(w))}catch{}}function xn(){Ft($),_n()}function lr(){return $.part===1&&$.jacketRead&&!$.markedScratched}function ku(){return $.part===2&&!$.receiptInDrawer&&!$.receiptTaken&&!$.receiptPinned&&w.shutdownTarget!=="receipt_board"}function Ld(){return $.part===3&&!$.sealOwned&&w.shutdownTarget!=="terminal"}function Xn(n,e,t,i){ui={title:n,sub:e,tone:t,extra:i},bl&&window.clearTimeout(bl),no(),bl=window.setTimeout(()=>{ui=null,no()},3200)}function no(){const n=ae("punch-banner");if(!n)return;const e=!!ui&&!rn&&Vt===null;if(document.body.classList.toggle("has-punch",e),!e||!ui){n.hidden=!0;return}n.hidden=!1,n.className="punch-banner tone-"+ui.tone,n.innerHTML='<div class="pb-title">'+ft(ui.title)+'</div><div class="pb-sub">'+ft(ui.sub)+"</div>"+(ui.extra?'<div class="pb-sub pb-tell">'+ft(ui.extra)+"</div>":"")}function Fn(){if(!B)return;const n={};for(const t of gc)$.oldTicketsScratched[t]&&(n[t]=String($.safeDigits[t]));const e={breakerOn:$.breakerFlipped,rightLampOn:$.breakerFlipped,receiptInDrawer:$.receiptInDrawer,receiptPinned:$.receiptPinned,safeUnlocked:$.safeUnlocked,terminalSwitches:$.lastRollUnlocked?$.terminalPattern:Ls,terminalDark:w.endingOutcome==="void",doorUnlocked:w.endingOutcome==="void",scratchedTickets:n,activeMarker:null};B.setRoomState(e)}function Oh(){if(!ho(w)||w.stampsPaid)return;cs=w.phase==="lost"?"dawn":w.endingOutcome==="void"?"void":"paid";const n=eg(w);if($.stamps+=n.total,w.stampsPaid=!0,w.lastStampBreakdown=n,w.phase==="lost")w.endingOutcome="dawn",kh($,"dawn");else if(w.phase==="won"){const e=w.endingOutcome==="void"?"void":"paid";w.endingOutcome=e,kh($,e),w.boughtAnythingInShop||($.wonNoShop=!0)}xn(),Fn()}let Ei="",Xr=!0,Yr="",Lu=!1;function io(n){pt(n,!0),Lu=!0}function pt(n,e=!0){Lu=!1,Ei=n,Xr=e,Yr=w.phase;const t=ae("intercom-text");if(t){if(ae("intercom").hidden=!Ei||Bt,t.innerHTML="",e){const i=document.createElement("b");i.textContent=du+": ",t.appendChild(i)}t.appendChild(document.createTextNode(e?'"'+n+'"':n)),e&&n&&ds.sound&&(Le.playRadioSquelch(),B==null||B.pulseIntercom())}}function gi(){Ei="",Yr="";const n=ae("intercom");n&&(n.hidden=!0)}function xc(n){if(!Wn(n)||n.phase!=="roundStart"&&n.phase!=="scratching")return null;const e=n.teachStep??0;return e===0?"Take a ticket.":e===1?"Scratch it.":e===2?"Next square.":e===3?"Bank it.":e===4?"Not enough. Take another.":e===5?"Scratch it.":e===6?"Risk the next square.":e===7?"Now bank it.":"You beat me. Lock it in."}function Uh(){if(w.teachingRun&&w.night===1){if(w.round===1){pt("Take a ticket.",!0);return}if(w.round===2){pt("Pick a ticket.",!0);return}if(w.round===3){pt("Watch the symbols.",!0);return}}if(w.teachingRun&&w.night===2){if(w.round===1){pt("Lucky Strip. Less cash, easier matches.",!0);return}if(w.round===2){pt("Wet ink on his number? Call it.",!1);return}if(w.round===3){pt("Read my ticket. I changed the rules.",!0);return}}if(!$.inkLessonSeen&&w.symbolInks.length>0&&w.hand.some(n=>Va(n).some(e=>ga(w.symbolInks,e)))){$.inkLessonSeen=!0,Ft($),io("Your inked symbol pays more.");return}if(!$.overprintLessonSeen&&w.hand.some(n=>!!n.overprint)){$.overprintLessonSeen=!0,Ft($),io("You changed that square's symbol.");return}}function vb(){var r;if($.overkillLessonSeen||ar(w)||w.night<2&&w.teachingRun)return;const n=nn(w),e=!!(n&&!n.done&&!n.voided&&n.ticket.kind!=="lastRoll"&&((r=n.squares[0])==null?void 0:r.state)==="revealed"),t=to(w);if((e?t:ps(w)).score<=t.effectiveTarget)return;const s=Hm(w),a=e?s:Gm(w);pu(a.score-s.effectiveTarget)>0&&($.overkillLessonSeen=!0,Ft($),io("Beat my number by a lot. Earn extra Stubs."))}function xb(){const n=w.phase,e=xc(w);if(e!==null)Ei=e,Xr=!0,Yr=n;else if(n==="shop"||n==="freePick"||n==="nightClear"||n==="lost"||n==="won"||n==="roundResult")Yr!==n&&(Ei="");else{const s=a=>a==="scratching"?"roundStart":a;Ei&&s(Yr)!==s(n)&&(Ei="")}const t=ae("intercom-text"),i=rn||Bt||Vt!==null||!Ei;if(ae("intercom").hidden=i,t.innerHTML="",!i){if(Xr){const s=document.createElement("b");s.textContent=du+": ",t.appendChild(s)}t.appendChild(document.createTextNode(Xr?'"'+Ei+'"':Ei))}}function _b(){ln=new Op({surface:ae("stage"),ticketKey:()=>{const n=nn(w);return w.night+":"+w.round+":"+w.played.length+":"+(n?n.ticket.uid:-1)},canScratch:n=>!rn&&!Bt&&!Qa&&cc(w,n),commit:n=>{const e=Om(w,n);return e&&_n(),e},finish:n=>{const e=n,t=e!=="sq0",i=t?hc(w):null,s=a=>{Qa=!1;const r=w.roundInfo.target,o=uo(),l=Fm(w,e);if(!l){tt();return}fg(r,o);const c=nn(w);if(l.lastRollTriggered){Le.playThunder(),Le.playVoidBust(),B==null||B.punchCamera(),Xn("LAST ROLL","The Collector's ticket is voided. The debt is broken.","void"),pt("What did you just print?",!0),xn(),tt(),c&&Cd(1500,c.ticket.uid);return}if(l.markedLockOpened){wl=c?c.ticket.uid:null,$.markedScratched=!0,Ft($),Fn(),Le.playSafeClunk(),l.voided?(Wl=c?c.ticket.uid:null,a?Le.playTenseVoidSnap():Le.playVoidBust(),B==null||B.punchCamera(),Xn("SOMETHING CLICKED","Marked Void! -$5 wallet. Something clicked inside the booth.","red"),pt("Marked Void. -$5 from your wallet. Something clicked inside the booth.",!1)):(Le.playRelicSpark(),a?Le.playTenseWinPayoff():Le.playReveal(1,"jackpot"),Xn("SOMETHING CLICKED","Double marked bonus! Something clicked inside the booth.","gold"),pt("Double marked bonus. Something clicked inside the booth.",!1)),xn(),tt(),l.allDone&&c&&Cd(l.voided?1150:1500,c.ticket.uid);return}Ml=c?{uid:c.ticket.uid,idx:l.sqIndex}:null;const d=Wr;if(l.voided)if(Wl=c?c.ticket.uid:null,Le.playStampSlam(),a?(Le.setTenseDrop(!1),Le.playTenseVoidSnap()):Le.playVoidBust(),B==null||B.punchCamera(),$.voidLessonSeen||!w.teachingRun)if(Xn("VOID","","void"),l.ashtrayTriggered)pt("Ashtray gives +$5 score and +$3 cash.",!1);else if(c!=null&&c.marked)gi();else{const u=la("void");u?pt(u,!0):gi()}else ui=null,no();else if(a&&t){Le.setTenseDrop(!1),Le.playTenseWinPayoff(),B==null||B.punchCamera(),Xn("CLUTCH HIT",l.sqIndex===3?"Square 4 hits big!":"Clean scratch. You beat his number.","gold");const u=t&&!w.teachingRun&&!(c!=null&&c.marked)&&(c==null?void 0:c.ticket.kind)!=="lastRoll"?la("tenseSurvive"):null;pt(u??"Luck. Nothing more.",!0)}else{const u=l.sqIndex===0?1:l.sqIndex===1?2:l.sqIndex===2?4:6;Le.playReveal(u,l.sqIndex===3?"jackpot":"cash"),l.blocked&&(c!=null&&c.note)?pt(c.note,!1):l.blocked&&pt("Lucky Penny kept that scratch safe. Spent tonight.",!1)}if(xn(),tt(),c&&!l.voided){const u=to(w).score;u>d&&fb(d,u)}c&&l.voided?$.voidLessonSeen||($.voidLessonSeen=!0,Ft($),io("Void. That ticket's gone."),tt()):c&&w.teachingRun&&w.night===1&&w.round===3&&c.ticket.kind==="coffee"?l.sqIndex===0&&!w.teachR3PairDone?(pt("Two matching symbols pay more.",!0),tt()):l.sqIndex===1&&!l.voided&&((to(w).counts.mug||0)>=3?pt("Three Mugs. That's a triple.",!0):pt("Two Mugs. That's a pair.",!0),Ph=!0,tt()):c&&!l.voided&&vb();const h=Wn(w)||w.teachingRun&&w.night===1&&w.round===3&&(c==null?void 0:c.ticket.kind)==="coffee"&&!l.voided;if(l.allDone&&c&&c.ticket.kind!=="lastRoll"&&!h){const u=l.voided?a?1150:900:1500;Cd(u,c.ticket.uid)}};if(t&&(i!=null&&i.tense)){Qa=!0,Le.setTenseDrop(!0),B==null||B.setCollectorLean(!0),tt(),window.clearTimeout(Ih),Ih=window.setTimeout(()=>s(!0),800);return}s(!1)},onScrape:n=>Le.updateScrape(n),onScrapeEnd:()=>Le.stopScrape()}),Sl=new Op({surface:ae("stand-action"),ticketKey:()=>"old:"+(It?It.id:"none"),canScratch:n=>Bt&&$.receiptPinned&&n.startsWith("old_")&&!$.oldTicketsScratched[n.replace("old_","")],commit:()=>!0,finish:n=>{const e=n.replace("old_","");!$.receiptPinned||$.oldTicketsScratched[e]||($.oldTicketsScratched[e]=!0,Ft($),Le.playReveal(1,"symbol"),Fn(),Xn("DIGIT REVEALED: "+$.safeDigits[e],"Old ticket ("+e.toUpperCase()+") scratched.","gold"),vn())},onScrape:n=>Le.updateScrape(n),onScrapeEnd:()=>Le.stopScrape()})}let Tl=null;function Sb(n){const e=document.getElementById("player-score-card");if(!e)return;const t=e.getBoundingClientRect(),i=Yl();n.forEach((s,a)=>{const r=document.querySelector(".sym-cell.sym-"+s.sym);if(!r)return;const o=r.getBoundingClientRect(),l=document.createElement("div");l.className="match-chip"+(i?" fade-only":""),l.setAttribute("aria-hidden","true"),l.textContent=s.text;const c=o.left+o.width/2,d=o.top;l.style.left=c+"px",l.style.top=d+"px",l.style.setProperty("--dx",t.left+t.width/2-c+"px"),l.style.setProperty("--dy",t.top+t.height/2-d+"px"),l.style.animationDelay=a*120+"ms",document.body.appendChild(l),window.setTimeout(()=>l.remove(),900+a*120)})}function mg(){vc();const n=nn(w),e=!!(n!=null&&n.voided),t=!!(w.teachingRun&&w.night===1&&w.round===2&&e),i=(n==null?void 0:n.ticket.kind)==="lastRoll",s=ps(w),a=w.roundInfo.target,r=uo(),o=u=>u==="strip"?3:u==="triple"?2:u==="pair"?1:0,l={mug:0,pump:0,key:0,star:0};for(const u of s.matches)l[u.symbol]=o(u.tier);if(uc(w),e||Cu(a,r),i){gi(),Le.playDeadbolt(),Le.playRadioSquelch(),B==null||B.punchCamera(),Oh(),xn(),tt();return}const c=wl!==null&&!!n&&wl===n.ticket.uid;wl=null,t?pt("A Void only takes that ticket.",!0):Ph&&!e?(Ph=!1,pt("Tap the symbols to see what matches pay.",!0)):e&&!c&&!Xr&&!Ei.includes("Ashtray")&&gi(),Wl=null;let d=0;const h=[];if(!e&&w.played.length){const u=ps(w);if(!Pn(w)){if(u.fullShift&&!s.fullShift){d=3;for(const f of vi)h.push(f)}for(const f of u.matches){const g=o(f.tier);g>l[f.symbol]&&(g>d&&(d=g),h.includes(f.symbol)||h.push(f.symbol))}}}if(h.length&&!e){const u=ps(w),f=[];for(const g of h){const x=u.matches.find(_=>_.symbol===g),p=s.matches.find(_=>_.symbol===g),m=((x==null?void 0:x.bonus)??0)-((p==null?void 0:p.bonus)??0),S=((x==null?void 0:x.multHalves)??0)-((p==null?void 0:p.multHalves)??0),E=[];m>0&&E.push("+$"+m),S>0&&E.push("+"+(S%2===0?String(S/2):(S/2).toFixed(1))+"×"),!x&&u.fullShift&&!s.fullShift&&E.push("+0.5×"),E.length&&f.push({sym:g,text:E.join(" · ")})}f.length&&(Tl=f)}if(d>0){ql=d,Dh=h,window.clearTimeout(Hp),d===1?Le.playComboChime(1):d===2?(Le.playComboChime(2),B==null||B.pulsePumpValance()):(Le.playComboChime(3),Le.playCashOut(!0),B==null||B.pulsePumpValance(),B==null||B.triggerComboRecoil());const u=d===3?1e3:550;document.body.classList.toggle("combo-payoff-top",d===3),Hp=window.setTimeout(()=>{var f;ql=0,Dh=[],document.body.classList.remove("combo-payoff-top"),document.querySelectorAll(".sym-cell.is-stamped").forEach(g=>g.classList.remove("is-stamped")),(f=document.getElementById("player-score-card"))==null||f.classList.remove("combo-pulse","combo-pulse-top")},u)}xn(),tt()}function _a(n,e="sym-svg"){return n==="mug"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h10v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z" fill="currentColor"/><path d="M15 10.5h2.2a2.3 2.3 0 0 1 0 4.6H15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M8.2 6.8c0-1.4 1.3-1.4 1.3-2.8M11.8 6.8c0-1.4 1.3-1.4 1.3-2.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>':n==="pump"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h9a1.5 1.5 0 0 1 1.5 1.5V20h-12V5.5A1.5 1.5 0 0 1 5 4z" fill="currentColor"/><rect x="6.5" y="6.5" width="6" height="4.2" rx="0.6" fill="#e6d7b4"/><path d="M15.5 8.5h1.8a1.7 1.7 0 0 1 1.7 1.7v5.3a1.5 1.5 0 0 0 1.5 1.5h0.5v-5.5l-1.6-1.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="19.2" width="13" height="2" rx="0.6" fill="currentColor"/></svg>':n==="key"?'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="7.2" cy="12" r="1.2" fill="currentColor"/><path d="M12 12h9.2M17.2 12v3.2M20.2 12v2.4" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>':'<svg class="'+e+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 5.9 6.5.8-4.8 4.5 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.8-4.5 6.5-.8L12 2.5z" fill="currentColor"/><circle cx="12" cy="12.2" r="1.8" fill="#e6d7b4"/></svg>'}function ia(n="stub-svg"){return'<svg class="'+n+'" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 2.2 H18.5 V5.2 A1.8 1.8 0 0 0 18.5 8.8 V11.8 H1 V9.8 L2.4 8.5 L1 7 L2.4 5.5 L1 4.2 Z" fill="#e8cfa0" stroke="#4a2e12" stroke-width="1.4" stroke-linejoin="round"/><line x1="6.2" y1="3.4" x2="6.2" y2="10.6" stroke="#8a5a26" stroke-width="1.1" stroke-dasharray="1.6 1.4"/><line x1="9" y1="5.6" x2="15" y2="5.6" stroke="#4a2e12" stroke-width="1.2" stroke-linecap="round"/><line x1="9" y1="8.4" x2="13.5" y2="8.4" stroke="#6a451c" stroke-width="1.1" stroke-linecap="round"/></svg>'}function gg(){if(Pn(w))return[];if(w.phase!=="roundStart"&&w.phase!=="scratching")return[];const n=xa(w),e=[],t=nn(w);if(t&&!t.done&&!t.voided&&t.ticket.kind!=="lastRoll"){const i=_r(w);for(const s of vi)i[s]>=1&&n[s]+i[s]>=2&&e.push(s)}return e}function yb(){if(Pn(w))return"";const n=xa(w),e=_r(w),t=vi.map(s=>{const a=n[s],r=e[s],o=a+r,l=ga(w.symbolInks,s),c=a>=4?" tier-strip":a===3?" tier-triple":a===2?" tier-pair":o>=2?" tier-pending":"",d=Dh.includes(s),h=pi(w)===s,u=a>=4?3:a===3?2:a===2?1:0,f=o>=4?3:o===3?2:o===2?1:0;let g='<span class="sym-pips" aria-hidden="true">';for(let p=1;p<=3;p++){const m=p<=u?"pip lit":p<=f?"pip pending":"pip";g+='<i class="'+m+'"></i>'}g+="</span>";const x=gg().includes(s)?" preview-glow":"";return'<span class="sym-cell sym-'+s+c+x+(h?" is-crossed":"")+(l?" is-inked":"")+(d?" is-stamped":"")+'" aria-label="'+Ni[s].name+" "+a+(r>0?" plus "+r+" open":"")+(l?" inked":"")+(h?" crossed out":"")+'">'+(h?'<span class="sym-cross-slash" aria-hidden="true"></span>':"")+'<span class="sym-icon-wrap">'+_a(s,"sym-svg")+(l?'<span class="sym-ink-drop" aria-hidden="true"></span>':"")+'</span><span class="sym-cnt">'+a+"</span>"+(r>0?'<span class="sym-open">+'+r+"</span>":"")+g+"</span>"}).join(""),i=Li?bb():"";return'<div class="symbol-row-wrap"><button type="button" class="symbol-tally-bar'+(Li?" is-open":"")+'" id="symbol-tally" aria-expanded="'+(Li?"true":"false")+'" aria-label="Symbol match key"><span class="tally-syms">'+t+"</span></button>"+i+"</div>"}function bb(){const n=w.trinkets.includes("loupe"),e=w.trinkets.includes("ink"),t=n?2:0,i=vi.map(o=>{const l=ga(w.symbolInks,o),c=ac(o,w.symbolInks),d=c+t,h=c*2+t,u=c*3+t;return'<div class="mk-sym-row'+(l?" is-inked":"")+'"><span class="mk-sym-name">'+_a(o,"mk-svg")+" "+Ni[o].name+(l?' <em class="mk-ink-pill">INKED +$1/SQ</em>':"")+'</span><span class="mk-sym-bonus">+$'+d+" / +$"+h+" / +$"+u+"</span></div>"}).join(""),s=e?"+1.5×":"+1×",a=e?"+2.5×":"+2×",r=n?"+1.0×":"+0.5×";return'<div class="paper-pop-card match-key-card" id="match-key-card" role="dialog" aria-label="Match Key"><div class="ppc-head"><span>MATCH KEY</span><button type="button" class="ppc-close" id="match-key-close" aria-label="Close">×</button></div><div class="mk-rule">2 same +0.5× · 3 same '+s+" · 4 same "+a+" · All 4 kinds "+r+'</div><div class="mk-cols"><span>SYMBOL</span><span>2 same / 3 same / 4 same</span></div><div class="mk-sym-list">'+i+"</div></div>"}function El(){const n=w.symbolInks||[];if(w.trinkets.length===0&&n.length===0)return"";const e=[];for(const t of n){const i=ac(t,n);e.push('<span class="owned-chip owned-ink sym-'+t+'" title="'+Ni[t].name+" Ink: +$1/sq, $"+i+' match">'+_a(t,"owned-sym-svg")+"<span>"+Ni[t].name.toUpperCase()+" INK</span></span>")}for(const t of w.trinkets){const i=oo[t];e.push('<span class="owned-chip owned-trinket" title="'+ft(i.desc)+'">'+ft(i.name)+"</span>")}return'<div class="owned-tray" id="owned-tray"><span class="owned-lbl">OWNED</span><div class="owned-chips">'+e.join("")+"</div></div>"}function s0(n,e,t=!1){return'<div class="ink-pick-grid" id="ink-pick-grid">'+vi.map(i=>{const s=w.symbolInks.includes(i),a=Ni[i].bonus,r=a+fu;return'<button type="button" class="ink-pick-card sym-'+i+(s?" is-owned":"")+'" '+n+'="'+i+'"'+(s?" disabled":"")+'><span class="ipc-icon">'+_a(i,"ipc-svg")+'</span><span class="ipc-body"><span class="ipc-name">'+Ni[i].name.toUpperCase()+'</span><span class="ipc-meta">+$1/SQ · MATCH $'+a+" → $"+r+'</span></span><span class="ipc-act">'+(s?"INKED":t?e:ft(e))+"</span></button>"}).join("")+"</div>"}function Mb(){var i;ae("stat-night").textContent="Night "+w.night+" · Round "+w.round;const n=!w.teachingRun||w.roundsWon>0||w.phase==="roundResult"&&!!((i=w.lastRound)!=null&&i.won),e=ae("stat-wallet-box");e&&(e.hidden=!n);const t=Et(w.wallet)+" of "+Et(Fs(w.night))+(w.unpaidPenalty>0?" (−$"+w.unpaidPenalty+")":"");ae("stat-wallet").textContent=t}function wb(n){document.querySelectorAll(".tell-circle").forEach(i=>i.remove());const e=document.querySelector("#gl-host canvas"),t=e==null?void 0:e.getBoundingClientRect();for(const i of n){let s=null;if(i==="ink"){const r=document.querySelector(".collector-ticket .wet-ink-drip")??document.getElementById("rm-beat-val");if(r){const o=r.getBoundingClientRect();s={left:o.left-8,top:o.top-6,width:o.width+16,height:o.height+12}}}else if(i==="digit"){const r=document.querySelector("#rm-beat-val .rw-digit")??document.getElementById("rm-beat-val");if(r){const o=r.getBoundingClientRect();s={left:o.left-7,top:o.top-6,width:o.width+14,height:o.height+12}}}else if(i==="crooked"){const r=document.getElementById("collector-ticket");if(r){const o=r.getBoundingClientRect();s={left:o.left-5,top:o.top-5,width:o.width+10,height:o.height+10}}}else{const r=B==null?void 0:B.projectTellPoint(i==="head"?"head":"right");if(r&&t){const o=i==="head"?64:52;s={left:t.left+r.x-o/2,top:t.top+r.y-o/2,width:o,height:o}}}if(!s)continue;const a=document.createElement("div");a.className="tell-circle tell-circle-"+i,a.setAttribute("aria-hidden","true"),a.style.left=s.left+"px",a.style.top=s.top+"px",a.style.width=s.width+"px",a.style.height=s.height+"px",a.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M52 6 C80 4 97 22 95 50 C93 78 74 96 48 95 C22 94 4 76 6 49 C8 24 26 8 58 7 C70 7 80 11 86 17" /></svg>',document.body.appendChild(a),window.setTimeout(()=>a.remove(),1250)}}const Pu=["ink","digit","crooked","twitch","head","creep"];let Fh=[],Al=null;function _c(){if(pc(w)==="none"||w.lastRollPlayed)return[];const n=w.roundInfo.cheatTells;return Array.isArray(n)&&n.length?n.filter(e=>Pu.includes(e)):["ink"]}function Tb(){const n=w.roundInfo,e=w.phase;if(e!=="roundStart"&&e!=="scratching"||!n.cheated||Array.isArray(n.cheatTells)&&n.cheatTells.length)return;const t=!!w.teachingRun;t&&w.night===2&&w.round===2?n.cheatTells=["ink"]:n.cheatTells=rg($,w.trinkets.includes("mirror"),t),Ft($),_n()}function Eb(n){return Pu.filter(i=>n.includes(i)).map((i,s)=>{const a=ag[i];return s===0?a:a.charAt(0).toLowerCase()+a.slice(1)}).join(", ")+"."}function Ab(n,e){if(!e)return n;const t=[...n];let i=-1;for(let r=t.length-1;r>=0;r--)if(/\d/.test(t[r])){i=r;break}if(i<0)return n;const s=t[i],a=String((Number(s)+3)%10);return t[i]='<span class="rw-digit" data-ghost="'+a+'">'+s+"</span>",t.join("")}let a0="";function Rb(){var i;if($.tellMoveCueSeen||w.teachingRun||w.phase!=="roundStart"||w.played.length!==0||!_c().some(s=>s==="twitch"||s==="head"||s==="creep")||!co(w))return;const e=w.night+":"+w.round;if(a0===e)return;a0=e;const t=(((i=ae("intercom-text"))==null?void 0:i.textContent)||"").trim();Lu&&t||($.tellMoveCueSeen=!0,Ft($),pt("Something moves when he cheats. Watch him.",!1))}function Cb(){var b;const n=w.roundInfo,e=pc(w),t=_c();t.length&&(Fh=t.slice());const i=t.includes("ink"),s=t.includes("digit"),a=t.includes("crooked"),r=e==="obvious",o=n.cheatRemoved,l=nn(w),c=!!(l&&!l.done&&!l.voided&&l.ticket.kind!=="lastRoll"&&((b=l.squares[0])==null?void 0:b.state)==="revealed"),d=to(w),h=ps(w),u=c?d:h,f=c?d.effectiveTarget:n.target,g=w.lastRollPlayed||u.score>f,x=l?"IF BANKED":"YOU",p=!Pn(w)&&u.multHalves>2;let m="rm-ticket";e==="subtle"&&(m+=" wet"),e==="obvious"&&(m+=" wet obvious"),o&&(m+=" caught"),w.lastRollPlayed&&(m+=" voided-house"),g&&(m+=" is-beating");const S=w.lastRollPlayed?'<div class="rm-status is-void">VOIDED</div>':o?'<div class="rm-status is-caught">CHEAT CAUGHT</div>':"",E=n.move!=="plain"&&Cm(w),_="big"+(Nh?" beat-drop-flash":"")+(i?" has-wet-ink":"")+(i&&e==="obvious"?" lesson-wet-ink":"");sa||(Wr=u.score);const A=ql>=3?" combo-pulse combo-pulse-top":ql>0?" combo-pulse":"";return'<div class="'+m+'" id="rm-ticket"><div class="player-score-card'+(g?" beats":"")+A+'" id="player-score-card"><div class="lbl" id="rm-you-lbl">'+x+'</div><div class="you-val-row"><span class="big'+(g?" is-ahead":"")+'" id="rm-you-val">'+Et(u.score)+"</span>"+(p?'<span class="rm-mult" id="rm-mult">'+Hl(u.multHalves)+"</span>":"")+'</div></div><div class="collector-ticket'+(i?" has-wet-ink":"")+(i&&e==="obvious"?" lesson-wet-ink":"")+(a?" tell-crooked":"")+(r&&t.length?" tell-strong":"")+(s?" tell-digit":"")+(o?" caught":"")+(w.lastRollPlayed?" voided-house":"")+'" id="collector-ticket">'+S+'<div class="ct-perf-left" aria-hidden="true"></div><div class="ct-perf-right" aria-hidden="true"></div><div class="ct-head"><span class="ct-title">COLLECTOR’S TICKET</span><span class="ct-serial">NO.044</span></div><div class="ct-body"><div class="ct-meta"><span class="ct-lbl">BEAT THIS</span><span class="ct-sub">SCRATCHED</span></div><div class="ct-scratch-win"><span class="ct-foil-rim" aria-hidden="true"></span>'+(i?'<span class="wet-ink-smear" aria-hidden="true"></span><span class="wet-ink-drip" aria-hidden="true"></span>':"")+'<div class="'+_+'" id="rm-beat-val">'+(w.lastRollPlayed?"VOID":Ab(Et(Ns&&qa!==null?qa:n.target),s))+"</div></div></div>"+(E?'<div class="rm-move">'+ft(Mm[n.move])+"</div>":"")+"</div></div>"}function kb(){const n=w.played.map((t,i)=>({p:t,i})).filter(({p:t})=>t.done);return n.length===0?"":'<div class="played-chips" id="played-chips">'+n.map(({p:t})=>{const i=t.value;return'<span class="played-chip'+(t.voided?" is-void":"")+'"><strong class="pc-val">'+(t.voided?"VOID":Et(i))+"</strong></span>"}).join("")+"</div>"}function Lb(n,e){const t=rc(e),i=n.squares[e],s=i.state,a=Qt[n.ticket.kind],r=e>0&&a.risky,o=!!(n.ticket.overprint&&n.ticket.overprint.sqIndex===e),l=Ml&&Ml.uid===n.ticket.uid&&Ml.idx===e;let c="sq";r&&n.marked&&(c+=" marked-sq"),o&&(c+=" is-overprinted");let d="";if(s==="revealed"){if(n.ticket.kind==="lastRoll")c+=" lastroll-face",d='<span class="face"><span class="big">VOID DEBT</span><span class="small">LEDGER WIPED</span></span>';else if(i.isVoid&&!i.blocked)c+=" void",d='<span class="face"><span class="big">VOID</span>'+(n.marked?'<span class="small">−$5 MARK</span>':"")+"</span>";else{const S=xr(n,e),_=!Pn(w)&&!!S?'<span class="sq-sym sym-'+S+(o?" is-overprinted":"")+'" title="'+Ni[S].name+'">'+_a(S,"sym-svg")+(o?'<span class="op-corner-mark" aria-hidden="true"></span>':"")+"</span>":"",A=n.voided?"WIPED":e>0&&i.blocked?"BLOCKED":e>0&&n.marked?"2× MARK":"";c+=(e===0?" safe-face":" bonus")+(i.blocked?" blocked":"")+(n.voided?" wiped":"")+(l&&!n.voided?" just-revealed":""),d='<span class="face"><span class="big">'+(e===0?Et(i.value):"+$"+i.value)+"</span>"+(_||A?'<span class="sq-sym-row">'+_+(A?'<span class="small">'+A+"</span>":"")+"</span>":"")+"</span>"}return'<div class="sq-wrap"><div class="'+c+'">'+d+"</div></div>"}const h=cc(w,t)||s==="committed",u=!h,f=n.ticket.kind==="lastRoll"?"VOID":e===0?"$"+i.value:"+$"+i.value;let g="";const x=u&&e>0;if(!u)if(n.ticket.kind==="lastRoll")g="LAST ROLL";else if(!r)g="SAFE";else if(dc(w)==="penny")g="SAFE · PENNY";else{const E=ma(n.ticket,e);E.num>0?g=E.num+" IN "+E.den+" VOID":g="SAFE"}e===0?d=n.ticket.kind==="lastRoll"?'<span class="face"><span class="big">VOID</span><span class="small">LAST ROLL</span></span>':'<span class="face"><span class="big">'+Et(i.value)+"</span></span>":i.isVoid&&!i.blocked?d='<span class="face"><span class="big">VOID</span></span>':d='<span class="face"><span class="big">+$'+i.value+"</span></span>";const m=Wn(w)&&h;return c+=(u?" locked":" next-up")+(s==="committed"?" committed":"")+(m?" teach-focus":""),'<div class="sq-wrap"><div class="'+c+'" data-scratch="'+t+'" data-foil-top="'+ft(f)+'" data-foil-sub="'+ft(g)+'" data-foil-dim="'+(x?"1":"0")+'">'+d+'<canvas class="foil-layer" aria-hidden="true"></canvas>'+(r&&n.marked&&h?'<span class="red-mark-ring" aria-hidden="true"></span>':"")+"</div></div>"}function Pb(){if(w.lastRollPlayed)return!1;const n=document.getElementById("rm-beat-val");if(!n)return!0;if(n.hidden||n.closest("[hidden]"))return!1;const e=getComputedStyle(n);return e.display==="none"||e.visibility==="hidden"||Number(e.opacity)===0?!1:/\$\d/.test(n.textContent||"")}function Ib(n){var E;const e=Qt[n.ticket.kind],t=n.squares.length,i=mr(n),s=((E=n.squares[0])==null?void 0:E.state)==="revealed",a=s&&!n.voided&&n.ticket.kind!=="lastRoll"?rr(w,w.current,i,lo(n)).value:0,r=Wn(w),o=w.teachStep??0;let l="";n.ticket.kind==="lastRoll"&&s?l='<div class="ticket-actions"><button type="button" class="btn lastroll-btn" id="done-btn">VOID THE DEBT</button></div>':n.voided?l='<div class="ticket-actions"><button type="button" class="btn alt" id="done-btn">SET IT DOWN</button></div>':vr(w)&&(l='<div class="ticket-actions"><button type="button" class="btn bank-btn'+(r&&(o===3||o===7)?" teach-focus":"")+'" id="done-btn">BANK TICKET '+Et(a)+"</button></div>");const c=r?null:hc(w),d=n.voided&&Wl===n.ticket.uid,h=(n.voided?" voided":"")+(d?" ticket-blackout":"")+(n.marked?" marked-ticket":"")+(c!=null&&c.tense?" tense-ticket":"")+(Qa?" tense-revealing":"");let u="";if(c!=null&&c.tense){const _=Pb(),A=c.reason==="beat-target"?_?"This square could beat him":"":"Last square";u=A?'<div class="tense-line" id="tense-line">'+A+"</div>":""}else n.ticket.kind==="lastRoll"&&(u='<div class="power-line">Voids his ticket &amp; wipes the debt.</div>');const f=t===1?"squares single":t===2?"squares two-sq":"squares four-sq",g=n.squares.map((_,A)=>Lb(n,A)).join(""),x=!ar(w)&&n.openedWhileAhead&&n.ticket.kind!=="lastRoll"&&!n.voided?zl(n)||"OVERKILL QUALIFIED":null,p=x?" overkill-hint "+(zl(n)?e.risky?"is-risky":"is-safe":"is-qualified"):"",m=x?ft(x):n.marked?"CLERK'S RED MARK · 2× RISKY SQUARES · VOID −$5":n.ticket.kind==="lastRoll"?"BLACK ROLL · VOID THE DEBT":"",S=m?'<div class="t-edge'+p+'"'+(x?' id="overkill-hint"':"")+">"+m+"</div>":"";return'<div class="play-ticket k-'+n.ticket.kind+h+'" id="play-ticket">'+S+'<div class="play-head"><span class="t-art">'+dg(n.ticket.kind)+"</span><strong>"+ft(e.name.toUpperCase())+'</strong><span class="t-count">'+w.played.length+" of "+gr(w)+"</span>"+(n.voided?'<span class="void-blackout-stamp" aria-hidden="true">VOID</span>':"")+"</div>"+u+'<div class="'+f+'">'+g+"</div>"+l+"</div>"}function Db(n,e){const t=Qt[n.kind],i=gu(w,n),s=qn&&n.kind==="lastRoll",a=!Su(w,n)||s,r=Em(n),o=!Pn(w)&&Va(n).length>0,l=!!(n.safeBonus||n.voidUpgrade),c=Wn(w),d=w.teachStep??0,h=c&&(d===0||d===4)&&!a;return'<button type="button" class="hand-card k-'+n.kind+(i?" marked-card":"")+(qn&&!s?" swap-pick":"")+(h?" teach-focus":"")+'" data-hand="'+e+'" data-uid="'+n.uid+'" data-kind="'+n.kind+'"'+(a?" disabled":"")+">"+(i?'<span class="marked-stamp">RED MARK</span>':"")+(l?'<span class="h-up-star" aria-label="Upgraded" title="Upgraded">★</span>':"")+'<span class="hn">'+ft(t.name.toUpperCase())+'</span><span class="h-mid">'+dg(n.kind)+'<span class="hv">'+ft(Am(n,w.symbolInks))+"</span></span>"+(o?'<span class="h-syms n-'+Va(n).length+'" aria-label="Symbols: '+Va(n).map(u=>Ni[u].name).join(", ")+'">'+Va(n).map((u,f)=>{const g=!!(n.overprint&&n.overprint.sqIndex===f),x=ga(w.symbolInks,u);return'<span class="h-sym-chip sym-'+u+(g?" is-overprinted":"")+(x?" is-inked":"")+'">'+_a(u,"sym-svg")+(g?'<span class="op-corner-mark" aria-hidden="true"></span>':"")+"</span>"}).join("")+"</span>":"")+'<span class="h-badge '+r.cls+'">'+ft(r.text)+"</span></button>"}function Nb(){var s,a,r;const n=ae("stage");if(!(w.phase==="roundStart"||w.phase==="scratching")){n.innerHTML="";return}let t=Cb();t+=yb();const i=nn(w);i?t+=Ib(i):t+=kb(),n.innerHTML=t,(s=ae("done-btn"))==null||s.addEventListener("click",()=>mg()),(a=ae("symbol-tally"))==null||a.addEventListener("click",o=>{o.stopPropagation(),Li=!Li,Li&&(Xi=!1),tt()}),(r=ae("match-key-close"))==null||r.addEventListener("click",o=>{o.stopPropagation(),Li=!1,tt()}),ln==null||ln.paintAll()}function vg(){var x;const n=ae("bottom"),e=nn(w),t=w.phase==="roundStart"||w.phase==="scratching",i=t&&!!e;if(n.hidden=!t||i,!t||i)return;const s=ae("hand");s.hidden=!1,s.style.gridTemplateColumns="repeat("+Math.max(1,w.hand.length)+", 1fr)",s.innerHTML=w.hand.map(Db).join(""),s.querySelectorAll("[data-hand]").forEach(p=>{p.addEventListener("click",()=>{var _,A;Li=!1,Xi=!1;const m=Number(p.dataset.hand);if(qn){Dm(w,m)&&(qn=!1,Le.playSafeClunk(),lr()&&sr(w,!0),pt("Second Look: swapped for the next ticket in the deck.",!1),_n(),tt());return}const S=w.roundInfo.target,E=uo();if(Nm(w,m)){fg(S,E),(A=(_=ae("intercom-text"))==null?void 0:_.textContent)!=null&&A.includes("Lucky Strip.")&&gi(),ln==null||ln.clearMasks(),Le.playSafeClunk();const b=nn(w);b&&b.openedWhileAhead&&Qt[b.ticket.kind].risky&&!ar(w)&&!$.aheadHintLessonSeen&&zl(b)&&($.aheadHintLessonSeen=!0,Ft($),io("Risk a square on this one for the extra.")),_n(),tt()}})});const a=ae("second-look-row");if(Ws(w,"second")){a.hidden=!1;const p=yu(w),m=w.secondLookUsedNight===w.night;a.innerHTML='<button type="button" class="swap-btn'+(qn?" active":"")+'" id="second-look-btn"'+(!p&&!qn?" disabled":"")+">"+(qn?"CANCEL SWAP":m?"SECOND LOOK USED TONIGHT":"SECOND LOOK · SWAP 1 TICKET")+"</button>",(x=ae("second-look-btn"))==null||x.addEventListener("click",()=>{qn=!qn,vg()})}else qn=!1,a.hidden=!0,a.innerHTML="";Ob();const r=Wn(w),o=w.teachStep??0,l=ae("lock-btn"),c=bu(w);l.disabled=!c,l.hidden=r&&o<8,l.classList.toggle("teach-focus",r&&o>=8),l.textContent="LOCK IN";const d=ae("call-btn"),h=Rm(w);d.hidden=!h;const u=ae("call-btn-wrap");u&&(u.hidden=!h),d.disabled=!co(w),d.textContent=w.roundInfo.called?"CALLED":"CALL CHEAT";const f=document.querySelector(".action-row");f&&(f.hidden=l.hidden&&d.hidden);let g="";qn?g="Tap a ticket in your hand to swap it.":!r&&w.played.length>=gr(w)&&(g="No more tickets. Lock in."),ae("hint").textContent=g,ae("hint").hidden=!g}function Ob(){var i,s;const n=document.getElementById("call-cheat-confirm");if(!n)return;if(!Xi||!co(w)){Xi=!1,n.hidden=!0,n.innerHTML="";return}const e=fr(w),t=sc(w);n.hidden=!1,n.innerHTML='<div class="ppc-head"><span>CALL CHEAT?</span></div><div class="cc-stakes">+'+e+" Stubs if right, −$"+t+' if wrong</div><div class="cc-btns"><button type="button" class="btn warn cc-go" id="cc-confirm-btn">CALL</button><button type="button" class="btn alt cc-cancel" id="cc-cancel-btn">CANCEL</button></div>',(i=ae("cc-cancel-btn"))==null||i.addEventListener("click",()=>{Xi=!1,tt()}),(s=ae("cc-confirm-btn"))==null||s.addEventListener("click",()=>{Xi=!1,Yb()})}function xg(n){let e='<div class="upg-header"><span>PERMANENT UPGRADES</span><span class="stamps-pill">STAMPS: '+$.stamps+"</span></div>";e+='<div class="upg-sub">Bought once, always active. New upgrades take effect next run.</div><div class="upg-list">';for(const t of mc){const i=$.upgrades.includes(t.id),s=$.stamps>=t.cost;e+='<div class="upg-row'+(i?" owned":"")+'"><div class="upg-info"><div class="upg-name">'+ft(t.name.toUpperCase())+'</div><div class="upg-desc">'+ft(t.desc)+'</div></div><button type="button" class="btn upg-buy" data-upg="'+t.id+'"'+(i||!s?" disabled":"")+">"+(i?"OWNED":t.cost+" STAMPS")+"</button></div>"}return e+="</div>",n&&(e+='<button type="button" class="btn alt" id="close-upg-btn">BACK</button>'),e}function Ub(){const n=cg($);let e='<div class="upg-header"><span>100% CHECKLIST</span><span class="stamps-pill">'+n.done+" / "+n.total+"</span></div>",t="";e+='<div class="chk-list">';for(const i of n.items)i.group!==t&&(t=i.group,e+='<div class="chk-group">'+t+"</div>"),e+='<div class="chk-row'+(i.done?" done":"")+'"><span class="chk-box">'+(i.done?"✓":"□")+"</span><span>"+ft(i.label)+"</span></div>";return e+="</div>",e}function _g(n,e){n.querySelectorAll("[data-upg]").forEach(t=>t.addEventListener("click",()=>{const i=t.dataset.upg;lg($,i)&&(Ft($),Le.playCashOut(),e())}))}function Pd(){return'<button type="button" class="btn alt stand-up-cta" id="stand-up-btn">STAND UP</button>'}function ja(){var a,r,o,l,c,d,h,u,f,g,x,p,m,S,E;(w.phase!=="shop"||Bt)&&(Wi="");const n=ae("panel-overlay"),e=ae("panel"),t=w.phase;if(n.classList.remove("cheat-open"),!rn&&!Bt&&w.pendingCheatChoice){n.hidden=!1,n.classList.add("cheat-open"),e.className="panel grimy-panel cheat-panel";const _=w.night>=gs,A=fr(w),b=_?"+"+A+" Stubs for the shop. Final night. No second offer.":"+"+A+" Stubs for the shop. He cheats again next night.";e.innerHTML='<div class="slip-head">PASS-THROUGH OFFER · NIGHT '+w.night+'</div><div class="cheat-stamp">HE BLINKED</div><h2>CHEAT CAUGHT</h2><p class="panel-lead">You caught '+ft(Ka)+' padding his ticket. The extra $5 is off his number.</p><p class="panel-quote">"Take the Stubs and forget this, or take the torn receipt."</p><div class="choice-stack"><button type="button" class="btn warn choice-btn" id="cheat-cash-btn"><span class="cb-title">TAKE '+A+' STUBS</span><span class="cb-sub">'+b+'</span></button><button type="button" class="btn choice-btn" id="cheat-receipt-btn"><span class="cb-title">TAKE THE RECEIPT</span><span class="cb-sub">No Stubs. He slides a torn receipt into the drawer.</span></button></div>',(a=ae("cheat-cash-btn"))==null||a.addEventListener("click",()=>{Th(w,"cash"),Le.playCashOut(),pt(_?"Smart. Here are your Stubs.":"Smart. Here are your Stubs. Same game tomorrow.",!0),xn(),tt()}),(r=ae("cheat-receipt-btn"))==null||r.addEventListener("click",()=>{Th(w,"receipt"),$.receiptInDrawer=!0,Ft($),Le.playSafeClunk(),Fn(),Xn("RECEIPT IN DRAWER","Stand up after the round and check the pass-through drawer.","gold"),pt("Suit yourself. It's in the drawer.",!0),xn(),tt()});return}if(!rn&&!Bt&&Ja){n.hidden=!1,e.className="panel grimy-panel upg-panel",e.innerHTML=xg(!0),_g(e,()=>ja()),(o=ae("close-upg-btn"))==null||o.addEventListener("click",()=>{Ja=!1,ja()});return}const i=!rn&&!Bt&&t==="roundResult"&&!!w.lastRound&&!cs;if(document.body.classList.toggle("has-result-slip",i),rn||t==="roundStart"||t==="scratching"){n.hidden=!0,(l=document.getElementById("shop-quote"))==null||l.remove(),Kl();return}if(ho(w)&&Oh(),Kl(),cs){document.body.classList.remove("has-result-slip"),n.hidden=!0;return}n.hidden=!1,e.className="panel grimy-panel";let s="";if(t==="roundResult"&&w.lastRound){const _=w.lastRound;e.classList.add("receipt-panel",_.won?"good":"bad"),s+='<div class="slip-head">REGISTER SLIP · NIGHT '+w.night+" · ROUND "+w.round+"</div>",s+="<h2>"+(_.won?"ROUND WON":"ROUND LOST")+"</h2>";const A=_.bankedCash??_.total,b=_.multHalves??2,v=Hl(b),T=_.matches??[],L=!!(w.teachingRun&&w.night===1&&w.round===1);if(s+='<div class="score-breakdown" id="score-breakdown">',!L){if(s+='<div class="sb-row"><span>BANKED CASH</span><strong>'+Et(A)+"</strong></div>",T.length>0||_.fullShift){for(const N of T){const P=N.tier==="strip"?"FULL STRIP":N.tier==="triple"?"TRIPLE":"PAIR";s+='<div class="sb-row match"><span class="sb-match-lbl">'+_a(N.symbol,"sym-svg")+" "+Ni[N.symbol].name.toUpperCase()+" "+P+" (×"+N.count+")</span><strong>+"+Et(N.bonus)+" · +"+Hl(N.multHalves)+"</strong></div>"}_.fullShift&&(s+='<div class="sb-row match"><span>FULL SHIFT (ALL 4)</span><strong>+0.5×</strong></div>')}b>2&&(s+='<div class="sb-row mult"><span>MULTIPLIER</span><strong>'+v+"</strong></div>")}if(s+='<div class="sb-row final"><span>ROUND SCORE</span><strong>'+Et(_.total)+" <small>vs BEAT "+Et(_.target)+"</small></strong></div>",_.won){const N=_.stubWin??hu,P=_.stubOverkill??0;s+='<div class="sb-row prize"><span>PRIZE</span><strong>'+Et(_.paid)+"</strong></div>",_.bonus&&(s+='<div class="sb-row bonus"><span>HEAVY PURSE</span><strong>+'+Et(_.bonus)+"</strong></div>"),N>0&&(s+='<div class="sb-row stub-row" id="res-stub-win"><span>ROUND WIN</span><strong class="stub-val">'+ia("slip-stub-svg")+"+"+N+(N===1?" Stub":" Stubs")+"</strong></div>"),P>0&&(s+='<div class="sb-row stub-row overkill'+(P>=2?" is-max":"")+'" id="res-overkill"><span>OVERKILL</span><strong class="stub-val">'+ia("slip-stub-svg")+"+"+P+(P===1?" Stub":" Stubs")+"</strong></div>"),(N>0||P>0)&&(!$.stubsExplained||Rd)&&($.stubsExplained||($.stubsExplained=!0,Ft($),Rd=!0),s+='<div class="sb-stubs-explain" id="stubs-explain">Dollars pay the debt. Stubs buy Charms.</div>')}s+="</div>";const C=_.tabDeducted?" (−$"+_.tabDeducted+" tab)":w.unpaidPenalty>0?" (−$"+w.unpaidPenalty+" tab)":"";s+='<p class="res-wallet-line">Wallet '+Et(w.wallet)+" of "+Et(Fs(w.night))+C+"</p>";const U=w.round>=ua;s+='<button type="button" class="btn" id="after-round-btn">'+(U?"END THE NIGHT":"NEXT ROUND")+"</button>",w.teachingRun&&w.night===1&&w.round===1||(s+=Pd())}else if(t==="nightClear"){e.classList.add("receipt-panel","good"),s+='<div class="slip-head">NIGHTLY REGISTER · EXIT 44</div>',s+="<h2>NIGHT "+w.night+" CLEARED</h2>",s+="<p>You paid "+ft(Ka)+"'s "+Et(((c=w.lastNight)==null?void 0:c.paid)??0)+" debt.</p>",s+="<p>Leftover cash carries over. You keep "+Et(w.wallet)+".</p>",s+='<div class="shop-debt">NIGHT '+(w.night+1)+" DEBT: "+Et(Fs(w.night+1))+"</div>";const _=va(w)||ro.some(A=>!w.trinkets.includes(A));s+='<button type="button" class="btn" id="shop-btn">'+(_?"CLAIM FREE REWARD":"SEE THE SHOP")+"</button>",s+=Pd()}else if(t==="freePick"){e.classList.add("receipt-panel","free-pick-board");const _=w.freePickOffers||[];if(w.pendingFreePickInk)s+='<div class="slip-head">EXIT 44 · SYMBOL INK · NIGHT '+w.night+"</div>",s+="<h2>PICK A SYMBOL TO INK</h2>",s+='<p class="fp-lead">'+ft($a)+"</p>",s+=El(),s+=s0("data-free-ink-sym","INK"),s+='<button type="button" class="btn alt fp-cancel-btn" id="free-ink-cancel">CANCEL</button>';else{s+='<div class="slip-head">EXIT 44 · COUNTER REWARD · NIGHT '+w.night+"</div>",s+="<h2>FREE COUNTER PICK</h2>",s+='<p class="fp-lead">Night '+w.night+" cleared. Take 1 of "+_.length+" from the counter before the shop opens.</p>",s+=El(),s+='<div class="free-pick-list" id="free-pick-list">';for(const A of _)if(A==="symbol_ink")s+='<button type="button" class="free-pick-card is-ink-offer" data-freepick="symbol_ink"><div class="fp-art">'+dl({id:"up_ink",kind:"upgrade",upgrade:"ink"})+'</div><div class="fp-body"><div class="fp-head"><span class="iname">'+ft(tc)+'</span></div><div class="idesc">'+ft($a)+'</div></div><span class="fp-take-btn"><span class="fp-take-kicker">FREE</span><span class="fp-take-label">TAKE</span></span></button>';else{const b=oo[A],v={id:A,kind:"trinket",trinket:A,name:b.name,desc:b.desc};s+='<button type="button" class="free-pick-card" data-freepick="'+A+'"><div class="fp-art">'+dl(v)+'</div><div class="fp-body"><div class="fp-head"><span class="iname">'+ft(b.name)+'</span></div><div class="idesc">'+ft(b.desc)+'</div></div><span class="fp-take-btn"><span class="fp-take-kicker">FREE</span><span class="fp-take-label">TAKE</span></span></button>'}s+="</div>"}}else if(t==="shop"){e.classList.add("shop-board");const _=w.stubs||0,A=Wi||(w.teachingRun&&w.night===1?"Dollars pay the debt. Stubs buy Charms.":"");if(s+='<div class="board-rivets"><span></span><span>BOOTH COUNTER · PRICE BOARD</span><span></span></div>',s+="<h2>NIGHT SHOP</h2>",s+='<div class="shop-bar"><span class="shop-wallet shop-stubs" id="shop-stubs">'+ia("shop-stub-svg")+"STUBS "+_+'</span><span class="shop-debt">NIGHT '+(w.night+1)+" DEBT: "+Et(Fs(w.night+1))+"</span></div>",A&&(s+='<div class="shop-quote" id="shop-quote"><b>'+ft(du)+':</b> "'+ft(A)+'"</div>'),s+=El(),w.pendingUpgrade>=0&&w.shop[w.pendingUpgrade]&&w.shop[w.pendingUpgrade].upgrade==="ink"){const b=w.shop[w.pendingUpgrade],v=b.price===1?"Stub":"Stubs";s+='<p class="shop-pick-lead">Pick a symbol to ink ('+b.price+" "+v+"). "+ft($a)+"</p>",s+=s0("data-shop-ink-sym",ia("btn-stub-svg")+String(b.price),!0),s+='<button type="button" class="btn alt" id="pick-cancel">CANCEL</button>'}else{s+='<div class="shop-counter-grid">';const b=w.shop.map((L,C)=>({it:L,i:C})).filter(({it:L})=>L.kind!=="seal"),v=w.shop.map((L,C)=>({it:L,i:C})).filter(({it:L})=>L.kind==="seal");for(const{it:L,i:C}of b){const U=!L.sold&&_>=L.price,N=L.kind==="trinket"?"CHARM":"INK";s+='<div class="shop-item'+(L.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+dl(L)+'<span class="ikind">'+N+'</span></div><div class="iname">'+ft(L.name)+'</div><div class="idesc">'+ft(L.desc)+'</div><button type="button" class="btn shop-buy-btn" data-buy="'+C+'"'+(U?"":" disabled")+">"+(L.sold?"SOLD":ia("btn-stub-svg")+L.price)+"</button></div>"}const T=wu(w);s+='<div class="shop-item reroll-item"><div class="shop-obj-stage">'+rb()+'<span class="ikind">COUNTER</span></div><div class="iname">Reroll Stock</div><div class="idesc">Deal 3 fresh goods on the counter.</div><button type="button" class="btn shop-buy-btn reroll-btn" id="shop-reroll-btn"'+(T?"":" disabled")+">"+ia("btn-stub-svg")+ec+"</button></div>";for(const{it:L,i:C}of v){const U=!L.sold&&_>=L.price;s+='<div class="shop-item seal-item'+(L.sold?" sold-item":"")+'"><div class="shop-obj-stage">'+dl(L)+'</div><div class="shop-seal-body"><span class="ikind">ODDITY</span><div class="iname">'+ft(L.name)+'</div><div class="idesc">'+ft(L.desc)+'</div></div><button type="button" class="btn shop-buy-btn" data-buy="'+C+'"'+(U?"":" disabled")+">"+(L.sold?"SOLD":ia("btn-stub-svg")+L.price)+"</button></div>"}s+="</div>",s+='<div class="shop-exit-row" id="shop-exit-row"><button type="button" class="btn" id="leave-shop-btn">START NIGHT '+(w.night+1)+"</button>",s+=Pd()+"</div>"}}else if(t==="lost"){if(e.classList.add("end-panel","receipt-panel","bad"),s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+w.night+"</div>",s+="<h2>DAWN NEVER COMES</h2>",s+="<p>Your wallet holds "+Et(w.wallet)+", short of the "+Et(Fs(w.night))+" debt.</p>",w.partFinishedThisRun>0&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),w.lastStampBreakdown){const _=w.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+_.total+" STAMPS EARNED</strong><span>"+_.rounds+" rounds won · "+_.nights+" nights cleared · Total: "+$.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+$.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">TRY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}else if(t==="won"){e.classList.add("end-panel","receipt-panel","good");const _=w.endingOutcome==="void";if(s+='<div class="slip-head">EXIT 44 · SHIFT CLOSEOUT · NIGHT '+w.night+"</div>",s+="<h2>"+(_?"VOID THE DEBT":"PAID IN FULL")+"</h2>",_?s+="<p>Last Roll wiped the ledger. The terminal went dark and the back door unlocked.</p>":s+="<p>You paid "+ft(Ka)+"'s debt on all "+gs+" nights. Cash left: "+Et(w.wallet)+".</p>",_&&$.standDotPending&&($.standDotPending=!1,Ft($)),w.partFinishedThisRun>0&&!_&&(s+='<div class="booth-changed-note">Something in the booth has changed.</div>'),w.lastStampBreakdown){const A=w.lastStampBreakdown;s+='<div class="stamp-box"><strong>+'+A.total+" STAMPS EARNED</strong><span>"+A.rounds+" rounds · "+A.nights+" nights · +"+A.winBonus+" win · Total: "+$.stamps+"</span></div>"}s+='<button type="button" class="btn alt" id="end-upg-btn">UPGRADES ('+$.stamps+" STAMPS)</button>",s+='<button type="button" class="btn" id="again-btn">PLAY AGAIN</button><button type="button" class="menu-btn" id="menu-btn">MAIN MENU</button>'}e.innerHTML=s,(d=ae("after-round-btn"))==null||d.addEventListener("click",()=>{Rd=!1,ui=null,no(),gi();const _=!!w.teachingRun,A=Wm(w,{assignMarked:lr(),lastRollUnlocked:$.lastRollUnlocked});A==="lost"||A==="won"?(_&&($.tutorialDone=!0,$.openingV2Seen=!0,Ft($)),Oh()):A==="nightClear"?(_&&w.night===1&&pt("You paid. For now.",!0),_&&w.night===2&&($.tutorialDone=!0,$.openingV2Seen=!0,Ft($))):A==="round"&&Uh(),xn(),tt()}),(h=ae("shop-btn"))==null||h.addEventListener("click",()=>{gi(),Ym(w,Ld()),w.teachingRun&&w.night===1&&w.phase==="freePick"?pt("Take one. It's free.",!0):w.teachingRun&&w.night===1&&w.phase==="shop"&&(Wi="Dollars pay the debt. Stubs buy Charms."),_n(),tt()}),e.querySelectorAll("[data-freepick]").forEach(_=>_.addEventListener("click",()=>{const A=_.dataset.freepick;Eh(w,A,Ld())&&(A!=="symbol_ink"?(Le.playCashOut(),Ch($,A),Ft($)):Le.playSafeClunk(),w.teachingRun&&w.night===1&&w.phase==="shop"&&(Wi="Dollars pay the debt. Stubs buy Charms."),xn(),tt())})),e.querySelectorAll("[data-free-ink-sym]").forEach(_=>_.addEventListener("click",()=>{const A=_.dataset.freeInkSym;Eh(w,"symbol_ink",Ld(),A)&&(Le.playCashOut(),w.teachingRun&&w.night===1&&w.phase==="shop"&&(Wi="Dollars pay the debt. Stubs buy Charms."),xn(),tt())})),(u=ae("free-ink-cancel"))==null||u.addEventListener("click",()=>{Km(w),_n(),tt()}),e.querySelectorAll("[data-buy]").forEach(_=>_.addEventListener("click",()=>{const A=Number(_.dataset.buy),b=w.shop[A];if(b.kind==="upgrade"){const T=w.pendingUpgrade;Ah(w,A).ok&&(Le.playSafeClunk(),w.pendingUpgrade<0&&T<0&&b.sold&&kd(),_n(),tt());return}const v=Ah(w,A);v.ok&&(Le.playCashOut(),kd(v.kind==="trinket"?v.trinket:void 0),v.kind==="seal"?($.sealOwned=!0,Ft($),Fn(),Xn("CLERK'S SEAL","Heavy stamped brass. Fits an old lock in the booth.","gold")):v.kind==="trinket"&&v.trinket&&(Ch($,v.trinket),Ft($))),xn(),tt()})),e.querySelectorAll("[data-shop-ink-sym]").forEach(_=>_.addEventListener("click",()=>{const A=_.dataset.shopInkSym;Jm(w,A)&&(Le.playCashOut(),kd(),xn(),tt())})),(f=ae("pick-cancel"))==null||f.addEventListener("click",()=>{Qm(w),_n(),tt()}),(g=ae("shop-reroll-btn"))==null||g.addEventListener("click",()=>{Zm(w)&&(Le.playRerollCrank(),xn(),tt())}),(x=ae("leave-shop-btn"))==null||x.addEventListener("click",()=>{Wi="",gi(),jm(w,{forceCheat:ku(),assignMarked:lr(),lastRollUnlocked:$.lastRollUnlocked}),ln==null||ln.clearMasks(),_n(),Uh(),tt()}),(p=ae("end-upg-btn"))==null||p.addEventListener("click",()=>{Ja=!0,ja()}),(m=ae("again-btn"))==null||m.addEventListener("click",()=>zh()),(S=ae("menu-btn"))==null||S.addEventListener("click",()=>Vh()),(E=ae("stand-up-btn"))==null||E.addEventListener("click",()=>yg())}function Fb(){const n=ae("top"),e=ae("bottom"),t=ae("stage"),i=document.getElementById("seated-booth-counter");if(!document.body.classList.contains("ps1-play")){i&&(i.hidden=!0),e.style.top="";const h=n.hidden?0:n.getBoundingClientRect().bottom;t.style.top=h+6+"px";const u=e.hidden?0:window.innerHeight-e.getBoundingClientRect().top;t.style.bottom=u+4+"px";return}const a=window.innerWidth,r=window.innerHeight,o=document.body.classList.contains("ps1-scratch");let l=248;a>=900&&r>=850?l=340:r<=665?l=166:r<=725?l=216:r<=795&&(l=228),document.body.style.setProperty("--play-stage-top",l+"px"),t.style.top="",t.style.bottom="";let c=l;for(const h of Array.from(t.children)){const u=h;if(u.hidden||getComputedStyle(u).display==="none")continue;const f=u.getBoundingClientRect();f.height>0&&f.bottom>c&&(c=f.bottom)}let d=c;if(!o&&!e.hidden){const h=r<=665?5:8,u=Math.ceil(c)+h;document.body.style.setProperty("--play-bottom-top",u+"px"),e.style.top="";const f=document.getElementById("hand");if(f&&!f.hidden){const g=f.getBoundingClientRect();g.height>0&&(d=g.bottom)}}else{document.body.style.removeProperty("--play-bottom-top"),e.style.top="";const h=document.getElementById("play-ticket");if(h){const u=h.getBoundingClientRect();u.height>0&&(d=u.bottom)}}if(i){i.hidden=!1;const h=12,u=Math.max(0,l-h-12),f=r<=665?8:12,g=20,x=Math.max(80,Math.ceil(d+f)-(u+h)),p=Math.max(80,r-u-h-g-52),m=Math.min(x,p);i.style.top=u+"px",i.style.setProperty("--sbc-top-h",m+"px")}}function r0(n,e,t,i){w.shutdownTarget=n,$.standDotPending=!0,xn(),Fn(),Le.playDeadbolt(),Le.playRadioSquelch(),It=null,B==null||B.setStandingWall("window",!0),B==null||B.punchCamera(),vn(),Yn={title:e,line:t,sub:i},Sc()}function Sg(){Yn&&(Yn=null,It=null,B==null||B.focusStandingObject(null),Sc(),vn())}function Sc(){const n=ae("shutdown-overlay");if(n){if(!Yn){n.hidden=!0;return}n.hidden=!1,n.innerHTML='<div class="intercom-unit"><div class="ic-top"><span class="ic-led"></span><span class="ic-label">BOOTH INTERCOM · LIVE</span><span class="ic-grille"><span></span><span></span><span></span></span></div><div class="ic-status">'+ft(Yn.title)+'</div><p class="ic-quote">"'+ft(Yn.line)+'"</p><div class="ic-dismiss">TAP ANYWHERE</div></div>',n.onclick=()=>Sg()}}function Kl(){var a;const n=ae("ending-overlay");if(!n)return;if(document.body.classList.toggle("ending-open",!!(cs&&!rn)),!cs||rn){n.hidden=!0,B==null||B.setEndingMode("none");return}n.hidden=!1;const e=cs;B==null||B.setEndingMode(e);let t="",i="",s=[];e==="paid"?(i="PAID IN FULL",s=["You count out the last dollar. The steel drawer slides shut.","Miles down the wet highway, every sign repeats the same number.","EXIT 44 · BOOTH 02. The clock clicks to 3:00 AM. Next shift."],t='<img class="ending-bg-img" src="./ending-paid-highway.jpg" alt="" />'):e==="void"?(i="VOID THE DEBT",s=["Last Roll hits the tray. The ledger wipes and the terminal goes dark.","Outside the rain-streaked glass, nobody is standing there anymore.","Behind you, the steel back door swings open onto a highway leading away."]):(i="DAWN NEVER COMES",s=["Short on the debt. The pass-through drawer bolts from the outside.","The rain never lets up. The clock on the wall never moves past three.","The work jacket on the stool fits you now. Someone knocks at the glass."]),n.className="ending-overlay ending-"+e,n.innerHTML=t+'<div class="ending-vignette"></div><div class="ending-bottom"><h1>'+i+'</h1><div class="ending-lines">'+s.map(r=>"<p>"+r+"</p>").join("")+'</div><button type="button" class="btn worn-continue-btn" id="ending-continue-btn">CONTINUE</button></div>',(a=ae("ending-continue-btn"))==null||a.addEventListener("click",()=>{cs=null,B==null||B.setEndingMode("none"),Kl(),ja()})}function yg(){if(rn)return;const n=w.phase;n==="roundStart"||n==="scratching"||w.pendingCheatChoice||(Bt=!0,It=null,as="",ra="",Wa="",$.standDotPending&&($.standDotPending=!1,Ft($)),Fn(),B==null||B.setStandingMode(!0),tt(),Hb())}function Id(){Bt&&(Bt=!1,It=null,Yn=null,Sc(),Ri&&(cancelAnimationFrame(Ri),Ri=0),B==null||B.setStandingMode(!1),tt())}function Bh(n){It=n,as="",ra="",yl=!1,n.id==="door"&&$.endings.includes("paid")&&!$.endings.includes("void")&&(B==null||B.pulseDoorUnderLight(),Le.playDoorKnock()),Wa="",n.id==="jacket"&&!$.jacketRead&&($.jacketRead=!0,Ft($),sr(w,lr()),_n(),Le.playReveal(0,"symbol"),Fn()),vn()}function Rl(n){return n==="window"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M21 5 C29 6 33 13 31 21 C29 29 22 33 14 31 C7 29 4 22 6 14 C8 8 15 4 23 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M19 7 C26 8 30 14 29 20 C27 27 21 30 15 29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/></svg>':n==="shelf"?'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M19 5 C23 13 28 22 32 30 C23 30 14 31 5 30 C9 21 14 13 19 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14 C19 18 18 22 19 26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" opacity="0.62"/></svg>':'<svg class="clue-mark scrawl" viewBox="0 0 38 38" aria-hidden="true"><path d="M7 9 C14 15 22 22 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M31 7 C23 15 16 23 8 31" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M9 11 C15 17 21 23 28 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.5"/></svg>'}function Bb(n){return'<div class="ledger-sketch-row">'+n.map((t,i)=>{const s=i===0?-2.2:i===1?1.4:-1.5,a=t?'<path d="M23 31 C22 24 23 17 21 11" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M18 11 C19 8 25 8 25 12 C25 15 19 15 18 11 Z" fill="#241a11"/><path d="M14 17 C17 13 19 10 22 7 C25 10 27 14 30 17" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>':'<path d="M21 15 C22 22 21 29 23 35" fill="none" stroke="#241a11" stroke-width="3" stroke-linecap="round"/><path d="M19 35 C20 32 26 32 26 36 C26 39 20 39 19 35 Z" fill="#241a11"/><path d="M14 29 C17 33 19 36 22 39 C25 36 27 32 30 29" fill="none" stroke="#742419" stroke-width="2.1" stroke-linecap="round"/>';return'<div class="ledger-sw-col" style="transform:rotate('+s+'deg)"><svg class="ledger-sw-svg" viewBox="0 0 44 46" aria-hidden="true"><path d="M8 6 C17 4 28 5 36 6 C37 18 36 30 35 41 C25 42 15 41 7 40 C6 29 7 17 8 6 Z" fill="rgba(40,30,18,0.05)" stroke="#3a2d1e" stroke-width="1.6" stroke-linecap="round"/><path d="M11 23 C18 22 26 24 33 23" fill="none" stroke="rgba(58,45,30,0.4)" stroke-width="1.1" stroke-dasharray="3 2"/>'+a+'</svg><span class="ledger-sw-num">'+(i+1)+"</span></div>"}).join("")+"</div>"}function Gb(n){const e=$.receiptPinned&&$.oldTicketsScratched[n],t=$.safeDigits[n],i=$.receiptPinned?e?'<div class="old-sq revealed"><span class="face"><span class="big">'+t+"</span></span></div>":'<div class="old-sq" data-scratch="old_'+n+'"><span class="face"><span class="big">'+t+'</span></span><canvas class="foil-layer" aria-hidden="true"></canvas></div>':'<div class="old-sq stuck"><span class="face"><span class="stuck-lbl">FOIL STUCK</span></span></div>',s=$.receiptPinned?e?"FOIL SCRAPED CLEAN":"RUB SCUFFED FOIL":"CAKED SHUT · TOO WORN TO SCRATCH";return'<div class="old-ticket-closeup"><div class="otc-crease" aria-hidden="true"></div><div class="otc-head"><span class="otc-brand">CASH DROP · VOID</span><span class="otc-serial">NO. 0419-88</span></div><div class="otc-body">'+i+'<div class="otc-right"><div class="otc-mark-stamp" title="Scrawled ink mark">'+Rl(n)+'</div><div class="otc-meta"><span>WIN UP TO $50</span><div class="otc-barcode" aria-hidden="true"></div></div></div></div><div class="otc-foot">'+s+"</div></div>"}function ss(){var i,s,a,r;const n=ae("stand-action");if(!Bt||!It){n.hidden=!0,n.innerHTML="";return}const e=It.id;let t="";if(e==="jacket")t=`<div class="stand-panel-card jacket-note-card"><div class="clerk-note-paper"><div class="cn-crease" aria-hidden="true"></div><p>"Don't pay him. Watch for the ticket that bleeds red."</p></div></div>`;else if(e==="breaker")$.breakerFlipped?t='<div class="stand-panel-card"><div class="sp-status good">MAIN BREAKER: ON</div><div class="sp-desc">Power hums along the right wall.</div></div>':$.markedScratched?t='<div class="stand-panel-card"><div class="sp-status">HANDLE LOOSE</div><div class="sp-desc">The steel throw handle shifts freely now.</div><button type="button" class="btn" id="flip-breaker-btn">FLIP BREAKER</button></div>':t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">The throw handle will not budge.</div></div>';else if(e==="drawer")$.receiptInDrawer?t='<div class="stand-panel-card"><div class="sp-status">TORN RECEIPT IN TRAY</div><div class="sp-desc">A crumpled register slip sits in the steel tray.</div><button type="button" class="btn" id="take-receipt-btn">TAKE TORN RECEIPT</button></div>':t='<div class="stand-panel-card"><div class="sp-desc">Nothing sits in the steel tray right now.</div></div>';else if(e==="receipt_board")w.shutdownTarget==="receipt_board"?t='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+ft(Ka)+" barred the receipt board for the rest of this shift.</div></div>":$.receiptPinned?t='<div class="stand-panel-card receipt-slip-card"><div class="torn-receipt-paper"><div class="tr-head">EXIT 44 · REG #2 · VOID SLIP</div><div class="tr-seq"><div class="tr-step">'+Rl("window")+'<span>1</span></div><span class="tr-arrow">→</span><div class="tr-step">'+Rl("shelf")+'<span>2</span></div><span class="tr-arrow">→</span><div class="tr-step">'+Rl("door")+"<span>3</span></div></div></div></div>":$.receiptTaken?t='<div class="stand-panel-card"><div class="sp-desc">An empty spot sits in the middle of the corkboard.</div><button type="button" class="btn" id="pin-receipt-btn">PIN TORN RECEIPT</button></div>':t='<div class="stand-panel-card"><div class="sp-desc">'+($.breakerFlipped?"Yellowed receipts with a blank space in the center.":"Too dim to make out the markings.")+"</div></div>";else if(e==="ticket_window"||e==="ticket_shelf"||e==="ticket_door"){const o=e.replace("ticket_","");t='<div class="stand-panel-card old-scratch-card">'+Gb(o)+"</div>"}else e==="safe"?$.safeUnlocked?t='<div class="stand-panel-card ledger-card"><div class="ledger-paper"><div class="ledger-head">SHIFT LEDGER · PAGE 14</div>'+Bb($.terminalPattern)+'<div class="ledger-margin">"No key fits the terminal. Only his old brass stamp, if it turns up between nights."</div></div></div>':t='<div class="stand-panel-card safe-pad-card"><div class="safe-screen'+(yl?" clock-blink":"")+'">'+as.padEnd(3,"_").split("").join(" ")+"</div>"+(ra?'<div class="safe-err">'+ft(ra)+"</div>":"")+'<div class="safe-grid">'+["1","2","3","4","5","6","7","8","9","CLR","0","OK"].map(o=>'<button type="button" class="kp-btn'+(o==="OK"?" ok":o==="CLR"?" clr":"")+'" data-kp="'+o+'">'+o+"</button>").join("")+"</div></div>":e==="terminal"?w.shutdownTarget==="terminal"?t='<div class="stand-panel-card"><div class="sp-status bad">SHUT DOWN</div><div class="sp-desc">'+ft(Ka)+" cut the lottery terminal for the rest of this shift.</div></div>":$.lastRollUnlocked?t='<div class="stand-panel-card"><div class="sp-status good">LAST ROLL PRINTED</div><div class="sp-desc">The black ticket will be in your hand on Night 3, Round 3.</div></div>':$.safeUnlocked&&$.sealOwned?t='<div class="stand-panel-card term-card"><div class="sp-status good">BRASS SEAL ENGAGED</div><div class="sw-row">'+[0,1,2].map(o=>'<button type="button" class="sw-btn'+(Ls[o]?" up":"")+'" data-sw="'+o+'"><span>SW '+(o+1)+"</span><strong>"+(Ls[o]?"UP":"DOWN")+"</strong></button>").join("")+"</div>"+(Wa?'<div class="safe-err">'+ft(Wa)+"</div>":"")+'<button type="button" class="btn" id="print-roll-btn">PRINT LAST ROLL</button></div>':$.safeUnlocked?t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">A brass-rimmed seal slot sits empty beside the three toggle switches.</div></div>':t='<div class="stand-panel-card"><div class="sp-status bad">LOCKED</div><div class="sp-desc">Three toggle switches and an empty brass-rimmed slot sit beside the CRT.</div></div>':e==="extinguisher"&&$.breakerFlipped?t='<div class="stand-panel-card ext-tag-card"><div class="ext-tag-paper"><div class="ext-tag-hole" aria-hidden="true"></div><div class="ext-tag-head">INSPECTION TAG</div><div class="ext-tag-rows"><div class="ext-tag-row">3:00 AM · R.M.</div><div class="ext-tag-row">3:00 AM · R.M.</div><div class="ext-tag-row">3:00 AM · R.M.</div><div class="ext-tag-row is-blank">3:00 AM · ____</div></div></div><div class="sp-desc">The last line is waiting for your initials.</div></div>':e==="door"&&$.endings.includes("paid")&&!$.endings.includes("void")?t=`<div class="stand-panel-card door-secret-card"><div class="sp-status bad">LOCKED</div><div class="door-secret-paper">You paid him. You're still here.</div><div class="sp-desc">Someone on the other side knocks like they know you.</div></div>`:e==="secret_clock"?t='<div class="stand-panel-card secret-clock-card"><div class="secret-paper"><div class="secret-paper-head">WALL CLOCK</div><div class="secret-paper-line">The winding key is gone. The hole is worn smooth.</div></div><div class="sp-desc">Someone kept winding it anyway.</div></div>':e==="secret_notice"?t='<div class="stand-panel-card secret-notice-card"><div class="secret-paper pencil-paper"><div class="secret-paper-head">EXACT CHANGE</div><div class="secret-paper-line">Pencil on the back: Still here. Still 3:00.</div></div><div class="sp-desc">The letters are pressed deep into the paper.</div></div>':e==="secret_lamp"?t='<div class="stand-panel-card secret-lamp-card"><div class="secret-paper tape-paper"><div class="secret-paper-head">WORK LAMP</div><div class="secret-paper-line">LEAVE IT ON. 3:00.</div></div><div class="sp-desc">The tape is old. The bulb is still warm.</div></div>':e==="secret_mug"?t='<div class="stand-panel-card secret-mug-card"><div class="secret-paper"><div class="secret-paper-head">COFFEE MUG</div><div class="secret-paper-line">Poured for the shift. Never drunk.</div></div><div class="sp-desc">A skin sits on top. It trembles when the glass does.</div></div>':e==="secret_cage"?t='<div class="stand-panel-card secret-cage-card"><div class="secret-paper"><div class="secret-paper-head">CAGED LAMP</div><div class="secret-paper-line">A moth is pressed flat against the glass.</div></div><div class="sp-desc">It faces the clock.</div></div>':e==="shift_log"&&(t='<div class="stand-panel-card shift-log-card"><div class="clip-hardware" aria-hidden="true"><span class="clip-base"></span><span class="clip-tongue"></span></div><div class="clip-paper"><div class="clip-paper-head"><span>EXIT 44 · SHIFT LOG</span><span>STAMPS: '+$.stamps+'</span></div><div class="tab-row"><button type="button" class="tab-btn'+(Ha==="upgrades"?" active":"")+'" data-tab="upgrades">UPGRADES</button><button type="button" class="tab-btn'+(Ha==="checklist"?" active":"")+'" data-tab="checklist">100% CHECKLIST</button><button type="button" class="tab-btn'+(Ha==="tells"?" active":"")+'" data-tab="tells">TELLS</button></div>'+(Ha==="upgrades"?xg(!1):Ha==="tells"?lb():Ub())+"</div></div>");n.hidden=!t,n.innerHTML=t,(i=ae("flip-breaker-btn"))==null||i.addEventListener("click",()=>{$.breakerFlipped=!0,$.part=2,w.partFinishedThisRun=1,Le.playSafeClunk(),Le.playRelicSpark(),r0("receipt_board","RECEIPT BOARD SHUT DOWN","Off my wiring. Board's shut till next shift.","The right-wall lamp is on, but the receipt board is locked until your next run.")}),(s=ae("take-receipt-btn"))==null||s.addEventListener("click",()=>{$.receiptInDrawer=!1,$.receiptTaken=!0,Ft($),Le.playReveal(0,"symbol"),Fn(),vn()}),(a=ae("pin-receipt-btn"))==null||a.addEventListener("click",()=>{$.receiptPinned=!0,Ft($),Le.playSafeClunk(),Fn(),vn()}),n.querySelectorAll("[data-kp]").forEach(o=>o.addEventListener("click",()=>{const l=o.dataset.kp;if(ra="",yl=!1,l==="CLR"){as="",ss();return}if(l==="OK"){$.receiptPinned&&as===og($)?($.safeUnlocked=!0,$.part=3,w.partFinishedThisRun=2,Le.playCashOut(),r0("terminal","TERMINAL SHUT DOWN","In my safe? Terminal's dead till next shift.","The safe is open. The terminal reopens next shift.")):as==="300"?(yl=!0,ra="3:00. It has always been 3:00.",ss()):(Le.playVoidBust(),ra=$.receiptPinned?"Wrong code.":"Bolt won't budge.",as="",ss());return}as.length<3&&(as+=l,Le.playSafeClunk(),ss())})),n.querySelectorAll("[data-sw]").forEach(o=>o.addEventListener("click",()=>{const l=Number(o.dataset.sw);Ls[l]=!Ls[l],Wa="",Le.playSafeClunk(),Fn(),ss()})),(r=ae("print-roll-btn"))==null||r.addEventListener("click",()=>{if(!(Ls[0]===$.terminalPattern[0]&&Ls[1]===$.terminalPattern[1]&&Ls[2]===$.terminalPattern[2])){Le.playVoidBust(),Wa="The rollers jam. Nothing prints.",ss();return}$.lastRollUnlocked=!0,$.part=4,$.standDotPending=!0,w.partFinishedThisRun=3,lc(w,!0),xn(),Le.playThunder(),Le.playRelicSpark(),Fn(),Xn("LAST ROLL PRINTED","The black ticket is yours on Night 3, Round 3, on this run and every run after.","void"),vn()}),n.querySelectorAll("[data-tab]").forEach(o=>o.addEventListener("click",()=>{Ha=o.dataset.tab,ss()})),_g(n,()=>ss()),Sl==null||Sl.paintAll()}function vn(){const n=ae("stand-hud");if(n.hidden=!Bt,!Bt)return;const e=ae("stand-top"),t=ae("stand-title"),i=ae("stand-note"),s=ae("stand-clerk-hint"),a=ae("stand-back-btn"),r=ae("stand-left-btn"),o=ae("stand-right-btn");if(It){e.hidden=It.id==="shift_log",t.textContent=It.label.toUpperCase();let l=It.note;It.id==="receipt_board"&&$.receiptPinned?l="A corkboard crowded with yellowed receipts. The torn slip is pinned in the center.":It.id==="breaker"&&$.breakerFlipped?l="A heavy 240V breaker cabinet bolted to the left wall. The main throw handle is thrown up.":It.id==="safe"&&$.safeUnlocked&&(l="A heavy steel drop safe bolted to the workbench. The latch is open and the keypad glows green."),i.textContent=l,s.textContent="",s.hidden=!0,a.hidden=!1,r.hidden=!0,o.hidden=!0}else e.hidden=!0,a.hidden=!0,r.hidden=!1,o.hidden=!1,r.classList.remove("has-dot"),o.classList.remove("has-dot");ss(),bg()}function bg(){const n=ae("stand-hotspots");if(!Bt||It||!B){n.innerHTML="";return}const e=B.getStandingHotspots(),t=new Map;n.querySelectorAll("[data-spot]").forEach(s=>t.set(s.dataset.spot,s));const i=new Set;for(const s of e){if(!s.visible)continue;i.add(s.id);let a=t.get(s.id);a||(a=document.createElement("button"),a.type="button",a.className="stand-dot",a.dataset.spot=s.id,a.setAttribute("aria-label",s.label),a.innerHTML='<span class="stand-ring"></span>',a.addEventListener("click",r=>{r.stopPropagation();const o=(B==null?void 0:B.focusStandingObject(s.id))??null;o&&Bh(o)}),n.appendChild(a)),a.style.transform="translate("+Math.round(s.x)+"px,"+Math.round(s.y)+"px)"}for(const[s,a]of t)i.has(s)||a.remove()}function Hb(){Ri&&cancelAnimationFrame(Ri);const n=()=>{if(!Bt){Ri=0;return}bg(),Ri=requestAnimationFrame(n)};Ri=requestAnimationFrame(n)}function yc(){zr&&(window.clearTimeout(zr),zr=0)}function Iu(){if(yc(),rn||Vt===null)return;const n=Hr[Vt];n&&(zr=window.setTimeout(()=>{zr=0,!rn&&Vt!==null&&Hh()},n.durationMs))}function zb(){var l,c;const n=ae("intro-overlay"),e=!rn&&Vt!==null;if(n.hidden=!e,document.body.classList.toggle("ps1-intro",e),!e||Vt===null){yc(),B==null||B.setIntroBeat(null);return}const t=Hr[Vt];n.classList.toggle("intro-fade-in",Vt===0),ae("intro-clock").textContent="3:00 AM",ae("intro-kicker").textContent=t.kicker;const i=ae("intro-speaker");i.hidden=!t.speaker,i.textContent=t.speaker;const s=ae("intro-text");s.textContent=t.text,s.classList.toggle("is-quote",!!t.quote);const a=ae("intro-drawer-row");a.hidden=!(t.showTicket||t.showDebt);const r=ae("intro-house-ticket");if(r.hidden=!0,t.showTicket){const d=!oa&&((l=w==null?void 0:w.roundInfo)!=null&&l.target)?w.roundInfo.target:11,h=!oa&&((c=w==null?void 0:w.roundInfo)!=null&&c.prize)?w.roundInfo.prize:20;ae("intro-ticket-beat").textContent=Et(d),ae("intro-ticket-win").textContent=Et(h),B==null||B.setIntroTicketValues(d,h)}const o=ae("intro-debt-badge");o.hidden=!t.showDebt,t.showDebt&&(ae("intro-debt-val").textContent=Et(Fs(1))),ae("intro-cta").textContent=oa&&Vt===Hr.length-1?"TAP TO RETURN":t.cta,ae("intro-dots").innerHTML=Hr.map((d,h)=>'<span class="intro-dot'+(h===Vt?" active":h<Vt?" done":"")+'"></span>').join(""),B==null||B.setIntroBeat(Vt),B==null||B.setCollectorLean(!1)}function Gh(){if(Vt===null)return;yc();const n=oa;if(Vt=null,oa=!1,B==null||B.setIntroBeat(null),B==null||B.setCollectorLean(!1),Le.playSafeClunk(),n){rn=!0,B==null||B.setTitleCamera(!0),wg(),tt();return}$.introSeen=!0,$.openingV2Seen=!0,Ft($);const e=xc(w);pt(e??ug,!0),w.introSaid=!0,xn(),tt()}function Hh(){Vt!==null&&(Le.unlock(),Vt<Hr.length-1?(Vt+=1,Vt===1?(Le.playSafeClunk(),B==null||B.punchCamera()):Vt===2?Le.playReveal(0,"cash"):Le.playSafeClunk(),tt(),Iu()):Gh())}function Vb(){Le.unlock(),oa=!0,rn=!1,Vt=0,B==null||B.setTitleCamera(!1),tt(),Iu()}function tt(){var c;const n=!rn,e=n&&Vt!==null,t=n&&!Bt&&!e;ae("title-screen").hidden=n,ae("top").hidden=!t;const i=Wn(w);ae("stage").hidden=!t,t||(ae("bottom").hidden=!0),B==null||B.setTicketMeshVisible(!n);const s=w.phase;ae("stats").hidden=!(t&&(s==="roundStart"||s==="scratching"||s==="roundResult"));const a=t&&(s==="roundStart"||s==="scratching");document.body.classList.toggle("ps1-play",a),document.body.classList.toggle("ps1-hud",t&&(s==="roundStart"||s==="scratching"||s==="roundResult")),document.body.classList.toggle("ps1-scratch",a&&s==="scratching"&&!!nn(w)),document.body.classList.toggle("has-played",a&&w.played.length>0&&w.current===-1),document.body.classList.toggle("ps1-stand",Bt),document.body.classList.toggle("teach-r1",a&&i),document.body.classList.toggle("teach-r1-active",a&&i),document.body.dataset.teachStep=a&&i?String(w.teachStep??0):"",t?(Mb(),xb(),Nb(),pb(),vg(),ja()):ae("panel-overlay").hidden=!0,vn(),no(),Sc(),zb();const r=a&&!i&&!!((c=hc(w))!=null&&c.tense);e0!==w.night&&(e0=w.night,Xl=0),a&&Tb(),Rb();const o=a?_c():[],l=o.some(d=>d==="twitch"||d==="head"||d==="creep");if(document.body.classList.toggle("tense-mode",r),e||B==null||B.setCollectorLean(r),B==null||B.setCheatTell(l,o,pc(w)==="obvious"),Al){const d=Al;Al=null,window.setTimeout(()=>wb(d),60)}if(!r&&!Qa?Le.setTenseDrop(!1):r&&Le.setTenseDrop(!0),!Bt&&!e&&(B==null||B.setCounterCamera(a)),Fb(),t&&(ln==null||ln.paintAll()),t&&Wb(),Tl){const d=Tl;Tl=null,window.setTimeout(()=>Sb(d),30)}}function Wb(){document.querySelectorAll(".preview-glow-chip").forEach(t=>t.classList.remove("preview-glow-chip"));const n=gg();if(!n.length)return;document.querySelectorAll(".play-ticket .sq-sym").forEach(t=>{n.some(i=>t.classList.contains("sym-"+i))&&t.classList.add("preview-glow-chip")})}function zh(n=!1){Ur=0,Xl=0,Ja=!1,qn=!1,Yn=null,Li=!1,Xi=!1,Ds=!1;const e=n||!$.openingV2Seen;if(w=_u(void 0,{upgrades:$.upgrades,forceCheat:ku(),assignMarked:lr(),lastRollUnlocked:$.lastRollUnlocked,teaching:e}),rn=!1,oa=!1,ln==null||ln.clearMasks(),Fn(),e&&!n){Vt=0,B==null||B.setTitleCamera(!1),xn(),tt(),Iu();return}Vt=null;const t=xc(w);pt(t??ug,!0),w.introSaid=!0,xn(),tt()}function Mg(){const n=nn(w);n&&(n.voided||Gl(n))&&vr(w)&&uc(w)}function qb(){const n=pg();if(!n)return;Ja=!1,qn=!1,Yn=null,w=n,Mg(),lr()&&sr(w,!0),$.lastRollUnlocked&&lc(w,!0),rn=!1,Vt=null,ln==null||ln.clearMasks(),Fn();const e=xc(w);pt(e??"Welcome back.",e!==null),_n(),w.phase==="roundStart"&&w.played.length===0&&Uh(),tt()}function Vh(){vc(),window.clearTimeout(Ih),Qa=!1,Le.setTenseDrop(!1),window.clearTimeout(bl),ui=null,gi(),rn||(Mg(),w&&_n()),yc(),rn=!0,Vt=null,B==null||B.setIntroBeat(null),Ja=!1,qn=!1,Yn=null,Bt&&(Bt=!1,It=null,Ri&&(cancelAnimationFrame(Ri),Ri=0),B==null||B.setStandingMode(!1)),B==null||B.setTitleCamera(!0),wg(),ae("settings-modal").hidden=!0,tt()}function wg(){const n=pg(),e=ae("continue-btn");e.disabled=!n,ae("continue-note").textContent=n?"NIGHT "+n.night+" · WALLET "+Et(n.wallet):"NO SAVED RUN"}function Pr(){ae("settings-sfx").textContent="SOUND: "+(ds.sound?"ON":"OFF");const n=ae("settings-skip-lessons");n&&(n.hidden=rn||!w.teachingRun);const e=ae("settings-main-menu");e&&(e.hidden=rn);const t=ae("replay-lessons-confirm");t&&(t.hidden=!Ds);const i=ae("menu-owned-list");if(i)if(rn)i.hidden=!0,i.innerHTML="";else{const s=El();i.hidden=!1,i.innerHTML='<div class="mol-head">OWNED CHARMS &amp; INKS</div>'+(s||'<div class="mol-empty">None yet.</div>')}}function Xb(){ae("app").innerHTML=['<div id="gl-host" class="gl-host"></div>','<div id="seated-booth-counter" class="seated-booth-counter" hidden aria-hidden="true"><div class="sbc-ledge"><span class="sbc-tray-slot"></span></div><div class="sbc-top"><div class="sbc-lamp-pool"></div></div><div class="sbc-lip"><div class="sbc-lip-chrome"></div><div class="sbc-lip-wood"></div><div class="sbc-lip-shadow"></div></div><div class="sbc-drawers"><div class="sbc-drawer-row"><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div></div><div class="sbc-drawer-row is-lower"><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div><div class="sbc-drawer"><div class="sbc-drawer-face"><span class="sbc-handle"></span></div></div></div></div></div>','<canvas id="ticket-canvas" class="ticket-source" width="8" height="8" aria-hidden="true"></canvas>','<div class="top" id="top" hidden>','<div class="hud-row">','<div class="stats" id="stats">','<div class="stat stat-round"><span class="val cyan" id="stat-night"></span></div>','<div class="stat stat-wallet" id="stat-wallet-box"><span class="val amber" id="stat-wallet"></span></div>','<button class="menu-icon-btn" id="to-menu-btn" type="button" aria-label="Menu" title="Menu">☰</button>',"</div>","</div></div>",'<div class="intercom" id="intercom" hidden><span class="intercom-lamp" aria-hidden="true"></span><span class="intercom-text" id="intercom-text"></span></div>','<div class="stage" id="stage" hidden></div>','<div class="punch-banner" id="punch-banner" hidden></div>','<div class="bottom" id="bottom" hidden>','<div class="paper-pop-card call-cheat-confirm" id="call-cheat-confirm" hidden></div>','<div class="hint" id="hint"></div>','<div class="second-look-row" id="second-look-row" hidden></div>','<div class="hand" id="hand"></div>','<div class="action-row"><div class="call-btn-wrap" id="call-btn-wrap"><button type="button" class="btn warn" id="call-btn">CALL CHEAT</button></div><button type="button" class="btn" id="lock-btn">LOCK IN</button></div>',"</div>",'<div class="panel-overlay" id="panel-overlay" hidden><div class="panel" id="panel"></div></div>','<div class="panel-overlay shutdown-overlay" id="shutdown-overlay" hidden></div>','<div class="ending-overlay" id="ending-overlay" hidden></div>','<div class="title-screen" id="title-screen">','<div><h1 class="title-logo">VOID TICKET</h1><div class="title-sub">3:00 AM · GRAVEYARD SHIFT</div></div>','<div class="title-actions">','<button class="menu-btn primary" id="start-btn" type="button">START GAME</button>','<button class="menu-btn" id="continue-btn" type="button" disabled>CONTINUE GAME<span class="menu-note" id="continue-note">NO SAVED RUN</span></button>','<div class="menu-secondary-row">','<button class="menu-sub-btn" id="settings-btn" type="button">SETTINGS</button>',"</div>","</div></div>",'<div class="intro-overlay" id="intro-overlay" hidden>','<div class="intro-top"><span class="intro-clock" id="intro-clock">3:00 AM</span><button type="button" class="intro-skip-btn" id="intro-skip-btn">SKIP</button></div>','<div class="intro-lower">','<div class="intro-drawer-row" id="intro-drawer-row" hidden>','<div class="intro-house-ticket" id="intro-house-ticket" hidden>','<div class="iht-head"><span>HIS TICKET</span><span>DRAWER</span></div>','<div class="iht-boxes"><div class="iht-box"><span class="iht-lbl">BEAT THIS</span><span class="iht-num beat" id="intro-ticket-beat">$11</span></div><div class="iht-box"><span class="iht-lbl">YOU WIN</span><span class="iht-num win" id="intro-ticket-win">$22</span></div></div>',"</div>",'<div class="intro-debt-badge" id="intro-debt-badge" hidden><span class="idb-lbl">NIGHT 1 DEBT</span><span class="idb-val" id="intro-debt-val">$38</span><span class="idb-sub">3 NIGHTS TO PAY</span></div>',"</div>",'<div class="intro-card" id="intro-card">','<div class="intro-kicker" id="intro-kicker"></div>','<div class="intro-speaker" id="intro-speaker" hidden></div>','<p class="intro-text" id="intro-text"></p>','<div class="intro-foot"><div class="intro-dots" id="intro-dots"></div><span class="intro-cta" id="intro-cta"></span></div>',"</div></div></div>",'<div class="stand-hud" id="stand-hud" hidden>','<div class="stand-drag" id="stand-drag"></div>','<div class="stand-hotspots" id="stand-hotspots"></div>','<div class="stand-top" id="stand-top" hidden><div class="stand-card"><div class="stand-title" id="stand-title"></div><div class="stand-note" id="stand-note"></div><div class="stand-clerk-hint" id="stand-clerk-hint" hidden></div></div></div>','<div class="stand-action" id="stand-action" hidden></div>','<div class="stand-bottom"><button type="button" class="stand-arrow left" id="stand-left-btn" aria-label="Turn Left"><span>‹</span><i class="arrow-dot" aria-hidden="true"></i></button><button type="button" class="stand-btn alt" id="stand-back-btn" hidden>BACK</button><button type="button" class="stand-btn" id="stand-sit-btn">SIT DOWN</button><button type="button" class="stand-arrow right" id="stand-right-btn" aria-label="Turn Right"><span>›</span><i class="arrow-dot" aria-hidden="true"></i></button></div>',"</div>",'<div class="settings-modal" id="settings-modal" hidden><div class="settings-panel" role="dialog" aria-modal="true" aria-label="Menu">','<div class="settings-head"><strong>MENU</strong><button type="button" id="settings-close">CLOSE</button></div>','<div class="menu-owned-list" id="menu-owned-list" hidden></div>','<button class="menu-btn" id="settings-sfx" type="button">SOUND: ON</button>','<button class="menu-btn" id="settings-replay-intro" type="button">REPLAY INTRO</button>','<button class="menu-btn" id="settings-replay-lessons" type="button">REPLAY LESSONS</button>','<div class="replay-confirm" id="replay-lessons-confirm" hidden><p>Start a new teaching run? This replaces your current run. Puzzle progress and stamps are kept.</p><div class="rc-row"><button type="button" class="btn" id="rl-yes">START LESSONS</button><button type="button" class="btn alt" id="rl-no">CANCEL</button></div></div>','<button class="menu-btn" id="settings-skip-lessons" type="button" hidden>SKIP LESSONS</button>','<button class="menu-btn" id="settings-main-menu" type="button" hidden>MAIN MENU</button>',"</div></div>"].join("")}function Yb(){const n=ku(),e=w.wallet,t=w.roundInfo.target,i=uo(),s=_c(),a=Vm(w,n);if(a&&!$.cheatTipSeen&&($.cheatTipSeen=!0,Ft($)),!a)return;const r=a==="caught"?s.length?s:Fh.length?Fh.slice():["ink"]:[];if(a==="caught"){Cu(t,i),$.cheatsCaught=($.cheatsCaught??0)+1,$.tellsCaught||($.tellsCaught={ink:!1,digit:!1,crooked:!1,twitch:!1,head:!1,creep:!1});for(const l of r)$.tellsCaught[l]=!0;Ft($),Al=r}const o=r.length?" "+Eb(r):"";if(a==="caught")if(Le.playCounterSlam(),B==null||B.triggerCounterSlam(),document.body.classList.remove("counter-slam"),document.body.offsetWidth,document.body.classList.add("counter-slam"),window.setTimeout(()=>document.body.classList.remove("counter-slam"),420),n)Le.playRelicSpark(),Xn("COUNTER SLAMMED!","Cheat caught! He flinches back from the glass.","gold",o.trim()||void 0),pt("...You caught me. Name your price.",!0);else{Le.playCashOut();const l=fr(w),c=jr+(w.trinkets.includes("bell")?2:0);Xn("COUNTER SLAMMED!","Cheat caught! −$"+c+" off his number · +"+l+(l===1?" Stub.":" Stubs."),"gold",o.trim()||void 0);const d=db(r,l);if(d)pt(d,!0);else{const h=la("cheatCaught",{reward:l,noInk:!r.includes("ink")});pt(h??"Fine. My number drops $"+c+". Take "+l+" Stubs.",!0)}}else{Le.playMockSting(),B==null||B.triggerCollectorMock();const l=sc(w),c=Math.min(e,l),d=l-c;if(d===0){let h=i0[n0%i0.length](l);n0++;const u=Ur;if(Ur++,u>=1&&!w.teachingRun){const f=ub();f&&(h=f)}Xn("FALSE CALL · −$"+l,"He laughs behind the glass.","red"),pt(h,!0)}else c===0?(Ur++,Xn("FALSE CALL · −$"+d+" OWED","Carried on your tab. Taken from your next cash.","red"),pt("No cash? $"+d+" comes off your next win.",!0)):(Ur++,Xn("FALSE CALL · −$"+c+" (−$"+d+" OWED)","$"+d+" carried on your tab from your next cash.","red"),pt("Short? The other $"+d+" comes off your next win.",!0))}_n(),tt()}function Kb(){var c;mb(),$=Ru(),Xb();const n=ae("ticket-canvas");B=new Ly(ae("gl-host"),{ticketCanvas:n,ticketSize:()=>({w:8,h:8}),onThunder:()=>{ds.sound&&Le.playThunder()}}),B.setInputLocked(!0),B.setTitleCamera(!0),Fn(),_b(),window.addEventListener("pointerdown",()=>Le.unlock(),{once:!0}),ae("start-btn").addEventListener("click",()=>{B==null||B.setTitleCamera(!0),zh(!1)}),ae("intro-skip-btn").addEventListener("click",d=>{d.stopPropagation(),Gh()}),ae("intro-overlay").addEventListener("click",()=>{Hh()}),ae("continue-btn").addEventListener("click",()=>{B==null||B.setTitleCamera(!0),qb()}),ae("settings-btn").addEventListener("click",()=>{Ds=!1,Pr(),ae("settings-modal").hidden=!1}),ae("settings-close").addEventListener("click",()=>{Ds=!1,ae("settings-modal").hidden=!0}),ae("settings-sfx").addEventListener("click",()=>{ds.sound=!ds.sound,Le.setMuted(!ds.sound),gb(),Pr()}),ae("settings-replay-intro").addEventListener("click",()=>{ae("settings-modal").hidden=!0,Vb()}),ae("settings-replay-lessons").addEventListener("click",()=>{Ds=!0,Pr()}),ae("rl-no").addEventListener("click",()=>{Ds=!1,Pr()}),ae("rl-yes").addEventListener("click",()=>{Ds=!1,ae("settings-modal").hidden=!0,zh(!0)}),ae("settings-skip-lessons").addEventListener("click",()=>{km(w),$.tutorialDone=!0,$.openingV2Seen=!0,Ft($),_n(),ae("settings-modal").hidden=!0,pt("Lessons skipped. Full game next round.",!1),tt()}),ae("settings-main-menu").addEventListener("click",()=>{ae("settings-modal").hidden=!0,_n(),Vh()}),ae("to-menu-btn").addEventListener("click",()=>{Ds=!1,_n(),Pr(),ae("settings-modal").hidden=!1}),ae("lock-btn").addEventListener("click",()=>{var g,x;if(vc(),Li=!1,Xi=!1,w.teachingRun&&w.night===1&&w.round===2&&w.teachVoidHit&&!w.teachR2ScratchAnotherSaid&&ps(w).score<=w.roundInfo.target&&w.played.length<gr(w)&&w.hand.length>0){w.teachR2ScratchAnotherSaid=!0,pt("You're short. Scratch another.",!0),_n(),tt();return}const d=w.roundInfo.target,h=uo(),u=nn(w),f=!!(u!=null&&u.voided);if(zm(w)){if(f||Cu(d,h),(g=w.lastRound)!=null&&g.won&&Le.playCashOut(),w.teachingRun&&w.night===1&&w.round===1&&((x=w.lastRound)!=null&&x.won))pt("Win two rounds and tonight's paid.",!0);else if(!w.teachingRun&&w.lastRound){const p=w.lastRound,m=p.total-p.target;let S=null;const E=p.won&&w.round===ua&&!w.lastRollPlayed&&w.endingOutcome!=="void";p.won&&Xl++,E&&Xl>=ua?S=hb():E?S=la("finalWin"):p.won&&m>=25?S=la("bigWin"):!p.won&&p.target-p.total<=3&&(S=la("closeLoss",{tie:p.total===p.target})),S?pt(S,!0):gi()}else gi();_n(),tt()}}),ae("call-btn").addEventListener("click",()=>{co(w)&&(Li=!1,Xi=!Xi,tt())});const e=()=>{const d=window.visualViewport?window.visualViewport.height:window.innerHeight;document.documentElement.style.setProperty("--app-h",Math.round(d)+"px")};e(),window.addEventListener("resize",()=>{e(),tt()}),(c=window.visualViewport)==null||c.addEventListener("resize",()=>{e(),tt()}),Vh(),ae("stand-left-btn").addEventListener("click",()=>{!Bt||It||(B==null||B.stepStandingWall(-1),vn())}),ae("stand-right-btn").addEventListener("click",()=>{!Bt||It||(B==null||B.stepStandingWall(1),vn())});const t=ae("stand-drag");let i=null,s=0,a=0,r=0,o=!1;t.addEventListener("pointerdown",d=>{!Bt||It||Yn||(i=d.pointerId,s=d.clientX,a=d.clientY,r=0,o=!1,t.setPointerCapture(d.pointerId))}),t.addEventListener("pointermove",d=>{if(!Bt||It||i!==d.pointerId)return;const h=d.clientX-s,u=d.clientY-a;r=Math.max(r,Math.hypot(h,u)),!o&&Math.abs(h)>=38&&Math.abs(h)>Math.abs(u)*1.15&&(o=!0,B==null||B.stepStandingWall(h<0?1:-1),vn())});const l=d=>{if(i===d.pointerId&&(i=null,Bt&&!It&&!Yn&&!o&&r<12)){const h=(B==null?void 0:B.pickStandingObject(d.clientX,d.clientY))??null;h&&Bh(h)}};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),ae("stand-back-btn").addEventListener("click",()=>{Bt&&(It=null,B==null||B.focusStandingObject(null),vn())}),ae("stand-sit-btn").addEventListener("click",()=>Id()),window.addEventListener("keydown",d=>{if(Yn&&(d.key==="Escape"||d.key==="Enter"||d.key===" ")){d.preventDefault(),Sg();return}!Bt||Yn||(!It&&d.key==="ArrowLeft"?(d.preventDefault(),B==null||B.stepStandingWall(-1),vn()):!It&&d.key==="ArrowRight"?(d.preventDefault(),B==null||B.stepStandingWall(1),vn()):d.key==="Escape"&&(d.preventDefault(),It?(It=null,B==null||B.focusStandingObject(null),vn()):Id()))}),window.__duel={getState:()=>JSON.parse(Tu(w)),getMeta:()=>JSON.parse(JSON.stringify($)),getIntroBeat:()=>Vt,skipIntro:()=>Gh(),advanceIntro:()=>Hh(),setMeta:d=>{Object.assign($,d),Ft($),Fn(),tt()},coverage:d=>(ln==null?void 0:ln.coverageOf(d))??0,set:d=>{Object.assign(w,d),tt()},clearLine:()=>{gi()},getEndingScene:()=>cs,dismissEndingScene:()=>{cs=null,Kl(),ja()},setLightning:d=>B==null?void 0:B.setLightningOverride(d),standUp:()=>yg(),sitDown:()=>Id(),getWall:()=>(B==null?void 0:B.getStandingWall())??"window",setWall:(d,h=!0)=>{B==null||B.setStandingWall(d,h),vn()},stepWall:d=>{const h=B==null?void 0:B.stepStandingWall(d);return vn(),h},setStandingLook:d=>{B==null||B.setStandingLook(d),vn()},focusObject:d=>{const h=(B==null?void 0:B.focusStandingObject(d))??null;return h?Bh(h):(It=null,vn()),It},isStanding:()=>Bt,focusedObject:()=>It,hotspots:()=>(B==null?void 0:B.getStandingHotspots())??[],setRoomState:d=>B==null?void 0:B.setRoomState(d),engine:tb,metaApi:ab}}Kb();
