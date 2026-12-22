const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Trail-DlVyEfTE.js","./index-Cn_mbXZo.js","./index-DOOwb4dp.css"])))=>i.map(i=>d[i]);
import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./index-Cn_mbXZo.js";var c=Object.defineProperty,l=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)c(n,r,{get:e[r],enumerable:!0});return t&1||c(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},u=`homestead`,d=`reservoir-trail`,f={[u]:{exit:d,gate:[78,1.634]},[d]:{exit:u,gate:[0,32]}},p=[{id:`yard`,region:u,free:!0,stories:[`mango`,`cat`]},{id:`footpath`,region:d,free:!0,stories:[`lookout`]}],m=[];function h(e=p,t=m,n=new Set){let r=e=>e.free||t.some(t=>n.has(t.id)&&t.chapters.includes(e.id));return{story:t=>e.some(e=>e.stories.includes(t)&&r(e)),passage:(t,n)=>f[t]?.exit===n&&(n===`homestead`||e.some(e=>e.region===n&&r(e)))}}function g(e){let t=new Set([u]);if(Array.isArray(e))for(let n of e)typeof n==`string`&&Object.hasOwn(f,n)&&t.add(n);return[...t]}function _(e,t,n){let r=e(`miniMap`),a=e(`mapArt`),o=!1;function s(e){o=e,r.setAttribute(`aria-expanded`,String(e)),r.setAttribute(`aria-label`,i(e?`shrinkMap`:`expandMap`))}return s(!1),r.addEventListener(`click`,()=>s(!o),{signal:t}),t.addEventListener(`abort`,()=>s(!1),{once:!0}),a.innerHTML=`<rect x="-100" y="-100" width="200" height="200" fill="#426b4e"/><rect x="-18" y="-32" width="36" height="64" rx="3" fill="#9eae5b"/><polyline points="`+Array.from({length:65},(e,t)=>n(t-32)+`,`+(t-32)).join(` `)+`" stroke="#f7c583" stroke-width="4" fill="none"/><path d="M-4 -31L-1 -35L1 -33L3 -36L6 -31Z" fill="#fce8ad"/><path d="M-3 32L0 29L3 32V35H-3Z" fill="#fff1b5" stroke="#753d2c"/><text y="40" font-size="3.5" fill="#fff3c8" text-anchor="middle">`+i(`yardName`)+`</text>`,(t,n,r)=>{let i=o?1.88:5,s=`translate(`+t.x+` `+t.z+`)`,c=`scale(`+i+`)`+(o?``:`translate(`+-t.x+` `+-t.z+`)`);a.setAttribute(`transform`,c),e(`mapCone`).setAttribute(`transform`,c),e(`mapView`).setAttribute(`transform`,s+` rotate(`+n*180/Math.PI+`) scale(.35)`),e(`mapPlayer`).setAttribute(`transform`,(o?`translate(`+t.x*i+` `+t.z*i+`)`:``)+` rotate(`+-r*180/Math.PI+`)`)}}function v({demo:e,blocked:t,combat:n,carrying:r,acting:i}){return!e&&!t&&!n&&!r&&!i}function y(e=h()){let t=new Map,n=new Set([u]),r=u,i=!1,a={};function o(e){if(r===`homestead`){let{items:n,bag:r,score:i,sketches:o,recorded:s,catQuest:c,bites:l,...d}=e;a={items:n,bag:r,score:i,sketches:o,recorded:s,catQuest:c,bites:l},t.set(u,d)}else t.set(r,e)}function s(e){return{...t.get(e),...a}}function c(){return!i&&e.passage(r,f[r].exit)}return{cross:async function(e,t,a){let l=r,u=f[l].exit;if(!c())return!1;i=!0;let d=!1;try{o(e());let i=await t(u);return d=!0,await a(u,s(u),i),r=u,n.add(u),!0}catch(e){return console.warn(`Travessia interrompida`,e),d&&await a(l,s(l),await t(l)),!1}finally{i=!1}},available:c,discovered:n,get current(){return r},get busy(){return i},get seed(){return t.get(u)?.seed}}}var b=`attached`,x=1e3,S=1001,C=1002,w=1003,T=1004,E=1005,D=1006,O=1007,k=1008,A=1009,j=1010,M=1011,N=1012,P=1013,ee=1014,te=1015,F=1016,ne=1017,re=1018,ie=1020,ae=35902,oe=35899,se=1021,I=1022,ce=1023,le=1026,ue=1027,de=1028,fe=1029,pe=1030,me=1031,he=1033,ge=33776,_e=33777,ve=33778,ye=33779,be=35840,xe=35841,Se=35842,Ce=35843,we=36196,Te=37492,Ee=37496,et=37488,tt=37489,nt=37490,rt=37491,it=37808,at=37809,L=37810,ot=37811,st=37812,ct=37813,R=37814,lt=37815,ut=37816,dt=37817,ft=37818,pt=37819,mt=37820,ht=37821,gt=36492,_t=36494,vt=36495,yt=36283,bt=36284,xt=36285,St=36286,Ct=2300,wt=2301,Tt=2302,Et=2303,en=2400,tn=2401,nn=2402,rn=3200,an=`srgb`,on=`srgb-linear`,sn=`linear`,cn=`srgb`,ln=7680,un=35044,dn=35048,fn=2e3;function pn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function mn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function hn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function gn(){let e=hn(`canvas`);return e.style.display=`block`,e}var _n={};function vn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function yn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=yn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function bn(...e){let t=e.join(` `);t in _n||(_n[t]=!0,z(...e))}function xn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Sn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tn=1234567,En=Math.PI/180,er=180/Math.PI;function tr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+`-`+wn[t&255]+wn[t>>8&255]+`-`+wn[t>>16&15|64]+wn[t>>24&255]+`-`+wn[n&63|128]+wn[n>>8&255]+`-`+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function nr(e,t){return(e%t+t)%t}function rr(e,t,n){return(1-n)*e+n*t}function ir(e){return 2**Math.floor(Math.log2(e))}function ar(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function or(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ar(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function sr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ar(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H={DEG2RAD:En,RAD2DEG:er,generateUUID:tr,clamp:V,euclideanModulo:nr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:rr,damp:function(e,t,n,r){return rr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(nr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tn=e);let t=Tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*En},radToDeg:function(e){return e*er},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ir,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:sr,denormalize:or},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ur.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ur.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lr.copy(this).projectOnVector(e),this.sub(lr)}reflect(e){return this.sub(lr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lr=new W,ur=new cr,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return bn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dr.makeScale(e,t)),this}rotate(e){return bn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dr.makeRotation(-e)),this}translate(e,t){return bn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dr=new G,fr=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pr=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mr=function(){let e={enabled:!0,workingColorSpace:on,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hr(e.r),e.g=hr(e.g),e.b=hr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=K(e.r),e.g=K(e.g),e.b=K(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?sn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[on]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:fr,fromXYZ:pr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),e}();function hr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function K(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gr,_r=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=hn(`canvas`)),gr.width=e.width,gr.height=e.height;let t=gr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=hn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hr(t[e]/255)*255):t[e]=hr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vr=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(br(r[t].image)):e.push(br(r[t]))}else e=br(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function br(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_r.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var xr=0,Sr=new W,Cr=class e extends Cn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=S,i=S,a=D,o=k,s=ce,c=A,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=tr(),this.name=``,this.source=new yr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sr).x}get height(){return this.source.getSize(Sr).y}get depth(){return this.source.getSize(Sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case x:e.x-=Math.floor(e.x);break;case S:e.x=e.x<0?0:1;break;case C:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case x:e.y-=Math.floor(e.y);break;case S:e.y=e.y<0?0:1;break;case C:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cr.DEFAULT_IMAGE=null,Cr.DEFAULT_MAPPING=300,Cr.DEFAULT_ANISOTROPY=1;var wr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wr(0,0,e,t),this.scissorTest=!1,this.viewport=new wr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:D,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Er=class extends Tr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ei=class extends Cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=w,this.minFilter=w,this.wrapR=S,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ti=class extends Cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=w,this.minFilter=w,this.wrapR=S,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ni.setFromMatrixColumn(e,0).length(),i=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y,e,ri)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ii.crossVectors(n,ai),ii.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ii.crossVectors(n,ai)),ii.normalize(),X.crossVectors(ai,ii),r[0]=ii.x,r[4]=X.x,r[8]=ai.x,r[1]=ii.y,r[5]=X.y,r[9]=ai.y,r[2]=ii.z,r[6]=X.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ni.set(r[0],r[1],r[2]).length(),o=ni.set(r[4],r[5],r[6]).length(),s=ni.set(r[8],r[9],r[10]).length();i<0&&(a=-a),J.copy(this);let c=1/a,l=1/o,u=1/s;return J.elements[0]*=c,J.elements[1]*=c,J.elements[2]*=c,J.elements[4]*=l,J.elements[5]*=l,J.elements[6]*=l,J.elements[8]*=u,J.elements[9]*=u,J.elements[10]*=u,t.setFromRotationMatrix(J),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ni=new W,J=new q,Y=new W(0,0,0),ri=new W(1,1,1),ii=new W,X=new W,ai=new W,oi=new q,si=new cr,ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return si.setFromEuler(this),this.setFromQuaternion(si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER=`XYZ`;var li=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ui=0,di=new W,fi=new cr,pi=new q,mi=new W,hi=new W,gi=new W,_i=new cr,vi=new W(1,0,0),yi=new W(0,1,0),bi=new W(0,0,1),xi={type:`added`},Si={type:`removed`},Ci={type:`childadded`,child:null},wi={type:`childremoved`,child:null},Ti=!0,Ei=!0,ea=class e extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=tr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ci,r=new cr,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=Ti,this.matrixWorldAutoUpdate=Ei,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vi,e)}rotateY(e){return this.rotateOnAxis(yi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return di.copy(e).applyQuaternion(this.quaternion),this.position.add(di.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vi,e)}translateY(e){return this.translateOnAxis(yi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hi,mi,this.up):pi.lookAt(mi,hi,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(pi),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,e,gi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,_i,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei=e}};ea.DEFAULT_UP=new W(0,1,0);var ta=class extends ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},na={type:`move`},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(na)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aa={h:0,s:0,l:0},oa={h:0,s:0,l:0};function sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mr.workingColorSpace){return this.r=e,this.g=t,this.b=n,mr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mr.workingColorSpace){if(e=nr(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sa(i,r,e+1/3),this.g=sa(i,r,e),this.b=sa(i,r,e-1/3)}return mr.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=ia[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=K(e.r),this.g=K(e.g),this.b=K(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return mr.workingToColorSpace(ca.copy(this),e),Math.round(V(ca.r*255,0,255))*65536+Math.round(V(ca.g*255,0,255))*256+Math.round(V(ca.b*255,0,255))}getHexString(e=an){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mr.workingColorSpace){mr.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mr.workingColorSpace){return mr.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=an){mr.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(oa),aa.s===0&&(aa.h=oa.h),oa.s===0&&(oa.h=aa.h);let n=rr(aa.h,oa.h,t),r=rr(aa.s,oa.s,t),i=rr(aa.l,oa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new Z;Z.NAMES=ia;var la=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Z(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ua=class extends ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},da=new W,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new wr,Sa=new wr,Ca=new wr,wa=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),da.subVectors(e,t),r.cross(da);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){da.subVectors(r,t),fa.subVectors(n,t),pa.subVectors(e,t);let a=da.dot(da),o=da.dot(fa),s=da.dot(pa),c=fa.dot(fa),l=fa.dot(pa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ma)!==null&&ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ma)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ma.x),s.addScaledVector(a,ma.y),s.addScaledVector(o,ma.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xa.setScalar(0),Sa.setScalar(0),Ca.setScalar(0),xa.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xa,i.x),a.addScaledVector(Sa,i.y),a.addScaledVector(Ca,i.z),a}static isFrontFacing(e,t,n,r){return da.subVectors(n,t),fa.subVectors(e,t),da.cross(fa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return da.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),da.cross(fa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ha.subVectors(r,n),ga.subVectors(i,n),va.subVectors(e,n);let s=ha.dot(va),c=ga.dot(va);if(s<=0&&c<=0)return t.copy(n);ya.subVectors(e,r);let l=ha.dot(ya),u=ga.dot(ya);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ha,a);ba.subVectors(e,i);let f=ha.dot(ba),p=ga.dot(ba);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ga,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _a.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_a,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ha,a).addScaledVector(ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ta=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(eo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(eo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,eo):eo.fromBufferAttribute(r,t),eo.applyMatrix4(e.matrixWorld),this.expandByPoint(eo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,eo),eo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(co),lo.subVectors(this.max,co),no.subVectors(e.a,co),ro.subVectors(e.b,co),io.subVectors(e.c,co),!mo(po,no,ro,io,lo)))return!1;ao.subVectors(ro,no),oo.subVectors(io,ro),so.subVectors(no,io);let t=[0,-ao.z,ao.y,0,-oo.z,oo.y,0,-so.z,so.y,ao.z,0,-ao.x,oo.z,0,-oo.x,so.z,0,-so.x,-ao.y,ao.x,0,-oo.y,oo.x,0,-so.y,so.x,0];return mo(t,no,ro,io,lo)?(uo.crossVectors(ao,oo),t=[uo.x,uo.y,uo.z],mo(t,no,ro,io,lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(eo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ea=[new W,new W,new W,new W,new W,new W,new W,new W],eo=new W,to=new Ta,no=new W,ro=new W,io=new W,ao=new W,oo=new W,so=new W,co=new W,lo=new W,uo=new W,fo=new W,po=[1,0,0,0,1,0,0,0,1];function mo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fo.fromArray(e,a);let o=i.x*Math.abs(fo.x)+i.y*Math.abs(fo.y)+i.z*Math.abs(fo.z),s=t.dot(fo),c=n.dot(fo),l=r.dot(fo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ho=new W,go=new U,_o=0,vo=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_o++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=un,this.updateRanges=[],this.gpuType=te,this.version=0,this._normalizationScale=e===void 0?void 0:ar(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix4(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyNormalMatrix(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.transformDirection(e),this.setXYZ(t,ho.x,ho.y,ho.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?or(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?sr(e,this.array):Math.round(e*t)}},yo=class extends vo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bo=class extends vo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xo=class extends vo{constructor(e,t,n){super(new Float32Array(e),t,n)}},So=new Ta,Co=new W,wo=new W,To=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?So.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Co,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(wo)),this.expandByPoint(Co.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Eo=0,es=new q,ts=new ea,ns=new W,rs=new Ta,is=new Ta,as=new W,os=new W,ss=new W,cs=class e extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=tr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(pn(e)?bo:yo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return es.makeRotationFromQuaternion(e),this.applyMatrix4(es),this}rotateX(e){return es.makeRotationX(e),this.applyMatrix4(es),this}rotateY(e){return es.makeRotationY(e),this.applyMatrix4(es),this}rotateZ(e){return es.makeRotationZ(e),this.applyMatrix4(es),this}translate(e,t,n){return es.makeTranslation(e,t,n),this.applyMatrix4(es),this}scale(e,t,n){return es.makeScale(e,t,n),this.applyMatrix4(es),this}lookAt(e){return ts.lookAt(e),ts.updateMatrix(),this.applyMatrix4(ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rs.setFromBufferAttribute(n),this.morphTargetsRelative?(os.addVectors(this.boundingBox.min,rs.min),ss.addVectors(this.boundingBox.max,rs.max),this.boundingBox.expandByPoint(os),this.boundingBox.expandByPoint(ss)):(this.boundingBox.expandByPoint(rs.min),this.boundingBox.expandByPoint(rs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(rs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];is.setFromBufferAttribute(n),this.morphTargetsRelative?(os.addVectors(rs.min,is.min),ss.addVectors(rs.max,is.max),rs.expandByPoint(os),rs.expandByPoint(ss)):(rs.expandByPoint(is.min),rs.expandByPoint(is.max))}rs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)as.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(as));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)as.fromBufferAttribute(a,t),o&&(ns.fromBufferAttribute(e,t),as.add(ns)),r=Math.max(r,n.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)as.fromBufferAttribute(e,t),as.normalize(),e.setXYZ(t,as.x,as.y,as.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ls=new W,us=new W,ds=new G,fs=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ls.subVectors(n,t).cross(us.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ls),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ds.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ps=0,ms=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ps++}),this.uuid=tr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ln,this.stencilZFail=ln,this.stencilZPass=ln,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hs=new W,gs=new W,Q=new W,_s=new W,vs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),Q.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Q),o=_s.dot(this.direction),s=-_s.dot(Q),c=_s.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(Q,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,I=F*oe-ne*ae,ce=re*ne-ie*F;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=te*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bs=new q,xs=new vs,Ss=new To,Cs=new W,ws=new W,Ts=new W,Es=new W,ec=new W,tc=new W,nc=new W,rc=new U,ic=new U,ac=new U,oc=new wr,sc=new wr,cc=new W,lc=new W,uc=class extends ea{constructor(e=new cs,t=new ys){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(oc.fromBufferAttribute(a[e],t),o?sc.addScaledVector(oc,r):sc.addScaledVector(oc.sub(n),r))}n.add(sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),xs.copy(e.ray).recast(e.near),Ss.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ss,Cs)===null||xs.origin.distanceToSquared(Cs)>(e.far-e.near)**2)||(bs.copy(i).invert(),xs.copy(e.ray).applyMatrix4(bs),(n.boundingBox===null||xs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lc.copy(s),lc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lc);return c<n.near||c>n.far?null:{distance:c,point:lc.clone(),object:e}}function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ws),e.getVertexAttribute(`position`,c,Ts),e.getVertexAttribute(`position`,l,Es);let u=dc(e,t,n,r,ws,Ts,Es,cc);if(u){let t=new W;wa.getBarycoord(cc,ws,Ts,Es,t),i&&(e.getVertexAttribute(`uv`,s,rc),e.getVertexAttribute(`uv`,c,ic),e.getVertexAttribute(`uv`,l,ac),u.uv=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rc),e.getVertexAttribute(`uv1`,c,ic),e.getVertexAttribute(`uv1`,l,ac),u.uv1=new U().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),o&&(e.getVertexAttribute(`normal`,s,ec),e.getVertexAttribute(`normal`,c,tc),e.getVertexAttribute(`normal`,l,nc),u.normal=new W().addScaledVector(ec,t.x).addScaledVector(tc,t.y).addScaledVector(nc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};wa.getNormal(ws,Ts,Es,n.normal),u.face=n,u.barycoord=t}return u}var pc=new wr,mc=new wr,hc=new wr,gc=new wr,_c=new wr,vc=new W,yc=new To,bc=new q,xc=new vs,Sc=class extends uc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=b,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ta),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new To),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(r),e.ray.intersectsSphere(yc)!==!1&&(bc.copy(r).invert(),xc.copy(e.ray).applyMatrix4(bc),this.boundingBox===null||xc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,xc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(_c.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_c),n.x=_c.x,n.y=_c.y,n.z=_c.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;mc.fromBufferAttribute(r.attributes.skinIndex,e),hc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(pc.copy(t),t.set(0,0,0,0)):(pc.set(t.x,t.y,t.z,1),t.set(0,0,0)),pc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=hc.getComponent(e);if(r!==0){let i=mc.getComponent(e);gc.copy(pc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(gc,r)}}return t.isVector4&&(t.w=pc.w),t.applyMatrix4(this.bindMatrixInverse)}},Cc=class extends ea{constructor(){super(),this.isBone=!0,this.type=`Bone`}},wc=class extends Cr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=w,l=w,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tc=new q,Ec=new q,el=class e{constructor(e=[],t=[]){this.uuid=tr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ec;Tc.multiplyMatrices(i,t[r]),Tc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wc(t,e,e,ce,te);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new Cc),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},tl=class extends vo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nl=new q,rl=new q,il=[],al=new Ta,ol=new q,sl=new uc,cl=new To,ll=class extends uc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ol)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),al.copy(e.boundingBox).applyMatrix4(nl),this.boundingBox.union(al)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nl),cl.copy(e.boundingSphere).applyMatrix4(nl),this.boundingSphere.union(cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),e.ray.intersectsSphere(cl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nl),rl.multiplyMatrices(n,nl),sl.matrixWorld=rl,sl.raycast(e,il);for(let e=0,n=il.length;e<n;e++){let n=il[e];n.instanceId=i,n.object=this,t.push(n)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(r*this.count),r,this.count,de,te));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ul=new To,dl=new U(.5,.5),fl=new W,pl=class{constructor(e=new fs,t=new fs,n=new fs,r=new fs,i=new fs,a=new fs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ul.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ul.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ul)}intersectsSprite(e){return ul.center.set(0,0,0),ul.radius=.7071067811865476+dl.distanceTo(e.center),ul.applyMatrix4(e.matrixWorld),this.intersectsSphere(ul)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ml=new q,hl=class e{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ml.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pl),n[e].setFromProjectionMatrix(ml,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gl=class extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_l=new W,vl=new W,yl=new q,bl=new vs,xl=new To,Sl=new W,Cl=new W,wl=class extends ea{constructor(e=new cs,t=new gl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_l.fromBufferAttribute(t,e-1),vl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_l.distanceTo(vl);e.setAttribute(`lineDistance`,new xo(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),xl.radius+=i,e.ray.intersectsSphere(xl)===!1)return;yl.copy(r).invert(),bl.copy(e.ray).applyMatrix4(yl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Tl(this,e,bl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Tl(this,e,bl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Tl(this,e,bl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Tl(this,e,bl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_l.fromBufferAttribute(s,i),vl.fromBufferAttribute(s,a),n.distanceSqToSegment(_l,vl,Sl,Cl)>r)return;Sl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sl);if(!(c<t.near||c>t.far))return{distance:c,point:Cl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var El=class extends Cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eu=class extends Cr{constructor(e,t,n=ee,r,i,a,o=w,s=w,c,l=le,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tu=class extends eu{constructor(e,t=ee,n=301,r,i,a=w,o=w,s,c=le){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nu=class extends Cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ru=class e extends cs{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xo(c,3)),this.setAttribute(`normal`,new xo(l,3)),this.setAttribute(`uv`,new xo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},iu=class e extends cs{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xo(u,3)),this.setAttribute(`normal`,new xo(d,3)),this.setAttribute(`uv`,new xo(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},au=class e extends cs{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new xo(i,3)),this.setAttribute(`normal`,new xo(i.slice(),3)),this.setAttribute(`uv`,new xo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ou=class e extends au{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},su=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cu=class extends su{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lu=class extends cu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function uu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var du=new W,fu=new W,pu=new uu,mu=new uu,hu=new uu,gu=class extends su{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(fu.subVectors(r[0],r[1]).add(r[0]),c=fu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(du.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=du),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),pu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),mu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),hu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(pu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),mu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),hu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(pu.calc(s),mu.calc(s),hu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _u(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function vu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function yu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var bu=class extends su{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(yu(e,r.x,i.x,a.x,o.x),yu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xu=class extends su{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(yu(e,r.x,i.x,a.x,o.x),yu(e,r.y,i.y,a.y,o.y),yu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends su{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cu=class extends su{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends su{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(vu(e,r.x,i.x,a.x),vu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends su{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(vu(e,r.x,i.x,a.x),vu(e,r.y,i.y,a.y),vu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends su{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(_u(o,s.x,c.x,l.x,u.x),_u(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:gu,CubicBezierCurve:bu,CubicBezierCurve3:xu,EllipseCurve:cu,LineCurve:Su,LineCurve3:Cu,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Tu,SplineCurve:Eu}),td=class extends su{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ed[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ed[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},nd=class extends td{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Su(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new wu(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new bu(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Eu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new cu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rd=class extends nd{constructor(e){super(e),this.uuid=tr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new nd().fromJSON(n))}return this}};function id(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ad(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=fd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return sd(a,o,n,s,c,l,0),o}function ad(e,t,n,r,i){let a;if(i===uf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sf(i/r|0,e[i],e[i+1],a);return a&&Td(a,a.next)&&(cf(a),a=a.next),a}function od(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Td(n,n.next)||wd(n.prev,n,n.next)===0)){if(cf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function sd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&_d(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ld(e,r,i,a):cd(e))t.push(c.i,e.i,l.i),cf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=ud(od(e),t),sd(e,t,n,r,i,a,2)):o===2&&dd(e,t,n,r,i,a):sd(od(e),t,n,r,i,a,1);break}}}function cd(e){let t=e.prev,n=e,r=e.next;if(wd(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Sd(i,s,a,c,o,l,m.x,m.y)&&wd(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ld(e,t,n,r){let i=e.prev,a=e,o=e.next;if(wd(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=yd(p,m,t,n,r),v=yd(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Sd(s,u,c,d,l,f,y.x,y.y)&&wd(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Sd(s,u,c,d,l,f,b.x,b.y)&&wd(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Sd(s,u,c,d,l,f,y.x,y.y)&&wd(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Sd(s,u,c,d,l,f,b.x,b.y)&&wd(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ud(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Td(r,i)&&Ed(r,n,n.next,i)&&rf(r,i)&&rf(i,r)&&(t.push(r.i,n.i,i.i),cf(n),cf(n.next),n=e=i),n=n.next}while(n!==e);return od(n)}function dd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cd(o,e)){let s=of(o,e);o=od(o,o.next),s=od(s,s.next),sd(o,t,n,r,i,a,0),sd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ad(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bd(o))}i.sort(pd);for(let e=0;e<i.length;e++)n=md(i[e],n);return n}function pd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function md(e,t){let n=hd(e,t);if(!n)return t;let r=of(n,e);return od(r,r.next),od(n,n.next)}function hd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Td(e,n))return n;do{if(Td(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);rf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&gd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function gd(e,t){return wd(e.prev,e,t.prev)<0&&wd(t.next,e,e.next)<0}function _d(e,t,n,r){let i=e;do i.z===0&&(i.z=yd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,vd(i)}function vd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function yd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Sd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xd(e,t,n,r,i,a,o,s)}function Cd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!nf(e,t)&&(rf(e,t)&&rf(t,e)&&af(e,t)&&(wd(e.prev,e,t.prev)||wd(e,t.prev,t))||Td(e,t)&&wd(e.prev,e,e.next)>0&&wd(t.prev,t,t.next)>0)}function wd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Td(e,t){return e.x===t.x&&e.y===t.y}function Ed(e,t,n,r){let i=tf(wd(e,t,n)),a=tf(wd(e,t,r)),o=tf(wd(n,r,e)),s=tf(wd(n,r,t));return!!(i!==a&&o!==s||i===0&&ef(e,n,t)||a===0&&ef(e,r,t)||o===0&&ef(n,e,r)||s===0&&ef(n,t,r))}function ef(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function tf(e){return e>0?1:e<0?-1:0}function nf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ed(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function rf(e,t){return wd(e.prev,e,e.next)<0?wd(e,t,e.next)>=0&&wd(e,e.prev,t)>=0:wd(e,t,e.prev)<0||wd(e,e.next,t)<0}function af(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function of(e,t){let n=lf(e.i,e.x,e.y),r=lf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sf(e,t,n,r){let i=lf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var df=class{static triangulate(e,t,n=2){return id(e,t,n)}},ff=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];pf(e),mf(n,e);let a=e.length;t.forEach(pf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,mf(n,t[e]);let o=df.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function pf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function mf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hf=class e extends cs{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new xo(a,3)),this.setAttribute(`uv`,new xo(o,2)),this.setAttribute(`normal`,new xo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gf=class e extends cs{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xo(p,3)),this.setAttribute(`normal`,new xo(m,3)),this.setAttribute(`uv`,new xo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_f=class e extends cs{constructor(e=new rd([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new xo(r,3)),this.setAttribute(`normal`,new xo(i,3)),this.setAttribute(`uv`,new xo(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ff.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ff.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ff.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return vf(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function vf(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var yf=class e extends cs{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xo(p,3)),this.setAttribute(`normal`,new xo(m,3)),this.setAttribute(`uv`,new xo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bf=class e extends cs{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xo(c,3)),this.setAttribute(`normal`,new xo(l,3)),this.setAttribute(`uv`,new xo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},xf=class e extends cs{constructor(e=new Tu(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new xo(u,3)),this.setAttribute(`normal`,new xo(d,3)),this.setAttribute(`uv`,new xo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ed[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wf(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cf(e){let t={};for(let n=0;n<e.length;n++){let r=Sf(e[n]);for(let e in r)t[e]=r[e]}return t}function wf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ef(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mr.workingColorSpace}var ep={clone:Sf,merge:Cf},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rp=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sf(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ip=class extends rp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ap=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},op=class extends ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sp=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=rn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cp=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function up(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fp=class extends dp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:en,endingEnd:en}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tn:i=e,o=2*t-n;break;case nn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tn:a=e,s=2*n-t;break;case nn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hp=class extends dp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=vp(n,t,g,y,r);i[p]=gp(x,o,_,b,m)}return i}};function gp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _p(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function vp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_p(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var yp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lp(t,this.TimeBufferType),this.values=lp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lp(e.times,Array),values:lp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),up(e.settings)&&(n.settings={inTangents:lp(e.settings.inTangents,Array),outTangents:lp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ct:t=this.InterpolantFactoryMethodDiscrete;break;case wt:t=this.InterpolantFactoryMethodLinear;break;case Tt:t=this.InterpolantFactoryMethodSmooth;break;case Et:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return wt;case this.InterpolantFactoryMethodSmooth:return Tt;case this.InterpolantFactoryMethodBezier:return Et}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;up(this.settings)&&(bp(this.settings.inTangents,e),bp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;up(this.settings)&&(xp(this.settings.inTangents,e),xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&mn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,up(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function xp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}yp.prototype.ValueTypeName=``,yp.prototype.TimeBufferType=Float32Array,yp.prototype.ValueBufferType=Float32Array,yp.prototype.DefaultInterpolation=wt;var Sp=class extends yp{constructor(e,t,n){super(e,t,n)}};Sp.prototype.ValueTypeName=`bool`,Sp.prototype.ValueBufferType=Array,Sp.prototype.DefaultInterpolation=Ct,Sp.prototype.InterpolantFactoryMethodLinear=void 0,Sp.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};Cp.prototype.ValueTypeName=`color`;var wp=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};wp.prototype.ValueTypeName=`number`;var Tp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ep=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}};Ep.prototype.ValueTypeName=`quaternion`,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends yp{constructor(e,t,n){super(e,t,n)}};em.prototype.ValueTypeName=`string`,em.prototype.ValueBufferType=Array,em.prototype.DefaultInterpolation=Ct,em.prototype.InterpolantFactoryMethodLinear=void 0,em.prototype.InterpolantFactoryMethodSmooth=void 0;var tm=class extends yp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`vector`;var nm=class extends ea{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rm=class extends nm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},im=new q,am=new W,om=new W,sm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=A,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new wr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){im.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(im,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(im)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cm=new W,lm=new cr,um=new W,dm=class extends ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cm,lm,um),um.x===1&&um.y===1&&um.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cm,lm,um.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fm=new W,pm=new U,mm=new U,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(En*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(En*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(En*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=class extends sm{constructor(){super(new hm(90,1,.5,500)),this.isPointLightShadow=!0}},_m=class extends nm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vm=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ym=class extends sm{constructor(){super(new vm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bm=class extends nm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.shadow=new ym}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xm=-90,Sm=1,Cm=class extends ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(xm,Sm,e,t);r.layers=this.layers,this.add(r);let i=new hm(xm,Sm,e,t);i.layers=this.layers,this.add(i);let a=new hm(xm,Sm,e,t);a.layers=this.layers,this.add(a);let o=new hm(xm,Sm,e,t);o.layers=this.layers,this.add(o);let s=new hm(xm,Sm,e,t);s.layers=this.layers,this.add(s);let c=new hm(xm,Sm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wm=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tm=RegExp(`[\\[\\]\\.:\\/]`,`g`),Em=`[^\\[\\]\\.:\\/]`,eh=`((?:WC+[\\/:])*)`.replace(`WC`,Em),th=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Em),nh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Em),rh=RegExp(`^`+eh+`([^\\[\\]:\\/]+)?`+th+nh+`$`),ih=[`material`,`materials`,`bones`,`map`],ah=[`__proto__`,`constructor`,`prototype`],oh=class{constructor(e,t,n){let r=n||sh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Tm,``)}static parseTrackName(e){let t=rh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ih.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ah.includes(r)||ah.includes(n.objectIndex)||ah.includes(i)||ah.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sh.Composite=oh,sh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},sh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},sh.prototype.GetterByBindingType=[sh.prototype._getValue_direct,sh.prototype._getValue_array,sh.prototype._getValue_arrayElement,sh.prototype._getValue_toArray],sh.prototype.SetterByBindingTypeAndVersioning=[[sh.prototype._setValue_direct,sh.prototype._setValue_direct_setNeedsUpdate,sh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_array,sh.prototype._setValue_array_setNeedsUpdate,sh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_arrayElement,sh.prototype._setValue_arrayElement_setNeedsUpdate,sh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sh.prototype._setValue_fromArray,sh.prototype._setValue_fromArray_setNeedsUpdate,sh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ch=new q,lh=class{constructor(e,t,n=0,r=1/0){this.ray=new vs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new li,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return dh(e,this,n,t),n.sort(uh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)dh(e[r],this,n,t);return n.sort(uh),n}};function uh(e,t){return e.distance-t.distance}function dh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)dh(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var fh=new W,ph=new W,mh=new W,hh=new W,gh=new W,_h=new W,vh=new W,yh=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){fh.subVectors(e,this.start),ph.subVectors(this.end,this.start);let n=ph.dot(ph);if(n===0)return 0;let r=ph.dot(fh)/n;return t&&(r=V(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=_h,n=vh){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;mh.subVectors(c,o),hh.subVectors(l,s),gh.subVectors(o,s);let u=mh.dot(mh),d=hh.dot(hh),f=hh.dot(gh);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=V(a,0,1);else{let e=mh.dot(gh);if(d<=r)a=0,i=V(-e/u,0,1);else{let t=mh.dot(hh),n=u*d-t*t;i=n===0?0:V((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=V(-e/u,0,1)):a>1&&(a=1,i=V((t-e)/u,0,1))}}return t.copy(o).addScaledVector(mh,i),n.copy(s).addScaledVector(hh,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function bh(e,t,n,r){let i=xh(r);switch(n){case se:return e*t;case de:case fe:return e*t/i.components*i.byteLength;case pe:case me:return e*t*2/i.components*i.byteLength;case I:return e*t*3/i.components*i.byteLength;case ce:case he:return e*t*4/i.components*i.byteLength;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:case Ce:return Math.max(e,16)*Math.max(t,8)/4;case be:case Se:return Math.max(e,8)*Math.max(t,8)/2;case we:case Te:case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ee:case nt:case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case at:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case L:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case st:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ct:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ft:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ht:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gt:case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xh(e){switch(e){case A:case j:return{byteLength:1,components:1};case N:case M:case F:return{byteLength:2,components:1};case ne:case re:return{byteLength:2,components:4};case ee:case P:case te:return{byteLength:4,components:1};case ae:case oe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Sh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ch(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var wh={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Th=class extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new El(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ru(5,5,5),i=new rp({name:`CubemapFromEquirect`,uniforms:Sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=D),new Cm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Eh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cm(1,10,null),this._boxMesh=new uc(new ru(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eg(e,t,n){return new Th(e,{minFilter:k,generateMipmaps:t,type:F,colorSpace:on,depthBuffer:n})}function tg(e,t,n){return new rp({name:e,uniforms:t,vertexShader:wh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ng(e){return tg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function rg(e){return tg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,ag=256,og=512,sg=class{constructor(e){this._cubeMapGenerator=new Eh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ir(6/i),16),ig),o=Math.min(2*a,ag),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eg(a,!1,!1),n.texture.minFilter=D);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ir(n),ag),og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function cg(){return tg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},lg={basic:{uniforms:Cf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:wh.meshbasic_vert,fragmentShader:wh.meshbasic_frag},lambert:{uniforms:Cf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:wh.meshlambert_vert,fragmentShader:wh.meshlambert_frag},phong:{uniforms:Cf([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wh.meshphong_vert,fragmentShader:wh.meshphong_frag},standard:{uniforms:Cf([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wh.meshphysical_vert,fragmentShader:wh.meshphysical_frag},toon:{uniforms:Cf([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Z(0)}}]),vertexShader:wh.meshtoon_vert,fragmentShader:wh.meshtoon_frag},matcap:{uniforms:Cf([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:wh.meshmatcap_vert,fragmentShader:wh.meshmatcap_frag},points:{uniforms:Cf([$.points,$.fog]),vertexShader:wh.points_vert,fragmentShader:wh.points_frag},dashed:{uniforms:Cf([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wh.linedashed_vert,fragmentShader:wh.linedashed_frag},depth:{uniforms:Cf([$.common,$.displacementmap]),vertexShader:wh.depth_vert,fragmentShader:wh.depth_frag},normal:{uniforms:Cf([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:wh.meshnormal_vert,fragmentShader:wh.meshnormal_frag},sprite:{uniforms:Cf([$.sprite,$.fog]),vertexShader:wh.sprite_vert,fragmentShader:wh.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wh.background_vert,fragmentShader:wh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:wh.backgroundCube_vert,fragmentShader:wh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wh.cube_vert,fragmentShader:wh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wh.equirect_vert,fragmentShader:wh.equirect_frag},distance:{uniforms:Cf([$.common,$.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wh.distance_vert,fragmentShader:wh.distance_frag},shadow:{uniforms:Cf([$.lights,$.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:wh.shadow_vert,fragmentShader:wh.shadow_frag}};lg.physical={uniforms:Cf([lg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:wh.meshphysical_vert,fragmentShader:wh.meshphysical_frag};var ug={r:0,b:0,g:0},dg=new q,fg=new G;fg.set(-1,0,0,0,1,0,0,0,1);function pg(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new sg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(ug,Ef(e)),n.buffers.color.setClear(ug.r,ug.g,ug.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uc(new ru(1,1,1),new rp({name:`BackgroundCubeMaterial`,uniforms:Sf(lg.backgroundCube.uniforms),vertexShader:lg.backgroundCube.vertexShader,fragmentShader:lg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fg),l.material.toneMapped=mr.getTransfer(i.colorSpace)!==cn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uc(new gf(2,2),new rp({name:`BackgroundMaterial`,uniforms:Sf(lg.background.uniforms),vertexShader:lg.background.vertexShader,fragmentShader:lg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mr.getTransfer(i.colorSpace)!==cn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function mg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function hg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _g(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fs,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vg=256,yg=3,bg=20,xg=256,Sg=16,Cg=3,wg=new W,Tg=new Z,Eg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Tg));let h=new Cm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vg,ir(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eg(e,!1,!1),n=Math.log2(e)-yg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Sg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Cg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(xg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function e_(){return tg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xg}u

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
	`)}function t_(){return tg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sg}},`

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
	`)}function n_(){return tg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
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
	`)}function r_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Th(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Eg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new Eg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function i_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&bn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function a_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bo:yo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function o_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function s_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function c_(e,t,n){let r=new WeakMap,i=new wr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ei(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function l_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var u_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function d_(e,t,n,r,i,a){let o=new Er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cs;u.setAttribute(`position`,new xo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xo([0,2,0,0,2,0],2));let d=new ip({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new uc(u,d),p=new vm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Er(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}),c=new Er(t,n,{type:F,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new eu(t,n),a===!0&&(l.format=ue,l.type=ie)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=u_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var f_=new Cr,p_=new eu(1,1),m_=new tu(1),h_=new ei,g_=new ti,__=new El,v_=[],y_=[],b_=new Float32Array(16),x_=new Float32Array(9),S_=new Float32Array(4);function C_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=v_[i];if(a===void 0&&(a=new Float32Array(i),v_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function w_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function T_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function E_(e,t){let n=y_[t];n===void 0&&(n=new Int32Array(t),y_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function e1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w_(n,t))return;e.uniform2fv(this.addr,t),T_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(w_(n,t))return;e.uniform3fv(this.addr,t),T_(n,t)}}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w_(n,t))return;e.uniform4fv(this.addr,t),T_(n,t)}}function i1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),T_(n,t)}else{if(w_(n,r))return;S_.set(r),e.uniformMatrix2fv(this.addr,!1,S_),T_(n,r)}}function a1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),T_(n,t)}else{if(w_(n,r))return;x_.set(r),e.uniformMatrix3fv(this.addr,!1,x_),T_(n,r)}}function o1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(w_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),T_(n,t)}else{if(w_(n,r))return;b_.set(r),e.uniformMatrix4fv(this.addr,!1,b_),T_(n,r)}}function s1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w_(n,t))return;e.uniform2iv(this.addr,t),T_(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w_(n,t))return;e.uniform3iv(this.addr,t),T_(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w_(n,t))return;e.uniform4iv(this.addr,t),T_(n,t)}}function d1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function f1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(w_(n,t))return;e.uniform2uiv(this.addr,t),T_(n,t)}}function p1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(w_(n,t))return;e.uniform3uiv(this.addr,t),T_(n,t)}}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(w_(n,t))return;e.uniform4uiv(this.addr,t),T_(n,t)}}function h1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function g1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?h1(p_):f_,n.setTexture2D(t||a,i)}function _1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||g_,i)}function v1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?h1(m_):__,n.setTextureCube(t||a,i)}function y1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||h_,i)}function b1(e){switch(e){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return r1;case 35674:return i1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return s1;case 35667:case 35671:return c1;case 35668:case 35672:return l1;case 35669:case 35673:return u1;case 5125:return d1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}function x1(e,t){e.uniform1fv(this.addr,t)}function S1(e,t){let n=C_(t,this.size,2);e.uniform2fv(this.addr,n)}function C1(e,t){let n=C_(t,this.size,3);e.uniform3fv(this.addr,n)}function w1(e,t){let n=C_(t,this.size,4);e.uniform4fv(this.addr,n)}function T1(e,t){let n=C_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function E1(e,t){let n=C_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e0(e,t){let n=C_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t0(e,t){e.uniform1iv(this.addr,t)}function n0(e,t){e.uniform2iv(this.addr,t)}function r0(e,t){e.uniform3iv(this.addr,t)}function i0(e,t){e.uniform4iv(this.addr,t)}function a0(e,t){e.uniform1uiv(this.addr,t)}function o0(e,t){e.uniform2uiv(this.addr,t)}function s0(e,t){e.uniform3uiv(this.addr,t)}function c0(e,t){e.uniform4uiv(this.addr,t)}function l0(e,t,n){let r=this.cache,i=t.length,a=E_(n,i),o;w_(r,a)||(e.uniform1iv(this.addr,a),T_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?h1(p_):f_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u0(e,t,n){let r=this.cache,i=t.length,a=E_(n,i);w_(r,a)||(e.uniform1iv(this.addr,a),T_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||g_,a[e])}function d0(e,t,n){let r=this.cache,i=t.length,a=E_(n,i),o;w_(r,a)||(e.uniform1iv(this.addr,a),T_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?h1(m_):__;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f0(e,t,n){let r=this.cache,i=t.length,a=E_(n,i);w_(r,a)||(e.uniform1iv(this.addr,a),T_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||h_,a[e])}function p0(e){switch(e){case 5126:return x1;case 35664:return S1;case 35665:return C1;case 35666:return w1;case 35674:return T1;case 35675:return E1;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return r0;case 35669:case 35673:return i0;case 5125:return a0;case 36294:return o0;case 36295:return s0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}var m0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}},h0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p0(t.type)}},g0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_0=/(\w+)(\])?(\[|\.)?/g;function v0(e,t){e.seq.push(t),e.map[t.id]=t}function y0(e,t,n){let r=e.name,i=r.length;for(_0.lastIndex=0;;){let a=_0.exec(r),o=_0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){v0(n,l===void 0?new m0(s,e,t):new h0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g0(s),v0(n,e)),n=e}}}var b0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);y0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function x0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var S0=37297,C0=0;function w0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var T0=new G;function E0(e){mr._getMatrix(T0,mr.workingColorSpace,e);let t=`mat3( ${T0.elements.map(e=>e.toFixed(4))} )`;switch(mr.getTransfer(e)){case sn:return[t,`LinearTransferOETF`];case cn:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ev(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+w0(e.getShaderSource(t),r)}return i}var tv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},nv=new W;function rv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function av(e){return e!==``}function ov(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function lv(e){return e.replace(cv,uv)}function uv(e,t){let n=wh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lv(n)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fv(e){return e.replace(dv,pv)}function pv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},gv={302:`ENVMAP_MODE_REFRACTION`},_v={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function vv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return hv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:gv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_v[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(av).join(`
`),p=rv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(av).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(av).join(`
`)).length>0&&(g+=`
`)):(h=[mv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(av).join(`
`),g=[mv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=tv[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wh.colorspace_pars_fragment,function(e,t){let n=E0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mr.getLuminanceCoefficients(nv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${nv.x.toFixed(4)}, ${nv.y.toFixed(4)}, ${nv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(av).join(`
`)),o=lv(o),o=ov(o,n),o=sv(o,n),s=lv(s),s=ov(s,n),s=sv(s,n),o=fv(o),s=fv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=x0(i,i.VERTEX_SHADER,v),x=x0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ev(i,b,`vertex`),n=ev(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new b0(i,m),w=iv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,S0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=C0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var yv=0,bv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xv(e),t.set(e,n)),n}},xv=class{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}};function Sv(e,t,n,r,i,a){let o=new li,s=new bv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=lg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,I=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:mr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?lt.length-1:null,envMapSize:ne?lt[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:I,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&mr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&mr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=lg[t];n=ep.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new vv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Cv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function wv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ev(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||wv),r.length>1&&r.sort(t||Tv),i.length>1&&i.sort(t||Tv)}}}function ey(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Ev,e.set(t,[i])):n>=r.length?(i=new Ev,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Z};break;case`SpotLight`:n={position:new W,direction:new W,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ry=0;function iy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ay(e){let t=new ty,n=ny(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(iy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ry++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function oy(e){let t=new ay(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oy(e),t.set(n,[a])):r>=i.length?(a=new oy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,uy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],dy=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],fy=new q,py=new W,my=new W;function hy(e,t,n){let r=new pl,i=new U,a=new U,o=new wr,s=new sp,c=new cp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new rp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cs;m.setAttribute(`position`,new vo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new uc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Er(i.x,i.y,{format:pe,type:F,minFilter:D,magFilter:D,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new eu(i.x,i.y,te),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=le,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w}else l.isPointLight?(d.map=new Th(i.x),d.map.depthTexture=new tu(i.x,ee)):(d.map=new Er(i.x,i.y),d.map.depthTexture=new eu(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=le,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=D,d.map.depthTexture.magFilter=D):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=w,d.map.depthTexture.magFilter=w);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),py.setFromMatrixPosition(l.matrixWorld),e.position.copy(py),my.copy(e.position),my.add(uy[t]),e.up.copy(dy[t]),e.lookAt(my),e.updateMatrixWorld(),n.makeTranslation(-py.x,-py.y,-py.z),fy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(fy,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Er(i.x,i.y,{format:pe,type:F}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gy(e,t){let n=new function(){let t=!1,n=new wr,r=null,i=new wr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Sn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new wr().fromArray(ee),ne=new wr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ae(e.CULL_FACE),ce(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let I={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(I[r],I[i],I[o],I[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _y(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):hn(`canvas`)}function v(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?sn:mr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function te(e){ne(e.target)}function F(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),ee(e),ie(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(e){e.removeEventListener(`dispose`,F),ee(e),oe(e)}function ie(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let se=0;function I(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[x]:e.REPEAT,[S]:e.CLAMP_TO_EDGE,[C]:e.MIRRORED_REPEAT},fe={[w]:e.NEAREST,[T]:e.NEAREST_MIPMAP_NEAREST,[E]:e.NEAREST_MIPMAP_LINEAR,[D]:e.LINEAR,[O]:e.LINEAR_MIPMAP_NEAREST,[k]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&bn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=w,s=s!==1003&&s!==1006&&a.mipmaps.length>0?T:w),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=I(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=et(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,S=f.__version===void 0||l===!0,C=u.dataReady,w=N(o,r);if(o.isDepthTexture)h=M(o.format===ue,o.type),S&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&S&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(S&&n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height),C&&_e(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(C){if(o.layerUpdates.size>0){let r=bh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&S&&n.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,r.width,r.height,r.depth),C){if(o.layerUpdates.size>0){let t=bh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(S&&n.texStorage3D(e.TEXTURE_3D,w,h,r.width,r.height,r.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(S){if(x)n.texStorage2D(e.TEXTURE_2D,w,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<w;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(S||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&S){let t=tt(_[0]);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(S){let t=tt(r);n.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=et(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=j(o.internalFormat,g,_,o.normalized,o.colorSpace),S=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,w=l.dataReady,T=N(o,h),E;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=M(o.format===ue,o.type),C){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){S&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let i=E[r];o.format===1023?S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?w&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(E=o.mipmaps,S&&C){E.length>0&&T++;let t=tt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,T,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];S?w&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,F),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}m.clear(),d.clear()}}function vy(e,t){return{convert:function(n,r=``){let i,a=mr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,xy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rp({vertexShader:yy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uc(new gf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sy=class extends Cn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new xy,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new hm;T.viewport=new wr;let E=new hm;E.viewport=new wr;let D=[T,E],O=new wm,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ue:le,a=_.stencil?ie:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Er(d.textureWidth,d.textureHeight,{format:ce,type:A,depthTexture:new eu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Er(f.framebufferWidth,f.framebufferHeight,{format:ce,type:A,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,j=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=er*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new Sh;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new wr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new nu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Cy=new q,wy=new G;wy.set(-1,0,0,0,1,0,0,0,1);function Ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Ef(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Ey(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t2=null;function n2(){return t2===null&&(t2=new wc(e2,16,16,pe,F),t2.name=`DFG_LUT`,t2.minFilter=D,t2.magFilter=D,t2.wrapS=S,t2.wrapT=S,t2.generateMipmaps=!1,t2.needsUpdate=!0),t2}var r2=class{constructor(e={}){let{canvas:t=gn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=A}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([he,me,fe]),g=new Set([A,ee,N,ie,ne,re]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,j=null,M=null;this._outputColorSpace=an;let P=0,te=0,ae=null,oe=-1,se=null,I=new wr,ce=new wr,le=null,ue=new Z(0),de=0,pe=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new wr(0,0,pe,ge),xe=new wr(0,0,pe,ge),Se=!1,Ce=new pl,we=new hl,Te=!1,Ee=!1,et=new q,tt=new W,nt=new wr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return ae===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),B(`WebGLRenderer: `+e.message),e}function nn(){st=new i_(L),st.init(),Et=new vy(L,st),ct=new gg(L,st,e,Et),R=new gy(L,st),ct.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),j=L.createFramebuffer(),M=L.createFramebuffer(),lt=new s_(L),ut=new Cv,dt=new _y(L,st,R,ut,ct,Et,lt),ft=new r_(T),pt=new Ch(L),en=new mg(L,pt),mt=new a_(L,pt,lt,en),ht=new l_(L,mt,pt,en,lt),Ct=new c_(L,ct,dt),bt=new _g(ut),gt=new Sv(T,ft,st,ct,en,bt),_t=new Ty(T,ut),vt=new ey,yt=new sy(st),St=new pg(T,ft,R,ht,p,s),xt=new hy(T,ht,ct),tn=new Ey(L,lt,ct,R),wt=new hg(L,st,lt),Tt=new o_(L,st,lt),lt.programs=gt.programs,T.capabilities=ct,T.extensions=st,T.properties=ut,T.renderLists=vt,T.shadowMap=xt,T.state=R,T.info=lt}m!==1009&&(w=new d_(m,t.width,t.height,o,r,i));let rn=new Sy(T,L);this.xr=rn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(pe,ge,!1))},this.getSize=function(e){return e.set(pe,ge)},this.setSize=function(e,n,r=!0){rn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(I.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(ce.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ae!==null){let t=ae.texture.format;e=h.has(t)}if(e){let e=ae.texture.type,t=g.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),w!==null&&w.dispose(),St.dispose(),vt.dispose(),yt.dispose(),dt.dispose(),ut.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),en.dispose(),tn.dispose(),gt.dispose(),rn.dispose(),rn.removeEventListener(`sessionstart`,pn),rn.removeEventListener(`sessionend`,mn),hn.stop()};function on(e){e.preventDefault(),vn(`WebGLRenderer: Context Lost.`),E=!0}function sn(){vn(`WebGLRenderer: Context Restored.`),E=!1;let e=lt.autoReset,t=xt.enabled,n=xt.autoUpdate,r=xt.needsUpdate,i=xt.type;nn(),lt.autoReset=e,xt.enabled=t,xt.autoUpdate=n,xt.needsUpdate=r,xt.type=i}function cn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=ut.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),ut.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=V(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=pt.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=ut.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function un(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Te===!0&&bt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=yt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Ee=this.localClippingEnabled,(Te=bt.init(this.clippingPlanes,Ee))===!0&&bt.setGlobalState(this.clippingPlanes,t),D!==null&&xt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ut.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new Sh;hn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){dn=e,rn.setAnimationLoop(e),e===null?hn.stop():hn.start()},rn.addEventListener(`sessionstart`,pn),rn.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=rn.enabled===!0&&rn.isPresenting===!0,r=w!==null&&(ae===null||n)&&w.begin(T,ae);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rn.enabled===!0&&rn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rn.cameraAutoUpdate===!0&&rn.updateCamera(t),t=rn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,ae),x=yt.get(e,C.length),x.init(t),x.state.textureUnits=dt.getTextureUnits(),C.push(x),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,fn,t.reversedDepth),Ee=this.localClippingEnabled,Te=bt.init(this.clippingPlanes,Ee),b=vt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,rn.enabled===!0&&rn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ve,ye),(it=rn.enabled===!1||rn.isPresenting===!1||rn.hasDepthSensing()===!1)&&St.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&bt.beginShadows();let i=x.state.shadowsArray;if(xt.render(i,e,t),Te===!0&&bt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);it&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),it&&St.render(e),yn(b,e,t)}ae!==null&&te===0&&(dt.updateMultisampleRenderTarget(ae),dt.updateRenderTargetMipmap(ae)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),en.resetDefaultState(),oe=-1,se=null,C.pop(),C.length>0?(x=C[C.length-1],dt.setTextureUnits(x.state.textureUnits),Te===!0&&bt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=ht.update(e),a=e.material;a.visible&&b.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,nt.z,s,t)}}else a.visible&&b.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Te===!0&&bt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(I.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Er(1,1,{generateMipmaps:!0,type:e?F:A,minFilter:k,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ue),(de=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),it&&St.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Te===!0&&bt.setGlobalState(T.clippingPlanes,r),Sn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ue,de),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=rt);let r=ut.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=gt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=bt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=ut.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=b0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=ut.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function V(e,t,n,r,i){t.isScene!==!0&&(t=rt),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ae===null?T.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:mr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ut.get(r),b=x.state.lights;if(Te===!0&&(Ee===!0||e!==se)){let t=e===se&&r.id===oe;bt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==bt.numPlanes||v.numIntersection!==bt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?En(r,t,i,s,h):Tn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==oe&&(oe=r.id,O=!0),E||se!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,dt),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,dt),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,dt),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,dt)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,dt),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,dt),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,dt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=n2()),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&nr(j,k),a&&r.fog===!0&&_t.refreshFogUniforms(j,a),_t.refreshMaterialUniforms(j,r,_e,ge,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}b0.upload(L,er(v),j,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(b0.upload(L,er(v),j,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,w),tn.bind(n,w)}}return w}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(e,t,n){let r=ut.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ut.get(e.texture).__webglTexture=t,ut.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ut.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ae=e,P=t,te=n;let r=null,i=!1,a=!1;if(e){let o=ut.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,R.viewport(I),R.scissor(ce),R.setScissorTest(le),oe=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,ut.get(e.texture).__webglTexture,ut.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ut.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ut.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?ut.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else I.copy(be).multiplyScalar(_e).round(),ce.copy(xe).multiplyScalar(_e).round(),le=Se;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(I),R.scissor(ce),R.setScissorTest(le),i){let r=ut.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ut.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ut.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function rr(e){let t=ut.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xn(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ut.get(e),r=ut.get(t),h=ut.get(n.__renderTarget),g=ut.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ut.has(e)){let n=ut.get(e),r=ut.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,j),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,M);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){ut.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){P=0,te=0,ae=null,R.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mr._getDrawingBufferColorSpace(e),t.unpackColorSpace=mr._getUnpackColorSpace()}};function i2(e,t,n){let{primitives:{box:r,group:a},s:o}=e,[s,c]=f[n].gate,l=t(s,c),u=a(o,s,l,c);u.rotation.y=n===`homestead`?Math.PI/2:0;for(let e of[-1,1])r(u,e*1.59,.82,0,.22,2.45,.24,6306078),r(u,e*1.59,1.97,0,.26,.12,.28,0xd39756);for(let e of[.39,.83,1.28])r(u,0,e,0,3.11,.19,.115,0xaa6033);r(u,0,.83,.085,3.16,.14,.08,7815977).rotation.z=.31;for(let e of[-1,1])r(u,e*1.34,.83,0,.15,1.31,.17,8864800);let d=a(u,0,1.73,0);r(d,0,0,0,1.38,.44,.12,3303513);for(let e of[-1,1]){r(d,0,0,e*.07,.76,.065,.03,0xffebb4);for(let t of[-1,1])r(d,.32,t*.064,e*.07,.24,.065,.03,0xffebb4).rotation.z=-t*.62}let p=new W(s,l+2.3,c);return(e,t)=>Math.hypot(e.x-s,e.z-c)<3.35?{key:n,id:`gate`,text:i(n===`homestead`?`toTrail`:`toYard`),anchor:p,run:t}:null}function a2(e){let[t,n]=f[u].gate;for(let r of[4,5,6,3.6])for(let i of[0,1,-1,2,-2,3,-3])if(!e.occupied(t-r,n+i,.25))return[t-r,n+i];return[77,6]}var o2={mango:100,cat:100};function s2(e,t){return{mango:e>=3,cat:t===3}}function c2(e){return e.filter(({type:e})=>e.id===`manga-verde`||e.id===`manga-madura`).length}function l2(e){let t=0,n=!1,r=0,i=()=>s2(r,t);return{completed:i,deposit:function(t){let n=i().mango;r=c2(t),!n&&i().mango&&e(`mango`)},pet:function(){t===0&&(t=1)},lift:function(){return!t||n||(n=!0,t===3)?!1:(t=2,!0)},release:function(r){n&&(n=!1,t!==3&&(t=r?3:1,r&&e(`cat`)))},restore:function(e,i){r=c2(e),t=[1,3].includes(i)?i:0,n=!1},score:function(){let e=i();return Object.keys(o2).reduce((t,n)=>t+(e[n]?o2[n]:0),0)},carrying:()=>n,get catQuest(){return t}}}function u2(e,t){let n=Object.keys(t).filter(e=>t[e]),r=Array.isArray(e)?e.filter(e=>n.includes(e)):[];return[...new Set([...r,...n])]}function d2(e){let t=e.basket.filter(e=>e>=0&&e<9).length;return u2(e.sketches,s2(t,e.catQuest))}function f2(){let e=[],t=new Set;return{restore:function(n,r,i){e=u2(n,r),t=new Set(i??e)},record:function(e){let n=e.filter(e=>!t.has(e));return t=new Set(e),n},registered:()=>[...t],append(t){e.includes(t)||e.push(t)},pages(t){return u2(e,t)}}}var p2=class extends Error{},m2={game:`tempo-de-manga`,version:2,regionId:`homestead`,catalogVersion:1},h2=(e,t)=>Number.isFinite(e)&&Math.abs(e)<=t,g2=e=>Array.isArray(e)&&e.length===2&&e.every(e=>h2(e,90)),_2=e=>Number.isInteger(e)&&e>=0&&e<=12e4;function v2(e){if(!e)throw Error(`Dados de partida inválidos.`)}function y2(e){let t=new Set;for(let n of[`bag`,`basket`,`ground`]){v2(Array.isArray(e[n])&&e[n].length<=273);for(let r of e[n]){n===`ground`&&v2(Array.isArray(r)&&r.length===4&&g2(r.slice(1,3))&&h2(r[3],300));let e=n===`ground`?r[0]:r;v2(!t.has(e)),v2(n===`bag`&&[`estrela`,`madeira`,`carrinho`].includes(e)||Number.isInteger(e)&&e>=0&&e<270),t.add(e)}}}function b2(e){for(let t of[`boarRest`,`foxRest`,`boarHits`,`foxHits`])e[t]!==void 0&&v2(h2(e[t],120)&&e[t]>=0);v2(Array.isArray(e.snakes)&&Array.isArray(e.restingDucks));for(let t of e.snakes)t!==null&&(v2(t&&g2([t.x,t.z])&&_2(t.ms)&&h2(t.hits,2)&&t.hits>=0),v2(Array.isArray(t.route)&&t.route.length<=512&&t.route.every(g2)));for(let t of e.restingDucks)t!==null&&v2(Array.isArray(t)&&t.length===4&&g2(t.slice(0,2))&&Number.isFinite(t[2])&&_2(t[3]))}function x2(e){if(v2(e?.game===m2.game&&Number.isInteger(e.version)),e.version!==1&&(e.version!==m2.version||e.regionId!==m2.regionId||e.catalogVersion!==m2.catalogVersion))throw new p2;let t={woodMode:!1,tvOn:!1,pans:[],doors:[],bites:0,catQuest:0,catSpot:null,snakes:[],restingDucks:[],...e,...m2};t.discoveredRegions=g(e.version===1?void 0:e.discoveredRegions),v2(Number.isInteger(t.seed)&&t.seed>=0&&t.seed<=0xffffffff&&h2(t.date,864e13)),v2(Array.isArray(t.player)&&t.player.length===5&&[6.5,4,1e8,1e8,12].every((e,n)=>h2(t.player[n],e))&&t.player[4]>=5);for(let e of[`lit`,`playing`,`water`,`opened`,`muted`,`starMode`,`woodMode`,`tvOn`])v2(typeof t[e]==`boolean`);for(let e of[t.pans,t.doors])v2(Array.isArray(e)&&e.every(e=>typeof e==`boolean`));return v2([0,1,2].includes(t.bites)&&[0,1,3].includes(t.catQuest)),v2(t.catSpot===null||g2(t.catSpot)),y2(t),b2(t),t.sketches=d2(t),t.score=t.sketches.reduce((e,t)=>e+o2[t],0),t}var S2=Object.freeze([1,2,3].map(e=>`dante.tempo-de-manga.save.`+e));function C2(e){let t=[],n=[],r=t=>e.includes(t.type);return{bag:t,basket:n,isFruit:r,collect:function(e,n=null){t.push({type:e,model:n})},deposit:function(e){let i=0;for(let a=0;a<t.length;){let o=t[a];if(!r(o)||e&&o.type!==e)a++;else if(n.push(...t.splice(a,1)),i++,e)break}return i},restore:function(e,r,i){for(let n of e.bag)typeof n==`string`?i(n):t.push(r(n));for(let t of e.basket)n.push(r(t))},snapshot:function(e){let i=t=>r(t)?e.get(t.model):t.type.id;return{bag:t.map(i),basket:n.map(i)}},retain:function(e){e!==t&&t.splice(0,t.length,...e)}}}function w2(){let e,t,n;function r(r){e=[1,2].includes(r)?r:0,t=-10,n=0}return r(),{restore:r,get bites(){return e},get biteAt(){return t},get safeUntil(){return n},hit(r,i){return r<n?!1:(t=r,n=r+1.85,i(),++e>=3)}}}function T2(e,t,n,r,i,a){e.restore(),t.cancel(),t.resetChain(),n.clear(r);let o=[],s=[];for(let e of i)a(e)?s.push(e):o.push(e);return{kept:s.length?o:i,lost:s}}var E2=[{time:.36,cost:20,damage:.5,reach:1.51,pitch:294},{time:.46,cost:30,damage:.75,reach:1.63,pitch:221},{time:.68,cost:50,damage:1.25,reach:1.8,pitch:148}];function e4(e,t){let n=-10,r=0,i=!1,a=0,o=0,s=100,c=0,l=-10,u=e=>e<c,d=null,f=0;function p(e){return d===null?0:H.clamp((e-d-.15)/.83,0,1)}function m(){f=0,a=o=0,n=-10}function h(o,c=0){f=c;let u=E2[a++];r=e(),l=o,n=o-(f?.095:0),i=!1,s-=u.cost+30*f,t(u.pitch-120*f,.034+.05*f)}function g(e){u(e)||a+o>=3||(a&&e-n<E2[a-1].time?s>=E2.slice(a,a+o+1).reduce((e,t)=>e+t.cost,0)&&o++:s>=E2[a].cost&&h(e))}return{release:function(e,t,r){if(d===null)return;let i=Math.min(p(e),Math.max(0,(s-20)/30));d=null,t&&(i>.08&&(!a||e-n>=E2[a-1].time)?(m(),h(e,i)):r&&g(e))},tick:function(e,t,r){if(u(e)?s=100*(1-(c-e)/3):c?(s=100,c=0):!a&&e-l>.68&&(s=Math.min(100,s+t*48)),a){let t=e-n-E2[a-1].time;t>=0&&(a===3?(c=e+3,m()):!r||t>.34?m():o&&(o--,h(e)))}},resetChain:m,swordPower:p,exhausted:u,swingWeights:function(e){if(d!==null&&!a){let t=H.smoothstep(e-d,.09,.42);return{age:10,wind:t,hit:0,high:t,low:0,brace:.38*t,shift:-.045*t,rebound:0}}let t=a?(e-n)*.56/E2[a-1].time:10,r=(e,n)=>H.smoothstep(t,e,n),i=r(.115,.264),o=r(.166,.303),s=r(0,.155),c=1-r(.337,.556),l=s*(1-i),u=i*c;return{age:t,wind:l,hit:u,high:s*(1-o),low:o*c,brace:(.38*s+.62*i)*c,shift:.105*u-.045*l,rebound:r(.304,.365)*(1-r(.365,.48))}},contact:function(e,n,o){if(a&&!i&&e>=.282){let e=E2[a-1];i=!0;let s=o(e.reach+.36*f);if(!s)return;let c=s.snakePos.clone().sub(n);return c.y=0,c.normalize().dot(new W(-Math.sin(r),0,-Math.cos(r)))<.45?void 0:(s.hit(e.damage+Math.round(4*f)/4),t(160-25*a-50*f,.05+.033*a+.06*f),!0)}},hold(e){!u(e)&&s>=20&&(d=e)},cancel(){d=null},hide(e){a===3&&(c=e+3),m()},active(e){return a>0&&e-n<E2[a-1].time},get holding(){return d!==null},get combo(){return a},get boost(){return f},get stamina(){return s},get slashAt(){return n},get slashFacing(){return r},get tiredUntil(){return c}}}var t4=(e,t)=>t==null?0:Math.min(1,Math.max(0,(e-t)/1.24)),n4=(e,t)=>6.4+e*(t?10.8:12.2);function r4(){return{stones:[],bolts:[],readyTime:0,launch(e,t){(e.stone?this.bolts:this.stones).push(e),this.readyTime=t+.32},clear(e){for(let e of this.bolts)e.stone.visible=!1;for(let t of this.stones)e(t.o);this.stones.length=this.bolts.length=this.readyTime=0}}}function i4(e,t,n,r,i,a,o){if(!e||t.lengthSq()>3.76**2)return!1;if(n||r||i.sneaking||a||!i.running)return!0;let{x:s,z:c}=i.direction();return o.amount<=.12&&!s&&!c}function a4(e,t,n,r,i){let a=new W(e.x-t.x,0,e.z-t.z),o=a.length();a.normalize();let s=(o+a.dot(t.clone().sub(n.position)))/Math.max(.1,a.dot(r.ray.direction));return r.ray.at(s,new W).sub(i).normalize()}function o4(e,t,n,r,i){let{tree:a,v:o,o:s}=e,c=s.position,l=Math.ceil(t*300),u=t/l;function d(t){e.finished=!0,i(t)}for(let t=0;t<l;t++){if(e.time+=u,o.multiplyScalar(Math.exp(-(e.tile?.15:.035)*u)),o.y-=9.81*u,c.addScaledVector(o,u),s.rotation.x+=u*(e.tile?19:8),s.rotation.z+=u*7,c.y<=n(c.x,c.z)+.08||e.time>2.65){d(115);break}if(Math.hypot(c.x-a.x,c.z-a.z)<.32&&c.y<a.level+.27){d(125);break}for(let t of a.crop){let n=c.y-t.position.y,i=(c.x-t.position.x)**2+(c.z-t.position.z)**2;if(i>.18)continue;let s=a.kind,l=[.24,0,.17,.14,.18,.16,.24][s]+.062,u=[.32,0,.195,.19,.17,.214,.24][s]+.055;if(i/(l*l)+n*n/(u*u)<1){d(167);break}if(n>=t.stemBottom&&n<=t.stemTop&&i<(e.tile?.135:.115)**2){a.crop.splice(a.crop.indexOf(t),1),r(t,s||+!t.ripe,o),d(770);break}}if(e.finished)break}}function s4(e,t,n,r,i){let a=e.clone().sub(n),o=t.clone().sub(r).sub(a),s=a.lengthSq()-i*i;if(s<=0)return 0;let c=o.lengthSq(),l=a.dot(o);if(c<1e-12||l>=0)return 1/0;let u=l*l-c*s;if(u<0)return 1/0;let d=s/(-l+Math.sqrt(u));return d<=1?d:1/0}function c4(e,t,n,r){let i=null,a=1/0;for(let r of n)for(let n of r.hurtParts){let o=n.center(),s=s4(e,t,n.previous,o,n.radius+.125);s<a&&(a=s,i=r)}if(!i)return null;let o=e.clone().lerp(t,a);return o.y>=r(o.x,o.z)-.01?i:null}var l4=e=>1.1+24.9*e**1.35;function u4(e,t,n,r,i,a,o,s){let c=e.intersectObjects(t,!0)[0],l=e.ray.at(38,new W),u=null;for(let t=.5;t<38;t+=.2){let n=e.ray.at(t,new W);if(n.y<=i(n.x,n.z)+.08){l=n;break}}if(c&&c.distance<=l.distanceTo(n.position)+.12&&c.point.distanceTo(r)<26){l=c.point.clone();let e=c.object,t=e.parent;u=a.find(e=>t===e.g||t?.parent===e.g)||(e===t?.stem?t:o.find(n=>n.coils.includes(e)||t===n.snakeHead)??null)}let d=l4(s),f=r.distanceTo(l);f>d&&(u=null,l.lerpVectors(r,l,d/f),l.y=i(l.x,l.z)+.08);let p=Math.max(.09,r.distanceTo(l)/(7+27*s));return{to:l,result:u,duration:p,range:d}}function d4(e,t,n,r,i,a){for(let o=e.length-1;o>=0;o--){let s=e[o],c=s.stone,l=Math.min(1,(t-s.at)/s.duration),u=c.position.clone();n.includes(s.result)&&(s.to.copy(s.result.g.position).y+=.31),s.result&&s.from.distanceTo(s.to)>s.range&&(s.to.sub(s.from).setLength(s.range).add(s.from),s.result=null),c.position.lerpVectors(s.from,s.to,l),c.position.y+=4.905*s.duration**2*l*(1-l),c.children[1].rotation.y=12*l;let d=c4(u,c.position,r,i);!d&&l<1&&c.position.y>=i(c.position.x,c.position.z)||(c.visible=!1,e.splice(o,1),d?a(d):l>=1&&!r.includes(s.result)&&a(s.result))}}function f4(e,t,n,r,i,a,o=e){return{id:e,text:t,anchor:new W(n,r,i),run:a,key:o}}var p4=class{current=null;constructor(e,t,n,r,i){this.button=e,this.verb=t,this.blocked=n,this.setupSound=r;let a={signal:i},o=null,s=!1;e.addEventListener(`pointerdown`,t=>{o||(s=!1,t.pointerType===`touch`&&this.current&&!n()&&(o={finger:t.pointerId,key:this.current.key,book:this.current.id===`book`},o.book&&e.setPointerCapture?.(t.pointerId)))},a),e.addEventListener(`pointercancel`,e=>{e.pointerId===o?.finger&&(o=null,s=!0)},a),e.addEventListener(`pointerup`,e=>{if(e.pointerId!==o?.finger)return;let{key:t,book:r}=o;o=null;let i=this.current?.key===t&&!n();s=r||!i,r&&i&&this.use()},a),e.addEventListener(`click`,e=>{o||s&&(e.detail||e.pointerType===`touch`)||this.use()},a),i.addEventListener(`abort`,()=>this.clear(),{once:!0})}clear(){this.current=null,this.button.hidden=!0}use(){if(!this.current||this.blocked())return;let{run:e}=this.current;this.clear(),this.setupSound(),e()}render(e,t,n,r){let i=this.button;if(i.hidden=!this.current||this.blocked(),i.hidden)return;let{text:a,anchor:o}=this.current,[s,c,l]=e(o);(l>1||s<0||s>n||c<0||c>r)&&([s,c]=e(t.clone().add(new W(0,2.28,0)))),this.verb.textContent!==a&&(this.verb.textContent=a);let u=(i.offsetWidth||210)/2+8;i.style.left=H.clamp(s,u,n-u)+`px`,i.style.top=H.clamp(c-9,58,r-12)+`px`}},m4=Math.PI,h4=(e,t,n)=>Math.max(t,Math.min(n,e)),g4=.94,_4=1.245;function v4(e,t,n){let r=n*m4/2,i=e+.75,a=t+4,o=h4(i*Math.cos(r)+a*Math.sin(r),0,1.5);return Math.hypot(i-o*Math.cos(r),a-o*Math.sin(r))<.342}function y4(e,t){return v4(e,t,h4(Math.atan2(t+4,e+.75),0,m4/2)/(m4/2))}function b4(e,t,n){return e.entry?Math.abs(n+4)<.34&&Math.abs(t)<.85:Math.abs(t+1.6)<.34&&Math.abs(n-e.center)<.92}function x4(e,t,n){return e.some(e=>{if(e.entry)return e.swing?y4(t,n):v4(t,n,e.amount);if(Math.abs(t+1.6)<.35&&Math.abs(n-e.center)>.36&&Math.abs(n-e.center)<1.12)return!0;let r=e.amount*m4/2,i=-1.6-t,a=n*e.sign-g4,o=h4(i*Math.sin(r)+a*Math.cos(r),0,_4);return Math.hypot(i-o*Math.sin(r),a-o*Math.cos(r))<.342})}function S4({p:e,inside:t,rest:n,aim:r},i){return t&&e.x<-1.94&&e.z>.34&&!n&&!r&&!i}function C4(e,t,n,r,a,o,s,c){if(e.hidden=!n,!n)return;t.textContent=i(r?`tvOff`:`tvOn`);let[l,u,d]=a(o);e.style.left=H.clamp(d>1?s*.25:l,85,s-85)+`px`,e.style.top=H.clamp(d>1?80:u-58,54,c-64)+`px`}function w4({deskX:e,deskZ:t,doors:n,entrance:r,pans:a},o){let s=[[`sit`,3.2,1.41,2,()=>i(`sit`)],[`nap`,-4.43,1.39,2.12,()=>i(`nap`)],[`radio`,1.1,1.55,3.53,e=>i(e.playing?`radioOff`:`radioOn`)],[`lamp`,-3.75,1.65,3.42,e=>i(e.lit?`lampOff`:`lampOn`)],[`chest`,-4.83,1.14,.69,e=>i(e.opened?e.foundToy?`closeChest`:`getToy`:`openChest`)],[`tap`,-5.7,1.56,-.7,e=>i(e.water?`closeTap`:`openTap`)]];function c({p:n,inside:r,rest:i}){let a=Math.hypot(n.x-e,n.z-t);return r&&!i&&n.x>-1.6&&n.z>0&&a<1.68&&a<=Math.hypot(n.x-1.1,n.z-3.53)}function l({p:e}){for(let t of n)if(!(t.entry||t.swing)&&!(Math.abs(e.z-t.center)>1.05||Math.abs(e.x+1.6)>1.84||b4(t,e.x,e.z))&&!(e.x>-1.6&&(e.x>-.34||Math.abs(e.z-t.center)>.67))&&!(e.x<-1.6&&(e.z*t.sign<.94||Math.hypot(e.x+1.6,e.z*t.sign-.94)<1.61)))return f4(`roomDoor`,(t.open?i(`close`):`Abrir`)+` porta do `+t.room,-1.6,1.8,t.center,()=>{!t.swing&&!b4(t,e.x,e.z)&&o.door(t)},t)}return{nearBook:c,roomDoor:l,entry:function({aim:e,rest:t,pet:a,p:s}){let c=r;if(!(e||t||a||n.some(e=>e.swing)||Math.abs(s.x)>1.03||Math.abs(s.z+4)>2.35||b4(c,s.x,s.z)||y4(s.x,s.z)))return f4(`entry`,i(c.open?`closeFront`:`openFront`),0,1.74,-4,()=>{!c.swing&&!y4(s.x,s.z)&&o.door(c)},c)},indoor:function(r){let{inside:a,rest:u,p:d}=r;if(!a||u||n.some(e=>e.swing))return;if(c(r))return f4(`book`,i(`openBook`),e,1.19,t,o.book);let f=l(r);if(f)return f;let p=1.72,m;for(let e of s){let[,t,,n]=e;if(t<-1.6!=d.x<-1.6||n<0!=d.z<0)continue;let r=Math.hypot(t-d.x,n-d.z);r<p&&(p=r,m=e)}if(!m)return;let[h,g,_,v,y]=m;return f4(h,y(r),g,_,v,o[h])},basket:function({inside:e,p:t}){if(e&&t.z<0&&Math.hypot(t.x-2.35,t.z+1.45)<1.92)return f4(`basket`,i(o.hasFruit()?`storeFruit`:`seeBasket`),2.35,1.76,-1.45,o.basket)},pan:function({inside:e,rest:t,p:n}){if(!e||t||n.x<3.38||n.z>-.98)return;let r=n.z<-2.555?a[0]:a[1];if(!(Math.hypot(n.x-r.x,n.z-r.z)>1.57))return f4(`pan`,r.open?`Fechar panela de `+r.food:i(`openPan`),r.x,1.95,r.z,()=>o.pan(r),r)}}}function T4(e,t){let{pursuit:n,pet:r,aim:i,shot:a,press:o}=e;if(n||r||i||a)return null;let s=t.equipment(e);if(s||o)return s??null;let c=t.indoor(e);return c=t.tree(e)??c,c=t.basket(e)??c,c=t.pan(e)??c,c=t.entry(e)??c,c=t.animal(e,c)??c,t.fruit(e)??c??null}function E4(e,t){if(!e.pet&&e.inside){let n=t.roomDoor(e);if(n)return n}return t.entry(e)??null}var e3=[`x`,`z`],t3=-5.7,n3=-14.4;function r3(e,t){return Math.abs(e- -5.7)<2.84&&Math.abs(t- -14.4)<2.36}function i3(e,t){return Math.abs(e+.5)<6.22&&Math.abs(t)<4.2}function a3(e,t,n=0){return Math.max(Math.abs(e),Math.abs(t))>78-n}var o3=class{solids=[];get blocks(){return this.solids}solid=(e,t,n,r)=>{this.solids.push([e,t,n/2+.26,r/2+.26])};occupied(e,t,n=0){for(let[r,i,a,o]of this.solids)if(Math.abs(r-e)<a+n&&Math.abs(i-t)<o+n)return!0;return!1}clearance(e,t){let n=1/0;for(let[r,i,a,o]of this.solids)n=Math.min(n,Math.hypot(Math.max(0,Math.abs(e-r)-a),Math.max(0,Math.abs(t-i)-o)));return n}move(e,t,n,r){for(let i of e3){let a=e[i];e[i]+=t[i]*n,(x4(r,e.x,e.z)||Math.abs(e[i])>78||this.occupied(e.x,e.z))&&(e[i]=a)}}};function s3({p:e,inside:t},n){let r=n.g.position;return e.distanceToSquared(r)<1.65**2&&t===i3(r.x,r.z)&&r3(e.x,e.z)===r3(r.x,r.z)}function c3({wildlife:e,cat:t,dog:n,ducks:r},a,o){return function(s,c){let{p:l,inside:u,catQuest:d,carrying:f,rest:p}=s;if(f||p||u&&(d!==3||c||l.distanceTo(t.g.position)>=1.65))return;let m=e.find(e=>e.friendly&&(e!==t||s3(s,t))&&l.distanceTo(e.g.position)<1.65);if(m||l.distanceTo(n.g.position)<1.75){let e=m||n,r=e.g.position,o=m?m.name===`cat`?`gato`:`Shiba`:`Boca Preta`;return f4(`pet`,e===t&&d===1?i(`petCarry`):i(`petAnimal`,{animal:o}),r.x,r.y+(m?1.08:1.45),r.z,()=>a(e),e)}let h=r.find(e=>!e.downUntil&&l.distanceTo(e.g.position)<1.16);if(h){let e=h.g.position;return f4(`duck`,i(`pet`),e.x,e.y+.98,e.z,()=>o(h),h)}}}function l3({p:e,inside:t},n,r,i,a){let o=Math.PI;for(let s of[.73,.55,.38])for(let c of[0,.5,-.5,1,-1,1.55,-1.55,2.2,-2.2,o]){let l=n+c,u=e.x-s*Math.sin(l),d=e.z-s*Math.cos(l);if(!(a3(u,d,.3)||i3(u,d)!==t||r3(u,d)!==r3(e.x,e.z))&&!(r.some(e=>b4(e,u,d))||[.5,1].some(t=>{let n=e.x+(u-e.x)*t,a=e.z+(d-e.z)*t;return x4(r,n,a)||i.occupied(n,a)})))return{x:u,y:t||r3(u,d)?.13:a(u,d),z:d,yaw:l+o}}}function u3({groves:e,ground:t,camera:n,fallen:r,names:a,cacheWood:o,secret:s},c){return{tree:function({p:r}){if(!c.canThrow())return;let a,o=14.5;for(let t of e){let e=t.x-r.x,i=t.z-r.z,s=Math.hypot(e,i);!t.crop.length||s<6||s>o||s>10.5&&e*Math.sin(n.yaw)-i*Math.cos(n.yaw)<s*.52||(a=t,o=s)}if(!a)return;let{x:s,z:l}=a;return f4(`tree`,i(`distance`,{meters:Math.round(o)}),s,t(s,l)+2.5,l,()=>c.aim(a),a)},fruit:function({p:e}){let t,n=1.55;for(let i of r){if(!i.ready)continue;let r=e.distanceTo(i.f.position);r<n&&(n=r,t=i)}if(!t)return;let o=t.f.position;return f4(`fruit`,i(`pickup`,{item:a[t.f.kind].toLowerCase()}),o.x,o.y+.42,o.z,()=>{t.ready&&r.includes(t)&&c.collect(t)},t)},equipment:function({p:e,press:t}){if(s.visible&&e.distanceTo(s.position)<1.67)return f4(`sling`,i(`getSling`),-22,1.1,8,c.sling);let n=o.position;if(!t&&o.visible&&e.distanceTo(n)<1.76)return f4(`sword`,i(`getSword`),n.x,n.y+.48,n.z,c.sword)}}}var d3=W,f3=Math.PI;function p3({s:e,own:t,primitives:n,collisions:r},i,a,o,s){let{group:c,mesh:l,oval:u,pot:d}=n,{p:f}=a,p=new Map,m=t(new yf(1,s?9:14,s?7:10));function h(n,o){let s=c(e),f=c(s,0,.35,0),h=c(f,0,.105,-.165),g=[],_=0xf5a324,v=[],y=o===0xfff0cd?[0xead8ba,0xfff6da,0xb99e81,0xf9e7ca]:o===5847089?[4796460,9457977,2893609,0xbb7343]:[9650980,0xe49a4e,6368800,0xf5b964];function b(e,n,r,i,a,o,s,c){let u=l(e,m,n,r,i,a,o,s,c);return p.has(c)||p.set(c,t(new op({color:c}))),u.material=p.get(c),u}if(n&&s.scale.setScalar(.53),b(f,0,0,0,.218,.226,n?.231:.325,o),!n){b(f,0,.026,-.148,.188,.209,.21,o);let e=c(f,0,.076,.245);for(let t=-2;t<=2;t++)b(e,t*.052,.095-.019*Math.abs(t),.066,.058,.203-.019*Math.abs(t),.073,t===0?2310461:Math.abs(t)===1?3420209:y[2]).rotation.set(.57+.12*Math.abs(t),0,-t*.15);b(h,0,.065,0,.139,.207,.139,y[1]);for(let e=0;e<4;e++){let t=b(h,0,.326,-.126+e*.06,.034,[.055,.082,.076,.061][e],.044,0xdf3023);t.rotation.x=.22}for(let e of[-1,1])b(h,e*.033,.091,-.154,.034,.071,.038,0xbc251d),b(h,e*.087,.036,-.062,.046,.123,.077,y[3]).rotation.x=.25}let x=n?.119:.204;b(h,0,x,-.04,.145,.14,.15,n?0xffdf76:y[1]),d(h,0,x-.022,-.221,.006,.125,_,9).rotation.x=-f3/2;for(let e of[-1,1]){b(h,e*.109,x+.022,-.125,.027,.03,.029,2562323),b(h,e*.122,x+.033,-.144,.008,.008,.008,0xffffed);let t=c(f,e*.166,.052,-.02);if(v.push(t),b(t,0,-.036,.06,.085,.132,n?.151:.205,n?0xefac31:y[0]).rotation.x=-.19,!n)for(let n=0;n<3;n++){let r=b(t,e*(.065-.011*n),-.043+n*.045,.092+.03*n,.028,.046,.126,n===0?y[2]:n===1?o:y[1]);r.rotation.x=.19-.14*n}let r=c(s,e*.085,.19,0);if(g.push(r),d(r,0,-.078,0,.021,.18,_,1),n)u(r,0,-.164,-.039,.062,.026,.093,_);else for(let e=-1;e<=1;e++)b(r,e*.027,-.168,-.042,.014,.014,.068,_).rotation.y=-e*.5}s.traverse(e=>{e.isMesh&&(e.receiveShadow=!1,e.castShadow=!0)});let S=0,C=0,w=0;return{g:s,move(e,t,o,c){let l=s.position,u=t.x-l.x,d=t.z-l.z,p=Math.hypot(u,d),m=!1;if(p>.09&&o>0)for(let t of[0,.55,-.55,1,-1,1.55,-1.55]){let n=Math.atan2(-u,-d)+t,i=Math.min(o*e,p),a=l.x-i*Math.sin(n),c=l.z-i*Math.cos(n);if(!(r.occupied(a,c)||r3(a,c)||Math.abs(a+.5)<6.4&&Math.abs(c)<4.4)){l.x=a,l.z=c,m=!0,s.rotation.y+=Math.atan2(Math.sin(n-s.rotation.y),Math.cos(n-s.rotation.y))*(1-Math.exp(-14*e));break}}C=H.damp(C,m?Math.min(1,.6+o*.19):0,12,e),S+=e*(n?21:13)*C;let _=Math.sin(S)*C;l.y=i(l.x,l.z)+.038+.016*_*_,g[0].rotation.x=_*.56,g[1].rotation.x=-_*.56;let y=m?0:Math.max(0,Math.sin(5*a.t+c))**3;w=H.damp(w,y,19,e),f.rotation.set(-.19*w,0,.042*_),h.position.y=.105-.18*w+.012*_,h.position.z=-.165-.096*w,h.rotation.x=-1.62*w+.071*_,v[0].rotation.z=-.09*C-.036*_,v[1].rotation.z=.09*C+.036*_}}}function g(e,t,n,s,c){let l=h(!1,s),u=Array.from({length:n},()=>h(!0,0xffffff)),d=new d3(e,0,t);for(let n=0;n<60;n++){let i=e+Math.cos(n*2.4)*n*.11,a=t+Math.sin(n*2.4)*n*.11;if(!r.occupied(i,a,2.15)&&!r3(i,a)){d.set(i,0,a);break}}l.g.position.copy(d);let p=u.map(({g:e},t)=>{let n=o+7919*(1+c*5+t)>>>0,a=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function s(){for(let e=0;e<28;e++){let e=a()*f3*2,t=1.2+a()*3.8,n=d.x+t*Math.cos(e),o=d.z+t*Math.sin(e);if(!(r3(n,o)||Math.abs(n+.5)<6.5&&Math.abs(o)<4.5)&&!r.occupied(n,o,.15)&&!u.some(e=>Math.hypot(e.g.position.x-n,e.g.position.z-o)<.8))return new d3(n,i(n,o)+.038,o)}return d.clone()}return e.position.copy(s()),{choose:s,random:a,goal:s(),pause:a()*1.3,time:0,speed:.69+a()*.54}}),m=c*1.7;return{hen:l,chicks:u,center:d,update(e){let t=l.g.position;if(Math.hypot(f.x-t.x,f.z-t.z)>36)return;let n=Math.hypot(t.x-f.x,t.z-f.z)<1.9,r=n||Math.sin(a.t*1.23+c)>.03;r&&(m+=e*(n?1.88:.59));let i=d.clone().add(new d3(1.32*Math.cos(m),0,1.11*Math.sin(m)));l.move(e,i,r?n?2.37:.81:0,c),u.forEach((t,n)=>{let r=p[n],i=t.g.position;r.pause-=e;let a=i.x-f.x,o=i.z-f.z;if(Math.hypot(a,o)<1.22&&Math.hypot(i.x-d.x,i.z-d.z)<4.9){let e=Math.atan2(o,a);r.goal.set(i.x+Math.cos(e),0,i.z+Math.sin(e)),r.pause=0,r.time=0}else r.pause<=0&&(r.time+=e,r.time>5||Math.hypot(i.x-r.goal.x,i.z-r.goal.z)<.15)&&(r.pause=.6+2.1*r.random(),r.goal=r.choose(),r.time=0);t.move(e,r.goal,r.pause>0?0:Math.hypot(a,o)<1.22?2.35:r.speed,c*5+n)})}}}return[g(-4.8,-8.4,4,0xb55b2d,0),g(4.6,-8.5,3,0xfff0cd,1),g(14,-13,3,5847089,2),g(-21,8,4,0xc37632,3)]}var m3=W,h3=Math.PI;function g3({s:e,primitives:t,collisions:n},{ground:r,duckSpots:i},a,o){let{group:s,oval:c,pot:l}=t,{p:u,velocity:d}=a;return i.map(([t,i],f)=>{let p=s(e),m=s(p,0,.38,-.19),h=[],g=0xfff7df,_=0xf29220;c(p,0,.3,.022,.235,.213,.39,g),c(p,0,.398,.32,.139,.079,.215,g).rotation.x=-.46,c(m,0,.078,0,.13,.2,.125,g),c(m,0,.23,-.045,.178,.167,.174,g),c(m,0,.196,-.224,.112,.047,.137,_);for(let e of[-1,1]){c(m,e*.13,.255,-.142,.027,.03,.025,2366229),c(p,e*.18,.319,.069,.093,.133,.282,0xf3e8cd).rotation.x=-.19;let t=s(p,e*.093,.19,0);h.push(t),l(t,0,-.083,0,.024,.171,_),c(t,0,-.159,-.048,.075,.028,.111,_)}p.position.set(t,r(t,i)+.044,i);let v={g:p,neck:m,downUntil:0,home:new m3(t,0,i),phase:0,flee:0,settle:0,trust:0,angle:f*2.34};return v.update=e=>{let{t:s,pet:c,inside:l}=a,g=p.position,_=u.x-g.x,y=u.z-g.z,b=Math.hypot(_,y),x=p.rotation.y;if(v.downUntil){let e=v.downUntil-s;if(e>0){let t=120-e,n=H.smoothstep(t,0,.48)*H.smoothstep(e,0,.68),i=h3*n,a=.1+.48*Math.exp(-t*1.6)+.26*Math.max(0,1-e);p.rotation.set(0,x,i,`YXZ`),g.y=r(g.x,g.z)+.344-.3*Math.cos(i)-.068*n+.34*Math.sin(i),m.rotation.x=-1.48*n,h.forEach((e,r)=>e.rotation.x=n*(.18+(r?1:-1)*a*Math.sin(t*13)));return}v.downUntil=0}let S=-_*Math.sin(x)-y*Math.cos(x)>-.24*b,C=d.length()>5?7:d.length()>2?2.4:.36,w=c?.animal===v;!w&&s>v.trust&&!l&&(b<5.9&&S||b<C)&&(v.flee=s+6,v.settle=0),v.flee&&(b>=15||s>=v.flee)&&(v.flee=0,v.settle=s+4);let T=s<v.flee&&!w,E=Math.hypot(g.x-t,g.z-i)>2.7,D=T?Math.atan2(_,y)+.22*Math.sin(s*4+f):E?Math.atan2(g.x-t,g.z-i):f*2.34+s*.32,O=w||s<v.trust||s<v.settle?0:T?4.45:E?1.03:.45*Math.max(0,Math.cos(s*.68+f)+.41);if(O){if(T&&s<v.detourUntil)D=v.angle;else if(T)for(let e of[0,.55,-.55,1.1,-1.1,1.65,-1.65]){let t=D+e;if(![.65,1.4,2.2].some(e=>o(g.x-e*Math.sin(t),g.z-e*Math.cos(t),.18))){D=t,e&&(v.detourUntil=s+.46);break}}for(let t of[0,.6,-.6,1.2,-1.2,1.85,-1.85,h3]){let r=D+t,i=-Math.sin(r),a=-Math.cos(r),o=g.x+i*(O*e+.12),c=g.z+a*(O*e+.12);if(!(a3(o,c,1)||Math.abs(o+.5)<6.4&&Math.abs(c)<4.4||n.occupied(o,c))){T&&Math.abs(t)>1&&(v.detourUntil=s+.48),g.x+=i*O*e,g.z+=a*O*e,v.angle=r;break}}}w&&(v.angle=Math.atan2(-_,-y)),x+=Math.atan2(Math.sin(v.angle-x),Math.cos(v.angle-x))*(1-Math.exp(-e*12)),v.phase+=e*(O>0?7+O*4:0);let k=O?Math.sin(v.phase):0;g.y=.044+r(g.x,g.z)+.024*Math.abs(k),p.rotation.set(0,x,k*.085,`YXZ`),m.rotation.x=w?-.26+.19*Math.sin(s*12):T?-.48:.08*k-1.38*Math.max(0,Math.cos(s*1.8+f))**14,h[0].rotation.x=k*.57,h[1].rotation.x=-k*.57},v})}var _3=W,v3=Math.PI;function y3({s:e,own:t,primitives:n,collisions:r},{ground:i,hills:a},{soft:o,part:s},c){let{group:l}=n,{p:u}=c;function d(e,n,r,...i){return s(e,t(new xf(new gu(i.map(e=>new _3(...e))),22,r,8,!1)),n)}let f=l(e),p=0xd68632,m=0xefa94e,h=0xf9d396;f.name=`Boca Preta`;let[g,_,v]=a[1],y=-1,b,x;for(let e=0;e<64;e++){let t=e*v3/32,n=g+v*Math.sin(t),i=_-v*Math.cos(t),a=r.clearance(n,i),o=Math.min(3,a)-.13*(1-Math.cos(t));o>y&&(y=o,b=n,x=i)}let S=l(f,0,.61,0),C=l(S,0,.06,.31),w=l(C,0,.278,.158);o(S,0,0,.018,.202,.218,.492,p),o(S,0,-.016,.235,.217,.26,.275,p),o(S,0,.018,-.302,.19,.194,.222,p),o(C,0,.118,.054,.174,.27,.165,p).rotation.x=.43,o(C,0,.01,.164,.118,.225,.068,h).rotation.x=.29,o(w,0,0,0,.217,.213,.207,m),o(w,0,-.067,.048,.208,.155,.182,p),o(w,0,-.115,.207,.154,.11,.159,2432027),o(w,0,-.191,.201,.125,.056,.119,1512215),o(w,0,-.212,.301,.062,.052,.038,0xde7775),o(w,0,-.067,.333,.089,.058,.056,1052432),o(w,-.025,-.033,.372,.026,.009,.009,9405314);let T=[],E=[],D=[];for(let e of[-1,1]){let t=l(w,e*.156,.119,-.025);t.rotation.z=e*.53,T.push(t),o(t,e*.061,-.059,.018,.102,.154,.063,9651483).rotation.x=-.32,o(t,e*.066,-.09,.061,.071,.102,.029,7419417).rotation.x=-.32;let n=l(w,e*.107,.018,.175);E.push(n),o(n,0,0,0,.041,.047,.029,4530194),o(n,-e*.003,0,.017,.031,.039,.021,1249037),o(n,-.009,.018,.036,.011,.012,.006,0xfff8ec),o(w,e*.113,.087,.154,.046,.017,.021,h).rotation.z=-e*.26,o(w,e*.061,-.118,.258,.088,.07,.092,3155236);for(let t of[-1,1]){let n=t>0,r=l(f,e*.133,.606,t*.306);o(r,0,-.124,0,n?.074:.093,.182,n?.085:.127,p);let i=l(r,0,-.278,0);d(i,m,.047,[0,.057,0],[0,-.105,n?0:-.066],[0,-.269,0]),o(i,0,-.271,.031,.062,.051,.094,h),D.push({hip:r,shin:i,phase:e*t})}}let O=l(S,0,.061,-.434);d(O,p,.042,[0,0,0],[0,.066,-.178],[0,.214,-.323],[0,.335,-.337]),o(O,0,.34,-.336,.039,.076,.038,m);let k=0,A=0,j=Math.max(0,Math.min(1.45,y-.95));return f.position.set(b+j,0,x),{g:f,head:w,update:function(e){let{t,pet:n}=c,r=f.position,a=Math.hypot(u.x-r.x,u.z-r.z)<2.65,o=n?.animal?.g===f,s=a||o?0:H.smoothstep(Math.sin(t*.82),-.55,.3);k+=e*.61*s,A+=e*9*s,r.x=b+j*Math.cos(k),r.z=x+j*Math.sin(k),r.y=i(r.x,r.z);let l=(a?Math.atan2(u.x-r.x,u.z-r.z):-k)-f.rotation.y;f.rotation.y+=Math.atan2(Math.sin(l),Math.cos(l))*(1-Math.exp(-e*7));let d=.32*Math.sin(f.rotation.y),p=.32*Math.cos(f.rotation.y);S.rotation.x=-Math.atan2(i(r.x+d,r.z+p)-i(r.x-d,r.z-p),.64),S.position.y=.61+.008*Math.sin(t*3)+.018*s*Math.sin(A*2),C.rotation.x=H.damp(C.rotation.x,o?.52:a?-.28:(1-s)*1.22,6,e),w.rotation.z=a?.14*Math.sin(t*2):0,w.rotation.x=o?.19*Math.sin(t*10):.045*Math.sin(t*4),O.rotation.y=Math.sin(t*(a?14:6))*(a?.91:.33);for(let e of T)e.rotation.x=.08*Math.sin(A)*s+(a?.24:0);for(let e of E)e.scale.y=o?.16:t%4.6<.12?.08:1;for(let{hip:e,shin:t,phase:n}of D)e.position.y=.606+i(r.x+e.position.z*Math.sin(f.rotation.y),r.z+e.position.z*Math.cos(f.rotation.y))-r.y,e.rotation.x=n*Math.sin(A)*.31*s,t.rotation.x=.43*Math.max(0,n*Math.cos(A))*s},cx:b,cz:x,loop:j}}function b3({s:e,primitives:t}){let{group:n,oval:r}=t,i=[];for(let t=0;t<18;t++){let a=n(e),o=[];for(let e of[-1,1]){let i=n(a);r(i,e*.087,0,0,.103,.021,.079,t%2?0xffb51d:0xfff3c5),o.push(i)}i.push({g:a,wings:o})}return e=>i.forEach(({g:t,wings:n},r)=>{t.position.set(Math.sin(r*13)*10+Math.sin(e+r)*1.5,1+.32*Math.sin(e*2+r),-6-r*.83+Math.cos(e+r)),t.rotation.y=e+r,n[0].rotation.z=Math.sin(e*24+r)*.94,n[1].rotation.z=-n[0].rotation.z})}var x3=Math.PI;function S3(e,t){let n=(t,n,r=0)=>a3(t,n,1)||Math.abs(t)<7.5&&n>-11&&n<5||e.occupied(t,n,r),r=new Map;return{blocked:n,findDen:function(e,t){for(let r=0;r<=10;r++)for(let i=0;i<24;i++){let a=i*x3/12,o=e+Math.round(r*Math.cos(a)),s=t+Math.round(r*Math.sin(a));if(!n(o,s,2.6))return new W(o,0,s)}return new W(e,0,t)},routeTo:function(e,i,a){let o=[],s=new Set;function c(e,t,i){let a=(e+100)*256+t+100;s.has(a)||(s.add(a),r.has(a)||r.set(a,!n(e,t,.51)),r.get(a)&&o.push({x:e,z:t,parent:i}))}let l=Math.round(e.x),u=Math.round(e.z);for(let t=-2;t<=2;t++)for(let r=-2;r<=2;r++){let i=l+t,a=u+r,o=!0;for(let t=1;t<=18;t++)if(n(e.x+(i-e.x)*t/18,e.z+(a-e.z)*t/18)){o=!1;break}o&&c(i,a,null)}o.sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z));let d=null,f=-1/0,p=Math.hypot(e.x-t.x,e.z-t.z);for(let n=0;n<o.length;n++){let r=o[n],{x:s,z:l}=r,u=Math.hypot(s-i.x,l-i.z),m=Math.hypot(s-e.x,l-e.z),h=Math.hypot(s-t.x,l-t.z)-p,g=a?Math.min(h,26)+Math.min(u,21)+Math.min(m,25):-u;if(g>f&&(d=r,f=g),a?g>=72:u===0)break;if(!(a&&m>35))for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)(e||t)&&c(s+e,l+t,r)}let m=[];for(let e=d;e;e=e.parent)m.push(new W(e.x,0,e.z));return m}}}function C3({own:e,scene:t},n,r,i,a,o,s,c){let l,u=`high`;return{configure:function(o){u=o,o!==`high`&&!l&&(l=w3(e,t,n,r,i,a,c()))},update:function(e,t){if(!l)return;let r=n.position,i=u===`high`;l(i?-1:u===`low`?2:e,t);for(let e of o){let t=i||(e.x-r.x)**2+(e.z-r.z)**2<1156;for(let n of e.crop)n.visible=t}for(let e of s){let t=i||e.snakePos.distanceToSquared(r)<1225;e.snakeHead.visible=t;for(let n of e.coils)n.visible=t}}}}function w3(e,t,n,r,i,a,o){let s=[];for(let e of t.children){if(!e.isInstancedMesh||!e.userData.viewRange)continue;let t=e.instanceMatrix.array.slice(),n=e.instanceColor?.array.slice();e.instanceMatrix.setUsage(dn),e.instanceColor?.setUsage(dn),e.computeBoundingSphere(),s.push({mesh:e,matrix:t,color:n,range:e.userData.viewRange})}function c({mesh:e,matrix:t,color:n,range:r},i,a,o){let s=o<0?1/0:r*(r<26?1-o*.15:1-o*.07),c=s*s,l=e.instanceMatrix.array,u=e.instanceColor?.array,d=0;for(let e=0;e<t.length;e+=16){let r=i-t[e+12],o=a-t[e+14];if(!(r*r+o*o>c)){for(let n=0;n<16;n++)l[d*16+n]=t[e+n];if(n)for(let t=0;t<3;t++)u[d*3+t]=n[e/16*3+t];d++}}e.count=d,e.visible=d>0,d&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,d*16),e.instanceMatrix.needsUpdate=!0,u&&(e.instanceColor.clearUpdateRanges(),e.instanceColor.addUpdateRange(0,d*3),e.instanceColor.needsUpdate=!0))}let l=[...i.flatMap(e=>[e.hen,...e.chicks]),...a],u=new Map;for(let{g:e}of l)e.traverse(t=>{if(!t.isMesh)return;let n=t.geometry.type===`CylinderGeometry`?JSON.stringify(t.geometry.parameters):t.geometry.uuid;u.has(n)||u.set(n,[]),u.get(n).push({g:e,o:t}),t.visible=!1});for(let n of u.values()){let r=e(new ll(n[0].o.geometry,e(new op),n.length));r.instanceMatrix.setUsage(dn),r.frustumCulled=!1,r.castShadow=r.receiveShadow=!0,r.setColorAt(0,n[0].o.material.color),r.instanceColor.setUsage(dn),n.batch=r,t.add(r)}let d=new Uint8Array(4096);for(let e=0;e<1024;e++){let t=((e%32-15.5)**2+((e>>5)-15.5)**2)/240;d.set([255,255,255,Math.round(138*Math.max(0,1-t)**2)],e*4)}let f=e(new wc(d,32,32));f.needsUpdate=!0,f.magFilter=D;let p=new uc(e(new gf(1.28,.9)).rotateX(-Math.PI/2),e(new ys({map:f,transparent:!0,depthWrite:!1,color:3416589})));t.add(p);let m=n.position,h=new W(1/0,0,0),g=new W,_=new W(0,1,0),v=-1;return function(e,t){if(h.distanceToSquared(m)>4||v!==e){h.copy(m),v=e;for(let t of s)c(t,m.x,m.z,e)}for(let{g:t}of l)t.visible=e<0||t.position.distanceToSquared(m)<(e===2?29:37)**2,t.visible&&t.updateMatrixWorld(!0);for(let e of u.values()){let t=e.batch,n=0;for(let{g:r,o:i}of e)r.visible&&(t.setMatrixAt(n,i.matrixWorld),t.setColorAt(n++,i.material.color));t.count=n,t.visible=n>0,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}for(let[t,n]of o)t.visible=e<0||t.position.distanceToSquared(m)<n*n;let{x:i,z:a}=m;p.visible=e>=0&&n.visible,p.position.set(i,t?.15:r(i,a)+.027,a),g.set(r(i-.18,a)-r(i+.18,a),.36,r(i,a-.18)-r(i,a+.18)).normalize(),p.quaternion.setFromUnitVectors(_,g)}}function T3(e,t,n,{blocked:r,findDen:i},a){let{p:o}=a;return[[`cat`,-47,-26,1.47,3.2],[`shiba`,35,55,1.48,2.6],[`deer`,-17,65,1.36,8],[`tanuki`,-65,14,1.6,4.6]].map(([s,c,l,u,d],f)=>{let p=t(e,s,u),m=p.root,h=m.position,g=i(c,l);h.copy(g),h.y=n(h.x,h.z);let _=s===`cat`||s===`shiba`,v=s===`deer`?22:18,y=f*1.91,b=0,x=0,S=0,C=0;return{model:p,home:g,update:function(e){var t;let{catPlaced:i,catQuest:c,pet:l,t:u,carrying:w,sneaking:T}=a;if(s===`cat`&&(i||c>=2||l?.lift&&l.animal.g===m&&u-l.start>1.12)){if(m.visible=w||h.distanceTo(o)<25,i&&!w){let t=Math.atan2(h.x-o.x,h.z-o.z)-m.rotation.y;m.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-e*5))}m.visible&&p.animate(e,i&&l?.animal.g===m?`Interact`:`Idle`,0,0,.8);return}let E=h.distanceTo(o);if(m.visible=E<((t=a.profile)===`low`?25:t===`medium`?35:48),!m.visible)return;b+=e;let D=Math.hypot(g.x-h.x,g.z-h.z),O=l?.animal.g===m,k=_&&(E<2.6||O);!_&&E<d*(T?.48:1)&&(S=b+7,C=0),S&&(E>=v||b>=S)&&(S=0,C=b+5);let A=b<S,j=D>5||Math.sin(b*.72+f)>-.26,M=k||b<C?0:A?s===`deer`?5.4:3.65:j?s===`cat`?.57:.91:0;k||b<C?y=Math.atan2(h.x-o.x,h.z-o.z):A?b>=x&&(y=Math.atan2(o.x-h.x,o.z-h.z)):D>5?y=Math.atan2(h.x-g.x,h.z-g.z):y+=e*(.32+.49*Math.sin(b*.84+f));let N=0;if(M)for(let t of[0,.55,-.55,1.2,-1.2,1.8,-1.8,Math.PI]){let i=y+t,a=Math.sin(i),o=Math.cos(i),s=M*e;if(!r(h.x-a*(s+.12),h.z-o*(s+.12),.26)){h.x-=a*s,h.z-=o*s,h.y=n(h.x,h.z),A&&Math.abs(t)>1&&(x=b+.48),y=i,N=s;break}}let P=y-m.rotation.y;m.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-e*9));let ee=Math.sin(m.rotation.y)*.36,te=Math.cos(m.rotation.y)*.36,F=(e,t)=>Math.atan2(n(h.x+e,h.z+t)-n(h.x-e,h.z-t),.72);p.animate(e,O?`Interact`:N?A?`Run`:`Walk`:`Idle`,F(-ee,-te),F(te,-ee))},g:m,name:s,friendly:_}})}var E3=W,e6=Math.PI;function t6({s:e,primitives:t},n,{soft:r},{blocked:i,findDen:a,routeTo:o},s,c){let{group:l,box:u,oval:d}=t,{p:f,velocity:p}=s;function m(t,a){let m=t.clone(),h=l(e),g=a?2563363:4609064;r(h,0,0,0,.205,.152,.26,g),r(h,0,-.069,-.055,.183,.084,.221,a?0xe54022:0xe6b75d);let _=l(h,0,-.052,-.231);u(_,0,0,-.08,.024,.018,.16,0xd64238);for(let e of[-1,1])r(h,e*.153,.048,-.104,.061,.058,.061,0xffbd29),r(h,e*.18,.049,-.148,.014,.041,.018,1449234),u(_,e*.024,0,-.201,.014,.015,.115,0xd64238).rotation.y=-e*.42;let v=Array.from({length:29},(n,r)=>{let i=.139*(1-.84*(r/29)**3);return d(e,t.x,0,t.z+r*.109,i,i,.176-r*.002,a?[0xc52a18,0xeb4524,0xca281a,1578012,0xffedbd,1578012][r%6]:[g,g,3157273,0xe9a83a,3157273][r%5])}),y={snakeHead:h,coils:v,snakePos:m,snakeHome:t,pursuit:!1,hits:0,until:0,returning:!1},b=0,x=0,S=0,C=0,w=0,T=0,E=[],D=t.clone(),O=t.clone(),k=0;function A(){y.pursuit=!1,y.until?(D.copy(m),E=[]):j()}function j(){D.copy(t),y.pursuit=!1,y.returning=!0,E=o(m,t,!1)}return y.hide=e=>{let n=s.t;y.hits=0,y.pursuit=!1,y.returning=!1,D.copy(m),k=n+1.5,x=0,b=0,y.until=n+e,E=o(m,t,!0)},y.hit=(e=1)=>{let t=s.t;y.lastDamage=t,y.downUntil=y.hits+e>=2?t+1.5:0,c.flash(y),b=t+1.52,c.tone(340+y.hits*390),(y.hits+=e)>=2&&y.hide(120)},y.update=e=>{let t=s.t,r=Math.abs(f.x)<7.5&&f.z>-11&&f.z<5,a=Math.hypot(f.x-m.x,f.z-m.z),o=m.distanceTo(O);y.until&&t>=y.until&&(y.until=0,y.pursuit||j()),y.pursuit&&(r||a>11&&p.length()<=4.1||a>15||o>21)&&(A(),x=t+1);let l=s.sneaking?2.8:p.length()>4.1?14:p.length()>.3?9:5.3;if(!y.pursuit&&!r&&a<l&&t>x&&t>=k&&(O.copy(m),E=[],y.returning=!1,y.pursuit=!0,b=Math.max(b,t+.98),S=0,c.alert()),y.pursuit&&t>=S&&(c.hiss(m),S=t+1.68),y.pursuit&&t>b&&a<.75&&t>=s.safeUntil&&(b=t+1.45,c.hurtDante()&&(A(),x=t+1,c.sendHome())),E.length||y.returning){let n=t<b?0:e*(y.until?6.5:3.8);for(;E.length&&n>0;){let e=E.at(-1),t=e.distanceTo(m);if(t>.001&&(T=Math.atan2(m.x-e.x,m.z-e.z)),w+=Math.min(t,n)*3,t<=n)m.copy(E.pop()),n-=t;else{m.lerp(e,n/t);break}}!E.length&&y.until&&D.copy(m),!E.length&&y.returning&&(y.returning=!1,x=Math.max(x,t+1))}else{let n=y.pursuit?f:new E3(D.x+2.35*Math.cos(t*.33),0,D.z+2.15*Math.sin(t*.33)),r=t<b?0:y.pursuit?4.68:.84;w+=e*r*2.95;let a=Math.atan2(m.x-n.x,m.z-n.z)+.38*Math.sin(w);for(let t of[0,.45,-.45,.94,-.94,1.56,-1.56,2,-2,e6]){let n=a+t,o=m.x-Math.sin(n)*r*e,s=m.z-Math.cos(n)*r*e;if(!i(o,s)){T=n,m.set(o,0,s);break}}}C=H.damp(C,y.pursuit?t<b?.81:.38:.08,8,e),h.position.set(m.x,n(m.x,m.z)+.194+C,m.z),h.rotation.set(.08*Math.cos(5*t),T,.035*Math.sin(w),`YXZ`),_.scale.z=.06+.94*Math.max(0,Math.sin(7*t))**4;let u=h.position;v.forEach((e,t)=>{let r=e.position,i=u.x-r.x,a=u.z-r.z,o=Math.hypot(i,a)||1,s=.103-.036*C*Math.max(0,1-t/10);r.x=u.x-i/o*s,r.z=u.z-a/o*s,r.y=n(r.x,r.z)+.037+e.scale.x+C*Math.max(0,1-(t+1)/10)**1.25,e.rotation.y=Math.atan2(i,a),u=r})},y.route=()=>E,y.resume=(e,t)=>{y.until=e?s.t+e/1e3:0,y.returning=!e,e&&D.copy(m),E=t.map(([e,t])=>new E3(e,0,t))},y}return[m(a(35,-39),!1),m(a(-55,51),!0)]}function n6({s:e,primitives:t},n,r,{blocked:i,findDen:a,routeTo:o},s,c){let{group:l}=t,{p:u,velocity:d}=s;function f(t,f,p,m){let h=t===`boar`,g=h?1.52:1.28,_=null,v=!1,y=n(e,t,m),b=a(f,p),x=y.root.position,S=l(e);x.copy(b),x.y=r(x.x,x.z);let C=0,w=0,T=[],E={maxHealth:h?3:2,root:y.root,modelHead:y.head,snakePos:x,snakeHead:S,coils:y.parts,pursuit:!1,hits:0,until:0,hit(e=1){let t=s.t;t<w||(_=null,E.lastDamage=t,E.downUntil=E.hits+e>=E.maxHealth?t+3:0,c.flash(E),C=t+.96,c.tone(280),(E.hits+=e)>=E.maxHealth&&(E.hits=0,E.pursuit=!1,w=t+3,E.until=t+120,C=0,T=o(x,b,!0).reverse()))},update(e){let{t,inside:n}=s,a=u.x-x.x,l=u.z-x.z,f=Math.hypot(a,l),p=Math.hypot(x.x-b.x,x.z-b.z);if(E.pursuit&&(f>16||p>20||n)&&(E.pursuit=!1,C=t+.45),!E.pursuit&&t>=E.until&&t>=C&&!n&&p<19&&f<(s.sneaking?3:d.length()>4?13:8)&&(E.pursuit=!0,C=t+.85,T=[],c.tone(445,.048),c.alert()),(!E.pursuit||t>=_?.end)&&(_=null),E.pursuit&&f<g-.24&&t>C){v=!v;let e=h?v?1.53:1.7:v?1.33:1.2;_={clip:v?`Attack`:`Attack2`,angle:Math.atan2(-a,-l),impact:t+e*.39,end:t+e},C=_.end+.38}if(_&&t>=_.impact){_.impact=1/0;let e=-a*Math.sin(_.angle)-l*Math.cos(_.angle);f<g&&e>=f*.45&&t>=s.safeUntil&&c.hurtDante()&&(E.pursuit=!1,_=null,C=t+2,c.sendHome())}for(t>=w&&w&&(w=0,T=o(x,b,!1).reverse());T.length&&Math.hypot(T[0].x-x.x,T[0].z-x.z)<.32;)T.shift();let m=t<E.until?6:3.4,D=E.pursuit?u:T[0]||new W(b.x+m*Math.cos(t*.32),0,b.z+m*Math.sin(t*.32)),O=D.x-x.x,k=D.z-x.z,A=t<C?0:E.pursuit?5.35:w?6.2:p>8?3:1.22,j=Math.min(A*e,Math.hypot(O,k)),M=_?.angle??Math.atan2(-O,-k),N=0;for(let e of[0,.44,-.44,.89,-.89,1.4,-1.4,1.8,-1.8]){let t=M+e,n=x.x-j*Math.sin(t),a=x.z-j*Math.cos(t);if(!i(n,a,.12)){x.set(n,r(n,a),a),M=t,N=j;break}}let P=y.root.rotation;P.y+=Math.atan2(Math.sin(M-P.y),Math.cos(M-P.y))*(1-Math.exp(-e*12));let ee=Math.sin(P.y)*.34,te=Math.cos(P.y)*.34,F=(e,t)=>Math.atan2(r(x.x+e,x.z+t)-r(x.x-e,x.z-t),.68),ne=_?.clip||(t<E.lastDamage+.43?`Hit`:N?A>2?`Run`:`Walk`:`Idle`);f<53&&y.animate(e,ne,F(-ee,-te),F(te,-ee),ne===`Run`?1.17:1),S.position.copy(x),S.position.y+=.62}};return E.update(0),E}return{fox:f(`fox`,-63,-58,1.57),boar:f(`boar`,59,-24,1.53)}}function r6(e,t,n){let r=[...e,t,n];for(let e of r){e.lastDamage=-10,e.downUntil=0;let t=(e,t)=>({center:e,radius:t,previous:new W});e.hurtParts=e.modelHead?[t(()=>e.modelHead.getWorldPosition(new W),.24),...[-.3,0,.3].map(n=>t(()=>e.snakeHead.position.clone().add(new W(0,-.08,n).applyAxisAngle(new W(0,1,0),e.root.rotation.y)),.26))]:[t(()=>e.snakeHead.position,.25),...e.coils.map(e=>t(()=>e.position,Math.max(.063,e.scale.x+.018)))]}return r}function i6(e,t,n){if(n)for(let t of e)for(let e of t.hurtParts)e.previous.copy(e.center());for(let n of e)n.update(t);return e.some(e=>e.pursuit)}function a6({boar:e,fox:t,snakes:n,ducks:r},i){return{boarRest:Math.max(0,e.until-i),boarHits:e.hits,foxRest:Math.max(0,t.until-i),foxHits:t.hits,snakes:n.map(e=>e.until||e.returning||e.hits?{hits:e.hits,ms:Math.max(0,Math.round((e.until-i)*1e3)),x:e.snakePos.x,z:e.snakePos.z,route:e.route().map(e=>[e.x,e.z])}:null),restingDucks:r.map(e=>e.downUntil>i?[e.g.position.x,e.g.position.z,e.g.rotation.y,Math.round((e.downUntil-i)*1e3)]:null)}}function o6({boar:e,fox:t,snakes:n,ducks:r},i,a,o,s){e.until=Number.isFinite(i.boarRest)?H.clamp(i.boarRest,0,120):0,e.hits=Number.isFinite(i.boarHits)&&i.boarHits>=0&&i.boarHits<e.maxHealth?i.boarHits:0,t.until=Number.isFinite(i.foxRest)?H.clamp(i.foxRest,0,120):0,t.hits=[.5,.75,1,1.25,1.5,1.75].includes(i.foxHits)?i.foxHits:0,n.forEach((e,t)=>{let n=i.snakes?.[t];if(!n||[.5,.75,1,1.25,1.5,1.75].includes(n.hits)&&(e.hits=n.hits,!n.ms&&!n.route?.length))return;let{ms:r,x:a,z:c,route:l}=n,u=(e,t)=>Number.isFinite(e)&&Number.isFinite(t)&&!s(e,t);!u(a,c)||!Number.isInteger(r)||r<0||r>12e4||!Array.isArray(l)||l.length>512||!l.every(e=>Array.isArray(e)&&u(...e))||(e.snakePos.set(a,0,c),e.resume(r,l),e.coils.forEach((e,t)=>e.position.set(a,o(a,c),c+t*.103)))}),r.forEach((e,t)=>{let n=i.restingDucks?.[t];if(!Array.isArray(n)||n.length!==4||!n.every(Number.isFinite))return;let[r,s,c,l]=n;a3(r,s)||l<=0||l>12e4||(e.g.position.set(r,o(r,s),s),e.g.rotation.y=c,e.downUntil=a+l/1e3,e.update(0))})}var s6=new W(0,1,0);function c6({sneaking:e,running:t,tired:n,carrying:r,pressing:i,sword:a,tree:o}){return e&&!o?1.32:n?2.65:r?3.75:i?o?2.35:3.15:a?o?2.35:t?4.7:3.15:o?2.65:t?6.6:3.75}var l6=class{velocity=new W;delta=new W;direction=new W;back=new W;lateral=new W;constructor(e,t,n){this.model=e,this.collisions=t,this.doors=n}step(e,t){let{x:n,z:r,yaw:i,amount:a,tree:o,blocked:s,pressing:c,focused:l}=t,{model:u,velocity:d,delta:f,direction:p,back:m,lateral:h,doors:g}=this,_=u.position;if(p.set(n,0,r).normalize().applyAxisAngle(s6,-i),o){m.set(_.x-o.x,0,_.z-o.z);let e=m.length();m.normalize(),h.set(m.z,0,-m.x),p.copy(h).multiplyScalar(n).addScaledVector(m,r).normalize(),(e<=7&&r<0||e>=14.45&&r>0)&&p.copy(h).multiplyScalar(n)}if(s||g.some(e=>e.swing&&!e.entry))d.setScalar(0);else{let i=a>.12?Math.min(1,a*1.55):1;d.lerp(p.multiplyScalar(i).multiplyScalar(c6(t)),1-Math.exp(-e*(n||r?17:26)))}f.copy(_),this.collisions.move(_,d,e,g),f.subVectors(_,f);let v=f.length()/Math.max(.001,e);if(o)u.rotation.y=Math.atan2(_.x-o.x,_.z-o.z);else if(!c&&!l&&v>.09){let t=Math.atan2(-f.x,-f.z)-u.rotation.y;u.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*(1-Math.exp(-20*e))}return v}},{smoothstep:u6,clamp:d6,lerp:f6}=H,p6=W,m6=Math.PI,h6=new p6(0,-1,0),g6=new p6(0,0,1);function _6(e,t,n,r,i){return u6(e,t,n)*(1-u6(e,r,i))}function v6(e,{time:t,stealth:n=0,lateral:r=0,advance:i=1,brace:a=0,shift:o=0,walk:s=0,move:c=0,run:l=0,idle:u=1,armed:d=!1,draw:f=0,power:p=0,release:m=10,elevation:h=0}){let{body:g,arms:_,elbows:v,legs:y,knees:b,feet:x,eyes:S,head:C,spine:w,chest:T,fringe:E,bagRoot:D,sling:O,pouch:k,bands:A}=e,j=m<.5,M=j?1-u6(m,.13,.5):0,N=Math.max(f,M),P=j?Math.sin(Math.min(1,m/.22)*m6)*p:0,ee=p*N,te=j?p*(1-u6(m,0,.078)):ee,F=u*(1-c)*(1-N),ne=t%10,re=Math.sin(t*m6*.6-.56)+.18*Math.sin(t*m6*1.2-.4),ie=_6(ne,1.2,2.05,3.1,4.3)-.74*_6(ne,6.2,7.4,8.23,9.6),ae=_6(ne,4.48,4.99,5.33,6.14),oe=Math.sin(s)*c,se=Math.cos(2*s)*c,I=F*Math.sin(t*m6*.4),ce=(.28+.35*ee)*N,le=.063*N+.013*P,ue=-.12*n-(.068*c+.145*l+.062*N);g.position.set(.018*Math.cos(s)*c+.023*I+N*.022,-.035*oe*oe+.014*l-le-.074*a,-o),g.rotation.set(ue,ce+.063*oe,.023*oe-.014*I-.036*N,`YXZ`),w.scale.set(1+.007*F*re,1+.033*F*re,1+.025*F*re),w.rotation.set(.012*F*re,.047*oe,.009*I),C.rotation.set(-ue*.82+.021*re*F+.025*se+h*.55*N-.042*P,-.088*oe+.217*ie*F-ce*.92,-.031*oe+.045*ie*F+.076*N,`YXZ`),E.rotation.set(.019*Math.sin(t*m6*.6)+.061*l*Math.sin(s*2-.63)+.054*P,.022*oe,.017*Math.sin(t*m6*.8)+.041*oe),D.rotation.set(.119*oe+.065*l*Math.sin(s-.68),.73+.095*oe,-.047+.082*oe+.042*se),D.position.set(-.288-.014*l,.707+.016*l*Math.sin(s*2-.52),-.129);let de=Math.min(1,c*2.15);if(n){let e=n*(1-.44*N);g.position.y-=n*(.176+.009*se-.005*re),g.position.x-=.036*n*de*Math.cos(s),w.rotation.x-=e*(.36+.018*re),w.rotation.y+=.09*e*oe,C.rotation.x+=e*(.29-.014*re),C.rotation.y-=.09*e*oe,D.rotation.x+=.28*e}let fe=1;for(let e of[1.12,3.88,4.16,7.21,9.34])fe=Math.min(fe,u6(Math.abs(ne-e),.014,.107));S.forEach((e,t)=>{e.scale.y=Math.max(.043,fe*(1-N*(t?.14:.36))),e.userData.iris.position.x=(t?-.012:.012)-.006*ie*F,e.userData.iris.position.y=.002+h*.016*N+.003*ae*F}),e.setSmile(.42*F*ae+.26*l);for(let e=0;e<2;e++){let t=e?1:-1,u=s+e*m6,d=Math.sin(u)*c,f=Math.max(0,Math.cos(u))*c,p=y[e],m=x[e];p.position.y=0;let h=Math.asin(.985*Math.sin(u))/Math.asin(.985),S=f6(d*(.193+.077*l),.195*h*de+.035*t*(1-de),n),C=-o-t*.102*a*(1-c)+i*S+t*.103*N*(1-.73*c),w=f6(f*(.098+l*(.089-.038*Math.sin(u))),.054*de*Math.max(0,Math.cos(u))**2,n),T=-b[e].position.y,E=-m.position.y,D=.456+g.position.y-w,O=d6(Math.hypot(C,D),.15,T+E),k=Math.acos(d6((O*O-T*T-E*E)/(2*T*E),-1,1)),A=Math.atan2(C,D)+Math.atan2(E*Math.sin(k),T+E*Math.cos(k));if(p.rotation.set(A-ue,-ce*.57,t*(.023+.17*N+.1*n)-.32*r*d,`YXZ`),b[e].rotation.x=-k,m.rotation.set(k-A+f6(.21*i*d-f*(.2+.035*l),-.08*f,n),-t*(.07+.17*N),0),_[e].scale.setScalar(1),_[e].rotation.set(-d*(.57+.46*l)-.13-.19*c-.29*l+.034*re*F,t*(.11*l+.04*c),t*((e?.19:.41)+.025*re*F+.05*c)),v[e].rotation.set(.22+.27*c+.91*l-.16*d+.038*re*F,0,0),n){let r=de*Math.sin(u-.22);_[e].rotation.x=f6(_[e].rotation.x,.26-.39*r+.11*t,n),_[e].rotation.z=f6(_[e].rotation.z,t*(.34-.08*r),n),v[e].rotation.x=f6(v[e].rotation.x,1.22-.18*r+.09*t,n)}}if(O.visible=d,O.scale.setScalar(d?1:1e-4),!d){O.position.set(0,.8,0);return}let pe=new q;for(let t of[e.pelvis,w,T])t.updateMatrix(),pe.multiply(t.matrix);let me=new p6(0,-.242,0);_[1].updateMatrix(),v[1].updateMatrix(),me.applyMatrix4(v[1].matrix).applyMatrix4(_[1].matrix).applyMatrix4(pe);let he=new cr().setFromEuler(new ci(h-ue,-ce,-.1*N,`YXZ`)),ge=new p6(.038,1.017+.045*ee,-.347-.218*ee).applyAxisAngle(new p6(0,1,0),-ce);ge.y+=.25*h+.042*P;let _e=me.clone().lerp(ge,N);if(O.quaternion.setFromEuler(new ci(-.5+.34*oe,0,-.45)).slerp(he,N),O.position.copy(_e).add(new p6(0,.085,0).applyQuaternion(O.quaternion)),k.position.set(-.104-.205*te,.114-.104*te,.078+.319*te),N||k.position.set(0,.15,.037),A.forEach(e=>{let t=k.position.clone().sub(e.position);e.scale.z=t.length(),e.quaternion.setFromUnitVectors(g6,t.normalize())}),!N)return;let ve=pe.invert();for(let e=0;e<2;e++){let t=e?_e:new p6(-.104-.205*ee-.065*P,.114-.104*ee,.078+.319*ee+.097*P).applyQuaternion(O.quaternion).add(O.position),n=_[e],r=v[e],i=t.applyMatrix4(ve).sub(n.position),a=i.length(),o=d6(a/.475,1,1.14),s=d6(a/o,.015,.4759);i.normalize();let c=new p6(e?.49:-1,e?-1:-.66+.73*ee,e?.1:.59);c.addScaledVector(i,-c.dot(i)).normalize();let l=(s*s+.234**2-.242**2)/(2*s),u=i.clone().multiplyScalar(l).addScaledVector(c,Math.sqrt(Math.max(0,.234**2-l**2))),d=i.clone().multiplyScalar(s).sub(u),f=new cr().setFromUnitVectors(h6,u.normalize());d.applyQuaternion(f.clone().invert());let p=e?1:u6(N,.05,.84);n.scale.setScalar(f6(1,o,p)),n.quaternion.slerp(f,p),r.quaternion.slerp(new cr().setFromUnitVectors(h6,d.normalize()),p)}}function y6(e,t,n,r){if(r<=0)return;let i=e.arms[t],a=e.elbows[t],o=e.chest.worldToLocal(n).sub(i.position),s=o.length(),c=d6(s/.49,1,1.1),l=d6(s/c,.04,.489);o.normalize();let u=new p6(t?.75:-.75,-1,.3);u.addScaledVector(o,-u.dot(o)).normalize();let d=(l*l+.234**2-.256**2)/(2*l),f=o.clone().multiplyScalar(d).addScaledVector(u,Math.sqrt(Math.max(0,.234**2-d**2))),p=o.multiplyScalar(l).sub(f),m=new cr().setFromUnitVectors(h6,f.normalize());i.scale.setScalar(f6(1,c,r)),i.quaternion.slerp(m,r),a.quaternion.slerp(new cr().setFromUnitVectors(h6,p.normalize().applyQuaternion(m.invert())),r)}var b6=W,x6=Math.PI;function S6(e,t){let{body:n,model:r,pelvis:i,feet:a,legs:o,knees:s,head:c,arms:l,elbows:u}=e,d=0,f=0,p=0,m=0,h=0,g=new b6(0,1,0),_=new b6;return{orient:function(e,t,n,i){if(t){if(!n){let n=Math.atan2(-t.x,-t.z)-r.rotation.y;r.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-e*22))}h=H.damp(h,H.clamp(Math.atan2(t.y-1.18,Math.hypot(t.x,t.z)),-.36,.63),17,e)}else i>.2&&(h=H.damp(h,0,14,e))},animate:function(t,{speed:n,delta:i,t:a,pet:o,rest:s,aim:c,press:u,armed:v,draw:y,power:b,released:x,shot:S,stroke:C,sneaking:w,focused:T,carrying:E}){p=H.damp(p,H.clamp((n-3.75)/2.85,0,1),13,t);let D=w&&!o&&!c&&!s&&!E;(m=s||o?0:H.damp(m,+!!D,10,t))<.001&&(m=0),f+=t*(n>.1?Math.min(19.5,H.lerp(n*3.52+1.42,n*x6/.39,m)):0),d=H.damp(d,Math.min(1,n/2.8),15,t),_.copy(i).applyAxisAngle(g,-r.rotation.y).normalize();let O=!!(u||c||T);v6(e,{stealth:m,brace:C.brace,shift:C.shift,lateral:O?_.x:0,advance:O?-_.z:1,time:a,walk:f,move:d,run:p*d,idle:o||s||c?0:1,armed:v,draw:y,power:b,release:x,elevation:h}),S&&(l[1].rotation.x=2.6*Math.max(0,1-S.time*1.6))},sword:function(t,{age:n,wind:i,hit:a,high:o,low:s,rebound:p},m,h,g){n<.4&&(r.rotation.y=g);let _=m===2,v=m===1&&!h,y=_?.39*i-.32*a:v?-.44*i+.26*a:-.59*i+.34*a;e.spine.rotation.y+=y,e.spine.rotation.x+=.12*i-.31*a,e.spine.rotation.z+=.09*i-.09*a,c.rotation.y-=y*.74,c.rotation.x+=.14*a,l[0].rotation.x+=.78*i-.65*a,l[0].rotation.z-=.3*a,u[0].rotation.x+=.42*i,l[1].rotation.set(.26+.08*Math.sin(f)*d+1.98*o+.94*s+.1*p,-.32*o-.07*s,.21-.18*o-.29*s,`YXZ`),u[1].rotation.set(.37+.35*o-.22*s,0,0),t.rotation.set(-1.14-2.01*o-1.98*s+.09*p,0,-.28*o+.13*s),v?(l[1].rotation.x-=.78*o,t.rotation.x+=.32*o+.14*s,l[1].rotation.y-=.45*o):_?(l[1].rotation.y+=.91*o-.44*s,l[1].rotation.x-=.56*o,t.rotation.x+=.24*o+.12*s):m===3&&(l[1].rotation.x+=.22*o,e.spine.rotation.x-=.06*a)},react:function(t,r,i,a){if(t-r<.42){let e=(t-r)/.42,i=Math.sin(Math.PI*Math.sqrt(e))*(1-e);n.rotation.x+=.33*i,n.rotation.z-=.21*i,c.rotation.x-=.29*i,l[0].rotation.z-=.68*i}if(t<i){let n=Math.min(1,(i-t)*2);e.spine.rotation.x-=n*(.28+.048*Math.sin(9*t)),c.rotation.x-=n*.13,a&&(l[1].rotation.x-=.21*n)}},plantFeet:function(){let e=new b6,c=new q,l=[];n.updateMatrix(),i.updateMatrix(),r.updateMatrix();function u(n,r){return e.set(n,-.063,r).applyMatrix4(c),e.y-t(e.x,e.z)}for(let d=0;d<2;d++){let f=a[d],p=o[d],m=s[d];p.updateMatrix(),m.updateMatrix();function h(){f.updateMatrix(),c.copy(r.matrix).multiply(n.matrix).multiply(i.matrix).multiply(p.matrix).multiply(m.matrix).multiply(f.matrix)}h();let g=(n,r)=>(e.set(n,-.063,r).applyMatrix4(c),t(e.x,e.z)),_=Math.atan2(g(0,-.21)-g(0,.1),.31),v=Math.atan2(g(.09,-.06)-g(-.09,-.06),.18);f.rotation.x+=H.clamp(_,-.54,.54),f.rotation.z=H.clamp(v,-.54,.54)-n.rotation.z,h();let y=1/0;for(let e of[-.082,0,.082])for(let t of[-.21,-.06,.1])y=Math.min(y,u(e,t));l.push(y)}let p=Math.min(...l);n.position.y+=.001-p;for(let e=0;e<2;e++){let t=Math.max(0,(e?-1:1)*Math.cos(f))*Math.min(1,d*(1+m));o[e].position.y=-Math.min(.166,Math.max(0,l[e]-p-.15*t))}let h=(o[0].position.y+o[1].position.y)*.5;if(h<0){for(let e of o)e.position.y-=h;n.position.y+=h*n.matrix.elements[5]}},stop(){d=0}}}var C6=W,w6=Math.PI,T6=H.smoothstep;function E6(e,{s:t,own:n,primitives:r},i){let{group:a,mesh:o}=r,{sling:s,model:c,body:l,head:u,arms:d,elbows:f,legs:p,knees:m,feet:h,eyes:g,eyelids:_,bagRoot:v}=e,y=c.position,b;function x(r){if(r&&!b){b=a(t);for(let[t,n]of e.sandals.entries()){let e=n.clone(),r=-3.97+t*.26,a=1.81+t*.034;e.position.set(r,i(r,a)+.064,a),e.rotation.y=w6+.12-t*.23,b.add(e)}let r=-3.89,s=2.55,c=a(b,r,i(r,s)+.003,s);c.rotation.y=-.28;let l=v.clone();l.rotation.set(w6/2,0,0),l.position.set(0,.058,.088),c.add(l);let u=new gu([[-.09,.045,0],[-.17,.016,.14],[-.09,.012,.29],[.11,.012,.26],[.16,.016,.12],[.09,.045,0]].map(e=>new C6(...e)));o(c,n(new xf(u,20,.012,5,!1)),0,0,0,1,1,1,8798250)}b&&(b.visible=r),e.satchel.visible=!r;for(let t of e.sandals)t.visible=!r}function S(t,n){let r=t.amount,i=T6(r,0,.19),a=T6(r,.15,.39),o=T6(r,.55,.81),s=T6(r,.68,1),v=Math.sin(w6*a),b=Math.sin(w6*o),S=-w6/2-t.facing;c.rotation.y=t.facing+i*Math.atan2(Math.sin(S),Math.cos(S))+o*w6/2;let C=-.21*v-.055*a*(1-s)+.22*b+s*w6/2,w=new C6(-3.93,0,2.18).sub(y);w.y=0,w.multiplyScalar(i),w.x-=.46*a+.81*o,w.z+=.29*o,w.y=.527+(1.053-y.y-.527)*a+.15*v+.045*b,l.position.copy(w.applyAxisAngle(new C6(0,1,0),-c.rotation.y)),l.position.y-=.527*Math.cos(C),l.position.z-=.527*Math.sin(C),l.rotation.set(C,0,0),x(a>.32),e.spine.rotation.x=s*(-.23-.017*n)-.06*b,e.neck.rotation.x=s*(-.76+.029*n),u.rotation.set(.67*s-.13*a*(1-s)-.11*v,-.23*s-.19*b,.035*s);for(let e=0;e<2;e++){let t=e?1:-1,n=T6(r,.51+e*.035,.69+e*.035),i=Math.sin(w6*n);p[e].rotation.x=1.53*a-C+.37*i+.24*n*(1-s)+s*(e?.32:.045)+.041*s,p[e].rotation.z+=t*(.08*a+.09*b+s*(e?.15:-.025)),m[e].rotation.x=-1.53*a+n*1.53+s*(e?-.91:-.42)-.47*i-.44*n*(1-s),h[e].rotation.x=.12*v+.15*i+s*(e?.12:.06),d[e].rotation.z=t*(.17+.23*a+.23*b+s*(e?-.22:-.06)),d[e].rotation.x=-.13-.34*v-.24*b+.16*a+s*(e?.41:-.175),f[e].rotation.x=.22+.2*v+.13*b+s*(e?1.06:-.175),e&&(d[e].rotation.y=1.01*s),_[e].visible=s>.85,g[e].visible=!_[e].visible}}return function(e,t,n){let r=e.nap,i=r?e.leaving?-1/1.95:1/2.22:e.leaving?-1.6:1.32;e.amount=H.clamp(e.amount+t*i,0,1);let a=Math.sin(n*(r?1.85:2.4));if(r)S(e,a);else{let t=T6(e.amount,0,1),r=Math.sin(t*w6),i=w6/2-e.facing;c.rotation.y=e.facing+t*Math.atan2(Math.sin(i),Math.cos(i));let o=t*.09;l.position.copy(new C6(3.24,.968+.009*a,2).sub(y).multiplyScalar(t).applyAxisAngle(new C6(0,1,0),-c.rotation.y)),l.position.y+=.527*(1-t)-.527*Math.cos(o)+r*.22,l.position.z-=.527*Math.sin(o),l.rotation.set(o,0,0),u.rotation.set(-.045*t,.14*t*Math.sin(n*.88),t*.044*a);for(let e=0;e<2;e++)p[e].rotation.x=t*1.47,m[e].rotation.x=t*(-1.51+.1*Math.sin(3*n+e)),h[e].rotation.x=t*.1,d[e].rotation.z=(e?1:-1)*t*.14,d[e].rotation.x=t*.38,f[e].rotation.x=.21+.82*t,_[e].visible=!1,g[e].visible=!0;v.position.x=-.288-.19*t,v.position.y=.707+.12*t}s.visible=!1,e.amount===0&&e.leaving&&l.position.set(0,0,0)}}function eb(e){let t=e(new ru),n=e(new ou(1)),r={};function i(t,n,i,a,o,s,c,l,u){let d=new uc(n,r[u]??=e(new ap({color:u,flatShading:!0})));return t.add(d),d.position.set(i,a,o),d.scale.set(s,c,l),d.castShadow=d.receiveShadow=!0,d}return{group:function(e,t=0,n=0,r=0){let i=new ta;return e.add(i),i.position.set(t,n,r),i},cube:t,mats:r,wood:8405800,leaf:5670196,cream:0xffdda1,blue:2653824,mesh:i,box:(e,...n)=>i(e,t,...n),oval:(e,...t)=>i(e,n,...t),pot:(t,n,r,a,o,s,c,l=.75)=>i(t,e(new iu(1,l,1,12)),n,r,a,o,s,o,c)}}function tb(e){let t=e(new yf(1,32,22)),n=new Map;function r(t,r,i,a=0,o=0,s=0){n.has(i)||n.set(i,e(new ap({color:i,roughness:.76})));let c=new uc(r,n.get(i));return t.add(c),c.position.set(a,o,s),c.castShadow=!0,c}return{part:r,shape:function(t,n,i,...a){let o=r(t,e(new hf(a.map(([e,t])=>new U(t,e)),36)),n);return o.scale.z=i,o},soft:function(e,n,i,a,o,s,c,l){let u=r(e,t,l,n,i,a);return u.scale.set(o,s,c),u}}}function nb(e,t,n){let r=new Map;for(let t of e.children.slice()){if(!t.isMesh||t.isInstancedMesh||t===n.mesh)continue;let e=(t.geometry.type===`CylinderGeometry`?JSON.stringify(t.geometry.parameters):t.geometry.uuid)+t.material.uuid;r.has(e)||r.set(e,[]),r.get(e).push(t)}for(let n of r.values()){if(n.length<4)continue;let r=t(new ll(n[0].geometry,n[0].material,n.length));n.forEach((t,n)=>{t.updateMatrix(),r.setMatrixAt(n,t.matrix),e.remove(t)}),n.every(e=>e.scale.x<1&&e.scale.y<1&&e.scale.z<1)&&(r.userData.viewRange=27),r.castShadow=r.receiveShadow=!0,e.add(r)}}var rb=e=>Math.max(0,Math.min(1,e));function ib(e){return(e=rb(e))*e*(3-2*e)}function ab(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function ob(e,t){let n=Math.floor(e),r=Math.floor(t),i=ib(e-n),a=ib(t-r);return((1-i)*ab(n,r)+i*ab(n+1,r))*(1-a)+((1-i)*ab(n,r+1)+i*ab(n+1,r+1))*a-.5}function sb(e){let t=new Uint8Array(262144);for(let e=0;e<256;e++)for(let n=0;n<256;n++){let r=n/16+.058*Math.sin(e*Math.PI/8),i=e/16+.045*Math.sin(n*Math.PI/4),a=Math.floor(r),o=Math.floor(i),s=9,c=9,l=0;for(let e=o-1;e<=o+1;e++)for(let t=a-1;t<=a+1;t++){let n=ab(t&15,e&15),a=r-t-.13-.74*n,o=i-e-.13-.74*ab((t&15)+57,e&15),u=a*a+o*o;u<s?(c=s,s=u,l=n):u<c&&(c=u)}let u=Math.sqrt(c)-Math.sqrt(s),d=ab(n,e),f=203+36*(d-.5)+13*(l-.5),p=(1-ib(u*10))*(.4+.6*ab(n>>3,e>>3)),m=(n+e*256)*4;t[m]=f-132*p+17*Math.max(0,1-Math.abs(u-.12)*18),t[m+1]=f+(l-.5)*29,t[m+2]=f+(d>.97?23:d<.035?-30:0),t[m+3]=255}for(let e=0;e<1720;e++){let n=ab(e,52)*256|0,r=ab(e,53)*256|0,i=ab(e,54)>.5?1:-1;for(let e=0;e<4;e++){let a=((r+e&255)*256+(n+(e>>1)*i&255))*4;t[a+1]=e<2?244:157}}let n=e(new wc(t,256,256));return n.wrapS=n.wrapT=x,n.generateMipmaps=!0,n.minFilter=k,n.magFilter=D,n.needsUpdate=!0,n}function cb(e,t,n,r,i,a){let o=i?160:r?200:240,s=180/o,c=o+1,l=a(new gf(180,180,o,o));l.rotateX(-Math.PI/2);let{position:u,uv:d}=l.attributes,f=new Float32Array(c*c*3),p=new Z(6921539),m=new Z(4684861),h=new Z(0xb9b951),g=new Z(0xb26638),_=new Z(0xd79450),v=new Z(0xe7ad69),y=new Z,b=new Z;function x(e,n){for(let[r,i,a,o]of t){let t=1-((e-r)**2+(n-i)**2)/(a*a);if(t>0)return o*t*t}return 0}let S=new Uint8Array(c*c),C=new Uint8Array(c*c);function w(e,t){let n=ib((ob(e*.069+7,t*.081-3)+.07)/.55);return Math.sin(e*.134+t*.09)+Math.cos(t*.16)+.25*Math.cos(e*.6-t*.4)+.44*ob(e*.34,t*.34)+.17+1.38*n}for(let e=0;e<c;e++)for(let t=0;t<c;t++){let r=e*c+t,i=t*s-90,a=e*s-90,l=ob(i*.14,a*.14),T=ob(i*.43,a*.43),E=ab(t,e)-.5,D=x(i,a),O=ib(Math.max(Math.abs(i)-8,Math.abs(a+6)-13)/6),k=ib((D-.2)/1.8)*ib((.12-Math.abs(ob(i*.27,a*.15)))/.12),A=D+(.16*l+.06*T+.025*E-.115*k)*O*ib((87-Math.max(Math.abs(i),Math.abs(a)))/5);u.setXYZ(r,t===0?-154:t===o?154:i,A,e===0?-154:e===o?154:a),d.setXY(r,(i+.31*T)/7.4,(a+.32*l)/7.4);let j=Math.hypot(i+.19*a-.24*Math.sin(a*.7),Math.max(0,a+4,-20-a)),M=Math.hypot((a-n(i))*.9,Math.max(0,3-i,i-48)),N=Math.hypot((i+5.7-.82*(a+11.6))*.77,Math.max(0,a+4.9,-12-a)),P=1-ib((Math.min(j-1.01,M-1.1,N-.7,Math.hypot(i-48,a-n(48))-2.38,Math.hypot(i-3,a+14)-1.89)+.52*T+.31*E+.28*l+.16)/.93),ee=1-ib(Math.max(Math.abs(i+.5)-6.5,Math.abs(a)-4.5)+T),te=w(i,a)+l*.59+k*.8;y.copy(m).lerp(p,ib(.75+l+.35*T)).lerp(h,ib((te+.42)/1.6)),b.copy(g).lerp(_,rb(.51+T+.47*l));let F=Math.max(ee,ib((te-.83)/.76));S[r]=Math.round(255*F),C[r]=Math.round(255*P),y.lerp(b,F),y.lerp(v,P*.96).multiplyScalar(1+.08*E+.12*T-.2*k),y.toArray(f,r*3)}l.setAttribute(`color`,new vo(f,3)),l.computeVertexNormals();let T=a(new ap({map:sb(a),vertexColors:!0,roughness:1,flatShading:!0}));T.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
   vec3 grains = texture2D(map, vMapUv).rgb;
   float redness = vColor.r - vColor.g;
   float bare = smoothstep(.015,.21,redness);
   float baked = bare*(1.0-smoothstep(.22,.42,vColor.g));
   float textureValue = mix(mix(grains.g,grains.b,bare),grains.r,baked);
   diffuseColor.rgb *= textureValue*1.245;
  `)};let E=new uc(l,T);return E.name=`Sertão`,E.receiveShadow=!0,e.add(E),{height:function(e,t){let n=(e+90)/s,r=(t+90)/s;if(n<0||n>=o||r<0||r>=o)return 0;let i=Math.floor(n),a=Math.floor(r),l=n-i,d=r-a,f=a*c+i;return l+d<=1?u.getY(f)*(1-l-d)+u.getY(f+1)*l+u.getY(f+c)*d:u.getY(f+c+1)*(l+d-1)+u.getY(f+1)*(1-d)+u.getY(f+c)*(1-l)},hill:x,contact:function(e,t,n,r){let i=(e+90)/s,a=(t+90)/s,l=n/s;for(let e=Math.max(0,Math.ceil(a-l));e<=Math.min(o,a+l);e++)for(let t=Math.max(0,Math.ceil(i-l));t<=Math.min(o,i+l);t++){let n=1-((t-i)**2+(e-a)**2)/(l*l);if(n<=0)continue;let o=(e*c+t)*3,s=1-r*n*n;f[o]*=s,f[o+1]*=s,f[o+2]*=s}},dryness:w,surface:function(e,t){let n=(e+90)/s,r=(t+90)/s;if(n<0||n>=o||r<0||r>=o)return`grass`;let i=Math.floor(n),a=Math.floor(r),l=n-i,u=r-a,d=a*c+i;function f(e){return l+u<=1?e[d]*(1-l-u)+e[d+1]*l+e[d+c]*u:e[d+c+1]*(l+u-1)+e[d+1]*(1-u)+e[d+c]*(1-l)}return f(C)>120?`sand`:f(S)>120?`earth`:`grass`},mesh:E}}function lb({s:e,own:t,rand:n},r,i){for(let e=0;e<1254;e++)n();let a=[[-20,-10,11,3.3],[17,6,10,2.8],[-7,23,13,4.7],[-32,-37,18,6],[10,-46,15,5.3],[36,-5,13,4],[60,-56,14,5],[-59,14,18,6],[41,33,19,6],[-32,53,17,5],[9,65,17,6],[69,3,15,4],[-63,-58,18,7],[63,64,16,6]],o=e=>-14-(e-3)*.41+1.75*Math.sin((e-3)*.21),s=cb(e,a,o,r,i,t);return{hills:a,trail:o,ground:s.height,land:s,duckSpots:[[-4,-9],[13,-17],[-19,3],[6,15],[-24,-27],[30,-27],[48,-21],[-12,39],[24,27],[-53,24],[56,17],[-8,-45],[65,-45],[-36,-59],[35,60]]}}function ub({s:e,rand:t,primitives:n},{ground:r,trail:i},a){let{box:o,oval:s}=n;for(let n=0;n<63;n++){let c=3+n*.72,l=i(c);t();for(let i of[-1,1]){let u=l+i*(1.9+t()*.4);n%4==0&&a(c,r(c,u),u,.56,.31,.48,n+(i+1)/2);for(let n=0;n<3;n++){let a=.31+t()*.31;o(e,c+n*.12,r(c+n*.12,u)+a/2,u,.02,a,.02,5734963),s(e,c+n*.12,r(c+n*.12,u)+a,u,.084,.08,.085,i>0?0xffd648:0xfff0c3)}}}}var db=W,fb=Math.PI;function pb(e,t,n,r,i){let a=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]];for(let o=0;o<4;o++){let[s,c]=a[o],[l,u]=a[o+1];function d(e,t=0){let n=i*(s+(l-s)*e/48),a=i*(c+(u-c)*e/48);return new db(n,r(n,a)+t,a)}let f=new db((l-s)/2,0,(u-c)/2),p=[];function m(e,t,n,r){let i=e.clone().lerp(t,.5),a=t.clone().sub(e),o=new cr().setFromUnitVectors(new db(0,1,0),a.clone().normalize());p.push([new q().compose(i,o,new db(n,a.length()+.004,n)),r])}for(let e=0;e<48;e++){let t=e%6==0?1.94:1.74+.065*Math.sin(e*13),n=e%6==0?.213:.156;if(m(d(e,-.22),d(e,t),n,e%2?7882542:6897965),m(d(e,t),d(e,t+.045),n+.003,0xba8855),(e===0||e===47)&&m(d(e===0?0:48,1.35),d(e===0?e+.53:e+.47,.08),.106,8409395),o!==1||e!==24)for(let t of[.38,.91,1.45]){let r=n=>d(e+n,t-.084*Math.sin(fb*n));for(let e=0;e<4;e++){m(r(e/4),r((e+1)/4),.025,4538683);let t=r((e+.5)/4);for(let e of[-1,1]){let n=f.clone().multiplyScalar(.067).add(new db(0,.09*e,0));m(t.clone().sub(n),t.clone().add(n),.022,4536369)}}m(d(e,t-.028),d(e,t+.028),n+.016,5591891)}}let h=t(new ll(n,t(new ap({roughness:.81})),p.length));p.forEach(([e,t],n)=>{h.setMatrixAt(n,e),h.setColorAt(n,new Z(t))}),h.userData.viewRange=46,h.receiveShadow=!0,e.add(h)}}var mb=78.41;function hb({s:e,own:t,primitives:n},{ground:r}){pb(e,t,n.cube,r,mb)}function gb({s:e,primitives:t,rand:n,collisions:r}){let{box:i,wood:a}=t,{solid:o}=r;for(let t of[-1,1]){for(let r=0;r<10;r++)i(e,t<0?-8.5:7.5,.56,4-r*1.6,.16,1.2,.17,a).rotation.z=n()*.16;for(let n of[.42,.88])i(e,t<0?-8.5:7.5,n,-3.2,.1,.11,14.6,a);o(t<0?-8.5:7.5,-3.2,.16,14.6)}}var _b=W,vb=Math.PI;function yb({s:e,own:t,rand:n,collisions:r},{ground:i,land:a,trail:o},s,c,l){let{solid:u}=r,d=new Map,f=new Map,p=new Map,m=t(new ap({vertexColors:!0,roughness:.94,flatShading:!0})),h=[[2315575,9091140],[4678438,0xb8c94d],[2117430,7382864]];function g(e,n=0,r=0){let i=e+`/`+n+`/`+r;if(f.has(i))return f.get(i);let[a,o]=s[e],c=[],l=[],u=t(new cs),d=1/0,p=0;for(let e=0;e<a.length;e+=4)a[e+3]>=750&&(d=Math.min(d,a[e+1]/1e3)),p=Math.max(p,a[e+1]/1e3);let m=e.startsWith(`Rock`),g=e.startsWith(`Tree`),_=[],v=new Z(6896165),y=new Z(0xc4763b),b=new Z(h[n][0]),x=new Z(h[n][1]),S=new Z(n===1?6639686:6182224),C=new Z(n===1?0xce9876:0xbfb4a3);for(let t=0;t<a.length;t+=4){let n=a[t]/1e3,i=a[t+1]/1e3,o=a[t+2]/1e3,s=a[t+3]/1e3,u=m?S.clone().lerp(C,H.clamp((s-.25)*4,0,1)):s>=.75?b.clone().lerp(x,(s-.75)*4):v.clone().lerp(y,(s-.5)*4);if(g){let e=H.smoothstep(i,.15,d===1/0?2:d),t=r?.62+.38*e:.78+.22*e;n*=t,o*=t,r&&i>0&&(i=i<d?i*r/d:r+(i-d)*.84)}r&&s<.75&&_.push(new _b(n,i,o)),e.startsWith(`Grass_`)&&u.setScalar(.34+.66*H.smoothstep(i,0,p)),c.push(n,i,o),l.push(u.r,u.g,u.b)}return u.setIndex(o),u.setAttribute(`position`,new xo(c,3)),u.setAttribute(`color`,new xo(l,3)),u.computeVertexNormals(),u.computeBoundingBox(),u.name=e,u.userData.top=p,u.userData.bark=_,f.set(i,u),u}function _(e,t,n,r,i,o,s,c,l=0,u=0){let f=g(e,l,u);if(e.startsWith(`Tree`)&&a.contact(t,r,1.55*i,.54),e.startsWith(`Rock`)){let e=f.boundingBox,n=Math.max((e.max.x-e.min.x)*i,(e.max.z-e.min.z)*s);a.contact(t,r,Math.max(.68,n*.87),Math.min(.54,n*.44))}e.startsWith(`Bush`)&&a.contact(t,r,.85*i,.26),p.has(f)||p.set(f,[]);let m=new ea;m.position.set(t,n,r),m.scale.set(i,o,s),m.rotation.y=c,m.updateMatrix(),p.get(f).push(m.matrix),u&&d.set(t+`,`+r,f.userData.bark.map(e=>e.clone().applyMatrix4(m.matrix)))}let v=c^6795868;function y(){return(v=Math.imul(v,1664525)+0x3c6ef35f>>>0)/4294967296}let b=[`Rock_1_B`,`Rock_1_C`,`Rock_2_A`,`Rock_3_B`,`Rock_3_C`,`Rock_3_D`],x=[7180845,9284409,5275446,8889398,0xd4ac48,0xb59738];function S(e,t){return a.dryness(e,t)>.93}function C(e,t){return Math.abs(e+.5)<7.2&&Math.abs(t)<6.15||Math.abs(e- -5.7)<3.35&&Math.abs(t- -14.4)<2.88||Math.abs(e- -5.7-.8*(t- -14.4-2.8))<1.25&&t>-12&&t<-5}let w=new _b(48,0,o(48)),T=(e,t)=>e>2&&e<53&&Math.abs(t-o(e))<3.5,E=t(new ap({vertexColors:!0,side:2,roughness:1})),D={value:0};E.onBeforeCompile=e=>{e.uniforms.breezeTime=D,e.vertexShader=`uniform float breezeTime;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
 #include <begin_vertex>
 vec2 rootXZ=instanceMatrix[3].xz;
 float bladeHeight=length(instanceMatrix[1].xyz);
 float phase=dot(rootXZ,vec2(.83,.46))-2.1*breezeTime;
 float gust=sin(phase)+.38*sin(dot(rootXZ,vec2(-.41,1.24))-3.3*breezeTime);
 float sway=pow(max(position.y,0.0),1.45)*smoothstep(.22,.86,bladeHeight)*.14;
 transformed.xz+=sway*vec2(gust,.39*gust+.27*sin(phase+.9));`)};let O=[[],[],[]];function k(n,r){if(!n.length)return;let i=[],a=[],o=[];function s(e,t,n,r){let o=i.length/3;return i.push(e,t,n),a.push(...new Z(r).toArray()),o}function c(e,t=!1){let n;for(let[r,i,a,c=0,l=0]of e){let e=[];for(let n=0;n<14;n++){let o=n*vb/7,u=a*(n%2&&!t?.69:1);e.push(s(r+Math.cos(c)*u*Math.cos(o),i-Math.sin(c)*u*Math.cos(o),l+u*Math.sin(o),t?n%2?0xbc2142:0xf55258:n%2?2516300:i>2.1?9616471:5412181))}if(n)for(let t=0;t<14;t++){let r=(t+1)%14;o.push(n[t],e[t],n[r],n[r],e[t],e[r])}n=e}}function u(e,t,n,r,i=[]){if(c([...i,[e,t,r],[e,n-.12,r*.94],[e,n-.034,r*.64],[e,n,0]]),!l)for(let i=t+.13;i<n-.11;i+=.205)for(let t=0;t<7;t++){let n=t*2*vb/7,a=Math.cos(n),c=Math.sin(n),l=e+r*.964*a,u=r*.964*c,d=s(l,i-.019,u,0xc3a162),f=s(l,i+.018,u,0xffe0a2);for(let e of[-1,1]){let t=s(l+.054*a-e*.024*c,i+.028,u+.054*c+e*.024*a,0xf4dc98);o.push(d,f,t,f,d,t)}}}let d=2.55+r*.26;u(0,-.17,d,.225);for(let e of[-1,1]){let t=.72+(e===1?.49:0)+r*.08;u(e*.55,t+.31,t+1.09+.13*r,.158,[[e*.093,t,.132,e*vb/2],[e*.31,t,.158,e*vb/2],[e*.475,t+.085,.158,e*.82]])}if(r===1)for(let e of[-1,1]){let t=e*.14,n=d-.34+(e>0?.13:0);c([[t,n,0,0,.11],[t,n+.07,.094,0,.19],[t,n+.19,.083,0,.215],[t,n+.236,0,0,.22]],!0)}let f=t(new cs);f.setAttribute(`position`,new xo(i,3)),f.setAttribute(`color`,new xo(a,3)),f.setIndex(o),f.computeVertexNormals();let p=t(new ll(f,t(new ap({vertexColors:!0,flatShading:!0})),n.length));n.forEach((e,t)=>p.setMatrixAt(t,e)),p.userData.viewRange=51,p.castShadow=p.receiveShadow=!0,e.add(p)}return{nature:_,forestGeometry:g,finishNature:function(){for(let[n,r]of p){let i=new Map;for(let e of r){let t=l||r.length<14?0:Math.floor(e.elements[12]/48)*10+Math.floor(e.elements[14]/48);i.has(t)||i.set(t,[]),i.get(t).push(e)}for(let r of i.values()){let i=n.name.startsWith(`Grass_`),a=t(new ll(n,i?E:m,r.length));i&&r.forEach((e,t)=>a.setColorAt(t,new Z(e.tint))),r.forEach((e,t)=>a.setMatrixAt(t,e)),a.userData.viewRange=i?19:n.name.startsWith(`Tree`)?57:n.name.startsWith(`Bush`)?28:24,a.name=`KayKit `+n.name,a.receiveShadow=!0,a.castShadow=!i,e.add(a)}}},woodland:function(e,t,r){u(e,t,.65,.65);let o=n(),s=n()*vb*2,c=n(),l=a.surface(e,t)===`earth`||S(e,t),d=l?[`Tree_Bare_1_C`,`Tree_Bare_1_B`,`Tree_Bare_1_C`,`Tree_Bare_1_B`,`Tree_3_A`,`Tree_2_C`]:[`Tree_1_A`,`Tree_1_B`,`Tree_2_C`,`Tree_3_B`,`Tree_3_A`,`Tree_1_C`],f=d[Math.floor(o*d.length)],p=f.includes(`Bare`),m=p?0:l?1:c<.48?0:2,h=(p?.94:1.23)*r/g(f,m).userData.top,v=H.clamp(h,.86,1.36);if(_(f,e,i(e,t),t,v,h,v,s,m),!l&&c>.79){let n=e+.87*Math.sin(s),r=t+.87*Math.cos(s);_(o>.5?`Bush_1_F`:`Bush_3_B`,n,i(n,r)-.04,r,.82,.88,.82,s,m)}},dryPatch:S,pebble:function(e,t,n,r,i,a,o){let s=[`Rock_3_A`,`Rock_1_A`,`Rock_3_E`,`Rock_1_D`,`Rock_2_B`][o%5],c=o%2,l=g(s,c).boundingBox,u=l.getSize(new _b);_(s,e,t-.012,n,r/u.x,i/l.max.y,a/u.z,2.4*o,c)},scatter:y,inYard:C,tuft:function(e,t,n,r,a,o){let s=g(`Grass_`+n+`_`+r+`_Singlesided`);p.has(s)||p.set(s,[]);let c=new _b(i(e-.15,t)-i(e+.15,t),.3,i(e,t-.15)-i(e,t+.15)).normalize(),l=new ea;l.position.set(e,i(e,t)-.018,t),l.quaternion.setFromUnitVectors(new _b(0,1,0),c),l.rotateY(y()*2*vb),l.scale.set(a*1.23,a*(.75+.39*y()),a*1.23),l.updateMatrix(),l.matrix.tint=x[o?4+Math.floor(2*y()):Math.floor(4*y())],p.get(s).push(l.matrix)},gravel:function(e,t,n,r){for(let a=0;a<n;a++){let n=y()*vb*2,o=a?y()*r:0,s=e+Math.sin(n)*o,c=t+Math.cos(n)*o;if(C(s,c))continue;let l=b[Math.floor(y()*b.length)],u=(a?.075:.17)+y()*(a?.16:.19),d=g(l,1),f=d.boundingBox.getSize(new _b);_(l,s,i(s,c)-.015,c,u/f.x,.42*u/d.boundingBox.max.y,.83*u/f.z,n,1)}},lowBush:function(e,t,n){let r=[`Bush_1_A`,`Bush_1_B`,`Bush_2_D`,`Bush_4_D`];_(r[Math.floor(y()*r.length)],e,i(e,t)-.045,t,n,.77*n,n,y()*vb*2,S(e,t)?1:2)},guava:w,clearTrail:T,breezeTime:D,orchardWood:d,plantMandacaru:function(e,t,n){let r=.86+.27*(.5+.5*Math.sin(n*71)),a=n*2.39996,o=new ea;o.position.set(e,i(e,t),t),o.scale.setScalar(r),o.rotation.y=a,o.updateMatrix(),O[n%3].push(o.matrix),u(e,t,.44*r,.44*r);for(let n of[-1,1]){let i=n*.48*r;u(e+Math.cos(a)*i,t-Math.sin(a)*i,.36*r,.36*r)}},finishCacti:function(){O.forEach(k)}}}function bb(e){return e.boundingBox.getSize(new _b)}var xb=Math.PI;function Sb({rand:e,collisions:t},{ground:n,hills:r,trail:i,duckSpots:a},o,{gx:s,gz:c,lx:l,lz:u,orchards:d}){let{blocks:f,solid:p}=t,{forestGeometry:m,nature:h,woodland:g,dryPatch:_,scatter:v,inYard:y,tuft:b,gravel:x,lowBush:S,clearTrail:C,plantMandacaru:w,finishCacti:T}=o;for(let t=0;t<690;t++){let n=e()*192-96,r=e()*192-96;Math.abs(Math.max(Math.abs(n),Math.abs(r))-mb)<1.6||Math.hypot(n+22,r-8)<2.7||Math.hypot(n-21,r+26)<4||d.some(e=>Math.hypot(n-e.x,r-e.z)<3.8)||Math.hypot(n-l,r-u)<5||a.some(([e,t])=>Math.hypot(n-e,r-t)<2.3)||C(n,r)||Math.hypot(n-s,r-c)<7||Math.abs(n)<10&&r<9&&r>-26||(t%4?g(n,r,3+e()*5):w(n,r,t))}T(),r.forEach(([e,t,r],i)=>{for(let o=0;o<3;o++){let g=i*2.39+o*.247,_=e+Math.sin(g)*r*.78,v=t+Math.cos(g)*r*.78;if(Math.max(Math.abs(_),Math.abs(v))>74||Math.hypot(_,v)<15||C(_,v)||Math.hypot(_+22,v-8)<4||Math.hypot(_-17,v+4)<5||Math.hypot(_-s,v-c)<6||Math.hypot(_-l,v-u)<6||d.some(e=>Math.hypot(_-e.x,v-e.z)<6)||a.some(([e,t])=>Math.hypot(_-e,v-t)<3)||f.some(([e,t])=>Math.hypot(_-e,v-t)<2))continue;let y=[`Rock_3_M`,`Rock_3_G`,`Rock_3_P`,`Rock_1_J`][(i+o)%4],b=o===0?.82:.58;h(y,_,n(_,v)-(y===`Rock_1_J`?.48:.06),v,b,b,b,g,i%2),x(_+Math.cos(g)*1.4,v+Math.sin(g)*1.4,6,.83);let S=bb(m(y,i%2));p(_,v,S.x*b*.82,S.z*b*.82)}});for(let t=0;t<13e3;t++){let t=e()*164-82,n=e()*164-82;if(C(t,n)||Math.abs(t)<6&&Math.abs(n)<6||Math.abs(t+.19*n)<1.7&&n<0)continue;let r=.46+e()*.57,i=e(),a=e();if(y(t,n))continue;let o=_(t,n),s=Math.abs(t)<9&&Math.abs(n)<12,c=Math.sin(.48*t+.17*n)*Math.cos(.38*n)+.36*Math.sin(1.31*t-n);o&&a<.31||c<-.69&&a<.58||(b(t,n,i>.66&&!s?2:1,a<.55?`A`:a<.92?`B`:a<.966?`C`:`D`,r*(s?.59:o?.76:1),o),a>.965&&i<.51&&!s&&x(t+.34,n-.18,3,.5),!s&&a<.035&&i>.36&&c>.25&&S(t,n,.55+.45*v()))}for(let e=0;e<85;e++){let t=3+e*.54,n=i(t);for(let r of[-1,1]){let i=n+r*(1.78+v()*1.25);e%4==0&&x(t,i,3,.43),e%7==0&&S(t,i+r*.47,.69),b(t,i,1,v()>.5?`C`:`B`,.54+v()*.48,_(t,i))}}for(let[e,t,n]of r)for(let r=0;r<11;r++){let i=v()*2*xb,a=n*(.75+v()*.39),o=e+a*Math.cos(i),s=t+a*Math.sin(i);y(o,s)||C(o,s)||(x(o,s,4,.85),r%3==0&&S(o+.4,s,.8),b(o,s+.33,2,`D`,.72,_(o,s)))}}function Cb({s:e,rand:t,primitives:n,collisions:r},{ground:i,land:a},{pebble:o}){let{leaf:s,box:c,oval:l,pot:u}=n,{solid:d}=r;for(let n of[-1,1])for(let r=0;r<4;r++){let i=n*(1.5+r*.79),a=-4.68-t()*.29;d(i,a,.7,.7),u(e,i,.29,a,.32,.53,0xb15232),u(e,i,.55,a,.36,.098,0xe07c46);for(let n=0;n<8;n++){let o=n*2.4;l(e,i+.22*Math.sin(o),.83,a+.22*Math.cos(o),.113,.385,.104,n%2?5669937:9284666).rotation.set(.65*Math.cos(o),0,-.65*Math.sin(o)),l(e,i+.22*Math.sin(o),1.11+t()*.17,a+.22*Math.cos(o),.096,.09,.095,r%2?0xffac18:0xff5650)}}for(let n=0;n<290;n++){let r=t()*36-18,o=t()*36-25;if(a.hill(r,o)>0||Math.abs(r)<5.7&&o>-6&&o<5||Math.abs(r+.19*o)<1.9)continue;let u=.24+t()*.36;r3(r,o)||r<-5.7&&r>-6.65&&Math.abs(o)<4.2||(c(e,r,i(r,o)+u*.5,o,.023,u,.023,s),l(e,r,i(r,o)+u,o,.094,.073,.093,n%3?0xffcb37:0xfffbe1))}for(let e=0;e<120;e++){let n=-5-t()*15,r=-n*.19+t()*3-1.5;o(r,i(r,n)+.004,n,.08+t()*.22,.052,.122,e)}}function wb({ground:e},{pebble:t,scatter:n,clearTrail:r,tuft:i,dryPatch:a}){for(let n=0;n<7;n++){let r=n*.83,i=-22+Math.cos(r)*.76,a=8+Math.sin(r)*.71;t(i,e(i,a),a,.52,.31,.47,n)}for(let e=0;e<72;e++){let t=-5.55-n()*13.6,o=e%2?1:-1,s=-.19*t+.24*Math.sin(t*.7)+o*(1.52+.86*n());Math.hypot(s-3,t+14)<2.18||r(s,t)||r3(s,t)||i(s,t,1,e%3?`A`:`B`,.28+.27*n(),a(s,t))}}var Tb=W,Eb=Math.PI;function e8({s:e,rand:t,primitives:n,collisions:r},{ground:i},{nature:a,guava:o,orchardWood:s}){let{group:c,wood:l,oval:u,pot:d}=n,{solid:f}=r;function p(e,t,n){let[r,o,s,c]=[[`Tree_3_C`,1.47,8.54,0],[`Tree_1_C`,.98,6.42,1],[`Tree_3_B`,1.35,5.43,2],[`Tree_1_B`,1.48,6.59,0],[`Tree_3_C`,1.53,7.82,1],[`Tree_1_C`,.94,6.02,2]][n];a(r,e,i(e,t),t,o,1,o,e*.81+t*.46,c,s)}let m=o.x,h=o.z;f(m,h,.65,.65),p(m,h,1);let g=[];for(let n=0;n<8;n++){let r=n*Eb/4,i=2.74+.38*Math.sin(n*4);for(let n=-1;n<=1;n++){let a=r+n*.24,o=2.45+t()*.24,s=i-.35+t()*.4+3.1,f=c(e,m+o*Math.sin(a),s,h+o*Math.cos(a));g.push(f),d(f,0,.29,0,.022,.4,l),u(f,0,0,0,.171,.196,.171,n?0xe9d744:0xb7d341),u(f,0,-.174,0,.053,.035,.053,7554604),u(f,.106,.166,0,.168,.054,.085,3173680).rotation.z=.33}}let _=[];f(-14,-21,.65,.65),p(-14,-21,2);for(let n=0;n<7;n++){let r=n*Eb*2/7,i=2.36+.26*Math.sin(3*r);for(let a=-1;a<=1;a++){let o=r+a*.27,s=c(e,-14+2.22*Math.cos(o),i-.19+t()*.45+2.56,-21+2.22*Math.sin(o));_.push(s),s.rotation.z=.32*Math.sin(n+a),d(s,0,.23,0,.014,.25,l),u(s,0,0,0,.137,.19,.134,0xffde13),u(s,0,-.17,0,.047,.051,.049,0xffcb15),u(s,.104,.176,0,.16,.046,.073,5806385).rotation.z=.38}}return{branchAnchor:function(e,t){let n=s.get(e.x+`,`+e.z),r=new Tb(e.x,t.y+.85,e.z);r.lerp(t,.27);let i=n[0],a=1/0;for(let e of n){let n=e.distanceToSquared(r)+8*Math.max(0,t.y+.18-e.y)**2;n<a&&(a=n,i=e)}return i},orchardTree:p,gx:m,gz:h,branch:function(t,n,r){let i=t.clone().lerp(n,.5);d(e,i.x,i.y,i.z,r,t.distanceTo(n),0xa65b38,1.42).quaternion.setFromUnitVectors(new Tb(0,1,0),n.clone().sub(t).normalize())},guavas:g,lemons:_,lx:-14,lz:-21,orchards:[[-12,7],[18,-8],[-17,-31],[31,9],[-29,16],[21,25],[-43,-9],[37,-39],[61,-22],[-47,44],[4,49],[-24,-58],[55,44],[-64,-24],[15,-66],[66,21],[-56,61],[33,64]].map(([t,n],r)=>{let a=r%3,o=i(t,n)+[3.05,3.6,3.15][a],s=[],m=[3.2,3.85,4.4][a];f(t,n,.65,.65),p(t,n,a+3);for(let i=0;i<6;i++){let f=i*Eb/3+r,p=[1.12,1.94,1.28][a],h=m-.37+.36*Math.sin(i*4);for(let r of[-1,1]){let i=c(e),m=f+r*.24,g=p*1.44+.52;if(i.position.set(t+g*Math.sin(m),o+h-.41+.23*r,n+g*Math.cos(m)),a===2){i.position.set(t+1.84*Math.sin(m),o+2.3+r*.15,n+1.84*Math.cos(m));for(let e=0;e<7;e++)u(i,.17*Math.sin(e*2.4),e*.056-.18,.17*Math.cos(e*2.4),.099,.1,.099,e%2?4201548:2365748)}else d(i,0,.264,0,.016,.42,l),u(i,.087,.163,0,.15,.047,.079,4490027).rotation.z=.44,a===0?u(i,0,0,0,.176,.169,.176,0xff8612):(u(i,0,-.033,0,.146,.161,.146,0xef4321),u(i,0,.078,0,.113,.148,.114,0xff7022),u(i,.027,-.218,0,.064,.09,.054,8088385).rotation.z=.56);s.push(i)}}return{x:t,z:n,crop:s,type:a}})}}function t8({own:e,primitives:t},{branchAnchor:n,branch:r},i){let{pot:a}=t;for(let t of i)for(let i of t.crop){let o=t.kind;o>0&&o!==6&&i.remove(i.children[0]),i.rotation.z=0,o!==0&&(i.position.y-=o===6?.38:.64);let s=o===0?.29:o===6?.24:o===5?.2:.145,c=o===0?.66:.63;i.stemBottom=s,i.stemTop=s+c,i.stem=a(i,0,s+c/2,0,.052,c,0xb78b34,1),i.stem.material=e(new ap({color:0xca963d,emissive:3481862}));let l=i.position.clone().add(new Tb(0,s+c,0));r(n(t,l),l,.029),i.updateMatrixWorld(!0)}}function n8({s:e,rand:t,primitives:n,collisions:r},{orchardTree:i},{pebble:a}){let{group:o,box:s,oval:c}=n,{solid:l}=r;l(4,-20,.65,.65),i(4,-20,0),t(),t(),t();let u=[],d=o(e,3,0,-14);for(let e=0;e<12;e++){let n=t()-.5,r=t()-.5;e%2?s(d,n,.095,r,.28,.075,.23,0xbb5029).rotation.set(.28,e*.7,.21):a(3+n,.065,-14+r,.36,.215,.34,e)}for(let n=0;n<9;n++){let r=o(e,4+(n%3-1)*1.45+(Math.floor(n/3)-1)*.39,5.42+Math.floor(n/3)*1.02,-17.48-Math.floor(n/3)*.14),i=t()<.55;r.ripe=i,c(r,0,0,0,.24,.34,.226,i?0xffac13:9883425).rotation.z=.32,c(r,.15,.29,0,.19,.06,.09,3631143),u.push(r)}return u}function r8(e){let t=e.flatMap(e=>e.crop.map(t=>({tree:e,model:t,origin:t.position.clone(),rotation:t.quaternion.clone(),kind:e.kind||+!t.ripe})));return{catalog:t,identifiers:new Map(t.map(({model:e},t)=>[e,t])),detachFruit:function(e){let n=t[e];if(!n)throw Error(`Fruta ausente no caderno`);let{model:r,kind:i,tree:a}=n;return a.crop.splice(a.crop.indexOf(r),1),r.kind=i,r.remove(r.stem),r.visible=!1,n}}}var i8=Math.PI;function a8({s:e,own:t,primitives:n,collisions:r},i){let{group:a,cube:o,wood:s,cream:c,blue:l,box:u,oval:d,pot:f}=n,{solid:p}=r,m=a(e),h=[];i(u(e,-.5,.035,0,12,.17,8,0xc77d51));let g=function(){let e=new Uint8Array(1048576),n=713,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296;function i(e,t){let n=Float32Array.from({length:e*t},()=>r()-.5);return(r,i)=>{let a=r*e,o=i*t,s=Math.floor(a),c=Math.floor(o),l=H.smoothstep(a-s,0,1),u=H.smoothstep(o-c,0,1),d=t=>H.lerp(n[t*e+s%e],n[t*e+(s+1)%e],l);return H.lerp(d(c%t),d((c+1)%t),u)}}let a=i(5,6),o=i(19,21),s=i(24,108),c=i(128,144);for(let t=0;t<512;t++)for(let n=0;n<512;n++){let i=n/512,l=t/512,u=a(i,l),d=o(i,l),f=c(i,l),p=s(i,l+1+.028*u+.008*d),m=1-H.smoothstep(l,.02,.16+.12*u+.055*d),h=34*u+21*d+11*p+14*f+11*(r()-.5)-m*34-(r()<.012?32:0),g=4*(n+512*t);e[g]=194+h,e[g+1]=119+h*.91,e[g+2]=74+h*.68,e[g+3]=255}let l=t(new wc(e,512,512));return l.colorSpace=an,l.wrapS=x,l.magFilter=D,l.minFilter=k,l.generateMipmaps=!0,l.needsUpdate=!0,t(new ap({map:l,bumpMap:l,bumpScale:.014,roughness:1}))}();function _(e,n,r){let i=e.geometry=t(o.clone()),a=i.attributes.uv,s=i.attributes.position;for(let t=0;t<a.count;t++){let o=Math.abs(i.attributes.normal.getX(t))>.5?r+s.getZ(t)*e.scale.z:n+s.getX(t)*e.scale.x;a.setXY(t,o/3.8,(e.position.y+s.getY(t)*e.scale.y-.05)/3)}e.material=g}function v(t,n,r,i){p(t,n,r,i);let o=a(e,t,0,n);h.push(o),_(u(o,0,1.55,0,r,3,i,0xdd9260),t,n),u(o,0,2.96,0,r+.02,.15,i+.02,s)}for(let e of[-1,1]){let t=e*6-.5;v(t,0,.18,8),v((t+e*.84)/2,-4,Math.abs(t)-.84,.18),v((t+e*.8)/2,0,Math.abs(t)-.8,.16),v(-1.6,e*3.14,.16,1.72),v(-1.6,e*.45,.16,.9);for(let t=0;t<54;t++)f(m,-6.9+t*.24,3.63,e*2.25,.16,4.8,t%3?0xb54626:0xcd5c2d,1).rotation.x=e*(i8/2+.28);u(m,e*.84,1.55,-4,.16,3,.25,l)}v(-.5,4,12,.18),u(m,-.5,2.99,0,12.8,.14,8.9,s);for(let e of[-3.94,3.38]){u(m,e,1.7,-4.11,1.6,1.4,.08,l);for(let t=-2;t<=2;t++)u(m,e+t*.26,1.7,-4.17,.21,1.17,.08,4498333)}function y(t,n,r,i,a,o){p(t,n,r,a),u(e,t,.12+i/2,n,r,i,a,o)}y(-5.2,2.25,1.85,.5,2.9,s),u(e,-5.2,.7,2.25,1.88,.22,2.9,c),u(e,-5.2,.84,1.95,1.9,.1,2.25,l),d(e,-5.2,.9,3.35,.73,.17,.32,0xfff4d6),y(3.85,2,1.4,.55,3,2518117),u(e,4.45,.92,2,.33,.95,3,l);for(let t of[1,2,3])u(e,3.72,.74,t,1.1,.2,.94,t==2?0xffb435:5611927);for(let t=0;t<15;t++)i(u(e,1,.135,.92+t*.15,2.5,.02,.15,[c,0xb54c31,0xf6bc49][t%3]));let b=a(e,4.82,0,-2.55),S=(e,t,n,r,i,a)=>_(u(b,e,t,n,r,i,a,0xdd9260),4.82+e,n-2.55);S(0,.24,.55,1.08,.24,3.4),S(.36,.655,.55,.36,.59,3.4),S(0,.655,-.786,1.08,.59,.728),S(0,.655,.756,1.08,.59,.668),S(0,.655,2.15,1.08,.59,.2),S(0,.989,.55,1.1,.096,3.4),u(b,0,1.061,1.687,1.1,.118,1.126,0xc98252),u(b,0,1.064,0,1.11,.054,2.26,3683119);for(let e of[-.53,.52])f(b,-.02,1.098,e,.461,.014,1644569,1),f(b,-.02,1.112,e,.419,.014,5722186,1);for(let e of[-1.02,0,1.02])for(let t of[-.48,.48])f(b,t,1.097,e,.024,.012,7827817,1);let C=[0xb35332,9583912,0xbf6644,0xa4482d];for(let e of[-1,1])for(let t=0;t<4;t++)u(b,-.508,.432+t*.144,e*.498,.135,.136,.165,C[t+(e+1)&3]);for(let e=0;e<5;e++)u(b,-.512,.988,(e-2)*.236,.14,.095,.228,C[e%4]);u(b,.16,.652,0,.06,.59,.85,2627861),u(b,-.195,.367,0,.72,.025,.845,3745571),u(b,.166,.65,1.57,.05,.59,.96,6306344);function w(e,t,n,r,i,o){let s=a(b,e,t,n);s.rotation.y=.07*Math.sin(n*43),f(s,0,0,0,i,r,o?4992032:7422246,.94).rotation.z=i8/2,f(s,-r/2,0,0,i*.77,.009,0xd89b59,1).rotation.z=i8/2,f(s,-r/2-.006,0,0,i*.34,.006,0x995936,1).rotation.z=i8/2}for(let e=0;e<3;e++)for(let t=0;t<5-e;t++)w(-.18,.45+e*.15,1.21+t*.178+e*.089,.66+.07*Math.sin(t*7+e),.087,!1);for(let e=-1;e<=1;e++)w(-.26,.469,e*.216,.73+.054*Math.cos(e*4),.091,!0);for(let e=0;e<18;e++)d(b,-.49+e%6*.104,.398,-.31+.3*Math.floor(e/6)+.039*Math.sin(4*e),.087,.042,.074,[8550769,5525065,0xb3a99c][e%3]);f(e,5.15,1.215,-3.65,.17,.25,3748138,1),f(m,5.15,2.798,-3.65,.122,3.12,4470832,1);for(let e of[1.35,2.47,3.76,4.31])f(m,5.15,e,-3.65,.14,.06,3156775,1);for(let e of[-1,1])u(m,5.15+e*.109,4.42,-3.65,.024,.2,.028,3221541);f(m,5.15,4.56,-3.65,.022,.164,4797997,11);let T=[-3.08,-2.03].map((t,n)=>{let r=4.8,i=a(e,r,1.119,t),o=n===0;f(i,0,.027,0,.365,.045,3157031,1),f(i,0,.193,0,.328,.29,o?3892848:9059113,.86),f(i,0,.334,0,.345,.032,0xaca797,1),f(i,0,.353,0,.313,.012,o?0xe8d5a4:3360547,1);for(let e of[-1,1])u(i,0,.252,.371*e,.146,.062,.153,3024676);let s=a(i);for(let e=0;e<(o?109:48);e++){let t=e*2.39996,n=.273*Math.sqrt(e/(o?109:48));d(s,Math.sin(t)*n,.373+.032*(1-n/.28)+.008*Math.sin(e*3),Math.cos(t)*n,o?.017:.025,o?.013:.018,o?.034:.063,(o?[0xfff8df,0xf5e7bd,0xfffdf0]:[2115622,4810019,6848817,3233314])[e%(o?3:4)]).rotation.set(.23*Math.sin(e),t+e*.47,.28*Math.cos(e))}let c=a(i,.334,.366,0);return f(c,-.334,.012,0,.356,.052,0xa3a296,1),f(c,-.334,.062,0,.203,.056,0xc4c1af,1.65),f(c,-.334,.111,0,.052,.062,2696482,1),f(c,-.334,.148,0,.083,.032,4665641,1),{x:r,z:t,open:!1,pivot:c,meal:s,amount:0,food:o?`arroz`:`couve cozida`}});y(-5.73,-.7,1,.76,.8,l),d(e,-5.7,.92,-.7,.5,.17,.39,0xfff9ed),f(e,-5.5,.42,-3,.42,.6,0xfff9ed),u(e,-5.9,.82,-3,.3,.79,.8,0xffffff),d(e,-5.5,.74,-3,.34,.04,.35,l);for(let t=0;t<6;t++)u(e,-4.05,.14,-.39-t*.59,4.65,.02,.56,t%2?9227713:0xe6e4bf);y(2.35,-1.45,1.65,.73,1.1,s),u(e,2.35,.88,-1.45,1.74,.06,1.13,c);for(let t=0;t<6;t++)f(e,2.35,.94+t*.065,-1.45,.35+t*.032,.07,t%2?0xaf6223:0xe9a348);let E=6764327,O=0xc37c3b,A=0xffedc3,j=0xf6b740;for(let t=-3;t<21;t++)for(let n=0;n<16;n++){let r=t<7&&n<8,a=t>=7&&n<8;i(u(e,-4.75+t*.5,r?.157:.123,-3.75+n*.5,.489,.012,.489,r?(t+n)%2?8961716:0xf0eada:a?(t+n)%2?0xe6b87e:0xf5d79f:[0xbd6841,0xcf7a4c,0xc67247][(t*7+n*5+t*n+21)%3]))}for(let t of[-1,1]){p(.84*t,-4,.17,.25);for(let n of[1.3,4.66]){let r=n*t;u(m,r,1.38,-5.6,.155,2.77,.155,s),u(e,r,.32,-5.6,.29,.64,.29,0xe2a16b),p(r,-5.6,.29,.29),u(m,r,2.44,-5.6,.32,.15,.32,O)}for(let e=0;e<12;e++)u(m,6.015*t-.5,3.05+e*.1,0,.12,.105,8.38-e*.69,0xd28853);for(let e of[-2,2]){u(m,6.12*t-.5,1.72,e,.09,1.4,1.52,l);for(let n=-2;n<=2;n++)u(m,6.18*t-.5,1.72,e+.26*n,.04,1.22,.2,4561306)}}u(m,0,2.69,-5.6,9.6,.18,.19,s);for(let e=0;e<39;e++)f(m,-4.75+e*.25,2.94,-4.86,.148,2.2,e%2?0xc45430:0xad4524,1).rotation.x=1.37;for(let t=0;t<8;t++)i(u(e,0,.085,-4.26-t*.112,1.49,.034,.105,t%2?O:s));p(-5.56,-3,1.06,.91),p(4.82,-2,1.11,3.46),p(4.22,-2.55,.19,.88),p(2.35,-1.45,1.74,1.13),p(-5.2,2.25,1.92,2.91),u(e,-5.2,1.02,3.66,2,.52,.13,E);for(let t of[-1,1])u(e,-5.2+.91*t,.8,3.67,.13,1.35,.13,O);for(let t=0;t<11;t++)u(e,-5.2,.897,1+t*.18,1.89,.016,.045,t%3?5748141:A);for(let t=-3;t<=3;t++)u(e,-5.2+t*.24,.91,1.25,.112,.014,.112,j).rotation.y=.785;y(-3.75,3.42,.69,.68,.72,s),u(e,-3.75,.82,3.42,.76,.075,.77,O),f(e,-3.75,.93,3.42,.15,.15,E),f(e,-3.75,1.12,3.42,.035,.34,j);let M=f(e,-3.75,1.34,3.42,.186,.32,0xe5ae68,1.47);M.material=t(M.material.clone());let N=new _m(0xffb854,0,5);N.position.set(-3.82,1.66,3.1),e.add(N),y(-4.83,.43,1.25,.45,.55,s);let P=a(e,-4.83,.59,.15);u(P,0,.04,.28,1.29,.14,.59,O);for(let t of[-1,1])u(P,t*.4,.12,.28,.064,.02,.58,E),u(e,-4.83+t*.4,.34,.716,.07,.44,.03,E);u(e,-4.83,.56,.747,.16,.16,.055,j);let ee=a(e,-4.83,.645,.46);u(ee,0,0,0,.41,.119,.21,0xe53f25),u(ee,.034,.094,0,.215,.09,.183,0xf99027);for(let e of[-1,1])for(let t of[-1,1])f(ee,.129*e,-.051,.11*t,.061,.038,3155491,1).rotation.x=i8/2;ee.visible=!1;for(let t of[.56,3.44])u(e,3.86,.83,t,1.44,.59,.22,2650991);for(let t of[1,3])u(e,4.1,1.08,t,.25,.6,.59,t===1?0xf2a447:A).rotation.z=.28;y(1.1,3.53,1.84,.59,.66,E),u(e,1.1,.75,3.53,1.94,.09,.74,O),u(e,1.05,1.12,3.55,1.05,.63,.43,8469543),u(e,1.05,1.13,3.32,.97,.5,.06,0xe2b579);for(let t=0;t<8;t++)u(e,.67+t*.057,1.13,3.28,.026,.39,.026,E);for(let t of[1.23,1.44])f(e,t,1,3.255,.073,.08,E,1).rotation.x=i8/2;let te=u(e,1.325,1.244,3.27,.35,.105,.04,5784107);f(e,1.39,1.78,3.55,.014,.91,8947591,1).rotation.z=-.39,f(e,4.79,1.31,-.94,.18,.39,0xb0542e);for(let t=-1;t<=1;t++)f(e,4.79,1.61,-.94+t*.09,.021,.49,O),d(e,4.79,1.87,-.94+t*.09,.05,.11,.046,O);for(let t=0;t<12;t++){let n=t*i8/6;f(e,2.35+.424*Math.cos(n),1.107,-1.45+.424*Math.sin(n),.021,.336,s,1)}for(let t=-3;t<=3;t++)u(e,2.35+t*.214,.918,-1.45,.039,.008,1.115,0xe05e45);u(e,-6.22,1.62,-.74,.133,1.04,1.07,s),u(e,-6.138,1.62,-.74,.037,.917,.927,0xb1e2ed),f(e,-6.02,1.14,-.7,.04,.51,7830654),u(e,-5.871,1.38,-.7,.37,.073,.081,7830654);let F=a(e,-5.7,1.224,-.7);f(F,0,0,0,.03,.287,6213628,1);for(let e=-1;e<=1;e++)d(F,0,-.116,e*.068,.04,.041,.05,0xc3ffff);return F.visible=!1,{roof:m,walls:h,plaster:_,stove:b,pans:T,walnut:E,honey:O,brass:j,shade:M,light:N,lid:P,toy:ee,dial:te,stream:F}}function o8({s:e,own:t,primitives:n,collisions:r},i){let{group:a,box:o,oval:s,pot:c}=n,{solid:l}=r,u=a(e,-5.95,0,.442);l(-5.95,.442,.843,.67);for(let e of[-.349,.349])for(let t of[-.26,.26])o(u,e,.478,t,.063,.725,.064,7816493);for(let e of[.265,.822])for(let t of[-1,0,1])o(u,0,e,t*.222,.852,.053,.218,[0xa66943,9918258,0xa36840][t+1]);o(u,0,.721,.269,.735,.135,.05,8802611),s(u,0,.719,.311,.037,.032,.028,i);for(let e=0;e<3;e++)o(u,-.073,.314+e*.046,.055,.45,.041,.335,[0xbc8137,0xdcc792,5664353][e]).rotation.y=.118*e;let d=a(e,-5.95,1.152,.425);d.rotation.y=.19;let f=3749684,p=2303266;o(d,0,-.018,-.114,.559,.403,.26,f),o(d,0,0,.003,.675,.476,.221,5327169),o(d,0,0,.129,.703,.512,.138,f),o(d,0,.015,.202,.664,.453,.027,7037523),o(d,-.059,.014,.219,.529,.427,.045,p);for(let e of[-1,1]){o(d,e*.215,-.269,0,.106,.067,.317,p);for(let t=0;t<7;t++)o(d,.341*e,.144-t*.03,.002,.008,.012,.144,p);let t=c(d,e*.128,.432,-.036,.011,.473,9999243,.7);t.rotation.z=-e*.598,s(d,e*.262,.625,-.036,.018,.022,.018,p)}s(d,0,.246,-.036,.099,.056,.063,p);for(let e of[.152,.038])c(d,.268,e,.248,.047,.055,p,1).rotation.x=i8/2,o(d,.268,e,.277,.011,.062,.007,0xdfcba6).rotation.z=e*6;for(let e=0;e<6;e++)o(d,.268,-.041-e*.019,.22,.079,.009,.01,p);let m=s(d,.268,-.178,.226,.012,.012,.008,0xb73723);m.material=t(new ys({color:5449760}));let h=t(new gf(.484,.364,32,24)),g=h.attributes.position;for(let e=0;e<g.count;e++){let t=g.getX(e)/.242,n=g.getY(e)/.182;g.setXYZ(e,.242*t*(1-.082*n**4),.182*n*(1-.089*t**4),.039*(1-t*t)*(1-n*n))}h.computeVertexNormals();let _=new uc(h,t(new rp({uniforms:{clockTime:{value:0},powerOn:{value:0}},vertexShader:`varying vec2 screenUV; void main(){screenUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 screenUV;
 uniform float powerOn;
 uniform float clockTime;
 void main(){
 vec2 q=screenUV-.5; q.x*=1.3333;
 float t=clockTime;
 vec3 col=vec3(.115,.42,.51);
 if(distance(q,vec2(.3,.204+.021*sin(t*.48)))<.104)col=vec3(1.,.79,.23);
 float wave=.016*sin(q.x*26.+2.*t);
 if(q.y<-.16+wave)col=vec3(.023,.178,.26)+.03*cos(q.y*108.+q.x*5.+t);
 vec2 b=q-vec2(.39*sin(t*.64),-.14+.012*sin(t*3.1));
 if(b.y>-.058&&b.y<.0&&abs(b.x)<.157+.83*b.y)col=vec3(.72,.106,.043);
 if(b.y>.0&&b.y<.278&&abs(b.x)<.009)col=vec3(.52,.3,.13);
 if(b.y>.038&&b.y<.26&&b.x>.012&&b.x<.17-.59*b.y)col=vec3(1.,.89,.62);
 col*=.88+.12*sin(q.y*276.+t*4.);
 col*=1.-.58*dot(q,q);
 gl_FragColor=vec4(mix(vec3(.023,.034,.031),col,powerOn)+.035*max(0.,q.y-q.x),1.);
 #include <colorspace_fragment>
 }`})));return _.position.set(-.059,.014,.244),d.add(_),{stand:u,tv:d,indicator:m,channel:_}}var s8=Math.PI;function c8(e,t){let{primitives:n,collisions:r,s:i}=e,{group:a,box:o,oval:s,pot:c,blue:l,cream:u,wood:d}=n,{solid:f}=r,p=a8(e,t),{plaster:m,walnut:h,honey:g}=p,_=[1,-1,1].map((e,t)=>{let n=t===2,r=e*1.59,l=a(i,-1.6,0,r);n&&(l.position.set(0,0,-4),l.rotation.y=s8/2);let u=a(l,0,0,n?-.75:e*g4-r);n&&(u.scale.z=1.5/_4);let d=[0x995e38,9458738,0xa76a41,8802351,9853751,0x9e613b],f=4798249;if(m(o(l,0,2.725,0,.175,.65,n?1.68:1.42,0xda885b),l.position.x,l.position.z),o(l,0,2.35,0,.205,.11,n?1.68:1.49,6766120),!n)for(let e of[-1,1])o(l,0,1.24,e*.694,.185,2.21,.092,6963753);for(let t=0;t<6;t++){let n=e*_4*(t+.5)/6;o(u,0,1.23,n,.065,2.112+.012*Math.sin(t*5),_4/6-.008,d[(t+(e>0?0:2))%6]);for(let e of[-1,1]){o(u,.034*e,1.24+.27*Math.sin(t),n-.046,.003,.58+.12*t,.006,7685929);for(let t of[.51,1.93])s(u,.035*e,t,n,.006,.014,.014,f)}}for(let t of[.51,1.93])o(u,-.059,t,e*.634,.055,.126,1.245,7948329),o(u,.046,t,e*.129,.028,.081,.28,f),c(u,.052,t,0,.032,.165,f,1);o(u,-.058,1.22,e*.636,.049,1.75,.1,8671279).rotation.x=-e*.722;for(let t of[-1,1])o(u,.055*t,1.145,e*1.124,.041,.16,.087,f),s(u,.098*t,1.157,e*1.124,.052,.058,.058,4666153);return{entry:n,sign:e,frame:l,hinge:u,center:r,open:!1,amount:0,room:e===1?`quarto`:`banheiro`}}),v=_[2],y=o8(e,h),b=-.68,x=3.46;f(b,x,1.49,.92),o(i,b,.72,x,1.49,.112,.92,g),o(i,b,.595,x,1.33,.15,.73,h);for(let e of[-1,1])for(let t of[-1,1])o(i,b+e*.59,.4,x+t*.3,.11,.59,.11,d);let S=a(i,b,.789,x);S.rotation.y=s8-.095;let C=a(S),w=a(C,-.244,.097,0),T=a(C,-.242,.088,0);o(C,0,.013,0,.56,.024,.716,9645601),o(C,.006,.053,0,.528,.056,.682,0xffdfac),o(C,-.261,.061,0,.056,.113,.721,8598050),o(C,.084,.048,.385,.046,.01,.094,2391666),o(w,.244,0,0,.56,.021,.716,0xc54a32),o(w,.456,.014,0,.032,.007,.717,0xf6bb54),o(w,.206,.015,-.114,.31,.008,.156,0xffedc1);for(let e=0;e<2;e++)o(w,.206,.021,-.14+e*.047,.217,.005,.009,0xbe9668);o(w,.255,-.013,0,.49,.004,.672,0xffedbf),o(T,.248,0,0,.49,.004,.667,0xfff4d4);for(let e=0;e<3;e++){let t=.37+e*.053;c(S,t,.04,.04,.021,.45,[l,0xffb120,0xe5422a][e],1).rotation.x=s8/2,c(S,t,.04,-.217,.021,.067,u,.04).rotation.x=s8/2}return{...p,...y,doors:_,entrance:v,deskX:b,deskZ:x,book:S,notebook:C,cover:w,flyleaf:T}}var l8=W,u8=Math.PI;function d8(e){return e(new bf(.284,.033,6,20))}function f8({s:e,primitives:t,collisions:n},r,{plaster:i,walnut:a}){let{group:o,box:s,pot:c,wood:l}=t,{solid:u}=n,d=o(e,t3,0,n3),f=o(d),p=o(d);function m(e,t,n,r){u(t3+e,n3+t,n,r)}function h(e,t,n,r){m(e,t,n,r),i(s(f,e,1.36,t,n,2.58,r,0xbd7643),t3+e,n3+t),s(f,e,2.62,t,n+.04,.13,r+.04,a)}r(s(d,0,.045,0,5.6,.15,4.6,0xb36a42)),h(0,-2.3,5.6,.17);for(let e of[-1,1]){h(2.8*e,0,.17,4.6),h(1.84*e,2.3,1.92,.17),s(f,.89*e,1.28,2.3,.15,2.38,.24,a);for(let t=0;t<10;t++)s(p,0,2.7+t*.092,e*2.3,5.55-t*.55,.094,.14,t%2?l:a);s(p,1.56*e,3.075,0,3.39,.12,5.45,a).rotation.z=-e*.31;for(let t=0;t<24;t++){let n=c(p,1.56*e,3.16,-2.64+t*.23,.146,3.39,[0xb54626,0xcd6237,0x9d4427][(t+1+e)%3],1);n.rotation.z=u8/2-e*.31}}c(p,0,3.71,0,.171,5.62,0xbd5430,1).rotation.x=u8/2,s(f,0,2.52,2.3,1.84,.32,.19,a);for(let e=0;e<7;e++)s(f,1.07+e*.236,1.23,2.45,.228,2.2,.079,e%2?l:9524277);for(let e of[.46,2.02])s(f,1.78,e,2.505,1.62,.115,.05,a);s(f,1.78,1.24,2.505,.096,2.07,.05,a).rotation.z=.76;for(let e=0;e<4;e++)r(s(d,0,.112,2.25+e*.205,1.58,.05,.2,e%2?l:a));return{shed:d,shedRoof:p,shedWalls:f,shedBlock:m}}function p8(e,{shed:t,shedRoof:n,shedWalls:r}){function i(t,i=!1){t.updateWorldMatrix(!0,!0);let a=t.matrixWorld.clone().invert(),o=new Map;for(let e of t.children)(!i||e!==n&&e!==r)&&e.traverse(e=>{if(!e.isMesh||e.isInstancedMesh)return;let t=e.geometry,n=(t.type===`CylinderGeometry`?JSON.stringify(t.parameters):t.uuid)+e.material.uuid;o.has(n)||o.set(n,[]),o.get(n).push(e)});for(let n of o.values()){if(n.length<3)continue;let r=e(new ll(n[0].geometry,n[0].material,n.length));n.forEach((e,t)=>{r.setMatrixAt(t,new q().multiplyMatrices(a,e.matrixWorld)),e.removeFromParent()}),r.castShadow=r.receiveShadow=!0,t.add(r)}}i(t,!0),i(n),i(r);let a=new Ta(new l8(t3-3.2,0,n3-2.75),new l8(t3+3.2,3.9,n3+2.75)),o=new Map;for(let t of[r,n])t.traverse(n=>{if(!n.isMesh)return;let i=t.id+`-`+n.material.uuid;o.has(i)||o.set(i,{mat:e(n.material.clone()),opacity:t===r?.42:.07}),n.material=o.get(i).mat});return{batchStore:i,shedBounds:a,shedMats:o}}var m8=Math.PI;function h8(e,t,n,{shape:r,part:i}){let{own:a,primitives:o}=e,{group:s,box:c,oval:l,pot:u,wood:d}=o,{walnut:f,honey:p}=n,m=f8(e,t,n),{shed:h,shedBlock:g}=m;g(-1.39,-1.57,2.34,1.14);for(let e=0;e<6;e++)c(h,-1.39,.204,-2.04+.19*e,2.35,.16,.176,e%2?d:f);for(let e=0;e<5;e++){let t=e===4,n=s(h,(e<3?-2.1:-1.82)+e%3*.72,.29,e<3?-1.84:-1.26);n.rotation.z=.055*Math.sin(e*7),n.scale.y=e<3?1.14:.93,r(n,e%2?0xdab67f:0xeacc96,.94,[0,.22],[.05,.322],[.27,.357],[.61,.321],[.76,.3],[.85,t?.293:.127],[.905,t?.29:.072]);for(let t of[.19,.259])u(n,0,t,0,.359,.031,e%2?8799534:4483160,1).scale.z=.948;t?(i(n,d8(a),0xf3d5a5,0,.897,0).rotation.x=m8/2,l(n,0,.878,0,.274,.107,.264,0xffefc7),c(n,.1,1,.02,.034,.32,.047,d).rotation.z=-.43):(u(n,0,.91,0,.086,.051,f,1),u(n,0,.998,0,.168,.133,0xd6ad78,.41))}for(let e=0;e<2;e++){let t=s(h,-2.09,.127,.02+e*1.22);g(-2.09,.02+e*1.22,1.02,1.1);for(let e of[-1,1]){for(let n=0;n<3;n++)c(t,e*.48,.091+n*.145,0,.06,.114,1.04,n%2?d:p),c(t,0,.091+n*.145,e*.51,.95,.114,.061,d);for(let n of[-1,1])c(t,e*.447,.245,n*.472,.084,.49,.082,f)}for(let n=0;n<9;n++){let r=s(t,(n%3-1)*.255,.247+Math.floor(n/3)*.163,.024*Math.sin(n));r.rotation.set(1.47+.2*Math.sin(n),.21*Math.cos(n*7+e),0),u(r,0,0,0,.098,.53,n%2?7946539:6698785,.93),u(r,0,-.337,0,.092,.15,6501667,.21),u(r,0,.274,0,.062,.02,0xffedc1,1);for(let e of[-1,1])u(r,0,e*.144,0,.1,.016,9920315,1)}}g(2.03,-.47,1.27,3.06);for(let e of[-1,1])c(h,1.57,.81,-.47+e*1.48,.116,1.39,.11,f);for(let e=0;e<5;e++)for(let t=0;t<10-e;t++){let n=s(h,2.04,.266+e*.242,-1.73+.28*t+.14*e),r=1.09+.13*Math.sin(t*4+e);n.rotation.z=m8/2,u(n,0,0,0,.139,r,[5780259,7750956,6831148][t%3],.95),u(n,0,r/2,0,.112,.012,0xd89960,1),u(n,0,r/2+.009,0,.056,.012,0xae693d,1)}return{shed:h,shedWalls:m.shedWalls,shedRoof:m.shedRoof,...p8(a,m)}}var g8={low:[.9,39e4],medium:[1.16,64e4],high:[1.6,5e6],highMobile:[1.25,105e4]},_8=[1,.85,.71],v8=class{level=0;elapsed=0;frames=0;fast=0;ratio(e,t,n,r,i,a){let[o,s]=g8[e===`high`&&t?`highMobile`:e],c=Math.max(1,r*i),l=Math.min(a,o,Math.sqrt(s/c))*_8[this.level];return n?Math.min(l,Math.sqrt(95e4/c)):l}reset(){this.level=0,this.clearSamples()}clearSamples(){this.elapsed=this.frames=this.fast=0}sample(e,t){if(t||!Number.isFinite(e)||e<=0||e>.25)return this.clearSamples(),!1;if(this.elapsed+=e,this.frames++,this.elapsed<1.8)return!1;let n=this.frames/this.elapsed,r=this.level;return this.fast=n>49?this.fast+this.elapsed:0,n<32&&this.level<_8.length-1?this.level++:this.fast>9&&this.level>0&&(this.level--,this.fast=0),this.elapsed=this.frames=0,r!==this.level}},y8=class{start;count=0;sample(e){if(this.start===void 0||e-this.start>2500){this.start=e,this.count=0;return}this.count++;let t=e-this.start;if(t<1e3)return;let n=Math.round(this.count*1e3/t);return this.start=e,this.count=0,n}},b8=class{#e=new Set;#t=!1;quality=new v8;rate=new y8;own=e=>{if(this.#t)throw Error(`Cena encerrada`);return this.#e.add(e),e};constructor(e,t,n,{android:r,mobile:i,preview:a,profile:o},s=new r2({antialias:!r})){Object.assign(this,{scene:t,camera:n,mobile:i,preview:a,profile:o,renderer:s}),this.canvas=s.domElement,e.onDispose(()=>this.dispose())}mount(e,t=window){this.#t||(this.dimensions=e,this.host=t,t.document.body.append(this.canvas),t.addEventListener(`resize`,this.resize),this.resize())}resize=()=>{let{width:e,height:t}=this.dimensions();e&&t&&(this.width=e,this.height=t,this.updateBuffer(),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())};updateBuffer(){let{width:e,height:t,canvas:n,profile:r,mobile:i,preview:a,host:o}=this,s=this.quality.ratio(r(),i,a,e,t,o.devicePixelRatio);this.renderer.setDrawingBufferSize(e,t,s),n.style.width=e+`px`,n.style.height=t+`px`}adapt(e){this.quality.sample(e,this.host.document.hidden)&&this.updateBuffer()}draw(){this.#t||this.renderer.render(this.scene,this.camera)}showFPS(e,t){let n=this.rate.sample(e);n!==void 0&&(t.textContent=n+` FPS · `+this.canvas.width+`×`+this.canvas.height)}dispose(){if(!this.#t){this.#t=!0,this.host?.removeEventListener(`resize`,this.resize),this.canvas.oncontextmenu=null,this.canvas.remove();for(let e of this.#e)e.dispose();this.#e.clear(),this.renderer.dispose(),this.renderer.forceContextLoss?.()}}},x8=class{yaw=0;zoom=7.8;tilt=0;basePitch=.436;position=new W;target=new W;dest=new W;focus=new W;back=new W;constructor(e,t,n,r,i){Object.assign(this,{camera:e,ground:t,blocks:n,storeX:r,storeZ:i})}center(){this.yaw=0,this.tilt=0}reset(){this.center(),this.position.setScalar(0)}restore(e,t){this.yaw=e,this.zoom=t}adjustZoom(e){this.zoom=H.clamp(this.zoom+e,5,12)}rotate(e,t){this.yaw+=e,this.tilt=H.clamp(this.tilt+t,-.12-this.basePitch,1.42-this.basePitch)}orient(e){let{storeX:t,storeZ:n,zoom:r,yaw:i}=this,a=Math.hypot(Math.max(0,Math.abs(e.x+.5)-6),Math.max(0,Math.abs(e.z)-4));this.back.set(-Math.sin(i),0,Math.cos(i));let o=Math.hypot(Math.max(0,Math.abs(e.x-t)-2.8),Math.max(0,Math.abs(e.z-n)-2.3)),s=1-H.smoothstep(Math.min(a,o),0,3.5),c=r*(1-.33*s),l=r*.59+s*2.5-.97;this.basePitch=Math.atan2(l,c);let u=H.clamp(this.basePitch+this.tilt,-.12,1.42),d=Math.hypot(c,l);this.reach=d*Math.cos(u),this.height=d*Math.sin(u)}follow(e,t){let{dest:n,focus:r,back:i,reach:a,ground:o}=this;if(r.copy(e),r.y+=.97,n.copy(r).addScaledVector(i,a),n.y+=this.height,t)return;let s=a;for(let[t,n,r,o]of this.blocks){if(r!==.585||o!==.585)continue;let c=t-e.x,l=n-e.z,u=c*i.x+l*i.z;u>.1&&u<a+.3&&c*c+l*l-u*u<.62&&(s=Math.min(s,Math.max(1,u-.84)))}n.addScaledVector(i,s-a);for(let t=1;t<=24;t++){let a=t/24,c=o(e.x+i.x*s*a,e.z+i.z*s*a);n.y=Math.max(n.y,r.y+(c+.38-r.y)/a)}}apply(e){let{position:t,target:n,dest:r,focus:i,ground:a,camera:o}=this,s=t.length()?1-Math.exp(-e*12):1;t.lerp(r,s),n.lerp(i,s),t.y=Math.max(t.y,a(t.x,t.z)+.38),o.position.copy(t),o.lookAt(n),o.updateMatrixWorld()}treePanX=0;treePanY=0;battleBlend=0;battleYaw=0;resetAim(){this.treePanX=this.treePanY=0}panAim(e,t,n,r){this.treePanX=H.clamp(this.treePanX+e*t*5,-7,7),this.treePanY=H.clamp(this.treePanY-e*n*4,-r,5)}startDuel(e=this.battleBlend){this.battleYaw=this.yaw,this.battleBlend=e}track(e,t,n,r){if(this.battleBlend=H.damp(this.battleBlend,+!!n,n?9:5,r),!n&&this.battleBlend<.012)return!1;let i=Math.atan2(t.x-e.x,e.z-t.z),a=Math.atan2(Math.sin(i-this.battleYaw),Math.cos(i-this.battleYaw));return this.battleYaw+=a*(1-Math.exp(-r*9)),this.yaw=this.battleYaw,!0}pan(e,t){this.dest.set(e-.66,2.93,t+.51),this.focus.set(e,1.48,t)}rest(e,t){let{dest:n,focus:r}=this,i=H.smoothstep(t,0,e?.74:1);r.lerp(e?new W(-5.2,1.15,2.48):new W(3.36,1.27,2),i),n.lerp(e?new W(-3.22,3.82,1.12):new W(.45,2.51,3.55),i)}aim(e,t){let{dest:n,focus:r,treePanX:i,treePanY:a,ground:o}=this,{x:s,z:c,level:l}=t,u=new W(e.x-s,0,e.z-c).normalize(),d=new W(u.z,0,-u.x);n.copy(e).addScaledVector(u,1.47).addScaledVector(d,.98),n.y=Math.max(e.y+1.69,o(n.x,n.z)+.58),r.set(s,l+.38+a,c).addScaledVector(d,i)}duel(e,t,n){let{dest:r,focus:i,battleYaw:a,battleBlend:o,blocks:s,ground:c}=this,l=e.distanceTo(t),u=new W(-Math.sin(a),0,Math.cos(a)),d=new W(u.z,0,-u.x),f=Math.min(1.55,n*.92),p=e.clone().addScaledVector(u,3.13+.12*Math.min(l,8)).addScaledVector(d,f);p.y+=1.85+.12*Math.min(7,l);let m=e.clone().lerp(t,.3).addScaledVector(d,f*.49);m.y=e.y+.87+(t.y-e.y-.7)*.38;for(let t=1;t<=15;t++){let n=t/15,r=e.clone().lerp(p,n);if(t>3&&s.some(([e,t,n,i])=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<i)){p.lerpVectors(e,p,Math.max(.56,(t-1)/15)),p.y+=.68;break}p.y=Math.max(p.y,c(r.x,r.z)+.54)}r.lerp(p,o),i.lerp(m,o)}pet(e,t,n){let{dest:r,focus:i,back:a}=this,o=H.smoothstep(n,0,.47)*(1-H.smoothstep(n,1.63,2.02));i.lerp(e.clone().add(new W(0,.66,0)),o*.6);let s=new W(-Math.cos(t),0,Math.sin(t));s.dot(a)<0&&s.negate();let c=s.multiplyScalar(.85).addScaledVector(a,.35).normalize();r.lerp(i.clone().addScaledVector(c,3.08).add(new W(0,1.35,0)),o)}};function S8(e,t,n,r){return n?{x:t,y:r-e}:{x:e,y:t}}function C8(e,t,n,r,i){if(!r)return i;let a=r>0?n-Math.max(e,t):Math.min(e,t),o=Math.min(1,Math.max(0,(a-10)/22));return Math.sign(r)*(1-o*o*(3-2*o))}var w8={bagTouch:`bag`,woodTouch:`wood`,slingTouch:`sling`,ammoTouch:`ammo`,leaveTouch:`escape`};function T8(e,t,n,r,i=window,a=document){let o=n(`walkPad`),s=n(`fireTouch`),c=n(`slowTouch`),l=n(`thumb`),u=new Map,d={signal:e.signal};for(let[e,t]of Object.entries(w8))n(e).addEventListener(`click`,()=>r.dispatch(t,!1),d);function f(t){e.slow=t,c.setAttribute(`aria-pressed`,String(t))}c.addEventListener(`click`,()=>f(!e.slow),d);function p(){e.center(),l.style.transform=``}function m(e,t){let{rotated:n,height:i}=r.size();return S8(e,t,n,i)}function h(t,n){let r=o.getBoundingClientRect(),i=r.width*.39,a=m(r.left+r.width/2,r.top+r.height/2),s=t-a.x,c=n-a.y;e.steer(s,c,i);let u=Math.hypot(s,c),d=Math.min(u,i)/Math.max(1,u);l.style.transform=`translate(`+s*d+`px,`+c*d+`px)`}function g(e){let n=e.currentTarget,{width:i,height:a,rotated:c}=r.size();if(e.pointerType===`mouse`&&n===t&&!c)return;let l=n===o?`stick`:n===s||r.aiming()?`attack`:`view`;if(r.blocked()||u.has(e.pointerId)||l!==`view`&&[...u.values()].some(e=>e.kind===l))return;e.preventDefault(),n.setPointerCapture?.(e.pointerId);let d={kind:l,element:n,...m(e.clientX,e.clientY),mx:i/2,my:a/2,edgeX:0,edgeY:0,sword:!1};u.set(e.pointerId,d),l===`stick`&&h(d.x,d.y),l===`attack`&&(n===t&&(d.mx=d.x,d.my=Math.max(0,d.y-34)),d.sword=r.start(d.mx,d.my),r.drawing()&&r.sight(d.mx,d.my))}function _(e){let t=u.get(e.pointerId);if(!t)return;let{x:n,y:i}=m(e.clientX,e.clientY),a=n-t.x,o=i-t.y;if(t.kind===`stick`&&h(n,i),t.kind===`view`){let e=[...u.values()].find(e=>t!==e&&e.kind===`view`);e?r.zoom((Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n-e.x,i-e.y))*.027):r.view(a,o)}if(t.kind===`attack`&&r.drawing()&&!t.sword){let e=t.element===s?1.85:1,{width:c,height:l}=r.size();t.mx=Math.max(12,Math.min(c-12,t.mx+a*e)),t.my=Math.max(12,Math.min(l-12,t.my+o*e)),t.edgeX=C8(n,t.mx,c,a,t.edgeX),t.edgeY=C8(i,t.my,l,o,t.edgeY),r.move(t.mx,t.my),r.sight(t.mx,t.my)}t.x=n,t.y=i}function v(e){let t=u.get(e.pointerId);t&&(u.delete(e.pointerId),t.kind===`stick`&&p(),t.kind===`attack`&&(r.sight(),e.type===`pointerup`&&!r.blocked()?r.release(t.mx,t.my):r.cancel()))}function y(){for(let[e,{element:t}]of u)u.delete(e),t.hasPointerCapture?.(e)&&t.releasePointerCapture(e);p(),f(!1),r.sight(),r.cancel()}for(let e of[t,o,s])e.addEventListener(`pointerdown`,g,d),e.addEventListener(`pointermove`,_,d),e.addEventListener(`pointerup`,v,d),e.addEventListener(`pointercancel`,v,d),e.addEventListener(`lostpointercapture`,v,d);return i.addEventListener(`blur`,y,d),i.addEventListener(`resize`,y,d),a.addEventListener(`visibilitychange`,y,d),e.signal.addEventListener(`abort`,y,{once:!0}),y(),{reset:y,pan:function(e){if(r.drawing())for(let t of u.values())t.kind===`attack`&&!t.sword&&(t.edgeX||t.edgeY)&&r.pan(t.edgeX,t.edgeY,e)}}}var E8=class{signal;held=new Set;stick={x:0,z:0,amount:0};slow=!1;constructor(e){this.signal=e,e.addEventListener(`abort`,()=>this.reset(),{once:!0})}down(e){this.signal.aborted||this.held.add(e)}up(e){this.held.delete(e)}clearKeys(){this.held.clear()}reset(){this.clearKeys(),this.slow=!1,this.center()}center(){Object.assign(this.stick,{x:0,z:0,amount:0})}steer(e,t,n){let r=Math.hypot(e,t),i=Math.max(1,r),a=n>0&&!this.signal.aborted?Math.min(1,r/n):0;this.stick.amount=a,this.stick.x=a>.12?e/i:0,this.stick.z=a>.12?t/i:0}get active(){return this.held.size>0||this.slow||this.stick.amount>.12}get sneaking(){return this.slow||this.held.has(`KeyQ`)}get running(){return this.held.has(`ShiftLeft`)||this.held.has(`ShiftRight`)||this.stick.amount>.87&&!this.slow}direction(){if(this.stick.amount>.12)return this.stick;let e=this.held;return{x:Number(e.has(`KeyD`)||e.has(`ArrowRight`))-Number(e.has(`KeyA`)||e.has(`ArrowLeft`)),z:Number(e.has(`KeyS`)||e.has(`ArrowDown`))-Number(e.has(`KeyW`)||e.has(`ArrowUp`))}}},ex={KeyI:`bag`,KeyB:`bag`,KeyG:`wood`,KeyF:`sling`,KeyR:`ammo`,Escape:`escape`,KeyE:`use`,KeyX:`cat`,KeyT:`tv`,Space:`center`,ArrowLeft:`left`,ArrowRight:`right`};function tx(e,t,n,r=window){let{signal:i}=e,a={signal:i};r.addEventListener(`keydown`,t=>{let r=ex[t.code],i=n.blocked();n.dispatch(r,t.repeat)&&t.preventDefault(),i||n.blocked()||(t.code.startsWith(`Arrow`)&&t.preventDefault(),t.repeat||r&&r!==`left`&&r!==`right`||e.down(t.code))},a),r.addEventListener(`keyup`,t=>e.up(t.code),a),r.addEventListener(`wheel`,e=>n.zoom(e.deltaY),a);let o;function s(){let e=o;o=void 0,e!==void 0&&t.hasPointerCapture?.(e)&&t.releasePointerCapture(e)}function c(){s(),e.clearKeys(),n.cancel()}i.addEventListener(`abort`,c,{once:!0}),r.addEventListener(`blur`,c,a),t.addEventListener(`pointerdown`,e=>{n.touch(e)||n.blocked()||o!==void 0||(o=e.pointerId,n.begin(e))},a),r.addEventListener(`pointermove`,e=>{o===e.pointerId&&!n.touch(e)&&n.move(e)},a);function l(e){o===e.pointerId&&(s(),e.type===`pointerup`&&!n.blocked()&&!n.touch(e)?n.release(e):n.cancel())}return r.addEventListener(`pointerup`,l,a),r.addEventListener(`pointercancel`,l,a),t.addEventListener(`lostpointercapture`,l,a),c}function nx(e,t,r,s,c){let l=o(`slot`+e),u=s&&new Date(s.date),d=u?u.toLocaleDateString(n)+` · `+u.toLocaleTimeString(n,{hour:`2-digit`,minute:`2-digit`}):t?i(`saveHere`):``,f=s?.title??i(r===`incompatible`?`incompatibleSlot`:r===`unavailable`?`saveUnavailable`:r?`invalidSlot`:`emptySlot`),p=s?.art??`<i aria-hidden="true">`+(t?`+`:`—`)+`</i>`,m=i(`slot`,{number:e});l.disabled=r===`unavailable`||!t&&!s,l.innerHTML=`<span class="cover"><b>`+a(m)+`</b>`+p+`</span><span>`+a(f)+`</span><small>`+a(d)+`</small>`,l.setAttribute(`aria-label`,m+`. `+f+`. `+d),l.onclick=c}function rx(e,t){o(`bagView`).hidden=!1,o(`basketView`).hidden=!0,o(`inventory`).setAttribute(`aria-label`,i(`bag`));let n=[`findCat`,`carryCat`,`releaseCat`,`catDone`];o(`catTask`).textContent=i(n[t]??`findCat`),o(`scoreTotal`).textContent=i(`score`,{points:e})}function ix(t,n){let r=t.filter(({type:e})=>!!e.equipment===n);o(`itemsTab`).setAttribute(`aria-pressed`,String(!n)),o(`gearTab`).setAttribute(`aria-pressed`,String(n)),o(`bagView`).scrollTop=0;let s=new Map;for(let{type:e}of r){let t=e.stackable===!1?Symbol():e.id,n=s.get(t);n?n.count++:s.set(t,{type:e,count:1})}let c=``;for(let{type:e,count:t}of s.values()){let n=e.art||`<svg viewBox="0 0 72 72"><path fill="#c88943" d="M10 22L36 9 62 22V51L36 64 10 51Z"/><path fill="#976031" d="M36 35L62 22V51L36 64Z"/><path fill="#f1c482" d="M10 22L36 9 62 22 36 35Z"/></svg>`,r=a(e.name);c+=`<div class="slot">`+n+(t>1?`<i>`+t+`</i>`:``)+`<span>`+r+`</span></div>`}let l=Math.max(9,Math.ceil(s.size/3)*3);o(`slots`).innerHTML=c+`<div class="slot empty" aria-hidden="true"></div>`.repeat(l-s.size);let u=r.length;o(`total`).textContent=n?u?e(u,`gearOne`,`gearMany`):i(`noGear`):u?e(u,`itemOne`,`itemMany`):i(`noItems`)}var ax=class{listeners=new Set;subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(e){for(let t of this.listeners)t(e)}},ox=class{last;wasPaused=!1;tick(e,t=!1){let n=Math.max(0,e-(this.last??e))/1e3,r=t||this.wasPaused?0:Math.min(.05,n);return this.last=e,this.wasPaused=t,{now:e,elapsed:n,dt:r,paused:t}}},sx={request:e=>requestAnimationFrame(e),cancel:e=>cancelAnimationFrame(e)},cx=class{scheduler;cancelRun;constructor(e=sx){this.scheduler=e}start(e,t=()=>!1){this.stop();let n=new ox,r=!0,i=o=>{r&&(e(n.tick(o,t())),r&&(a=this.scheduler.request(i)))},a=this.scheduler.request(i);this.cancelRun=()=>{r&&(r=!1,this.scheduler.cancel(a))}}stop(){this.cancelRun?.()}},lx=class{scheduler;loop;controller=new AbortController;signal=this.controller.signal;pending=new Set;constructor(e){this.scheduler=e,this.loop=new cx(e)}next(e){if(this.signal.aborted)return;let t=this.scheduler.request(n=>{this.pending.delete(t),this.signal.aborted||e(n)});this.pending.add(t)}onDispose(e){this.signal.aborted?e():this.signal.addEventListener(`abort`,e,{once:!0})}dispose(){this.loop.stop();for(let e of this.pending)this.scheduler.cancel(e);this.pending.clear(),this.controller.abort()}},ux=class{scheduler;current;constructor(e=sx){this.scheduler=e}replace(){return this.dispose(),this.current=new lx(this.scheduler),this.current}dispose(){this.current?.dispose(),this.current=void 0}},dx=class{scenes;events=new ax;status=`boot`;get state(){return this.status}constructor(e=new ux){this.scenes=e}change(e){this.status=e,this.events.emit({type:`state`,state:e})}load(e,t,n,r){let a=this.scenes.replace();this.change(`loading`);let o=(e,t)=>this.events.emit({type:`progress`,percent:e,label:t});o(10,t);let s=!1,c=()=>{s||a.signal.aborted||(s=!0,o(100,i(`ready`)),a.next(()=>this.change(e===`opening`?`menu`:e===`demo`?`demo`:`playing`)))},l,u=()=>{try{l??=n(a,c);let e=l.next();if(a.signal.aborted)return;e.done?s||o(97,i(`adjustCamera`)):(o(...e.value),a.next(u))}catch(t){if(a.signal.aborted)return;if(this.scenes.dispose(),r)return r(t);this.change(e===`opening`?`menu`:`error`),this.events.emit({type:`failure`,scene:e,error:t})}};e===`opening`?a.next(u):a.next(()=>a.next(u))}};function fx(e,t,n){let r=[e=>{let n=42-5*e,r=4-4*e,i=1.85+(t(n+.5,r+.33)+2*t(n,r)+t(n-.5,r-.33))/4;return[[n,i,r],[n-15,i+2.8-1.4*e,r-10]]},e=>[[.4+4*e,4.8-2.6*e,-15.8+6*e],[-.4,3.4-.9*e,0]],e=>{let r=12+15*e,i=n(r),a=r+10;return[[r,t(r,i)+2.4+.45*Math.cos(e*Math.PI),i],[a,t(a,n(a))+3.4,n(a)]]},e=>[[-47+20*e,14-3*e,-51-3*e],[-31+12*e,9,-25+4*e]],e=>{let r=43-13*e,i=n(r);return[[r,t(r,i)+3.3-e,i],[r-13,4,n(r-13)]]}];return{frame:function(t,n){let i=t%9,a=n?.48:i/9,o=Math.floor(t/9)%r.length,s=o===0?64:54;e.fov!==s&&(e.fov=s,e.updateProjectionMatrix());let[c,l]=r[o](a);return e.position.set(...c),e.lookAt(...l),n?1:Math.min(1,i/.62,(9-i)/.62)},resize:function(t,n){e.setViewOffset(t,n,-t*.17,0,t,n)}}}function px({loop:e,graphics:t,c:n,ground:r,trail:i,sky:a,breeze:o,low:s,menu:c}){let l=fx(n,r,i),u=t.canvas;u.id=`aerial`,c.append(u);let d=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,f=.65,p=-1,m,h;function g(e){if(document.hidden){p=-1;return}let r=c.clientWidth,i=c.clientHeight;if(!r||!i)return;if((m!==r||h!==i)&&(m=r,h=i,l.resize(r,i),p=-1),p>=0){if(d||e-p<1e3/(s?20:30)-1)return;f+=Math.min(.09,(e-p)/1e3)}p=e;let g=l.frame(f,d);o.value=f,a(n,f,s),t.draw(),u.style.opacity=g,c.classList.add(`flying`)}g(performance.now()),e.start(({now:e})=>g(e))}var mx=t.get(`forest`),hx=t.get(`kobo`),gx=t.get(`grass`);function _x(e){return gx.map(t=>{let n=atob(t),r=e.createBuffer(1,n.length,16e3),i=r.getChannelData(0);for(let e=0;e<i.length;e++){let t=n.charCodeAt(e)-128;i[e]=Math.sign(t)*(256**(Math.abs(t)/127)-1)/255}return r})}function vx(e,t,n){let r=new uc(n(new yf(188,24,14)),n(new rp({side:1,depthWrite:!1,vertexShader:`
   varying vec3 direction;
   void main(){
    direction=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec3 direction;
   void main(){
    vec3 d=normalize(direction);
    float h=smoothstep(-.04,.53,d.y);
    vec3 sky=mix(vec3(1.,.929,.796),vec3(.39,.755,.931),h);
    sky=mix(sky,vec3(.18,.48,.815),smoothstep(.38,1.,d.y));
    float gap=max(0.,1.-dot(d,normalize(vec3(-15.,6.6,-10.))));
    float halo=.24/(1.+gap*27.)+.52/(1.+gap*410.);
    vec3 lit=mix(sky,vec3(1.,.895,.56),halo);
    lit+=vec3(.24,.183,.11)/(1.+gap*590.);
    float disk=1.-smoothstep(.00123,.00154,gap);
    gl_FragColor=vec4(mix(lit,vec3(1.,1.,.935),disk),1.);
   }`})));r.renderOrder=900,r.frustumCulled=!1;let i=new ta;i.add(r),e.add(i);let a=n(new ou(1)),o=[],s=a.attributes.normal;for(let e=0;e<s.count;e++){let t=new Z(0xb3d4e4).lerp(new Z(0xfff8df),H.smoothstep(s.getY(e),-.84,.58));o.push(t.r,t.g,t.b)}a.setAttribute(`color`,new xo(o,3));let c=n(new ys({vertexColors:!0,fog:!1})),l=[12,9].map((e,r)=>{let o=n(new ll(a,c,e*4));o.frustumCulled=!1,o.renderOrder=850;let s=new ea;for(let n=0;n<e;n++){let i=r*48+n*4,a=(n+.32*t[i]+r*.46)*Math.PI*2/e,c=Math.sin(a),l=Math.cos(a),u=r?102:128,d=(r?29:15)+t[i+1]*(r?29:17),f=.65+t[i+2]*.88;[[0,0,12,1.85,5],[-5,1.6,5.5,3,4],[1,2.4,5,3+t[i+3]*2,4],[6,.9,4.8,2.65,4]].forEach(([e,t,r,i,p],m)=>{s.position.set(c*u+l*e*f,d+t*f,l*u-c*e*f),s.rotation.y=a,s.scale.set(r*f,i*f,p*f),s.updateMatrix(),o.setMatrixAt(n*4+m,s.matrix)})}return i.add(o),o});return(e,t,n)=>{i.position.copy(e.position),l[0].rotation.y=t*.009,l[1].visible=!n,l[1].rotation.y=t*.016}}var yx=(e,t)=>`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="492" viewBox="0 0 180 246"><rect width="180" height="246" fill="#fff3cc"/>`+Array.from({length:12},(e,t)=>`<path d="M4 `+(19+t*19)+`h172" stroke="#a2c5c3" opacity=".42"/>`).join(``)+`<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">`+e+`<path stroke="#e89635" d="M32 207l115 -5" opacity=".67"/><path stroke="#db5241" d="M139 39q-13-17-17-4t18 20q21-21 12-24t-13 8z" fill="#f27d65"/></g><text x="90" y="198" text-anchor="middle" fill="#355871" font-family="cursive" font-weight="bold" font-size="19" transform="rotate(-3 90 198)">`+t+`</text></svg>`,bx={mango:yx(`
 <path stroke="#825330" d="M80 84Q80 52 102 28M88 53l31 29"/>
 <path fill="#72b849" stroke="#468238" d="M90 45Q45 28 21 68Q60 70 90 45Z"/>
 <path stroke="#467b35" stroke-width="2" d="M32 62L88 46"/>
 <path fill="#adc844" stroke="#548531" d="M120 73C87 71 80 113 100 140S159 158 156 130Q152 67 120 73Z"/>
 <path stroke="#e0e975" stroke-width="7" d="M128 84q14 8 15 37"/>
 <path fill="#ffbe35" stroke="#b95622" d="M83 71C39 62 52 103 25 128C0 161 54 184 90 145Q132 84 83 71Z"/>
 <path stroke="#f07b26" stroke-width="9" d="M98 101q-10 49-54 55"/>
 <path stroke="#fff099" stroke-width="6" d="M59 102q4-20 20-20M48 122l4-8"/>
 <path stroke="#759444" stroke-width="3" d="M22 173l51-4m17 1l68-6"/>
 `,`As mangas`),cat:yx(`
 <path fill="#fffdf1" stroke="#61412e" d="M36 89L32 46L70 70Q89 64 110 71L145 45L142 93C176 179 6 185 36 89Z"/>
 <path fill="#ef973d" stroke="#ef973d" d="M36 52L68 74Q79 68 86 71Q71 110 35 104L39 88Z"/>
 <path fill="#534744" stroke="#534744" d="M104 73l9 2 28-24-3 40 5 12q-32-3-39-30"/>
 <path fill="#f5a796" stroke="#f5a796" d="M43 64l17 13-15 6ZM133 64l-14 14 13 5Z"/>
 <path stroke="#503530" d="M53 109q9-15 18-1M106 107q9-14 18 1M78 127q6 8 11-5 6 13 12 4"/>
 <path fill="#e37869" stroke="#c25d50" d="M84 116h11l-6 5Z"/>
 <path stroke="#795139" stroke-width="3" d="M51 122l-35-6m33 15l-30 7m108-17l36-8m-35 17l34 6"/>
 <path stroke="#f79172" stroke-width="6" d="M59 122l7-1m45 0l7-1"/>
 `,`O gatinho`)},xx={mango:i(`mangoStory`),cat:i(`catStory`)},Sx=yx(`
 <path stroke="#e39c30" fill="#ffce56" d="M48 41a16 16 0 1 0 .1 0Z"/>
 <path stroke="#599240" d="M14 162q50-11 151 0M24 157l-6-11m7 10 3-12m125 13-3-9m4 8 7-12"/>
 <path fill="#efb674" stroke="#985433" d="M39 104l102-1-1 54-100 1z"/>
 <path fill="#d96843" stroke="#aa442d" d="M23 107l64-47 69 46z"/>
 <path fill="#92613d" stroke="#654633" d="M54 157l1-40h25l2 40"/>
 <path fill="#8dd2d9" stroke="#426785" d="M100 117h26v22h-26zM113 118v21m-13-11h26"/>
 `,`Meu quintal`);function Cx({scene:e,renderer:t,mobile:n,own:r,profile:i}){e.background=new Z(0x99dcea),e.fog=new la(0xffedcb,.016),e.add(new rm(0xfff9ee,0xe5c6be,1.4));let a=new bm(0xffebbe,1.86);a.position.set(-15,24,-10),e.add(a,a.target),r(a.shadow),t.shadowMap.type=1,Object.assign(a.shadow.camera,{left:-27,right:27,top:27,bottom:-27});let o=n?1024:2048;a.shadow.mapSize.set(o,o),a.shadow.normalBias=.025;function s(e){a.castShadow=t.shadowMap.enabled=e}return s(i()===`high`),{configure(t){s(t===`high`),e.fog.density=t===`high`?.016:t===`low`?.032:.024},follow(e){let t=Math.round(e.x),n=Math.round(e.z);a.target.position.set(t,0,n),a.position.set(t-15,24,n-10)}}}var wx=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),Tx=hx.colors.map(e=>new Z(e));function Ex(e){let t=e(new ap({vertexColors:!0,flatShading:!0,roughness:.93,side:2}));return(n,r,i)=>e5(n,r,i,e,t)}function e5(e,t,n,r,i){let a=hx[t],o=new ta,s=r(new cs),c=wx(a.vertices),l=new DataView(c.buffer),u=[],d=[],f=[],p=[];for(let e=0;e<c.length;e+=15){for(let t=0;t<6;t+=2)u.push(l.getInt16(e+t,!0)/1e4);d.push(...Tx[c[e+6]].toArray());for(let t=0;t<4;t++)f.push(c[e+7+t]),p.push(c[e+11+t]/255)}s.setAttribute(`position`,new xo(u,3)),s.setAttribute(`color`,new xo(d,3)),s.setAttribute(`skinIndex`,new yo(f,4)),s.setAttribute(`skinWeight`,new xo(p,4)),s.setIndex(new vo(new Uint16Array(wx(a.indices).buffer),1)),s.computeVertexNormals();let m=new Sc(s,i),h=a.rig.map(([,e,t])=>{let n=new Cc;return n.position.fromArray(e),n.quaternion.fromArray(t).normalize(),n});a.rig.forEach(([e],t)=>e.forEach(e=>h[t].add(h[e]))),m.add(h[25]),m.updateMatrixWorld(!0),m.bind(r(new el(a.joints.map(e=>h[e])))),m.normalizeSkinWeights(),m.boundingSphere=new To(new W(0,.5,0),1.6),m.rotation.y=Math.PI,m.scale.setScalar(n),m.castShadow=m.receiveShadow=!0,o.name=t,o.add(m),e.add(o);let g=new cr,_=new cr,v=new W,y={};for(let[e,[t,n]]of Object.entries(a.clips))y[e]={duration:t,tracks:n.map(([e,t,n])=>{let r=t===1?4:5,i=[];for(let e=0;e<n.length;e+=r){let a=n.slice(e+1,e+r).map(e=>e/1e4);i.push({at:n[e]/1e3,value:t===1?new W(...a):new cr(...a).normalize()})}return{bone:h[e],kind:t,frames:i}})};for(let e of Object.values(y))for(let t=0;t<h.length;t++)e.tracks.some(e=>e.bone===h[t]&&e.kind===2)||e.tracks.push({bone:h[t],kind:2,frames:[{at:0,value:h[t].quaternion.clone()}]});let b=``,x=0,S=0;return{root:o,head:h[3],parts:[m],animate:function(e,t,n,r,i=1){t!==b&&(x=0,S=0,b=t),S=Math.min(1,S+e*8);let a=y[b];x=(x+e*i)%a.duration;for(let{bone:e,kind:t,frames:n}of a.tracks){let r=Math.min(n.length-1,Math.floor(x*15));for(;r&&n[r].at>x;)r--;for(;r+1<n.length&&n[r+1].at<=x;)r++;let i=n[r],a=n[r+1]||i,o=i===a?0:(x-i.at)/(a.at-i.at);t===1?e.position.lerp(v.lerpVectors(i.value,a.value,o),S):e.quaternion.slerp(g.copy(i.value).slerp(_.copy(a.value),o),S)}o.rotation.order=`YXZ`,o.rotation.x=H.damp(o.rotation.x,n,12,e),o.rotation.z=H.damp(o.rotation.z,r,12,e)}}}function t5(e,t){let n=W,r=Math.PI,i=new ta,a=[],o=new Map,s=[],c=[],l=[],u=[],d=[],f=[],p=[],m=[],h=[],g=0xf2b997,_=0xd92732,v=0xe5bd93,y=2170144,b=8798250;i.name=`Dante`;function x(e,t,n,r,i){let o=i?new Cc:new ta;return i&&(o.name=i,a.push(o)),e.add(o),o.position.set(t,n,r),o}let S=x(i,0,0,0,`Root`),C=x(S,0,.527,0,`Hips`),w=x(C,0,.156,0,`Spine`),T=x(w,0,.215,0,`Chest`),E=x(T,0,.171,0,`Neck`),D=x(E,0,.367,0,`Head`);function O(e,n,r,i=0,a=0,s=0){o.has(r)||o.set(r,t(new ap({color:r,roughness:r===y?.57:.76})));let c=new uc(n,o.get(r));return e.add(c),c.castShadow=!0,c.position.set(i,a,s),c}let k=t(new yf(1,e?11:18,e?8:12));function A(e,t,n,r,i,a,o,s){let c=O(e,k,t,n,r,i);return c.scale.set(a,o,s),c}function j(e,n,r,...i){let a=t(new hf(i.map(([e,t])=>new U(t,e)),32));return a.scale(1,1,r),O(e,a,n)}function M(i,a,o,s,c,l=()=>1){let u=new gu(o.map(e=>new n(...e))),d=[],f=[],p=e?15:22,m=e?8:12;for(let e=0;e<=p;e++){let t=e/p,i=u.getPointAt(t),a=u.getTangentAt(t),o=new n(0,0,-1);Math.abs(a.z)>.97&&(o=new n(0,1,0));let h=o.cross(a).normalize(),g=a.clone().cross(h);for(let n=0;n<m;n++){let a=n*2*r/m,o=l(t);if(d.push(...i.clone().addScaledVector(h,s*o*Math.cos(a)).addScaledVector(g,c*o*Math.sin(a)).toArray()),e<p){let t=e*m+n,r=e*m+(n+1)%m;f.push(t,r,t+m,r,r+m,t+m)}}}let h=t(new cs);return h.setIndex(f),h.setAttribute(`position`,new xo(d,3)),h.computeVertexNormals(),O(i,h,a)}function N(e,r,i,a,o,s,c,l,u){let d=t(new ru(s,c,l,6,6,4)),f=d.attributes.position,p=d.attributes.normal;for(let e=0;e<f.count;e++){let t=new n().fromBufferAttribute(f,e),r=t.clone().clamp(new n(u-s/2,u-c/2,u-l/2),new n(s/2-u,c/2-u,l/2-u)),i=t.sub(r).normalize();r.addScaledVector(i,u),f.setXYZ(e,...r),p.setXYZ(e,...i)}return O(e,d,r,i,a,o)}let P=t(new yf(1,e?36:64,e?24:48)),ee=P.attributes.position,te=[],F=new Z(g),ne=new Z(0xe47860);for(let e=0;e<ee.count;e++){let t=ee.getY(e),n=Math.exp(-((t+.46)**2)/.12),r=ee.getX(e)*(.323+.027*n),i=t*.341,a=ee.getZ(e)*.304-.029*n,o=Math.exp(-(((Math.abs(r)-.216)/.069)**2+((i+.15)/.055)**2));te.push(...F.clone().lerp(ne,a<-.08?o*.69:0).toArray()),ee.setXYZ(e,r,i,a)}P.setAttribute(`color`,new xo(te,3)),P.computeVertexNormals(),O(D,P,0xffffff).material=t(new ap({vertexColors:!0,roughness:.81})),A(D,0xeaa17e,0,-.108,-.316,.027,.027,.028);let re=x(D,0,-.183,-.288,`Mouth`);re.rotation.x=-.47;let ie=x(re,0,0,0,`Lip`);M(ie,8601396,[[-.052,.006,.002],[-.029,-.002,-.002],[0,-.004,-.004],[.029,-.002,-.002],[.052,.006,.002]],.004,.003,e=>.02+Math.sin(r*e)**.45);let ae=x(re,0,0,-.002,`Smile`),oe=new rd;oe.moveTo(-.055,.012),oe.quadraticCurveTo(0,.005,.055,.012),oe.bezierCurveTo(.043,-.041,-.043,-.041,-.055,.012);let se=t(new _f(oe,20));se.rotateY(r),O(ae,se,6364965),A(ae,0xfff4e2,0,.004,-.003,.042,.006,.004),A(ae,0xf07d7b,0,-.022,-.003,.027,.006,.004);let I=e=>.025+.975*Math.sin(r*e)**.44;for(let e of[-1,1]){A(D,g,e*.321,-.096,.006,.077,.093,.054),A(D,0xe7967d,e*.348,-.093,-.033,.039,.053,.013);let t=x(D,e*.154,-.043,-.277,e<0?`Orbit_L`:`Orbit_R`);t.rotation.y=-e*.46;let n=x(t,0,0,0,e<0?`Eye_L`:`Eye_R`);m.push(n),A(n,0xfff6e8,0,0,0,.078,.069,.025);let r=x(n,-e*.012,.002,-.019,e<0?`Gaze_L`:`Gaze_R`);n.userData.iris=r,A(r,4401700,0,0,0,.052,.054,.012),A(r,8867896,0,-.004,-.005,.046,.051,.011),A(r,3418410,0,.003,-.011,.033,.035,.009),A(r,0xfffaf2,.014,.021,-.019,.007,.008,.003),M(n,3744802,[[-.083,-.019,0],[-.065,.037,-.01],[0,.07,-.011],[.065,.037,-.01],[.083,-.019,0]],.008,.007,I),M(t,y,[[-e*.076,.105,-.002],[-e*.027,.126,-.003],[e*.028,.122,.002],[e*.083,.097,.009]],.015,.01,e=>I(e)*(1.25-.64*e));let i=M(t,4663072,[[-.067,.007,-.011],[0,-.013,-.021],[.067,.007,-.011]],.006,.005,I);h.push(i),i.visible=!1}let ce=t(new yf(1,e?64:128,e?28:52)),le=ce.attributes.position;for(let e=0;e<le.count;e++){let t=le.getX(e),n=le.getZ(e),r=le.getY(e),i=Math.atan2(t,n)+.12*r+.065*Math.sin(r*3),a=1+H.smoothstep(n,-.23,.27)*(.038-.061*(.5-.5*Math.cos(i*14))**3)*Math.max(0,1-r*r)**.36;le.setXYZ(e,.363*t*a,.061+.384*r,.081+.326*n*a)}ce.computeVertexNormals(),O(D,ce,2433574),A(D,y,-.027,.21,.01,.335,.244,.277);for(let e of[-1,1])A(D,y,e*.304,.056,-.052,.059,.179,.131).rotation.z=-e*.095,A(D,y,e*.206,-.081,.125,.097,.172,.106).rotation.z=-e*.38;let ue=x(D,.105,.321,-.133,`Fringe`),de=(e,t,n,...i)=>M(ue,e,i.map(([e,t,n])=>[e-.105,t-.321,n+.133]),t,n,e=>.015+Math.sin(r*e)**.57*(1.17-.35*e));de(2630438,.082,.065,[.125,.352,-.1],[.209,.288,-.156],[.296,.138,-.17],[.319,-.055,-.094]),de(y,.077,.062,[.127,.365,-.127],[.207,.278,-.228],[.266,.117,-.208],[.336,-.013,-.077]),de(2367780,.133,.09,[.164,.313,-.119],[.042,.349,-.193],[-.174,.253,-.218],[-.316,.106,-.142],[-.386,.014,-.064]),de(2696745,.102,.081,[.137,.359,-.143],[.041,.32,-.248],[-.127,.211,-.299],[-.248,.113,-.24],[-.369,.058,-.128]),de(2104608,.066,.055,[.135,.332,-.147],[.096,.257,-.243],[.029,.174,-.292],[-.083,.066,-.31]),j(E,g,.94,[-.092,.085],[.017,.079],[.128,.092]),j(w,_,.75,[-.091,0],[-.091,.24],[-.084,.257],[-.06,.262],[.105,.229],[.204,.231],[.292,.252],[.345,.216],[.366,.13],[.364,.07]),j(T,0xb91c2c,.87,[.128,.103],[.144,.119],[.156,.112],[.16,.085]),j(C,v,.61,[-.036,0],[-.032,.123],[-.014,.224],[.028,.256],[.105,.247],[.13,.21]);for(let e of[-1,1]){let t=e<0?`L`:`R`,n=x(T,e*.233,.072,0,`UpperArm_`+t),r=x(n,0,-.234,0,`Forearm_`+t),i=x(r,0,-.216,0,`Hand_`+t);c.push(n),l.push(r),u.push(i),j(n,g,1,[-.267,0],[-.255,.044],[-.236,.053],[-.195,.061],[-.121,.069],[-.061,.069]),j(n,0xbd2028,1,[-.135,.084],[-.131,.098],[-.121,.102],[-.115,.1]),A(n,_,0,.003,0,.093,.093,.092),j(n,_,1,[-.13,.077],[-.127,.096],[-.119,.1],[-.03,.1],[.036,.088],[.076,.055],[.094,0]),A(r,g,0,0,0,.053,.054,.054),j(r,g,1,[-.24,.031],[-.21,.041],[-.15,.049],[-.066,.058],[0,.053],[.037,.041],[.052,0]),A(i,g,0,-.022,0,.054,.071,.041);for(let e=0;e<4;e++)A(i,g,(e-1.5)*.023,-.074+(e-1.5)**2*.005,0,.015,.04,.024);A(i,g,-e*.043,-.019,-.039,.023,.05,.025).rotation.x=.62;let a=x(C,e*.143,0,0,`Thigh_`+t),o=x(a,0,-.2202,0,`Shin_`+t),m=x(o,0,-.2484,0,`Foot_`+t);d.push(a),f.push(o),p.push(m),j(a,v,1.02,[-.183,.104],[-.17,.131],[-.06,.134],[.025,.12],[.09,.108],[.096,0]),j(a,0xf0cda6,1.02,[-.19,.098],[-.189,.134],[-.18,.139],[-.142,.14],[-.137,.13]),j(o,g,1,[-.252,.053],[-.21,.057],[-.099,.075],[0,.079],[.1,.072]),A(o,g,0,.005,-.006,.072,.071,.073),A(m,g,0,.014,-.026,.072,.061,.101),A(m,g,0,-.004,-.075,.079,.04,.123);for(let t=0;t<5;t++)A(m,g,e*(-.057+.03*t),-.009,-.176+.005*t,.019-.001*t,.021,.035-.002*t);let h=x(m,0,0,0);s.push(h),N(h,7420970,0,-.036,-.057,.198,.045,.345,.022),N(h,4729891,0,-.055,-.057,.198,.016,.346,.008),M(h,7880745,[[-.084,-.015,.032],[-.062,.027,.074],[0,.04,.092],[.062,.027,.074],[.084,-.015,.032]],.018,.012);for(let e=0;e<2;e++){let t=-.133+e*.073,n=.043+e*.031;M(h,8996140,[[-.087,-.023,t],[-.065,n*.72,t],[0,n,t],[.065,n*.72,t],[.087,-.023,t]],.009,.026)}}let fe=x(S,0,0,0),pe=x(fe,-.288,.707,-.129,`Satchel`);pe.rotation.y=.73,N(pe,b,0,-.088,0,.21,.24,.114,.027),N(pe,0xa55c3c,0,-.044,-.055,.213,.127,.044,.022),N(pe,6304030,0,-.106,-.079,.04,.105,.018,.009);for(let e of[-1,1])N(pe,0xcf995f,e*.024,-.106,-.092,.009,.046,.011,.004),N(pe,0xcf995f,0,-.106+e*.019,-.092,.047,.009,.011,.004);for(let e of[-1,1])M(fe,b,[[.151,1.055,0],[.145,1.027,e*.115],[.082,.922,e*.187],[-.026,.809,e*.19],[-.169,.701,e*.151],[-.292,.687,-.113+e*.063]],.023,.012);let me=x(S,0,0,0,`Slingshot`),he=x(me,0,0,.14,`Pocket`),ge=[];for(let e of[-1,1]){M(me,0xb96730,[[0,-.036,0],[e*.088,.044,0],[e*.134,.162,0]],.031,.027),A(me,3778462,e*.134,.162,0,.039,.045,.036);let t=x(me,e*.134,.162,0,e<0?`Elastic_L`:`Elastic_R`);ge.push(t),N(t,5056281,0,0,.5,.016,.015,1,.006)}return A(me,7881510,0,-.083,0,.04,.124,.038),A(me,0xffd34b,0,.007,0,.051,.054,.04),A(he,4599328,0,0,0,.045,.034,.032),{sandals:s,satchel:fe,fringe:ue,sling:me,pouch:he,bands:ge,line:ie,happy:ae,setSmile:function(e){ie.scale.y=1-.91*e,ie.position.z=.012*e,ae.scale.y=.015+.985*e,ae.position.z=.026-.031*H.smoothstep(e,0,.2)},model:i,body:S,pelvis:C,spine:w,chest:T,neck:E,head:D,arms:c,elbows:l,hands:u,legs:d,knees:f,feet:p,eyes:m,eyelids:h,bagRoot:pe,joints:a}}var n5=l({}),r5=!!(globalThis.navigator?.maxTouchPoints||globalThis.matchMedia?.(`(pointer:coarse)`).matches),i5=/Android/i.test(globalThis.navigator?.userAgent||``)||globalThis.navigator?.userAgentData?.platform===`Android`,a5=e=>document.getElementById(e),o5=`dante.options.v1`,s5=globalThis.navigator?.deviceMemory,c5=s5&&s5<=4?`low`:i5?`medium`:`high`,l5={profile:c5,volume:100,speed:100,invert:!1,map:!0,fps:!1,adaptive:!0,sound:!0},u5={...l5},d5=!1;try{let e=JSON.parse(localStorage.getItem(o5));if(e&&[`low`,`medium`,`high`].includes(e.profile)){d5=!0,u5.profile=e.profile;for(let t of[`map`,`fps`,`invert`,`sound`,`adaptive`])typeof e[t]==`boolean`&&(u5[t]=e[t]);e.volume>=0&&e.volume<=100&&Number.isFinite(e.volume)&&(u5.volume=e.volume),e.speed>=40&&e.speed<=200&&Number.isFinite(e.speed)&&(u5.speed=e.speed)}}catch{}var f5=()=>{try{return localStorage.setItem(o5,JSON.stringify(u5)),d5=!0,!0}catch{return!1}},p5=a5(`prefs`),m5,h5=()=>{},g5=()=>{},_5={sound:`audioOpt`,map:`mapOpt`,adaptive:`adaptiveOpt`,fps:`fpsOpt`,invert:`invertOpt`};function v5(e){m5=e;for(let t of[`low`,`medium`,`high`])a5(t).setAttribute(`aria-pressed`,String(t===e)),a5(t).className=t===c5?`recommended`:``;let t={low:i(`lowDescription`),medium:i(`mediumDescription`),high:i(`highDescription`)};a5(`qualityNote`).textContent=i(`recommended`,{description:t[e],profile:c5[0].toUpperCase()+c5.slice(1)})}function y5(){a5(`volRead`).textContent=a5(`volOpt`).value+`%`,a5(`speedRead`).textContent=a5(`speedOpt`).value+`%`}function b5(e){v5(e.profile);for(let[t,n]of Object.entries(_5))a5(n).checked=e[t];a5(`volOpt`).value=e.volume,a5(`speedOpt`).value=e.speed,y5()}a5(`volOpt`).oninput=a5(`speedOpt`).oninput=y5;for(let e of[`low`,`medium`,`high`])a5(e).onclick=()=>v5(e);a5(`defaultsOpt`).onclick=()=>b5(l5),a5(`prefsButton`).onclick=()=>{g5(),b5(u5),p5.showModal()},a5(`cancelPrefs`).onclick=()=>p5.close(),a5(`applyPrefs`).onclick=()=>{let e=u5;u5={profile:m5,volume:+a5(`volOpt`).value,speed:+a5(`speedOpt`).value};for(let[e,t]of Object.entries(_5))u5[e]=a5(t).checked;p5.close();let t=f5();h5(e),t||(a5(`prefsButton`).title=i(`temporary`))};var x5=()=>u5.speed/100,S5=()=>x5()*(u5.invert?-1:1),C5=!1,w5,T5;function E5(){let e=innerWidth,t=innerHeight;if(C5=r5&&t>e,w5=C5?t:e,T5=C5?e:t,r5){let e=document.body;e.classList.toggle(`sideways`,C5),e.style.setProperty(`--gw`,w5+`px`),e.style.setProperty(`--gh`,T5+`px`)}}function e7(e,t){return S8(e,t,C5,T5)}E5(),r5&&window.addEventListener(`resize`,E5);var t7=!1;async function n7(){if(t7)return;t7=!0;let e=document.documentElement;try{!document.fullscreenElement&&!document.webkitFullscreenElement&&(e.requestFullscreen?await e.requestFullscreen():e.webkitRequestFullscreen&&await e.webkitRequestFullscreen()),await globalThis.screen?.orientation?.lock?.(`landscape`)}catch{}finally{t7=!1}}if(r5){document.body.classList.add(`touch`);let e=e=>{e.cancelable&&e.preventDefault()},t={capture:!0,passive:!1};for(let n of[`gesturestart`,`gesturechange`,`gestureend`])document.addEventListener(n,e,t);document.addEventListener(`touchmove`,t=>{t.touches.length>1&&e(t)},t),document.addEventListener(`wheel`,t=>{t.ctrlKey&&e(t)},t);let n=document.getElementById(`fullScreen`);n.hidden=!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),n.setAttribute(`aria-label`,i(`horizontal`)),n.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():n7()}var{read:r7,write:i7}=function(e=()=>globalThis.localStorage){function t(t){if(!S2.includes(t))throw RangeError(`Caderno desconhecido.`);let n;try{n=e().getItem(t)}catch{return{error:`unavailable`}}if(n===null)return{raw:n};try{return{raw:n,data:x2(JSON.parse(n))}}catch(e){return{raw:n,error:e instanceof p2?`incompatible`:`invalid`}}}return{read:t,write:function(n,r,i=null){let a=function(e){return x2({...e,...m2})}(r),o=JSON.stringify(a),s=t(n);if(s.error===`unavailable`)throw Error(`Leitura indisponível.`);if(s.raw!==i)return{confirm:s};let c=e();if(c.setItem(n,o),c.getItem(n)!==o)throw Error(`Falha na verificação do caderno.`);return{data:a}}}}(),[a7]=S2;function o7(e){if(e&&e.state!==`closed`&&e.state!==`running`)try{e.resume().catch(()=>{});let t=e.createBufferSource();t.buffer=e.createBuffer(1,1,e.sampleRate),t.connect(e.destination),t.onended=()=>t.disconnect(),t.start()}catch{}}function s7(){let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(e){try{let e=globalThis.navigator?.audioSession;r5&&e&&(e.type=`playback`)}catch{}try{let t=new e;return o7(t),t}catch{}}}function c7(e,t=!1){!d5&&e&&(u5.sound=!e.muted),x7(!1,e,t,u5.sound?s7():void 0)}function l7(e,t){return e.cross(t,e=>e===`reservoir-trail`?s(()=>import(`./Trail-DlVyEfTE.js`),__vite__mapDeps([0,1,2]),import.meta.url):Promise.resolve(null),(t,n,r)=>new Promise((a,o)=>{let s=t===u;_7.load(`play`,i(s?`yardName`:`trailName`),(t,i)=>u7(n,!1,!1,u5.sound?s7():void 0,()=>{i(),a()},t,e,r,o),o)}))}function*u7(e,t,r,a,o,s,c=y(),l=null,d=null){let f=!1,p=r||t?7:c.seed??e?.seed??Math.floor(Math.random()*4294967296),m=p,h=()=>(m=Math.imul(1664525,m)+0x3c6ef35f>>>0)/4294967296,{signal:g}=s,_=a;s.onDispose(()=>{_?.close(),r||(h5=g5=()=>{})});let b=e=>document.getElementById(e),x=W,S=new ua,C=new hm(54,1,.04,210),w=Math.PI,T=new b8(s,S,C,{android:i5,mobile:r5,preview:r,profile:()=>u5.profile}),{own:E,quality:D}=T,O=Ex(E);T.mount(()=>(E5(),{width:w5,height:T5}));let k=u5.fps||!!globalThis.location?.search?.match(/[?&]fps=1(?:&|$)/),A=b(`fpsLabel`);A.hidden=!k;let j=Cx(T),M=eb(E),{group:N,mats:P,mesh:ee,box:te,oval:F}=M,ne=new Map;function re(e){e.updateWorldMatrix(!0,!1);let t=e.geometry,n=t.attributes.position,r=t.index,i=t=>new x().fromBufferAttribute(n,r?r.getX(t):t).applyMatrix4(e.matrixWorld);for(let e=0;e<(r?r.count:n.count);e+=3){let t=i(e),n=i(e+1),r=i(e+2),a=n.x-t.x,o=n.z-t.z,s=r.x-t.x,c=r.z-t.z,l=a*c-s*o;if(l>=-1e-9)continue;let u={a:t,dx:a,dz:o,ex:s,ez:c,det:l,dy:n.y-t.y,ey:r.y-t.y};for(let e=Math.floor(Math.min(t.x,n.x,r.x));e<=Math.max(t.x,n.x,r.x);e++)for(let i=Math.floor(Math.min(t.z,n.z,r.z));i<=Math.max(t.z,n.z,r.z);i++){let t=e*512+i;ne.has(t)||ne.set(t,[]),ne.get(t).push(u)}}return e}function ie(e,t){let n=ue(e,t),r=ne.get(Math.floor(e)*512+Math.floor(t));if(r)for(let i of r){let r=e-i.a.x,a=t-i.a.z,o=(r*i.ez-a*i.ex)/i.det,s=(a*i.dx-r*i.dz)/i.det;o>=-1e-6&&s>=-1e-6&&o+s<=1.000001&&(n=Math.max(n,i.a.y+o*i.dy+s*i.ey))}return n}let ae=[];for(let e=0;e<85;e++){let t=e*2.4;F(S,Math.sin(t)*137,-5,Math.cos(t)*137,19,10+h()*22,20,6392676),ae.push(h())}let oe=vx(S,ae,E),se=new o3,I={s:S,own:E,rand:h,primitives:M,collisions:se};if(l)return yield*l.startTrail({audio:_,world:I,seed:p,android:i5,mobile:r5,context:s,graphics:T,lighting:j,updateSky:oe,c:C,options:u5,prefs:p5,size:()=>({width:w5,height:T5,rotated:C5}),sensitivity:x5,vertical:S5,$:b,trip:c,ready:o,fail:d,state:e,travel:e=>l7(c,e),controls:(e,t)=>{g5=e,h5=()=>t(u5)}});yield[22,i(`hills`)];let ce=lb(I,r5,i5),{land:le,ground:ue,hills:de,trail:fe}=ce;yield[40,i(`orchard`)];let{blocks:pe}=se,me=yb(I,ce,mx,p,i5),{finishNature:he,breezeTime:ge,pebble:_e}=me;ub(I,ce,_e);let ve=e8(I,ce,me);hb(I,ce);let ye=i2(I,ue,u);Sb(I,ce,me,ve),gb(I),yield[62,i(`house`)];let be=c8(I,re),{roof:xe,walls:Se,stove:Ce,pans:we,brass:Te,shade:Ee,light:et,lid:tt,toy:nt,dial:rt,stream:it,doors:at,stand:L,tv:ot,indicator:st,channel:ct,book:R,notebook:lt,cover:ut,flyleaf:dt}=be,ft=null;function pt(){if(!ft)return;let{x:e,z:t}=ft;!ai||Math.hypot(J.x-e,J.z-t)>1.68||fa?ft=null:_a.pan(e,t)}let mt=!1,ht=!1,gt=!1,_t=!1,vt=0,yt=0,bt=!1,xt={id:`carrinho`,name:i(`woodCar`),stackable:!1,art:`<svg viewBox="0 0 72 72"><path fill="#e99331" d="M18 38L27 22H45L55 38Z"/><path fill="#c3ece5" d="M25 34L30 25H42L48 34Z"/><rect x="7" y="35" width="58" height="16" rx="5" fill="#cf422a"/><g fill="#413129" stroke="#faaf44" stroke-width="3"><circle cx="21" cy="51" r="8"/><circle cx="51" cy="51" r="8"/></g></svg>`},St=(e,t)=>x4(at,e,t),Ct=!1,wt=b(`tvControl`);function Tt(){return S4({inside:ai,p:J,rest:fa,aim:Y},sa())}function Et(){Tt()&&(Ct=!Ct,fi(Ct?540:345,.042))}wt.addEventListener(`click`,()=>{li(),Et()},{signal:g});function en(e){for(let t of we)t.amount=H.damp(t.amount,+!!t.open,9,e),t.pivot.rotation.z=-t.amount*1.84,t.meal.visible=t.amount>.09;for(let t of at){if(t.swing){let n=t.swing,r=Math.min(.66,n.age+e),i=r/.66,a=H.smoothstep(i,0,1),o=t.open?a:1-a;n.age=r,t.amount=o,i>=1&&(t.swing=null)}t.hinge.rotation.y=-t.sign*t.amount*w/2}ct.material.uniforms.powerOn.value=+!!Ct,ct.material.uniforms.clockTime.value=X,st.material.color.setHex(Ct?0xe3773f:5449760)}function tn(e){if(en(e),tt.rotation.x=H.damp(tt.rotation.x,_t?-1.52:0,10,e),nt.visible=_t&&!bt,et.intensity=mt?5:0,Ee.material.emissive.setHex(mt?0xffa73a:0),rt.material=P[ht?Te:5784107],gt&&(it.rotation.y=X*10),ht&&X>=vt){vt=X+.235;let e=[60,64,67,69,67,64,62,0,62,65,69,72,69,67,64,0][yt++%16];e&&J.distanceTo(rt.position)<11&&fi(440*2**((e-69)/12),.092/(1+.097*J.distanceToSquared(rt.position)))}}let nn=null,rn=null,an=0;function on(e){let t=rn!==null;if(t&&e<rn)return;t&&uu.classList.add(`unfolding`);let n=H.clamp(t?an-(e-rn)/410:(e-nn)/560,0,1);t||(an=n);let r=H.smoothstep(n,0,.84);if(ut.rotation.z=r*3.04,dt.rotation.z=H.smoothstep(n,.26,1)*2.97,lt.position.x=.22*r,lt.position.y=.042*Math.sin(r*w),T.draw(),t)n===0&&_u();else if(n>=1){nn=null;let e=lt.localToWorld(new x(-.244,.097,0)).project(C);vu.style.setProperty?.(`--fromX`,e.x*w5*.5+`px`),vu.style.setProperty?.(`--fromY`,-e.y*T5*.5+`px`),uu.classList.remove(`unfolding`),vu.inert=!1,b(`albumList`).scrollTop=0}}let sn=f2(),cn=()=>sn.pages(_r.completed()),ln=null,un=b(`memoryLeaf`);function dn(){ln&&(ln=null,un.hidden=!0,un.innerHTML=``)}function fn(e){e.length&&(globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||(ln={fresh:e,start:X,landed:0,point:new x},un.innerHTML=e.map(e=>`<div class="newMemory">`+bx[e]+`</div>`).join(``),un.hidden=!1,pn()))}function pn(){if(!ln)return;let{fresh:e,start:t,point:n}=ln,r=X-t,i=e.length,a=i===1?.83:1.52,o=.42;if(r>a+.82+(i-1)*o||!mn()||!mi.hidden||(R.localToWorld(n.set(0,.12,0)).project(C),n.z>1||n.z<-1||Math.abs(n.x)>1||Math.abs(n.y)>1)){dn();return}let s=wr(r,0,.32),c=Math.min(T5*.31,196,w5*.84/(i*1.12));for(let e=0;e<i;e++){let t=r-a-e*o,l=wr(t,0,.74),u=Math.sin(w*l),d=e-(i-1)/2,f=i===1?-3:d*10/(i-1),p=d*c*1.12*(1-l)+n.x*w5*.5*l+u*c*.24,m=-n.y*T5*.5*l-u*T5*.12+(1-s)*T5*.06,h=(.72+.28*s+.035*Math.sin(s*w))*(1-.91*l),g=un.children?.[e];g&&(g.style.width=c+`px`,g.style.opacity=s*(1-wr(t,.58,.75)),g.style.transform=`translate(-50%,-50%) translate3d(`+p+`px,`+m+`px,0) perspective(650px) rotateZ(`+(f*(1-l)+16*u)+`deg) rotateX(`+44*l+`deg) rotateY(`+-32*u+`deg) scale(`+h+`)`),t>=.6&&ln.landed===e&&(ln.landed++,fi(570+e*90,.024))}}function mn(){return ga.nearBook({p:J,inside:ai,rest:fa})}yield[78,i(`yard`)];let hn=t5(i5,E),{sling:gn,model:_n,body:vn,head:yn,arms:z,elbows:B,legs:bn,knees:xn,feet:Sn,setSmile:Cn}=hn;S.add(_n),_n.position.z=2,_n.rotation.y=Math.PI;let wn=tb(E),Tn=new l6(_n,se,at),{velocity:En,delta:er}=Tn,tr=S6(hn,ie),V=1,nr=n8(I,ve,me);Cb(I,ce,me),nb(S,E,le);let{shed:rr,shedWalls:ir,shedRoof:ar,batchStore:or,shedBounds:sr,shedMats:cr}=h8(I,re,be,wn),lr=0;function ur(e){let t=r3(J.x,J.z)||dl(C.position,J.clone().add(new x(0,1,0)),[sr])?1:0;if(t!==lr){lr=H.damp(lr,t,13,e),Math.abs(t-lr)<.003&&(lr=t);for(let{mat:e,opacity:t}of cr.values())e.opacity=H.lerp(1,t,lr),e.transparent!==lr>0&&(e.transparent=lr>0,e.depthWrite=!e.transparent,e.needsUpdate=!0);for(let e of[ar,ir])for(let t of e.children)t.castShadow=lr<.45}}let G=function(e,t,n){let{gx:r,gz:i,guavas:a,lemons:o,lx:s,lz:c,orchards:l}=t,u=[{x:4,z:-20,crop:n,kind:0},{x:r,z:i,crop:a,kind:2},{x:s,z:c,crop:o,kind:3},...l.map(e=>({...e,kind:e.type+4}))];return t8(e,t,u),u.map(e=>({...e,level:e.crop.reduce((e,t)=>e+t.position.y,0)/e.crop.length}))}(I,ve,nr);if(yield[r?90:84,i(r?`camera`:`characters`)],r){he(),_n.removeFromParent();let e=N(S);for(let t of G)for(let n of t.crop)e.add(n);or(e),or(xe),px({loop:s.loop,graphics:T,c:C,ground:ue,trail:fe,sky:oe,breeze:ge,low:u5.profile===`low`,menu:b(`titleScene`)}),o();return}let dr={p:_n.position,velocity:En,get profile(){return u5.profile},get sneaking(){return q.sneaking},get catPlaced(){return Sr},get catQuest(){return _r.catQuest},get carrying(){return vr()},get safeUntil(){return Cc.safeUntil},get t(){return X},get pet(){return K},get inside(){return ai}},fr=S3(se,_n.position),pr=p3(I,ue,dr,p,i5),mr=g3(I,ce,dr,fr.blocked),hr=y3(I,ce,wn,dr),K=null,gr=N(S);for(let e of[-1,1])F(gr,e*.058,0,0,.092,.147,.055,0xff3658).rotation.z=-e*.68;gr.visible=!1;let _r=l2(e=>{sn.append(e),e===`mango`&&Si(),ta(e)}),vr=_r.carrying;function yr(){return function(e,t){let{catQuest:n,carrying:r,pet:i,rest:a,aim:o,press:s,pursuit:c}=e;return n===3&&!r&&!i&&!a&&!o&&!s&&!c&&s3(e,t)}(la(),Tc)}function br(){!mi.hidden||p5.open||uu.open||lu.open||(vr()?Cr():yr()&&Tr(Tc,!1,!0))}function xr(){let e=b(`dropCat`);if(e.hidden=!!K||!mi.hidden||p5.open||lu.open||uu.open||!vr()&&!yr(),!e.hidden){let e=vr()?i(`dropCat`):i(`pickUp`);b(`catButtonLabel`).textContent!==e&&(b(`catButtonLabel`).textContent=e)}}let Sr=!1;function Cr(){if(!vr()||K||!mi.hidden||p5.open||lu.open)return;let e=l3({p:J,inside:ai},_n.rotation.y,at,se,ue);e?(Tr(Tc,!0),K.groundPos.set(e.x,e.y,e.z),K.yaw=e.yaw):cu(i(`catSpace`))}b(`dropCat`).addEventListener(`click`,()=>{li(),br()},{signal:g});let wr=H.smoothstep;function Tr(e,t=!1,n=!1){K={animal:e,start:X,origin:J.clone(),lower:t,lift:e.name===`cat`&&!t&&(_r.catQuest===1||n),groundPos:e.g.position.clone(),yaw:e.g.rotation.y},En.setScalar(0),Z.clear(),Q=null,_c.cancel(),_c.resetChain(),xs()}function Er(){if(!K)return;let{animal:e,start:t,origin:n,lower:r,groundPos:i}=K,a=X-t,o=wr(a,0,.53)*(1-wr(a,1.49,2.02)),s=new x(i.x-n.x,0,i.z-n.z).normalize();s.lengthSq()||(s.z=-1);let c=e===hr?.96:e.name===`cat`?.71:.8,l=i.clone().addScaledVector(s,-c);r||St(l.x,l.z)||se.occupied(l.x,l.z)||(J.lerpVectors(n,l,wr(a,0,.39)),J.y=ai?.13:.055+ue(J.x,J.z));let u=Math.atan2(-s.x,-s.z)-_n.rotation.y;_n.rotation.y+=Math.atan2(Math.sin(u),Math.cos(u))*.42;let d=(e===hr?1.99:2.27)*o,f=d*.55;vn.rotation.x*=1-o,hn.spine.rotation.x-=.42*o,yn.rotation.x+=.12*o;for(let e=0;e<2;e++)bn[e].rotation.set(f,0,(e?1:-1)*.12*o),xn[e].rotation.x=-d,Sn[e].rotation.x=d-f;z[0].rotation.x=.67*o,B[0].rotation.x=.61*o,gr.visible=!r&&a>.48&&a<1.65,gr.position.copy(i),gr.position.y+=(e===hr?1.41:1.01)+a*.21,gr.quaternion.copy(C.quaternion),gr.scale.setScalar(o*(1+.12*Math.sin(a*12)))}function ei(){if(!K&&!vr())return;let e=K?X-K.start:0,t=K?K.lower?1-wr(e,.24,.93):K.lift?wr(e,1.16,1.86):0:1;if(K&&!K.lower){let n=K.animal,r=Math.sin((e-.54)*Math.PI*3.65),i=n.model?n.model.head.getWorldPosition(new x):n===hr?n.head.getWorldPosition(new x):n.neck.localToWorld(new x(0,.23,-.045));i.y+=(n===hr?.17:n.name===`cat`?.126:.15)+.012*Math.cos(e*11),i.x-=Math.sin(_n.rotation.y)*r*.068,i.z-=Math.cos(_n.rotation.y)*r*.068;let a=wr(e,.18,.57)*(1-wr(e,1.48,1.92));y6(hn,1,i,a*(1-t))}if(t||K?.lower||K?.lift){let n=Tc.g,r=vn.localToWorld(new x(0,.586,-.362));if(K){K.lift&&!t&&(K.yaw=n.rotation.y),n.position.lerpVectors(K.groundPos,r,t);let e=_n.rotation.y+w/2-K.yaw;n.rotation.y=K.yaw+Math.atan2(Math.sin(e),Math.cos(e))*t}else n.position.copy(r),n.rotation.y=_n.rotation.y+w/2;let i=K?.lower?1-wr(e,.93,1.38):K?wr(e,.94,1.33):1;for(let e=0;e<2;e++){let t=n.localToWorld(new x(.024,.105,e?.139:-.139));y6(hn,e,t,i)}Cn(.28)}!K||e<2.02||(K.animal===Tc&&(K.lower?(Sr=!0,_r.release(ai&&i3(Tc.g.position.x,Tc.g.position.z))):K.lift?(Sr=!1,_r.lift()&&cu(i(`catHome`))):_r.pet()),K=null,gr.visible=!1)}let ti=b3(I),q=new E8(g),ni=q.stick,J=_n.position,Y=!1,ri,ii,X=0,ai=!0;yield[90,i(e?`readBook`:`prepareGame`)];let oi,si=!u5.sound,ci=!1;function li(){if(!(g.aborted||si||document.hidden)&&(!_||_.state===`closed`?(_=s7(),oi=null):o7(_),_&&!oi))try{oi=di(_),oi.refresh()}catch(e){console.warn(`Falha ao preparar o áudio`,e),_.close().catch(()=>{}),_=void 0}}function ui(){document.hidden||(ci=!1,li()),oi?.refresh()}function di(e){let t=(t,n=0)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r},n=t(t(e.destination,.7),.78),r=t(n,.18),i=e.sampleRate;function a(t,n){let r=e.createBuffer(1,Math.floor(i*t),i),a=r.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=n(e/i,e);return r}function o(e,t,n){let r=0,o=0,s=1-Math.exp(-2*w*n/i),c=1-Math.exp(-2*w*t/i);return a(e,t=>{let n=h()*2-1;return r+=(n-r)*c,((o+=(n-o)*s)-r)*Math.min(1,t*40,(e-t)*40)})}function s(n,r,i,a=0,o=0,s=1,c=!1){let l=e.createBufferSource(),u=t(r,i);if(l.buffer=n,l.loop=c,l.playbackRate.value=s,e.createStereoPanner){let t=e.createStereoPanner();t.pan.value=a,l.connect(t),t.connect(u),u.stereo=t}else l.connect(u);return l.onended=()=>{u.disconnect(),u.stereo?.disconnect()},l.start(e.currentTime+o),u}let c=o(.43,2100,6200),l=s(o(3.3,380,6200),n,0,0,0,1,!0),u=a(.105,e=>Math.min(1,e*420)*Math.exp(-42*e)*(.79*Math.sin(2*w*(182*e-500*e*e))+.21*(h()*2-1))),d=o(.056,610,3200),f=o(.132,900,4900),p=_x(e),m=-1,g=0,_=0,v=0,y=e=>1-Math.exp(-2*w*e/i),b=y(310),x=y(72),S=y(1450),C=a(.16,e=>{let t=h()*2-1;return g+=(t-g)*b,_+=(g-_)*x,v+=(t-v)*S,(1-Math.exp(-e*230))*Math.exp(-e*29)*((g-_)*3.6+(v-g)*.58)});function T(e,t,n,r){let o=0;return a(e,a=>{let s=a/e;return o+=2*w*(t+(n-t)*s+r*Math.sin(s*w*2))/i,Math.sin(w*s)**1.6*(Math.sin(o)+.11*Math.sin(o*2))})}let E=[T(.185,1730,2520,360),T(.28,2560,1410,270),T(.12,2060,2360,130)],D=T(.052,616,1030,35),O=0,k=0,A=a(.226,e=>{let t=e/.226;return O+=2*w*(246+118*Math.sin(w*t)-91*t)/i,k+=.25*(h()*2-1-k),Math.sin(w*t)**.84*(.3*Math.sin(O)+.48*Math.sin(3*O)+.22*Math.sin(5*O)+.39*k)}),j=2.6,M=.4,N=.5,P=0,ee=0,te=0;function F(t,n,r=.26){t.gain.setTargetAtTime(n,e.currentTime,r)}function ne(e){let t=e.clone().sub(J);return[t.length(),H.clamp((t.x*Math.cos(_a.yaw)+t.z*Math.sin(_a.yaw))/5,-.85,.85)]}let re=o(.55,2900,8650);return{master:n,update:function(t,i){if(!(si||ci||document.hidden||e.state!==`running`)){if(X>=ee){ee=X+.09;let[t,i]=ne(it.position);F(r,ai||r3(J.x,J.z)?.19:1),X>=j&&(le.surface(J.x,J.z)===`grass`&&s(c,r,.026,h()-.5,0,.8+h()*.45),j=X+5+h()*8),F(l,gt?.19/(1+.17*t*t):0,.084),l.stereo&&l.stereo.pan.setTargetAtTime(i,e.currentTime,.11),gt&&t<5&&X>P&&(s(D,n,.034/(1+t),i,0,.86+h()*.46),P=X+.19+h()*.45)}if(X>=M){let e=h()*1.6-.8,t=.74+h()*.47;(h()<.5?[0,2,1]:[1,0,0,2]).forEach((n,i)=>s(E[n],r,.021+h()*.012,e,i*.252,t*(1+i*.025))),M=X+3.7+h()*5.6}if(X>=N){let e=mr.reduce((e,t)=>t.downUntil||e&&e.g.position.distanceToSquared(J)<t.g.position.distanceToSquared(J)?e:t,null),[t,n]=e?ne(e.g.position):[1/0,0];if(t<12){let i=.114/(1+.047*t*t);s(A,r,i,n,0,.94+h()*.12),(X<e.flee||h()<.42)&&s(A,r,i*.8,n,.25,1.09),N=X+3.2+h()*4}else N=X+.42}if((te+=Math.min(.89,t*i))>.89){te-=.89;let e=.64*Math.min(1,i/4),t=.88+h()*.23,r=ai||r3(J.x,J.z)?`floor`:le.surface(J.x,J.z);r===`earth`?(s(u,n,.21*e,0,0,t),s(d,n,.16*e,0,.009,t)):r===`sand`?(s(u,n,.095*e,0,0,t*.87),s(f,n,.13*e,0,.016,t*.82)):r===`floor`?s(C,n,.21*e,0,0,.94+.12*h()):(m=(m+1+Math.floor(h()*(p.length-1)))%p.length,s(p[m],n,.12*e,0,0,.94+.12*h()))}}},refresh:function(){F(n,si||ci||document.hidden?0:(mi.hidden&&!lu.open&&!uu.open?.78:.21)*u5.volume/100,.04)},hiss:function(e){let[t,n]=ne(e);s(re,r,.25/(1+.09*t),n,0,.86),s(re,r,.095,n,.23,1.16)}}}if(typeof document.addEventListener==`function`){document.addEventListener(`visibilitychange`,ui,{signal:g});for(let e of[`focus`,`pageshow`])window.addEventListener(e,ui,{signal:g});window.addEventListener(`blur`,()=>{ci=!0,oi?.refresh()},{signal:g});for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`])window.addEventListener(e,()=>{si||!ci&&_?.state===`running`&&oi||ui()},{capture:!0,passive:!0,signal:g})}function fi(e,t=.074){if(!_||!oi)return;let n=_.createOscillator(),r=_.createGain();n.frequency.value=e,n.connect(r),r.connect(oi.master),r.gain.setValueAtTime(t,_.currentTime),r.gain.exponentialRampToValueAtTime(.001,_.currentTime+.38),n.start(),n.stop(_.currentTime+.4)}let pi=[],mi=b(`inventory`),hi=[i(`ripeMango`),i(`greenMango`),i(`guava`),i(`lemon`),i(`orange`),i(`cashew`),i(`jabuticaba`)],gi=[`manga-madura`,`manga-verde`,`goiaba`,`limao`,`laranja`,`caju`,`jabuticaba`].map((e,t)=>({id:e,name:hi[t],art:function(e){let t=[`#ffab13`,`#87b735`,`#b8ca38`,`#ffdb23`,`#ff861e`,`#ec4623`,`#482150`][e],n=[`<ellipse rx="18" ry="24" transform="rotate(31)"/>`,`<ellipse rx="18" ry="24" transform="rotate(31)"/>`,`<path d="M-12-18 Q0-27 12-18 C40 19 4 28 -12 19 Q-29 7 -12-18"/>`,`<path d="M-24 12Q-26-13 19-19L24-15Q23 14-20 17Z"/>`,`<circle r="21"/>`,`<path d="M-12-17Q0-28 12-17L19 6Q18 19 0 17Q-22 19-19 6Z"/><path d="M0 16Q15 19 6 26Q0 31-3 25L2 21Z" fill="#917258"/>`,`<circle cx="-11" cy="-6" r="13"/><circle cx="10" cy="-7" r="13" fill="#602f69"/><circle cy="10" r="14" fill="#34163d"/>`][e];return`<svg viewBox="-36 -36 72 72"><ellipse cy="25" rx="19" ry="3" fill="#71381324"/><path d="M0-13Q-1-22 5-29" stroke="#714629" stroke-width="3" fill="none"/><path d="M2-22Q10-37 26-29Q18-16 2-22" fill="#36824a"/><g fill="`+t+`">`+n+`</g><ellipse cx="-10" cy="-8" rx="4" ry="6" fill="#fff8" transform="rotate(25)"/></svg>`}(t)})),_i=C2(gi),{bag:vi,basket:yi,isFruit:bi}=_i;function xi(e,t=null){_i.collect(e,t),t&&(t.visible=!1)}function Si(){mi.hidden=!0,oi?.refresh(),q.clearKeys(),ii=!1}function Ci(){q.clearKeys(),ii=!1,Z.clear(),Ca.hidden=!0,mi.hidden=!1,wt.hidden=!0,oi?.refresh(),b(`bagView`).hidden=!0,b(`basketView`).hidden=!1,mi.setAttribute(`aria-label`,i(`kitchenBasket`));let e=vi.filter(bi);b(`offer`).innerHTML=gi.map((t,n)=>{let r=e.filter(e=>e.type===t).length;return r?`<button data-fruit="`+n+`">`+t.art+`<span>`+t.name+` × `+r+`</span><strong>`+i(`storeOne`)+`</strong></button>`:``}).join(``)||`<p>`+i(`noFruit`)+`</p>`,b(`allFruit`).hidden=!e.length,b(`basketContents`).textContent=gi.map(e=>{let t=yi.filter(t=>t.type===e).length;return t?e.name+` × `+t:``}).filter(Boolean).join(` · `)||i(`emptyBasket`)}function wi(){for(let e of yi)e.model&&(e.model.visible=!1);yi.slice(-10).forEach(({model:e},t)=>{if(!e)return;let n=t*Math.PI/3,r=t<6?.306:t<9?.17:0;e.visible=!0,e.scale.setScalar(.58),e.rotation.set(.6,n,1.05),e.position.set(2.35+Math.sin(n)*r,t<6?1.32:t<9?1.5:1.65,-1.45+Math.cos(n)*r)})}let Ti=0,Ei=null,ea=!1;function ta(e){let t=e===`cat`;Ti=o2[e],b(`catMedal`).style.display=t?`inline`:`none`,b(`mangoMedal`).style.display=t?`none`:`inline`,b(`rewardTitle`).textContent=i(t?`catReward`:`missionDone`),b(`reward`).setAttribute(`aria-label`,i(`rewardLabel`,{title:b(`rewardTitle`).textContent})),Ei=performance.now(),ea=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,b(`reward`).hidden=!1,b(`reward`).style.opacity=`1`,b(`pointsWon`).textContent=i(`rewardPoints`,{points:ea?Ti:0}),b(`burst`).innerHTML=Array.from({length:32},(e,t)=>{let n=t*2.4,r=(t%2?-1:1)*(145+Math.abs(Math.cos(n))*135),i=Math.sin(n)*117-15;return`<i style="--x:`+r+`px;--y:`+i+`px;animation-delay:`+t%7*.034+`s;background:`+[`#ffce59`,`#fe8951`,`#b8dd75`,`#fff5c7`][t%4]+`"></i>`}).join(``);for(let[e,n]of(t?[523,659,784,1047,1319,1568]:[659,784,988,1318]).entries())setTimeout(()=>{g.aborted||fi(n,.048)},110+e*127)}function na(e){if(Ei===null)return;let t=Math.max(0,e-Ei);if(t>=3900||!mi.hidden)b(`reward`).hidden=!0,Ei=null;else{if(!ea){let e=Math.min(1,t/1120);b(`pointsWon`).textContent=i(`rewardPoints`,{points:Math.floor(Ti*(1-(1-e)**3))})}b(`reward`).style.opacity=String(Math.min(1,(3900-t)/460))}}function ra(e){_i.deposit(e)&&(wi(),fi(590),_r.deposit(yi),mi.hidden||Ci())}b(`offer`).onclick=e=>{let t=e.target.closest(`button[data-fruit]`);t&&ra(gi[Number(t.dataset.fruit)])},b(`allFruit`).onclick=()=>ra(),b(`closeBasket`).onclick=Si;function ia(){mi.hidden?(q.clearKeys(),ii=!1,rx(_r.score(),_r.catQuest),ix(vi,!1),b(`aimBar`).hidden=!0,Q=null,co=null,Z.clear(),Ca.hidden=!0,mi.hidden=!1,wt.hidden=!0,oi?.refresh()):Si()}b(`itemsTab`).onclick=()=>ix(vi,!1),b(`gearTab`).onclick=()=>ix(vi,!0),b(`closeBag`).onclick=Si,mi.onclick=e=>{e.target===mi&&Si()};function aa(e,t){e.kind=t,e.remove(e.stem);let n=e.position.clone().sub(J);n.y=0,n.normalize(),t<2&&n.set((e.position.x-4)*.4,0,-1);let r=[.25,.25,.18,.15,.18,.23,.23][t];pi.push({f:e,radius:r,v:n.multiplyScalar(-.84),bounces:0,ready:!1})}function oa(e){for(let t of pi){if(t.ready)continue;let{f:n,v:r,radius:i}=t;r.y-=10.6*e,n.position.addScaledVector(r,e),n.rotation.x+=e*4;let a=ue(n.position.x,n.position.z)+i+.07;n.position.y<=a&&(n.position.y=a,r.y*=-.24,r.x*=.32,r.z*=.32,++t.bounces===1&&fi(145),t.bounces>=2&&(t.ready=!0,n.rotation.x=Math.PI/2))}}function sa(){return p5.open||f7.open||!mi.hidden||uu.open||lu.open}let Z=new p4(b(`interact`),b(`verb`),sa,li,g);function ca(){Z.render(Sa,J,w5,T5)}function la(){return{p:J,inside:ai,rest:fa,pet:K,aim:Y,shot:ri,press:Q,pursuit:oc,catQuest:_r.catQuest,carrying:vr(),playing:ht,lit:mt,opened:_t,foundToy:bt,water:gt}}let da=E6(hn,I,ie),fa=null;function pa(e){fa||(fa={nap:e,amount:0,leaving:!1,facing:_n.rotation.y},q.clearKeys(),En.setScalar(0),ii=!1,Q=null,tr.stop())}function ma(){fa&&(fa.leaving=!0,q.clearKeys(),Z.clear())}function ha(e){if(!fa)return;let t=fa,{nap:n}=t;da(t,e,X),Z.current=t.amount===1&&!t.leaving?function(e,t){return e?f4(`wake`,i(`wake`),-5.2,1.55,1.03,t):f4(`stand`,i(`stand`),3.32,2.29,2,t)}(n,ma):null,t.amount===0&&t.leaving&&(fa=null,q.clearKeys())}let ga=w4(be,{book:function(){dn(),!uu.open&&!lu.open&&mi.hidden&&mn()&&(b(`saveAlbum`).hidden=!iu(),En.setScalar(0),bl(),Co(),ii=!1,Q=null,co=null,_c.cancel(),Z.clear(),b(`saveNotice`).hidden=!0,fu=cn(),hu(fu.length),globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||(nn=performance.now(),uu.classList.add(`unfolding`),vu.inert=!0),uu.showModal(),b(`albumList`).scrollTop=0,oi?.refresh())},basket:Ci,hasFruit:()=>vi.some(bi),sit:()=>pa(!1),nap:()=>pa(!0),radio(){ht=!ht,vt=0,yt=0},lamp(){mt=!mt,fi(mt?680:340)},chest(){_t&&!bt?(xi(xt),bt=!0,fi(820)):(_t=!_t,fi(_t?370:185))},tap(){it.visible=gt=!gt,fi(gt?470:220)},pan(e){e.open=!e.open,ft=e.open?e:null,fi(e.open?630:415,.045)},door(e){e.open=!e.open,e.swing={age:0},En.setScalar(0),e.entry?fi(e.open?218:146,.055):fi(e.open?242:162,.034)}}),_a=new x8(C,ue,pe,t3,n3),va=()=>c.busy||p5.open||f7.open||rn!==null||lu.open||uu.open||!mi.hidden||!!fa;function ya(e,t=!1){if(c.busy||p5.open||f7.open||rn!==null)return!1;if(lu.open)return e===`escape`&&(id(),!0);if(li(),uu.open)return e===`escape`?(gu(),!0):e===`left`||e===`right`?(hu(pu+(e===`right`?1:-1),!0),!0):!1;if(e===`bag`)return t||ia(),!1;if(!mi.hidden)return e===`escape`&&Si(),!1;if(t)return e===`center`&&!Y;if(e===`cat`&&(vr()||yr()))br();else if(fa)(e===`escape`||e===`use`)&&ma();else if(e===`tv`)Et();else if(e===`wood`)ec();else if(e===`sling`)tc();else if(e===`ammo`&&Y&&!Q&&X>=wo.readyTime&&co===null)gs?gs=!1:oo=1-oo;else if(e===`escape`)Q?Q=null:!Y&&Ea?no(!1):Y&&(Y=!1,q.clearKeys(),co=null);else if(e===`center`&&!Y)return _a.center(),!0;else e===`use`&&Z.use();return!1}function ba(){_c.cancel(),Q=null,co=null,ii=!1}function xa(e){Q?(Q.x=e.clientX,Q.y=e.clientY,Q.manual||Q.target||Y||(Q.target=Cs(Q.x,Q.y)),Q.target&&!_s&&(_s=Q.target,_a.startDuel())):ii&&!Y&&_a.rotate(e.movementX*.006*x5(),e.movementY*.005*S5())}function Sa(e){let t=e.clone().project(C);return[(t.x+1)*w5/2,(1-t.y)*T5/2,t.z]}let Ca=b(`miniMap`),wa=b(`mapArt`),Ea=!1,eo=``,to=``;function no(e){Ea=e,to=``,Ca.setAttribute(`aria-expanded`,String(e)),Ca.setAttribute(`aria-label`,i(e?`shrinkMap`:`expandMap`))}Ca.onclick=()=>no(!Ea);function ro(){let e=de.map(([e,t,n])=>[.97,.71,.42].map((r,i)=>`<circle cx="`+e+`" cy="`+t+`" r="`+r*n+`" fill="`+[`#a4b76a`,`#adbf73`,`#bccc82`][i]+`" stroke="#829e56" stroke-width=".54"/>`).join(``)).join(``),t=pe.filter(e=>e[2]===.585&&e[3]===.585).map(([e,t])=>`<circle cx="`+e+`" cy="`+t+`" r="1.33" fill="#43774c" opacity=".52"/>`).join(``),n=`M0 0L3 -14L4.37 -23M3 -14`;for(let e=3;e<=48;e++)n+=`L`+e+` `+fe(e);let r=G.map(({x:e,z:t,kind:n,crop:r})=>`<g transform="translate(`+e+` `+t+`) scale(`+(Ea?1:.53)+`)"><circle r="3.7" fill="#24553a" stroke="#fff4c1" stroke-width=".8"/><circle r="2.2" fill="`+(r.length?[`#ffbf23`,``,`#c9ea62`,`#fff438`,`#ff9438`,`#ff5c37`,`#b599e5`][n]:`#749875`)+`"/></g>`).join(``);wa.innerHTML=`<rect width="240" height="240" x="-120" y="-120" fill="#41664b"/><rect x="-78" y="-78" width="156" height="156" fill="#90ac67"/><g clip-path="url(#land)">`+e+t+`<path d="`+n+`" stroke="#f5cb84" stroke-width="3.4" stroke-linecap="round" fill="none"/></g><rect x="-78" y="-78" width="156" height="156" stroke="#ffe3a4" stroke-width="1.1" stroke-dasharray="3 1" fill="none"/>`+r+`<g stroke="#60371f" stroke-width="1"><rect x="-8.5" y="-16.7" width="5.6" height="4.6" fill="#dfad73"/><path d="M-9 -16L-5.7 -18.5 -2.4 -16Z" fill="#a84c27"/><rect x="-6.5" y="-4" width="12" height="9" fill="#fff0c8"/><path d="M-7 -2L0 -8 7 -2Z" fill="#cb512f"/><path d="M-1 5V1H1V5" fill="#215647"/></g>`,wa.insertAdjacentHTML(`beforeend`,function(e,t){return(e&&t.has(`reservoir-trail`)?`<rect x="16" y="-14" rx="3" width="57" height="10" fill="#294e38"/><text x="44" y="-7" text-anchor="middle" font-size="6" fill="#fff2bc">`+i(`trailName`)+`</text><path d="M58 -4 Q68 5 77 2" stroke="#ffd389" stroke-width="2" fill="none" stroke-dasharray="3 1"/>`:``)+`<g transform="translate(76 1.63) scale(`+(e?1:.52)+`)"><circle r="6" fill="#24553a" stroke="#fff2bc"/><path d="M-3 0H3M0 -3L3 0L0 3" stroke="#ffde88" stroke-width="1.6" fill="none"/></g>`}(Ea,c.discovered))}function io(){if(Ca.hidden=!u5.map||!!fa||Y||!mi.hidden||!!K,Ca.hidden)return;let e=String(Ea)+c.discovered.size+G.map(e=>+!!e.crop.length).join(``);e!==eo&&(ro(),eo=e);let t=`translate(`+J.x.toFixed(2)+` `+J.z.toFixed(2)+`)`,n=t+_n.rotation.y.toFixed(3)+` `+_a.yaw.toFixed(3);if(n===to)return;to=n;let r=Ea?`translate(0 0)`:`scale(3.5) translate(`+(-J.x).toFixed(2)+` `+(-J.z).toFixed(2)+`)`;wa.setAttribute(`transform`,r),b(`mapCone`).setAttribute(`transform`,r),b(`mapView`).setAttribute(`transform`,t+` rotate(`+_a.yaw*180/w+`) scale(`+(Ea?1:.49)+`)`),b(`mapPlayer`).setAttribute(`transform`,(Ea?t:`translate(0 0)`)+` rotate(`+-_n.rotation.y*180/w+`)`)}let ao,oo=0,so=0,co=null,lo=b(`meter`),uo=b(`power`),fo=new lh,po=E(new cs),mo=new Float32Array(288);po.setAttribute(`position`,new vo(mo,3));let ho=new wl(po,E(new gl({color:0xffedb3,transparent:!0,opacity:.88})));ho.frustumCulled=!1,ho.visible=!1,S.add(ho);let go=0;function _o(){return t4(X,co)}let yo=!1;function bo(){return!vr()&&!ai&&!r3(J.x,J.z)}function xo(){return i4(bo(),En,Y,Q,q,vc(),ni)}function So(e){if(_c.holding&&e.button===0){_c.release(X,hc&&!Y&&mi.hidden,bo()&&!K);return}if(Q){if(e.button!==0)return;let t=nc(),n=Q.target;t>=.05&&e.target===T.canvas&&rc(e.clientX,e.clientY,t,n),Q=null,ii=!1;return}if(ii=!1,co===null)return;let t=_o();if(co=null,!xo()||!Y||X<wo.readyTime||!mi.hidden||!ao.crop.length)return;let n=J.clone().add(new x(.34*Math.cos(_n.rotation.y),1.58,-.34*Math.sin(_n.rotation.y)));fo.setFromCamera(new U(e.clientX/w5*2-1,1-e.clientY/T5*2),C);let r=a4(ao,J,C,fo,n),i=n4(t,oo),a=oo?te(S,0,0,0,.185,.056,.116,0xbe5628):F(S,0,0,0,.084,.074,.08,7496530);a.position.copy(n),ri={tree:ao,time:0,o:a,v:r.multiplyScalar(i),tile:oo,n:0},wo.launch(ri,X),ho.visible=!0,ho.material.opacity=.86,po.setDrawRange(0,0),fi(148+t*86)}T.canvas.oncontextmenu=e=>e.preventDefault();let Co=tx(q,T.canvas,{dispatch:ya,blocked:va,move:xa,release:So,cancel:ba,touch:e=>r5&&(C5||e.pointerType===`touch`||e.pointerType===`pen`),zoom:e=>{!va()&&!Y&&_a.adjustZoom(e*.007)},begin(e){hc&&!Y&&e.button===0?bc():gs&&e.button===0?!Q&&!K&&mi.hidden&&X>=wo.readyTime&&(ws(e.clientX,e.clientY),ii=!1,T.canvas.setPointerCapture?.(e.pointerId)):Y?!xo()||!ao.crop.length||X<wo.readyTime||X<so||!mi.hidden||e.button>0||(co=X):ii=!0}}),wo=r4(),{stones:To,bolts:Eo}=wo;function es(e){for(let t=To.length-1;t>=0;t--){let n=To[t];ts(n,e),n.finished&&To.splice(t,1)}ri||ho.visible&&(ho.material.opacity=Math.max(0,(go-X)*1.7),X>go&&(ho.visible=!1))}function ts(e,t){let n=e.o.position;o4(e,t,ue,(e,t,n)=>{aa(e,t),pi.at(-1).v.addScaledVector(n,.065)},t=>{fi(t),S.remove(e.o),e===ri&&(go=X+.49,ri=null)}),e===ri&&(e.n===96&&(mo.copyWithin(0,3),e.n--),n.toArray(mo,e.n++*3),po.attributes.position.needsUpdate=!0,po.setDrawRange(0,e.n))}let ns={id:`estrela`,equipment:!0,name:i(`starSling`),stackable:!1,art:`<svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="31" fill="#245650"/><path d="M36 57V38Q19 33 18 15M36 38Q53 33 54 15" stroke="#f2ac54" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M36 12L39 21 49 22 41 28 44 37 36 31 28 37 31 28 23 22 33 21Z" fill="#fff5ac"/></svg>`},rs=N(S,-22,ue(-22,8)+.49,8),is=N(rs);for(let e of[-1,1])F(is,e*.104,.11,0,.054,.186,.054,0xe18c35).rotation.z=-e*.66,F(is,e*.214,.248,0,.065,.073,.065,4579781);F(is,0,-.121,0,.066,.194,.061,9719334);let as=E(new ys({color:0xffe679}));for(let e=0;e<3;e++){let t=F(is,0,.112,0,.039,.129,.035,0xffda51);t.rotation.z=e*w/3,t.material=as}wb(ce,me),he();let os=-10,ss=0,ls=N(S);F(ls,0,0,0,.125,.116,.116,6915460);let us=ee(ls,E(new bf(.15,.024,6,14)),0,0,0,1,1,1,0xffd55d);us.material=as,ls.visible=!1;let ds=[ls],fs=null,ps=0,ms=null,hs=Array.from({length:9},()=>{let e=F(S,0,0,0,.045,.08,.045,0xffcc66);return e.material=as,e.visible=!1,e}),gs=!1,Q=null,_s=null,bs=0;function xs(){Q&&(Q.target=null),_s=null,_a.battleBlend=0,bs=0}function Ss(e){let t=e.snakeHead.position;for(let e=1;e<16;e++){let n=e/16,r=J.x+(t.x-J.x)*n,i=J.z+(t.z-J.z)*n;if(ue(r,i)>(J.y+1.14)*(1-n)+t.y*n)return!1}return!0}function Cs(e,n){if(Y||ai||r3(J.x,J.z))return null;let r=null,i=1/0;for(let a of nl){let o=a.snakeHead.position.distanceTo(J);if(o>24||!Ss(a))continue;let[s,c,l]=Sa(a.snakeHead.position),u=Math.hypot(e-s,n-c),d=l<1&&u<Math.max(32,T5*(q.sneaking?.105:.06));if(!d&&!(a.pursuit&&o<7)&&!(t&&o<8)&&!(a===_s&&X<bs))continue;let f=o+(d?0:12);f<i&&(i=f,r=a)}return r}function ws(e,t){if(!bo())return;let n=Cs(e,t);Q={x:e,y:t,at:X,target:n,startX:e,startY:t},n?(_s||_a.startDuel(),_s=n,bs=X+.32):xs()}function Ts(e){if(vr()||!gs||Y||ai||K||fa||!mi.hidden){xs();return}if(!_s)return;let t=_s.snakeHead.position;if(Q?.target===_s){if(t.distanceTo(J)>26||!Ss(_s)){Q.target=null,xs();return}bs=X+.27}let n=X<bs;_a.track(J,t,n,e)||xs()}function Es(){for(let e of nl){let t=e.healthBar,n=X<e.downUntil;if(!(e.pursuit||_s===e||X<e.lastDamage+3||J.distanceTo(e.snakePos)<7)||!mi.hidden||ai||!Ss(e)||n&&X>e.lastDamage+.55){t.hidden=!0;continue}let r=e.modelHead?e.modelHead.getWorldPosition(new x):e.snakeHead.position.clone();r.y+=e.modelHead?.6:.28;let[i,a,o]=Sa(r);if(t.hidden=o>1||o<-1||i<0||i>w5||a<0||a>T5,t.hidden)continue;t.style.left=i+`px`,t.style.top=a-9+`px`;let s=n?0:Math.max(0,1-e.hits/(e.maxHealth||2));t.style.setProperty(`--life`,s),t.style.setProperty(`--health`,X-e.lastDamage<.12?`#fff9d4`:s>.5?`#a3e676`:s>.25?`#ffbd55`:`#fa684b`)}}function ec(){_c.active(X)||vr()||pc.visible||K||Y||fs||ri||(hc=!hc,gs=!1,Q=null,xs(),ii=!1,_c.resetChain(),fi(360))}function tc(){vr()||rs.visible||K||ri||_c.active(X)||(_c.resetChain(),hc=!1,gs=!gs,Q=null,ii=!1,co=null,fi(gs?690:420))}function nc(){return t4(X,Q?.at)}function rc(e,t,n,r){if(!xo()||!gs||rs.visible||X<wo.readyTime||!mi.hidden||K)return;fo.setFromCamera(new U(e/w5*2-1,1-t/T5*2),C);let i=gn.localToWorld(new x(0,.162,0)),a=[];for(let e of G)Math.hypot(J.x-e.x,J.z-e.z)<29&&a.push(...e.crop);for(let e of nl)e.snakePos.distanceTo(i)<30&&(e.modelHead&&e.coils[0].parent.updateWorldMatrix(!0,!0),a.push(e.snakeHead,...e.coils),e.snakeHead.updateMatrixWorld(!0),e.coils.forEach(e=>e.updateMatrixWorld(!0)));for(let e of mr)e.downUntil||e.g.position.distanceToSquared(i)>729||(e.g.updateMatrixWorld(!0),a.push(e.g));let{to:o,result:s,duration:c,range:l}=u4(fo,a,C,i,ue,mr,nl,n);r&&(bs=X+.85),Y||(_n.rotation.y=Math.atan2(J.x-o.x,J.z-o.z)),os=X,ss=n;let u=ds.find(e=>!e.visible);u||(u=ls.clone(),ds.push(u),S.add(u)),fs={from:i,to:o,result:s,at:X,duration:c,range:l,stone:u},wo.launch(fs,X),u.position.copy(i),u.visible=!0,fi(292+n*234)}function ic(e){if(mr.includes(e)){if(e.downUntil)return;K?.animal===e&&(K=null,gr.visible=!1),e.flee=e.trust=0,e.downUntil=X+120,fi(235,.045)}else if(nl.includes(e))e.hit(),oc=nl.some(e=>e.pursuit);else if(e){let t=G.find(t=>t.crop.includes(e));t&&(t.crop.splice(t.crop.indexOf(e),1),aa(e,t.kind||+!e.ripe),fi(770))}}function ac(){rs.visible&&(is.rotation.y=X*1.5,is.position.y=.065*Math.sin(X*3)),d4(Eo,X,mr,nl,ue,ic),fs=Eo.at(-1)||null,hs.forEach((e,t)=>{if(e.visible=X<ps,e.visible){let{snakeHead:n,snakePos:r}=ms,i=1-(ps-X)/.38;e.position.x=r.x+Math.cos(2*w*t/9)*i*.84,e.position.z=r.z+Math.sin(2*w*t/9)*i*.84,e.position.y=n.position.y+Math.sin(w*i)*.6,e.rotation.z=X*8+t}})}let oc=!1,sc=b(`scare`),cc={tone:fi,hurtDante:function(){return Cc.hit(X,()=>fi(126,.08))},sendHome:function(){let e=_r.catQuest;(vr()||K?.animal===Tc)&&(K=null,gr.visible=!1,e===3?(Sr=!0,Tc.g.position.set(.72,.13,-2.08)):e===2&&(Sr=!1,Tc.g.position.copy(Tc.home),Tc.g.position.y=ue(Tc.home.x,Tc.home.z)),_r.release(!1));let{kept:t,lost:n}=T2(Cc,_c,wo,e=>S.remove(e),vi,bi);_i.retain(t),ri=null,ho.visible=!1,Q=null,fs=null,os=-10,xs(),ru(n),J.set(0,.13,2),q.clearKeys(),En.setScalar(0),ai=!0,_a.reset(),_n.rotation.y=w,ii=!1,V=1,sc.classList.remove(`fadeBack`),sc.offsetWidth,sc.classList.add(`fadeBack`),fi(160)},flash(e){ms=e,ps=X+.38},hiss(e){oi?.hiss(e)},alert(){Y=!1,co=null,K=null,gr.visible=!1,no(!1)}},lc=t6(I,ue,wn,fr,dr,cc),uc={id:`madeira`,equipment:!0,name:i(`woodenSword`),stackable:!1,art:`<svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="32" fill="#355341"/><g transform="rotate(42 36 36)"><path fill="#d3914b" stroke="#633719" stroke-width="2" d="M31 45V15l5-7 5 7v30z"/><path fill="#ffce79" d="M32 16l4-6v33h-4z"/><path stroke="#9b542d" stroke-width="7" d="M36 46v16M23 46h26"/></g></svg>`};function dc(e){let t=N(e);te(t,0,0,0,.052,.23,.049,7684130);for(let e=-2;e<=2;e++)te(t,0,.033*e,0,.057,.017,.055,0xad7039);te(t,0,-.12,0,.078,.064,.07,6764571),te(t,0,.117,0,.265,.054,.069,9719845),te(t,0,.49,0,.092,.71,.052,0xcf8943),te(t,-.043,.49,0,.015,.71,.054,0xf4bb68),te(t,0,.845,0,.066,.066,.051,0xeaa656).rotation.z=w/4;for(let e of[-1,1])for(let n=0;n<3;n++)te(t,.013*n-.01,.27+n*.196,e*.026,.006,.14,.003,0xa86731).rotation.z=.04;return t}let fc=fr.findDen(23,19),pc=N(S,fc.x,ue(fc.x,fc.z)+.72,fc.z);pc.rotation.set(.24,.64,w-.45),dc(pc);let mc=dc(hn.hands[1]);mc.position.set(0,-.043,0),mc.visible=!1;let hc=!1;function gc(e){let t=null;for(let n of nl){let r=Math.hypot(n.snakePos.x-J.x,n.snakePos.z-J.z);r<e&&Ss(n)&&(t=n,e=r)}return t}let _c=e4(()=>{let e=gc(2.8);return e?Math.atan2(J.x-e.snakePos.x,J.z-e.snakePos.z):_n.rotation.y},fi),vc=()=>_c.exhausted(X),yc=()=>_c.swordPower(X);function bc(){bo()&&hc&&!Y&&!fa&&!K&&mi.hidden&&_c.hold(X)}function xc(e){_c.tick(X,e,hc&&!K&&!fa&&!Y&&!ai);let{stamina:t,combo:n,boost:r}=_c,a=b(`staminaHUD`);a.hidden=t>=100&&!n,a.hidden||(b(`staminaFill`).style.width=t+`%`,b(`staminaFill`).style.background=vc()?`#ffac62`:`#a7e779`,b(`staminaLabel`).textContent=vc()?i(`tiredTime`,{seconds:Math.ceil(_c.tiredUntil-X)}):r?i(`charged`):n?[i(`light`),i(`mediumHit`),i(`heavy`)][n-1]:i(`stamina`))}function Sc(e){let{age:t}=e;mc.visible=!vr()&&hc&&!ai&&!r3(J.x,J.z)&&!K&&!fa&&!Y,mc.visible?(tr.sword(mc,e,_c.combo,_c.boost,_c.slashFacing),_c.contact(t,J,gc)&&(oc=nl.some(e=>e.pursuit))):_c.hide(X)}let Cc=w2(),wc=T3(S,O,ue,fr,dr),Tc=wc.find(e=>e.name===`cat`),{fox:Ec,boar:el}=n6(I,O,ue,fr,dr,cc),tl={boar:el,fox:Ec,snakes:lc,ducks:mr},nl=r6(lc,Ec,el);nl.forEach((e,t)=>{e.healthBar=b(`enemyHealth`+t)});let rl=[],il=new Map;function al(e,t,n=t){let r=e.material.uuid+`-`+t;il.has(r)||il.set(r,{material:E(e.material.clone()),interiorOpacity:t,exteriorOpacity:n}),e.material=il.get(r).material,rl.push(e)}for(let e of Se)e.children.forEach((e,t)=>al(e,[.48,.54][t],[.25,.31][t]));for(let e of at)e.frame.traverse(e=>{e.isMesh&&al(e,e.material===P[4798249]?.7:.46)});if(i5){or(xe),or(Ce);for(let e of at)or(e.hinge);for(let e of we)or(e.meal)}for(let e of xe.children){let t=e.geometry.type===`CylinderGeometry`,n=e.scale.x>10;al(e,t?.085:n?.042:.17)}let ol=new Ta(new x(-7.23,0,-4.72),new x(6.23,4.7,4.72)),sl=new Ta(new x(-5.13,0,-6.17),new x(5.13,3.32,-4)),cl=new yh,ll=new vs,ul=new x;function dl(e,t,n=[ol,sl]){return cl.set(e,t),cl.delta(ll.direction).normalize(),ll.origin.copy(e),n.some(n=>n.containsPoint(e)||n.containsPoint(t)||ll.intersectBox(n,ul)&&e.distanceToSquared(ul)<=cl.distanceSq())}let fl,pl=1;function ml(e){let t=ai||dl(C.position,J.clone().add(new x(0,.45,0)))||dl(C.position,J.clone().add(new x(0,1.92,0))),n=+!!t;V=H.damp(V,n,t?15:8,e),Math.abs(V-n)<.002&&(V=n);let r=pl;if(pl=H.damp(pl,+ai,12,e),Math.abs(pl-+ai)<.002&&(pl=+ai),V!==fl||pl!==r){fl=V;for(let{material:e,interiorOpacity:t,exteriorOpacity:n}of il.values())e.opacity=1-(1-H.lerp(n,t,pl))*V,e.transparent!==V>0&&(e.transparent=V>0,e.needsUpdate=!0),e.depthWrite=V===0;for(let e of rl)e.castShadow=V<.45}}let hl=C3(T,_n,ue,pr,mr,G,lc,function(){return[[xe,54],[rr,50],[hr.g,36],[Ec.root,40],[el.root,40],[Ce,19],[L,19],[R,19],[ot,19],...Se.map(e=>[e,53]),...at.map(e=>[e.frame,50]),...we.map(({meal:e})=>[e.parent,19])].filter(([e])=>e)});function _l(){D.reset(),j.configure(u5.profile),hl.configure(u5.profile),T.resize()}_l();let vl=()=>{},yl=()=>{},bl=()=>{};if(r5){let e=T.canvas,t=b(`fireTouch`),n=b(`touchSight`),{reset:r,pan:a}=T8(q,e,b,{dispatch:ya,blocked:va,cancel:ba,size:()=>({width:w5,height:T5,rotated:C5}),aiming:()=>Y,drawing:()=>!!Q||co!==null,start(e,t){return hc&&!Y?(bc(),!0):(gs&&!Q&&!K&&X>=wo.readyTime?ws(e,t):!gs&&Y&&xo()&&ao.crop.length&&X>=wo.readyTime&&X>=so&&(co=X),!1)},sight(e,t){n.hidden=e===void 0,n.hidden||(n.style.left=e+`px`,n.style.top=t+`px`)},move(e,t){Q&&xa({clientX:e,clientY:t})},release(t,n){So({button:0,target:e,clientX:t,clientY:n})},zoom(e){fa||_a.adjustZoom(e)},view(e,t){fa||Q?.target||_a.rotate(e*.007*x5(),t*.006*S5())},pan(e,t,n){Y?_a.panAim(n,e,t,ao.level):Q&&(_s&&(xs(),Q.manual=!0),_a.rotate(n*e*1.65,n*t*1.12))}});bl=r,yl=a,b(`touchPad`).hidden=!1;let o=(e,t)=>{e.textContent!==t&&(e.textContent=t)};vl=()=>{mi.hidden?(b(`touchPad`).hidden=!1,b(`slowTouch`).className=q.slow?`active`:``,b(`woodTouch`).hidden=vr()||pc.visible||Y||!!fa,b(`slingTouch`).hidden=vr()||rs.visible||!!fa,b(`woodTouch`).className=hc?`active`:``,b(`slingTouch`).className=gs?`active`:``,b(`ammoTouch`).hidden=!Y||gs,o(b(`ammoTouch`),i(oo?`shard`:`stone`)),b(`leaveTouch`).hidden=!Y&&!fa,t.hidden=vr()||!!fa||!!K||!(Y||hc||gs)||(Y||gs)&&!bo(),o(t,Y||gs?i(`shoot`):vc()?i(`tired`):yc()>.08?i(`release`):i(`hit`)),!Q&&co===null&&(n.hidden=!0)):(b(`touchPad`).hidden||r(),b(`touchPad`).hidden=!0)}}let xl={...ga,...u3({groves:G,ground:ue,camera:_a,fallen:pi,names:hi,cacheWood:pc,secret:rs},{canThrow:xo,aim:function(e){xo()&&(r5&&!yo&&(yo=!0,cu(i(`throwHint`))),_a.resetAim(),ao=e,Y=!0,ii=!1,co=null,so=X+.42,En.setScalar(0),fi(410),_n.rotation.y=Math.atan2(J.x-e.x,J.z-e.z))},collect:function(e){pi.splice(pi.indexOf(e),1),xi(gi[e.f.kind],e.f),fi(620+e.f.kind*42)},sword:()=>{pc.visible&&(xi(uc,pc),gs=!1,xs(),hc=!0,fi(625))},sling:()=>{rs.visible&&(xi(ns,rs),hc=!1,gs=!0,fi(782),setTimeout(()=>fi(1046),110))}}),animal:c3({wildlife:wc,cat:Tc,dog:hr,ducks:mr},Tr,e=>{Tr(e),e.flee=0,e.trust=X+5,fi(590),setTimeout(()=>fi(790),130)})};function Sl(){return!c.available()||!v({demo:t,blocked:va(),carrying:vr(),acting:K||ft,combat:oc||Y||Q||_c.holding||_c.active(X)||Eo.length||To.length||_s&&X<bs})?null:ye(J,Tl)}function Cl(){return[hr.g,Ec.root,el.root,...wc.map(e=>e.g),...mr.map(e=>e.g),...pr.flatMap(({hen:e,chicks:t})=>[e.g,...t.map(e=>e.g)])]}function Tl(){Sl()&&(q.reset(),bl(),Co(),En.setScalar(0),l7(c,()=>({...ou(),animalPoses:Cl().map(({position:e,rotation:t})=>[e.x,e.y,e.z,t.y]),recorded:sn.registered(),items:vi.map(({type:e})=>({type:{...e}}))})).then(e=>{!e&&!g.aborted&&cu(i(`travelError`))}))}function El({now:e,elapsed:n,dt:r,paused:a}){if(c.busy&&!o)return;if(xr(),p5.open||uu.open){(nn!==null||rn!==null)&&on(e);return}if(u5.adaptive&&mi.hidden&&T.adapt(n),vl(),na(e),a){_c.cancel();return}t&&(b(`demoSling`).className=gs?`active`:``,b(`demoWood`).className=hc?`active`:``),t&&!f&&(_c.holding||Q||_c.slashAt>=0||q.active?(f=!0,bs=X+.85):r=0),X+=r,(vr()||!hc||Y||fa||K||ai||r3(J.x,J.z)||vc())&&_c.cancel(),xc(r),ge.value=X,oa(r),tn(r);for(let e of pr)e.update(r);hr.update(r);for(let e of wc)e.update(r);for(let e of mr)e.update(r);ti(X);let{x:s,z:l}=q.direction();yl(r),Ts(r);let u=Tn.step(r,{x:s,z:l,yaw:_a.yaw,amount:ni.amount,tree:Y?ao:null,blocked:fa||K||Y&&ri,pressing:!!Q,focused:_s&&X<bs,sneaking:q.sneaking,running:q.running,tired:vc(),carrying:vr(),sword:_c.holding});ai=i3(J.x,J.z),bo()||(Q=null,co=null,Y=!1),J.y=ai||r3(J.x,J.z)?.13:.055+ue(J.x,J.z),oc=i6(nl,r,fs),oi?.update(r,u),_a.orient(J),Q&&(K||fa||!mi.hidden)&&(Q=null);let d=gs&&bo()&&!K&&!fa,p=d&&!Q?X-os:10,m=Q?H.smoothstep(X-Q.at,0,.145):0,h=null;if(Q||_s&&X<bs){let e=Q||{x:w5/2,y:T5/2};fo.setFromCamera(new U(e.x/w5*2-1,1-e.y/T5*2),C);let t=fo.ray,n=Y?Math.hypot(J.x-ao.x,J.z-ao.z):7;h=t.at(_s?C.position.distanceTo(_s.snakeHead.position):C.position.distanceTo(J)+n,new x).sub(J)}tr.orient(r,h,Y,p);let g=_c.swingWeights(X);if(tr.animate(r,{speed:u,delta:er,t:X,pet:K,rest:fa,aim:Y,press:Q,armed:d,draw:m,released:p,shot:ri,stroke:g,power:Q?nc():p<.5?ss:0,sneaking:q.sneaking,focused:_s&&X<bs,carrying:vr()}),Er(),Sc(g),tr.react(X,Cc.biteAt,fa||K||Y||Q?0:_c.tiredUntil,mc.visible),j.follow(J),Z.current=Sl()||T4(la(),xl),ac(),vr()&&(Z.current=E4(la(),xl)),ha(r),es(r),co!==null&&(z[1].rotation.x=3.28+_o()*.59,vn.rotation.y=.28*_o()),K&&Cn(H.smoothstep(X-K.start,.22,.56)*(1-H.smoothstep(X-K.start,1.54,1.98))),fa||(tr.plantFeet(),ei()),_a.follow(J,Y),K&&_a.pet(K.groundPos,_n.rotation.y,X-K.start),_n.visible=!0,_s&&_a.duel(J,_s.snakeHead.position,w5/T5),Y&&_a.aim(J,ao),fa&&_a.rest(fa.nap,fa.amount),pt(),_a.apply(r),oe(C,X,u5.profile===`low`),ml(r),ur(r),ca(),C4(wt,b(`tvLabel`),Tt(),Ct,Sa,ot.position,w5,T5),io(),pn(),X>su&&(b(`saveNotice`).hidden=!0),Es(),b(`aimBar`).hidden=!Y&&!Q&&!_c.holding||!mi.hidden,b(`aimBar`).className=Y?``:`freeDraw`,lo.hidden=!Q&&!Y&&!_c.holding,uo.style.width=100*(_c.holding?yc():gs?nc():_o())+`%`,Y){let e=!ao.crop.length;b(`aimOptions`).hidden=e,b(`emptyTree`).hidden=!e,b(`ammo`).textContent=i(gs?`slingshot`:oo?`tile`:`stone`),lo.hidden=e&&!gs,b(`throwText`).textContent=i(`hold`)}hl.update(D.level,ai||r3(J.x,J.z)),T.canvas.style.cursor=bo()&&(gs||Y&&ao.crop.length)?`crosshair`:`default`,T.draw(),o&&=(o(),null),k&&T.showFPS(e,A)}let{catalog:eu,identifiers:tu,detachFruit:nu}=r8(G);function ru(e){if(e.length){for(let t of e){let e=eu[tu.get(t.model)];if(!e)continue;let{tree:n,model:r,origin:i,rotation:a}=e;r.position.copy(i),r.quaternion.copy(a),r.visible=!0,r.stem.parent!==r&&r.add(r.stem),n.crop.includes(r)||n.crop.push(r),r.updateMatrixWorld(!0)}cu(e.length===1?`Você perdeu 1 fruta da bolsa.`:`Você perdeu `+e.length+` frutas da bolsa.`)}}function iu(){return!t&&!vr()&&ai&&Math.abs(J.x+.5)<6&&Math.abs(J.z)<4&&!Y&&!K&&!oc}function au(){if(!iu())throw Error(`Volte para casa para salvar.`);return{...ou(),discoveredRegions:[...c.discovered]}}function ou(){return{date:Date.now(),seed:p,player:[J.x,J.z,fa?.facing??_n.rotation.y,_a.yaw,_a.zoom],lit:mt,playing:ht,water:gt,opened:_t,muted:si,starMode:gs,woodMode:hc,tvOn:Ct,pans:we.map(e=>e.open),doors:at.map(e=>e.open),bites:Cc.bites,...a6(tl,X),sketches:cn(),catQuest:_r.catQuest,catSpot:Sr?[Tc.g.position.x,Tc.g.position.z]:null,score:_r.score(),..._i.snapshot(tu),ground:pi.map(({f:e})=>[tu.get(e),e.position.x,e.position.z,e.rotation.y])}}let su=0;function cu(e){b(`saveNotice`).textContent=e,b(`saveNotice`).hidden=!1,su=X+3.2}let lu=b(`overwrite`),uu=b(`album`),du=b(`albumArt`),fu=[],pu=0,mu=null;function hu(e,t=!1){if(t){wu();let t=H.clamp(e,0,fu.length);t!==pu&&(Tu(t),ed(!0));return}pu=H.clamp(e,0,fu.length);let n=fu[pu-1];du.innerHTML=n?bx[n]:Sx,b(`pageCount`).textContent=pu?i(`page`,{index:pu,total:fu.length}):i(`opening`),b(`prevSketch`).disabled=!pu,b(`nextSketch`).disabled=pu===fu.length,b(`albumList`).innerHTML=fu.map((e,t)=>`<button data-page="`+(t+1)+`" aria-current="`+(t+1===pu)+`"><i aria-hidden="true">`+bx[e]+`</i>`+xx[e]+`<span>✓</span></button>`).join(``)||`<p>`+i(`emptyBook`)+`</p>`}function gu(){if(!uu.open||lu.open||rn!==null)return;if(wu(),!an||globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){_u();return}vu.inert=!0;let e=nn===null;nn=null,rn=performance.now()+(e?320:0),e&&uu.classList.add(`returning`)}function _u(){nn=rn=null,an=0,ut.rotation.z=dt.rotation.z=0,lt.position.set(0,0,0),uu.close(),q.clearKeys(),uu.classList.remove(`returning`),uu.classList.remove(`unfolding`),vu.inert=!1,Z.current=ga.indoor(la()),ca(),oi?.refresh()}b(`albumList`).onclick=e=>{if(Cu&&e.detail){Cu=!1;return}let t=e.target.closest(`button[data-page]`);t&&hu(Number(t.dataset.page),!0)},b(`prevSketch`).onclick=()=>hu(pu-1,!0),b(`nextSketch`).onclick=()=>hu(pu+1,!0),b(`closeAlbum`).onclick=gu,uu.oncancel=e=>{e.preventDefault(),gu()},b(`saveAlbum`).onclick=()=>g7(e=>ad(void 0,e)),i5&&b(`album`).classList.add(`manualSwipe`);let vu=b(`binding`),yu=b(`sheetLayer`),bu=b(`paperFold`),xu=e=>bx[fu[e-1]]||Sx,Su=null,Cu=!1;function wu(){Su=null,mu=null,yu.hidden=!0,bu.hidden=!0,yu.innerHTML=``,uu.open&&(du.innerHTML=xu(pu))}function Tu(e){let t=e>pu,n=b(`drawingPage`).offsetWidth||w5/2,r=u5.profile===`low`?8:14,i=Math.min(.32,.22*(b(`drawingPage`).offsetHeight||n)/n);Su={to:e,lift:i,origin:pu,width:n,segments:r,forward:t,progress:0,reduced:!!globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches};let a=xu(t?pu:e);if(du.innerHTML=xu(t?e:pu),yu.hidden=!1,bu.hidden=Su.reduced,yu.style.transform=Su.reduced?`none`:`translateZ(2px) scaleZ(`+i+`)`,yu.style.opacity=1,Su.reduced)yu.innerHTML=`<div class="paperArt">`+a+`</div>`;else{let e=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(a),t=n/r;yu.innerHTML=Array.from({length:r},(r,i)=>`<div class="sheetStrip" style="width:`+(t+.7)+`px"><div style="left:`+-i*t+`px;width:`+n+`px"><div class="paperArt" style="background-image:url(&quot;`+e+`&quot;)"></div></div></div>`).join(``)}Eu(0)}function Eu(e){Su.progress=e;let t=Su.forward?e:1-e;if(Su.reduced){yu.style.opacity=1-t;return}let{width:n,segments:r}=Su,i=Math.sin(t*w),a=n/r,o=.052/Su.lift,s=0,c=2;for(let e=0;e<r;e++){let n=(e+.5)/r,l=o+t*(w-2*o)+i*(.54-n*.99),u=yu.children?.[e];u&&(u.style.opacity=1-wr(t,.83,1),u.firstElementChild&&(u.firstElementChild.style.opacity=l>w/2?`.09`:`1`),u.style.transform=`translate3d(`+s+`px,0,`+c+`px) rotateY(`+-l+`rad)`,u.style.setProperty(`--shade`,(.035+i*(.04+.19*(1-n))).toFixed(3))),s+=Math.cos(l)*a,c+=Math.sin(l)*a}bu.style.opacity=i*.52,bu.style.transform=`translateZ(26px) translateX(`+.45*s+`px) scaleX(`+(i*.52+.1)+`)`}function ed(e){let t=Su,n=t.progress,r=+!!e,i=e?t.to:pu;if(mu=null,e&&(hu(i),fi(470,.022)),t.reduced||Math.abs(r-n)<.01){wu();return}du.innerHTML=xu(t.forward?t.to:t.origin);let a=performance.now(),o=155+345*Math.abs(r-n);function c(e){if(Su!==t)return;let i=H.clamp((e-a)/o,0,1);Eu(n+(r-n)*(i*i*(3-2*i))),i<1?s.next(c):wu()}s.next(c)}vu.onpointerdown=e=>{if(Cu=!1,mu||e.button>0||e.target?.closest?.(`#albumNav,#closeAlbum,#saveAlbum`))return;Su&&wu();let t=e7(e.clientX,e.clientY),n=i5&&e.target?.closest?.(`#albumList`);mu={...t,list:n,scrollTop:n?.scrollTop,id:e.pointerId,at:e.timeStamp,width:b(`drawingPage`).offsetWidth||w5/2}};function td(e){if(!mu||e.pointerId!==mu.id)return;let t=e7(e.clientX,e.clientY),n=t.x-mu.x,r=t.y-mu.y;if(!Su){if(Math.max(Math.abs(n),Math.abs(r))<7)return;if(mu.list){if(!mu.axis){if(Math.max(Math.abs(n),Math.abs(r))<11&&e.type===`pointermove`)return;mu.axis=Math.abs(r)>Math.abs(n)*1.15?`scroll`:`turn`}if(mu.axis===`scroll`){Cu=!0,mu.list.scrollTop=mu.scrollTop-r;return}}else if(Math.abs(r)>Math.abs(n)){mu=null;return}Cu=!0;let t=pu-Math.sign(n);if(t<0||t>fu.length){mu=null;return}e.type===`pointermove`&&vu.setPointerCapture?.(e.pointerId),Tu(t)}let i=n*(Su.forward?-1:1);Eu(H.clamp(i/(mu.width*.85),0,1))}vu.onpointermove=td,vu.onpointerup=e=>{if(!mu||mu.id!==e.pointerId)return;if(td(e),!Su||!mu){mu=null;return}let t=e.timeStamp-mu.at<250&&Su.progress*mu.width*.85>36;ed(Su.progress>=.32||t)},vu.onlostpointercapture=e=>{e.target===vu&&vu.onpointercancel(e)},vu.onpointercancel=e=>{mu&&e.pointerId===mu.id&&(mu=null,Su&&ed(!1))};let nd=null,rd=a7;function id(){lu.close(),nd=null,q.clearKeys(),ii=!1,oi?.refresh()}b(`cancelSave`).onclick=id,lu.oncancel=e=>{e.preventDefault(),id()},b(`confirmSave`).onclick=()=>{if(!lu.open)return;let e=nd;id(),ad(e,rd)};function ad(e,t=a7){if(iu()&&mn()&&mi.hidden&&!lu.open)try{let r=i(`slot`,{number:S2.indexOf(t)+1}),a=i7(t,au(),e);if(a.confirm){let e=a.confirm;nd=e.raw,rd=t;let o=e.data?i(`previous`,{date:new Date(e.data.date).toLocaleString(n)}):i(`oldUnreadable`);b(`replaceInfo`).textContent=i(`overwriteWarning`,{name:r,description:o}),q.clearKeys(),ii=!1,Q=null,Z.clear(),b(`saveNotice`).hidden=!0,lu.showModal(),oi?.refresh();return}let o=sn.record(a.data.sketches);gu(),cu(i(`saved`,{name:r})),fn(o),fi(587,.048),setTimeout(()=>fi(880,.042),125)}catch{uu.open&&_u(),cu(i(`saveError`))}}function od(e,t=!1){if(dn(),!g.aborted){for(let e of[`inventory`,`reward`,`interact`,`miniMap`,`aimBar`,`saveNotice`])b(e).hidden=!0;no(!1),b(`scare`).classList.remove(`fadeBack`);for(let e of nl)e.healthBar.hidden=!0;b(`staminaHUD`).hidden=b(`demoControls`).hidden=!0,c7(e,t)}}if(t){let e=t.index??0,n=nl[e];xi(ns,rs),xi(uc,pc),hc=!!t.wood,gs=!hc;let r=n.snakeHome||n.snakePos;for(let e=0;e<16;e++){let t=e*w/8;if(J.set(r.x+4.4*Math.sin(t),0,r.z+4.4*Math.cos(t)),!fr.blocked(J.x,J.z,.2)){_a.yaw=-t,_n.rotation.y=t;break}}J.y=ue(J.x,J.z)+.055,ai=!1,n.update(0),_s=n,_a.startDuel(1),bs=1,b(`demoControls`).hidden=!1;let i=e=>od(null,{index:e,wood:hc});[`demoSnake`,`demoCoral`,`demoFox`,`demoBoar`].forEach((t,n)=>{b(t).className=n===e?`active`:``,b(t).onclick=()=>i(n)}),b(`repeatDemo`).onclick=()=>i(e),b(`demoSling`).onclick=()=>{!gs&&mi.hidden&&!fa&&tc()},b(`demoWood`).onclick=()=>{!hc&&mi.hidden&&!fa&&ec()},b(`demoMenu`).onclick=()=>location.reload()}if(g5=()=>{Co(),ii=!1,Q=null,co=null,_c.cancel(),bl(),En.setScalar(0)},h5=e=>{(e.profile!==u5.profile||e.adaptive!==u5.adaptive)&&_l(),k=u5.fps,A.hidden=!k,u5.map||no(!1),(si=!u5.sound)||ui(),oi?.refresh()},s.onDispose(()=>{for(let e of[`offer`,`allFruit`,`closeBasket`,`itemsTab`,`gearTab`,`closeBag`,`inventory`,`miniMap`,`albumList`,`prevSketch`,`nextSketch`,`closeAlbum`,`saveAlbum`,`cancelSave`,`confirmSave`])b(e).onclick=null;uu.oncancel=lu.oncancel=null,vu.onpointerdown=vu.onpointerup=vu.onpointermove=vu.onpointercancel=vu.onlostpointercapture=null;for(let e of[`reward`,`saveNotice`,`staminaHUD`,`aimBar`,`dropCat`,`miniMap`,`memoryLeaf`])b(e).hidden=!0;for(let e of nl)e.healthBar.hidden=!0}),e){for(let t of e.discoveredRegions??[])c.discovered.add(t);if(function(e){let[t,n,r,i,a]=e.player;se.occupied(t,n)||J.set(t,.13,n),_n.rotation.y=r,_a.restore(i,a),Cc.restore(e.bites),o6(tl,e,X,ue,fr.blocked),Ct=e.tvOn===!0,we.forEach((t,n)=>{t.open=e.pans?.[n]===!0,t.amount=+!!t.open}),at.forEach((t,n)=>{t.open=e.doors?.[n]===!0||b4(t,J.x,J.z)||t.entry&&v4(J.x,J.z,0),t.amount=Number(t.open),t.hinge.rotation.y=-t.sign*t.amount*w/2}),St(J.x,J.z)&&J.set(0,.13,2),mt=e.lit,ht=e.playing,it.visible=gt=e.water,_t=e.opened,si=!u5.sound;function o(e){let{model:t,kind:n}=nu(e);return{model:t,type:gi[n]}}_i.restore(e,o,e=>{e===`carrinho`?(bt=!0,xi(xt)):e===`madeira`?xi(uc,pc):e===`estrela`&&xi(ns,rs)}),gs=e.starMode&&!rs.visible,hc=!gs&&!pc.visible&&e.woodMode===!0,wi(),_r.restore(yi,e.catQuest);let s=_r.catQuest;sn.restore(e.sketches,_r.completed(),d?e.recorded:void 0);let c=e.catSpot;if(s&&Array.isArray(c)&&c.length===2&&c.every(e=>Number.isFinite(e)&&Math.abs(e)<=78)&&(s===3||!i3(...c))){let[e,t]=c;Sr=!0,Tc.g.position.set(e,i3(e,t)||r3(e,t)?.13:ue(e,t),t)}else s===3?(Sr=!0,Tc.g.position.set(.72,.13,-2.08)):Sr=!1;for(let[t,n,r,i]of e.ground){let{model:e}=o(t),a=[.25,.25,.18,.15,.18,.23,.23][e.kind];e.visible=!0,e.position.set(n,ue(n,r)+a+.07,r),e.rotation.set(w/2,i,0),pi.push({f:e,radius:a,v:new x,bounces:2,ready:!0})}}(e),d){{let t=Cl(),n=e.animalPoses;t.forEach(({position:e,rotation:t},r)=>{let[i,a,o,s]=n[r];e.set(i,a,o),t.y=s})}let[t,n]=a2(se);J.set(t,.055+ue(t,n),n),ai=!1,V=0,_n.rotation.y=Math.PI/2,_a.restore(-Math.PI/2,e.player[4])}else cu(i(`resume`))}else r7(a7).error===`unavailable`&&cu(i(`saveUnavailable`));si||(li(),r5&&fi(520,.043)),s.loop.start(e=>{if(!o||!d)return El(e);try{El(e)}catch(e){s.loop.stop(),d(e)}},()=>p5.open||uu.open||lu.open||!mi.hidden)}var d7=e=>document.getElementById(e),f7=d7(`saveBooks`),p7=null;function m7(){S2.forEach((e,t)=>{var n,r;let{data:a,error:o,raw:s}=r7(e);nx(t+1,!!p7,o,a?(n=a,r=d2(n).at(-1),{art:r?bx[r]:Sx,title:r?xx[r]:i(`beginning`),date:n.date}):void 0,()=>{let t=r7(e);if(!p7&&!t.data||t.raw!==s||t.error!==o){m7();return}let n=p7;h7(),n?n(e):y7(t.data)})})}function h7(){f7.close(),p7=null}function g7(e=null){p7=e,d7(`slotHeading`).textContent=i(e?`saveWhere`:`load`),m7(),f7.showModal()}d7(`closeSlots`).onclick=h7,f7.oncancel=e=>{e.preventDefault(),h7()};var _7=new dx;function v7(){let t=S2.map(r7);(function(t,n){o(`resumeGame`).disabled=t===0,o(`slotDate`).textContent=t?e(t,`savedOne`,`savedMany`):i(n?`invalidSaves`:`noSaves`)})(t.filter(e=>e.data).length,t.some(e=>e.error)),f7.open&&m7()}function y7(e,t=!1){_7.state===`menu`&&c7(e,t)}(function(e,t,n){o(`startGame`).onclick=e,o(`resumeGame`).onclick=t,o(`combatDemo`).onclick=n})(()=>y7(null),()=>g7(),()=>y7(null,{index:0})),typeof window.addEventListener==`function`&&window.addEventListener(`storage`,()=>{_7.state===`menu`&&v7()}),v7();var b7=d7(`titleScene`);_7.events.subscribe(r);function x7(e,t=null,n=!1,r){let a=e?`opening`:n?`demo`:`play`,o=i(e?`prepareScene`:t?`openNotebook`:`startAdventure`);_7.load(a,o,(i,a)=>(e||(b7.hidden=!0),u7(t,n,e,r,a,i)))}x7(!0);export{d as C,_ as S,Z as _,ix as a,ap as b,E8 as c,yb as d,nb as f,i2 as g,p4 as h,mx as i,T8 as l,l6 as m,t5 as n,rx as o,S6 as p,_x as r,tx as s,n5 as t,x8 as u,xo as v,gf as x,uc as y};