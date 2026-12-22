const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shared-components-frs1leTi.js","./rolldown-runtime-QTnfLwEv.js","./shared-components-bB7DTFwA.css","./dist-js-Bl4i7aBQ.js","./dist-js-CGEe8O7S.js","./window-D18ly4_O.js","./event-DuyJiIq3.js","./dist-js-CHATNMTs.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-QTnfLwEv.js";import{Ag as t,Bg as n,Bm as r,Cg as i,Dg as a,Di as o,E_ as s,Ea as c,Et as l,Fm as u,Fn as d,G_ as f,Gh as p,Gn as m,Hm as h,Hs as g,Ih as _,Jf as v,K_ as y,Mf as b,Mg as x,My as S,Nh as C,Nl as w,Nt as T,O_ as E,Og as D,Ol as O,Or as ee,Ph as k,Q_ as A,Rv as j,S_ as M,Tg as N,Th as P,Tn as te,U_ as F,Ui as I,V_ as L,W_ as R,Wg as z,Wi as ne,Ws as re,Xf as B,Y as ie,Z as V,Zg as ae,Zt as oe,_g as H,aa as se,an as ce,av as le,b_ as ue,ba as de,br as fe,bt as U,cg as W,cn as G,dg as pe,ea as me,fa as he,fg as ge,fv as _e,fy as ve,gg as K,gy as ye,hg as be,hp as xe,hs as Se,j_ as Ce,jy as we,k_ as Te,lf as Ee,lg as q,lo as De,lp as Oe,na as ke,og as Ae,on as je,ov as Me,pa as Ne,pg as Pe,pn as Fe,pv as Ie,py as Le,q as Re,rg as ze,rs as Be,rt as Ve,sa as He,sn as Ue,ta as We,th as Ge,u_ as Ke,up as qe,vt as Je,ws as Ye,y_ as Xe,yt as Ze,z_ as Qe,zl as $e,zp as et,zt as tt}from"./shared-components-frs1leTi.js";import{$ as nt,Ir as rt,Pr as it,c as at,dn as ot,fn as st,wr as ct}from"./reducers-BEBYztbo.js";import{i as lt,t as ut}from"./ClashgramBadge-Xtsmv-WC.js";import{t as dt}from"./usePrevious-DkzyabzR.js";import{S as ft,c as pt,f as mt,m as ht,t as gt,w as _t}from"./lock-DuHsK-U5.js";import{C as vt,S as yt,_ as bt,a as xt,c as St,d as Ct,f as wt,o as Tt,p as Et,u as Dt,v as Ot,y as kt}from"./initial-C8oHEd27.js";import{t as At}from"./botApiPolling-BocuDGwz.js";import{n as jt,t as Mt}from"./clashgramSessionVault-CGjGl4js.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Nt=e((e=>{e.byteLength=c,e.toByteArray=u,e.fromByteArray=p;for(var t=[],n=[],r=typeof Uint8Array<`u`?Uint8Array:Array,i=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,a=0,o=i.length;a<o;++a)t[a]=i[a],n[i.charCodeAt(a)]=a;n[45]=62,n[95]=63;function s(e){var t=e.length;if(t%4>0)throw Error(`Invalid string. Length must be a multiple of 4`);var n=e.indexOf(`=`);n===-1&&(n=t);var r=n===t?0:4-n%4;return[n,r]}function c(e){var t=s(e),n=t[0],r=t[1];return(n+r)*3/4-r}function l(e,t,n){return(t+n)*3/4-n}function u(e){var t,i=s(e),a=i[0],o=i[1],c=new r(l(e,a,o)),u=0,d=o>0?a-4:a,f;for(f=0;f<d;f+=4)t=n[e.charCodeAt(f)]<<18|n[e.charCodeAt(f+1)]<<12|n[e.charCodeAt(f+2)]<<6|n[e.charCodeAt(f+3)],c[u++]=t>>16&255,c[u++]=t>>8&255,c[u++]=t&255;return o===2&&(t=n[e.charCodeAt(f)]<<2|n[e.charCodeAt(f+1)]>>4,c[u++]=t&255),o===1&&(t=n[e.charCodeAt(f)]<<10|n[e.charCodeAt(f+1)]<<4|n[e.charCodeAt(f+2)]>>2,c[u++]=t>>8&255,c[u++]=t&255),c}function d(e){return t[e>>18&63]+t[e>>12&63]+t[e>>6&63]+t[e&63]}function f(e,t,n){for(var r,i=[],a=t;a<n;a+=3)r=(e[a]<<16&16711680)+(e[a+1]<<8&65280)+(e[a+2]&255),i.push(d(r));return i.join(``)}function p(e){for(var n,r=e.length,i=r%3,a=[],o=16383,s=0,c=r-i;s<c;s+=o)a.push(f(e,s,s+o>c?c:s+o));return i===1?(n=e[r-1],a.push(t[n>>2]+t[n<<4&63]+`==`)):i===2&&(n=(e[r-2]<<8)+e[r-1],a.push(t[n>>10]+t[n>>4&63]+t[n<<2&63]+`=`)),a.join(``)}})),Pt=e((e=>{e.read=function(e,t,n,r,i){var a,o,s=i*8-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,p=e[t+d];for(d+=f,a=p&(1<<-u)-1,p>>=-u,u+=s;u>0;a=a*256+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;u>0;o=o*256+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else if(a===c)return o?NaN:(p?-1:1)*(1/0);else o+=2**r,a-=l;return(p?-1:1)*o*2**(a-r)},e.write=function(e,t,n,r,i,a){var o,s,c,l=a*8-i-1,u=(1<<l)-1,d=u>>1,f=i===23?2**-24-2**-77:0,p=r?0:a-1,m=r?1:-1,h=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=u):(o=Math.floor(Math.log(t)/Math.LN2),t*(c=2**-o)<1&&(o--,c*=2),o+d>=1?t+=f/c:t+=f*2**(1-d),t*c>=2&&(o++,c/=2),o+d>=u?(s=0,o=u):o+d>=1?(s=(t*c-1)*2**i,o+=d):(s=t*2**(d-1)*2**i,o=0));i>=8;e[n+p]=s&255,p+=m,s/=256,i-=8);for(o=o<<i|s,l+=i;l>0;e[n+p]=o&255,p+=m,o/=256,l-=8);e[n+p-m]|=h*128}})),Ft=e((e=>{var t=Nt(),n=Pt(),r=typeof Symbol==`function`&&typeof Symbol.for==`function`?Symbol.for(`nodejs.util.inspect.custom`):null;e.Buffer=s,e.SlowBuffer=v,e.INSPECT_MAX_BYTES=50;var i=2147483647;e.kMaxLength=i,s.TYPED_ARRAY_SUPPORT=a(),!s.TYPED_ARRAY_SUPPORT&&typeof console<`u`&&typeof console.error==`function`&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function a(){try{let e=new Uint8Array(1),t={foo:function(){return 42}};return Object.setPrototypeOf(t,Uint8Array.prototype),Object.setPrototypeOf(e,t),e.foo()===42}catch{return!1}}Object.defineProperty(s.prototype,"parent",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.buffer}}),Object.defineProperty(s.prototype,"offset",{enumerable:!0,get:function(){if(s.isBuffer(this))return this.byteOffset}});function o(e){if(e>i)throw RangeError(`The value "`+e+`" is invalid for option "size"`);let t=new Uint8Array(e);return Object.setPrototypeOf(t,s.prototype),t}function s(e,t,n){if(typeof e==`number`){if(typeof t==`string`)throw TypeError(`The "string" argument must be of type string. Received type number`);return d(e)}return c(e,t,n)}s.poolSize=8192;function c(e,t,n){if(typeof e==`string`)return f(e,t);if(ArrayBuffer.isView(e))return m(e);if(e==null)throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e);if(G(e,ArrayBuffer)||e&&G(e.buffer,ArrayBuffer)||typeof SharedArrayBuffer<`u`&&(G(e,SharedArrayBuffer)||e&&G(e.buffer,SharedArrayBuffer)))return h(e,t,n);if(typeof e==`number`)throw TypeError(`The "value" argument must not be of type number. Received type number`);let r=e.valueOf&&e.valueOf();if(r!=null&&r!==e)return s.from(r,t,n);let i=g(e);if(i)return i;if(typeof Symbol<`u`&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]==`function`)return s.from(e[Symbol.toPrimitive](`string`),t,n);throw TypeError(`The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type `+typeof e)}s.from=function(e,t,n){return c(e,t,n)},Object.setPrototypeOf(s.prototype,Uint8Array.prototype),Object.setPrototypeOf(s,Uint8Array);function l(e){if(typeof e!=`number`)throw TypeError(`"size" argument must be of type number`);if(e<0)throw RangeError(`The value "`+e+`" is invalid for option "size"`)}function u(e,t,n){return l(e),e<=0||t===void 0?o(e):typeof n==`string`?o(e).fill(t,n):o(e).fill(t)}s.alloc=function(e,t,n){return u(e,t,n)};function d(e){return l(e),o(e<0?0:_(e)|0)}s.allocUnsafe=function(e){return d(e)},s.allocUnsafeSlow=function(e){return d(e)};function f(e,t){if((typeof t!=`string`||t===``)&&(t=`utf8`),!s.isEncoding(t))throw TypeError(`Unknown encoding: `+t);let n=y(e,t)|0,r=o(n),i=r.write(e,t);return i!==n&&(r=r.slice(0,i)),r}function p(e){let t=e.length<0?0:_(e.length)|0,n=o(t);for(let r=0;r<t;r+=1)n[r]=e[r]&255;return n}function m(e){if(G(e,Uint8Array)){let t=new Uint8Array(e);return h(t.buffer,t.byteOffset,t.byteLength)}return p(e)}function h(e,t,n){if(t<0||e.byteLength<t)throw RangeError(`"offset" is outside of buffer bounds`);if(e.byteLength<t+(n||0))throw RangeError(`"length" is outside of buffer bounds`);let r;return r=t===void 0&&n===void 0?new Uint8Array(e):n===void 0?new Uint8Array(e,t):new Uint8Array(e,t,n),Object.setPrototypeOf(r,s.prototype),r}function g(e){if(s.isBuffer(e)){let t=_(e.length)|0,n=o(t);return n.length===0||e.copy(n,0,0,t),n}if(e.length!==void 0)return typeof e.length!=`number`||pe(e.length)?o(0):p(e);if(e.type===`Buffer`&&Array.isArray(e.data))return p(e.data)}function _(e){if(e>=i)throw RangeError(`Attempt to allocate Buffer larger than maximum size: 0x`+i.toString(16)+` bytes`);return e|0}function v(e){return+e!=e&&(e=0),s.alloc(+e)}s.isBuffer=function(e){return e!=null&&e._isBuffer===!0&&e!==s.prototype},s.compare=function(e,t){if(G(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),G(t,Uint8Array)&&(t=s.from(t,t.offset,t.byteLength)),!s.isBuffer(e)||!s.isBuffer(t))throw TypeError(`The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array`);if(e===t)return 0;let n=e.length,r=t.length;for(let i=0,a=Math.min(n,r);i<a;++i)if(e[i]!==t[i]){n=e[i],r=t[i];break}return n<r?-1:+(r<n)},s.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`latin1`:case`binary`:case`base64`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},s.concat=function(e,t){if(!Array.isArray(e))throw TypeError(`"list" argument must be an Array of Buffers`);if(e.length===0)return s.alloc(0);let n;if(t===void 0)for(t=0,n=0;n<e.length;++n)t+=e[n].length;let r=s.allocUnsafe(t),i=0;for(n=0;n<e.length;++n){let t=e[n];if(G(t,Uint8Array))i+t.length>r.length?(s.isBuffer(t)||(t=s.from(t)),t.copy(r,i)):Uint8Array.prototype.set.call(r,t,i);else if(s.isBuffer(t))t.copy(r,i);else throw TypeError(`"list" argument must be an Array of Buffers`);i+=t.length}return r};function y(e,t){if(s.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||G(e,ArrayBuffer))return e.byteLength;if(typeof e!=`string`)throw TypeError(`The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type `+typeof e);let n=e.length,r=arguments.length>2&&arguments[2]===!0;if(!r&&n===0)return 0;let i=!1;for(;;)switch(t){case`ascii`:case`latin1`:case`binary`:return n;case`utf8`:case`utf-8`:return ue(e).length;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return n*2;case`hex`:return n>>>1;case`base64`:return U(e).length;default:if(i)return r?-1:ue(e).length;t=(``+t).toLowerCase(),i=!0}}s.byteLength=y;function b(e,t,n){let r=!1;if((t===void 0||t<0)&&(t=0),t>this.length||((n===void 0||n>this.length)&&(n=this.length),n<=0)||(n>>>=0,t>>>=0,n<=t))return``;for(e||=`utf8`;;)switch(e){case`hex`:return P(this,t,n);case`utf8`:case`utf-8`:return k(this,t,n);case`ascii`:return M(this,t,n);case`latin1`:case`binary`:return N(this,t,n);case`base64`:return ee(this,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return te(this,t,n);default:if(r)throw TypeError(`Unknown encoding: `+e);e=(e+``).toLowerCase(),r=!0}}s.prototype._isBuffer=!0;function x(e,t,n){let r=e[t];e[t]=e[n],e[n]=r}s.prototype.swap16=function(){let e=this.length;if(e%2!=0)throw RangeError(`Buffer size must be a multiple of 16-bits`);for(let t=0;t<e;t+=2)x(this,t,t+1);return this},s.prototype.swap32=function(){let e=this.length;if(e%4!=0)throw RangeError(`Buffer size must be a multiple of 32-bits`);for(let t=0;t<e;t+=4)x(this,t,t+3),x(this,t+1,t+2);return this},s.prototype.swap64=function(){let e=this.length;if(e%8!=0)throw RangeError(`Buffer size must be a multiple of 64-bits`);for(let t=0;t<e;t+=8)x(this,t,t+7),x(this,t+1,t+6),x(this,t+2,t+5),x(this,t+3,t+4);return this},s.prototype.toString=function(){let e=this.length;return e===0?``:arguments.length===0?k(this,0,e):b.apply(this,arguments)},s.prototype.toLocaleString=s.prototype.toString,s.prototype.equals=function(e){if(!s.isBuffer(e))throw TypeError(`Argument must be a Buffer`);return this===e||s.compare(this,e)===0},s.prototype.inspect=function(){let t=``,n=e.INSPECT_MAX_BYTES;return t=this.toString(`hex`,0,n).replace(/(.{2})/g,`$1 `).trim(),this.length>n&&(t+=` ... `),`<Buffer `+t+`>`},r&&(s.prototype[r]=s.prototype.inspect),s.prototype.compare=function(e,t,n,r,i){if(G(e,Uint8Array)&&(e=s.from(e,e.offset,e.byteLength)),!s.isBuffer(e))throw TypeError(`The "target" argument must be one of type Buffer or Uint8Array. Received type `+typeof e);if(t===void 0&&(t=0),n===void 0&&(n=e?e.length:0),r===void 0&&(r=0),i===void 0&&(i=this.length),t<0||n>e.length||r<0||i>this.length)throw RangeError(`out of range index`);if(r>=i&&t>=n)return 0;if(r>=i)return-1;if(t>=n)return 1;if(t>>>=0,n>>>=0,r>>>=0,i>>>=0,this===e)return 0;let a=i-r,o=n-t,c=Math.min(a,o),l=this.slice(r,i),u=e.slice(t,n);for(let e=0;e<c;++e)if(l[e]!==u[e]){a=l[e],o=u[e];break}return a<o?-1:+(o<a)};function S(e,t,n,r,i){if(e.length===0)return-1;if(typeof n==`string`?(r=n,n=0):n>2147483647?n=2147483647:n<-2147483648&&(n=-2147483648),n=+n,pe(n)&&(n=i?0:e.length-1),n<0&&(n=e.length+n),n>=e.length){if(i)return-1;n=e.length-1}else if(n<0)if(i)n=0;else return-1;if(typeof t==`string`&&(t=s.from(t,r)),s.isBuffer(t))return t.length===0?-1:C(e,t,n,r,i);if(typeof t==`number`)return t&=255,typeof Uint8Array.prototype.indexOf==`function`?i?Uint8Array.prototype.indexOf.call(e,t,n):Uint8Array.prototype.lastIndexOf.call(e,t,n):C(e,[t],n,r,i);throw TypeError(`val must be string, number or Buffer`)}function C(e,t,n,r,i){let a=1,o=e.length,s=t.length;if(r!==void 0&&(r=String(r).toLowerCase(),r===`ucs2`||r===`ucs-2`||r===`utf16le`||r===`utf-16le`)){if(e.length<2||t.length<2)return-1;a=2,o/=2,s/=2,n/=2}function c(e,t){return a===1?e[t]:e.readUInt16BE(t*a)}let l;if(i){let r=-1;for(l=n;l<o;l++)if(c(e,l)===c(t,r===-1?0:l-r)){if(r===-1&&(r=l),l-r+1===s)return r*a}else r!==-1&&(l-=l-r),r=-1}else for(n+s>o&&(n=o-s),l=n;l>=0;l--){let n=!0;for(let r=0;r<s;r++)if(c(e,l+r)!==c(t,r)){n=!1;break}if(n)return l}return-1}s.prototype.includes=function(e,t,n){return this.indexOf(e,t,n)!==-1},s.prototype.indexOf=function(e,t,n){return S(this,e,t,n,!0)},s.prototype.lastIndexOf=function(e,t,n){return S(this,e,t,n,!1)};function w(e,t,n,r){n=Number(n)||0;let i=e.length-n;r?(r=Number(r),r>i&&(r=i)):r=i;let a=t.length;r>a/2&&(r=a/2);let o;for(o=0;o<r;++o){let r=parseInt(t.substr(o*2,2),16);if(pe(r))return o;e[n+o]=r}return o}function T(e,t,n,r){return W(ue(t,e.length-n),e,n,r)}function E(e,t,n,r){return W(de(t),e,n,r)}function D(e,t,n,r){return W(U(t),e,n,r)}function O(e,t,n,r){return W(fe(t,e.length-n),e,n,r)}s.prototype.write=function(e,t,n,r){if(t===void 0)r=`utf8`,n=this.length,t=0;else if(n===void 0&&typeof t==`string`)r=t,n=this.length,t=0;else if(isFinite(t))t>>>=0,isFinite(n)?(n>>>=0,r===void 0&&(r=`utf8`)):(r=n,n=void 0);else throw Error(`Buffer.write(string, encoding, offset[, length]) is no longer supported`);let i=this.length-t;if((n===void 0||n>i)&&(n=i),e.length>0&&(n<0||t<0)||t>this.length)throw RangeError(`Attempt to write outside buffer bounds`);r||=`utf8`;let a=!1;for(;;)switch(r){case`hex`:return w(this,e,t,n);case`utf8`:case`utf-8`:return T(this,e,t,n);case`ascii`:case`latin1`:case`binary`:return E(this,e,t,n);case`base64`:return D(this,e,t,n);case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return O(this,e,t,n);default:if(a)throw TypeError(`Unknown encoding: `+r);r=(``+r).toLowerCase(),a=!0}},s.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}};function ee(e,n,r){return n===0&&r===e.length?t.fromByteArray(e):t.fromByteArray(e.slice(n,r))}function k(e,t,n){n=Math.min(e.length,n);let r=[],i=t;for(;i<n;){let t=e[i],a=null,o=t>239?4:t>223?3:t>191?2:1;if(i+o<=n){let n,r,s,c;switch(o){case 1:t<128&&(a=t);break;case 2:n=e[i+1],(n&192)==128&&(c=(t&31)<<6|n&63,c>127&&(a=c));break;case 3:n=e[i+1],r=e[i+2],(n&192)==128&&(r&192)==128&&(c=(t&15)<<12|(n&63)<<6|r&63,c>2047&&(c<55296||c>57343)&&(a=c));break;case 4:n=e[i+1],r=e[i+2],s=e[i+3],(n&192)==128&&(r&192)==128&&(s&192)==128&&(c=(t&15)<<18|(n&63)<<12|(r&63)<<6|s&63,c>65535&&c<1114112&&(a=c))}}a===null?(a=65533,o=1):a>65535&&(a-=65536,r.push(a>>>10&1023|55296),a=56320|a&1023),r.push(a),i+=o}return j(r)}var A=4096;function j(e){let t=e.length;if(t<=A)return String.fromCharCode.apply(String,e);let n=``,r=0;for(;r<t;)n+=String.fromCharCode.apply(String,e.slice(r,r+=A));return n}function M(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]&127);return r}function N(e,t,n){let r=``;n=Math.min(e.length,n);for(let i=t;i<n;++i)r+=String.fromCharCode(e[i]);return r}function P(e,t,n){let r=e.length;(!t||t<0)&&(t=0),(!n||n<0||n>r)&&(n=r);let i=``;for(let r=t;r<n;++r)i+=me[e[r]];return i}function te(e,t,n){let r=e.slice(t,n),i=``;for(let e=0;e<r.length-1;e+=2)i+=String.fromCharCode(r[e]+r[e+1]*256);return i}s.prototype.slice=function(e,t){let n=this.length;e=~~e,t=t===void 0?n:~~t,e<0?(e+=n,e<0&&(e=0)):e>n&&(e=n),t<0?(t+=n,t<0&&(t=0)):t>n&&(t=n),t<e&&(t=e);let r=this.subarray(e,t);return Object.setPrototypeOf(r,s.prototype),r};function F(e,t,n){if(e%1!=0||e<0)throw RangeError(`offset is not uint`);if(e+t>n)throw RangeError(`Trying to access beyond buffer length`)}s.prototype.readUintLE=s.prototype.readUIntLE=function(e,t,n){e>>>=0,t>>>=0,n||F(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return r},s.prototype.readUintBE=s.prototype.readUIntBE=function(e,t,n){e>>>=0,t>>>=0,n||F(e,t,this.length);let r=this[e+--t],i=1;for(;t>0&&(i*=256);)r+=this[e+--t]*i;return r},s.prototype.readUint8=s.prototype.readUInt8=function(e,t){return e>>>=0,t||F(e,1,this.length),this[e]},s.prototype.readUint16LE=s.prototype.readUInt16LE=function(e,t){return e>>>=0,t||F(e,2,this.length),this[e]|this[e+1]<<8},s.prototype.readUint16BE=s.prototype.readUInt16BE=function(e,t){return e>>>=0,t||F(e,2,this.length),this[e]<<8|this[e+1]},s.prototype.readUint32LE=s.prototype.readUInt32LE=function(e,t){return e>>>=0,t||F(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216},s.prototype.readUint32BE=s.prototype.readUInt32BE=function(e,t){return e>>>=0,t||F(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])},s.prototype.readBigUInt64LE=he(function(e){e>>>=0,H(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&se(e,this.length-8);let r=t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,i=this[++e]+this[++e]*2**8+this[++e]*2**16+n*2**24;return BigInt(r)+(BigInt(i)<<BigInt(32))}),s.prototype.readBigUInt64BE=he(function(e){e>>>=0,H(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&se(e,this.length-8);let r=t*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],i=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n;return(BigInt(r)<<BigInt(32))+BigInt(i)}),s.prototype.readIntLE=function(e,t,n){e>>>=0,t>>>=0,n||F(e,t,this.length);let r=this[e],i=1,a=0;for(;++a<t&&(i*=256);)r+=this[e+a]*i;return i*=128,r>=i&&(r-=2**(8*t)),r},s.prototype.readIntBE=function(e,t,n){e>>>=0,t>>>=0,n||F(e,t,this.length);let r=t,i=1,a=this[e+--r];for(;r>0&&(i*=256);)a+=this[e+--r]*i;return i*=128,a>=i&&(a-=2**(8*t)),a},s.prototype.readInt8=function(e,t){return e>>>=0,t||F(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]},s.prototype.readInt16LE=function(e,t){e>>>=0,t||F(e,2,this.length);let n=this[e]|this[e+1]<<8;return n&32768?n|4294901760:n},s.prototype.readInt16BE=function(e,t){e>>>=0,t||F(e,2,this.length);let n=this[e+1]|this[e]<<8;return n&32768?n|4294901760:n},s.prototype.readInt32LE=function(e,t){return e>>>=0,t||F(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},s.prototype.readInt32BE=function(e,t){return e>>>=0,t||F(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},s.prototype.readBigInt64LE=he(function(e){e>>>=0,H(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&se(e,this.length-8);let r=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(n<<24);return(BigInt(r)<<BigInt(32))+BigInt(t+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)}),s.prototype.readBigInt64BE=he(function(e){e>>>=0,H(e,`offset`);let t=this[e],n=this[e+7];(t===void 0||n===void 0)&&se(e,this.length-8);let r=(t<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(r)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+n)}),s.prototype.readFloatLE=function(e,t){return e>>>=0,t||F(e,4,this.length),n.read(this,e,!0,23,4)},s.prototype.readFloatBE=function(e,t){return e>>>=0,t||F(e,4,this.length),n.read(this,e,!1,23,4)},s.prototype.readDoubleLE=function(e,t){return e>>>=0,t||F(e,8,this.length),n.read(this,e,!0,52,8)},s.prototype.readDoubleBE=function(e,t){return e>>>=0,t||F(e,8,this.length),n.read(this,e,!1,52,8)};function I(e,t,n,r,i,a){if(!s.isBuffer(e))throw TypeError(`"buffer" argument must be a Buffer instance`);if(t>i||t<a)throw RangeError(`"value" argument is out of bounds`);if(n+r>e.length)throw RangeError(`Index out of range`)}s.prototype.writeUintLE=s.prototype.writeUIntLE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;I(this,e,t,n,r,0)}let i=1,a=0;for(this[t]=e&255;++a<n&&(i*=256);)this[t+a]=e/i&255;return t+n},s.prototype.writeUintBE=s.prototype.writeUIntBE=function(e,t,n,r){if(e=+e,t>>>=0,n>>>=0,!r){let r=2**(8*n)-1;I(this,e,t,n,r,0)}let i=n-1,a=1;for(this[t+i]=e&255;--i>=0&&(a*=256);)this[t+i]=e/a&255;return t+n},s.prototype.writeUint8=s.prototype.writeUInt8=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,1,255,0),this[t]=e&255,t+1},s.prototype.writeUint16LE=s.prototype.writeUInt16LE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,2,65535,0),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeUint16BE=s.prototype.writeUInt16BE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,2,65535,0),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeUint32LE=s.prototype.writeUInt32LE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,4,4294967295,0),this[t+3]=e>>>24,this[t+2]=e>>>16,this[t+1]=e>>>8,this[t]=e&255,t+4},s.prototype.writeUint32BE=s.prototype.writeUInt32BE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,4,4294967295,0),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4};function L(e,t,n,r,i){oe(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a,a>>=8,e[n++]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,o>>=8,e[n++]=o,n}function R(e,t,n,r,i){oe(t,r,i,e,n,7);let a=Number(t&BigInt(4294967295));e[n+7]=a,a>>=8,e[n+6]=a,a>>=8,e[n+5]=a,a>>=8,e[n+4]=a;let o=Number(t>>BigInt(32)&BigInt(4294967295));return e[n+3]=o,o>>=8,e[n+2]=o,o>>=8,e[n+1]=o,o>>=8,e[n]=o,n+8}s.prototype.writeBigUInt64LE=he(function(e,t=0){return L(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeBigUInt64BE=he(function(e,t=0){return R(this,e,t,BigInt(0),BigInt(`0xffffffffffffffff`))}),s.prototype.writeIntLE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);I(this,e,t,n,r-1,-r)}let i=0,a=1,o=0;for(this[t]=e&255;++i<n&&(a*=256);)e<0&&o===0&&this[t+i-1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+n},s.prototype.writeIntBE=function(e,t,n,r){if(e=+e,t>>>=0,!r){let r=2**(8*n-1);I(this,e,t,n,r-1,-r)}let i=n-1,a=1,o=0;for(this[t+i]=e&255;--i>=0&&(a*=256);)e<0&&o===0&&this[t+i+1]!==0&&(o=1),this[t+i]=(e/a>>0)-o&255;return t+n},s.prototype.writeInt8=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,1,127,-128),e<0&&(e=255+e+1),this[t]=e&255,t+1},s.prototype.writeInt16LE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,2,32767,-32768),this[t]=e&255,this[t+1]=e>>>8,t+2},s.prototype.writeInt16BE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,2,32767,-32768),this[t]=e>>>8,this[t+1]=e&255,t+2},s.prototype.writeInt32LE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,4,2147483647,-2147483648),this[t]=e&255,this[t+1]=e>>>8,this[t+2]=e>>>16,this[t+3]=e>>>24,t+4},s.prototype.writeInt32BE=function(e,t,n){return e=+e,t>>>=0,n||I(this,e,t,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[t]=e>>>24,this[t+1]=e>>>16,this[t+2]=e>>>8,this[t+3]=e&255,t+4},s.prototype.writeBigInt64LE=he(function(e,t=0){return L(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))}),s.prototype.writeBigInt64BE=he(function(e,t=0){return R(this,e,t,-BigInt(`0x8000000000000000`),BigInt(`0x7fffffffffffffff`))});function z(e,t,n,r,i,a){if(n+r>e.length||n<0)throw RangeError(`Index out of range`)}function ne(e,t,r,i,a){return t=+t,r>>>=0,a||z(e,t,r,4,34028234663852886e22,-34028234663852886e22),n.write(e,t,r,i,23,4),r+4}s.prototype.writeFloatLE=function(e,t,n){return ne(this,e,t,!0,n)},s.prototype.writeFloatBE=function(e,t,n){return ne(this,e,t,!1,n)};function re(e,t,r,i,a){return t=+t,r>>>=0,a||z(e,t,r,8,17976931348623157e292,-17976931348623157e292),n.write(e,t,r,i,52,8),r+8}s.prototype.writeDoubleLE=function(e,t,n){return re(this,e,t,!0,n)},s.prototype.writeDoubleBE=function(e,t,n){return re(this,e,t,!1,n)},s.prototype.copy=function(e,t,n,r){if(!s.isBuffer(e))throw TypeError(`argument should be a Buffer`);if(n||=0,!r&&r!==0&&(r=this.length),t>=e.length&&(t=e.length),t||=0,r>0&&r<n&&(r=n),r===n||e.length===0||this.length===0)return 0;if(t<0)throw RangeError(`targetStart out of bounds`);if(n<0||n>=this.length)throw RangeError(`Index out of range`);if(r<0)throw RangeError(`sourceEnd out of bounds`);r>this.length&&(r=this.length),e.length-t<r-n&&(r=e.length-t+n);let i=r-n;return this===e&&typeof Uint8Array.prototype.copyWithin==`function`?this.copyWithin(t,n,r):Uint8Array.prototype.set.call(e,this.subarray(n,r),t),i},s.prototype.fill=function(e,t,n,r){if(typeof e==`string`){if(typeof t==`string`?(r=t,t=0,n=this.length):typeof n==`string`&&(r=n,n=this.length),r!==void 0&&typeof r!=`string`)throw TypeError(`encoding must be a string`);if(typeof r==`string`&&!s.isEncoding(r))throw TypeError(`Unknown encoding: `+r);if(e.length===1){let t=e.charCodeAt(0);(r===`utf8`&&t<128||r===`latin1`)&&(e=t)}}else typeof e==`number`?e&=255:typeof e==`boolean`&&(e=Number(e));if(t<0||this.length<t||this.length<n)throw RangeError(`Out of range index`);if(n<=t)return this;t>>>=0,n=n===void 0?this.length:n>>>0,e||=0;let i;if(typeof e==`number`)for(i=t;i<n;++i)this[i]=e;else{let a=s.isBuffer(e)?e:s.from(e,r),o=a.length;if(o===0)throw TypeError(`The value "`+e+`" is invalid for argument "value"`);for(i=0;i<n-t;++i)this[i+t]=a[i%o]}return this};var B={};function ie(e,t,n){B[e]=class extends n{constructor(){super(),Object.defineProperty(this,"message",{value:t.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${e}]`,this.stack,delete this.name}get code(){return e}set code(e){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:e,writable:!0})}toString(){return`${this.name} [${e}]: ${this.message}`}}}ie(`ERR_BUFFER_OUT_OF_BOUNDS`,function(e){return e?`${e} is outside of buffer bounds`:`Attempt to access memory outside buffer bounds`},RangeError),ie(`ERR_INVALID_ARG_TYPE`,function(e,t){return`The "${e}" argument must be of type number. Received type ${typeof t}`},TypeError),ie(`ERR_OUT_OF_RANGE`,function(e,t,n){let r=`The value of "${e}" is out of range.`,i=n;return Number.isInteger(n)&&Math.abs(n)>2**32?i=V(String(n)):typeof n==`bigint`&&(i=String(n),(n>BigInt(2)**BigInt(32)||n<-(BigInt(2)**BigInt(32)))&&(i=V(i)),i+=`n`),r+=` It must be ${t}. Received ${i}`,r},RangeError);function V(e){let t=``,n=e.length,r=+(e[0]===`-`);for(;n>=r+4;n-=3)t=`_${e.slice(n-3,n)}${t}`;return`${e.slice(0,n)}${t}`}function ae(e,t,n){H(t,`offset`),(e[t]===void 0||e[t+n]===void 0)&&se(t,e.length-(n+1))}function oe(e,t,n,r,i,a){if(e>n||e<t){let r=typeof t==`bigint`?`n`:``,i;throw i=a>3?t===0||t===BigInt(0)?`>= 0${r} and < 2${r} ** ${(a+1)*8}${r}`:`>= -(2${r} ** ${(a+1)*8-1}${r}) and < 2 ** ${(a+1)*8-1}${r}`:`>= ${t}${r} and <= ${n}${r}`,new B.ERR_OUT_OF_RANGE(`value`,i,e)}ae(r,i,a)}function H(e,t){if(typeof e!=`number`)throw new B.ERR_INVALID_ARG_TYPE(t,`number`,e)}function se(e,t,n){throw Math.floor(e)===e?t<0?new B.ERR_BUFFER_OUT_OF_BOUNDS:new B.ERR_OUT_OF_RANGE(n||`offset`,`>= ${+!!n} and <= ${t}`,e):(H(e,n),new B.ERR_OUT_OF_RANGE(n||`offset`,`an integer`,e))}var ce=/[^+/0-9A-Za-z-_]/g;function le(e){if(e=e.split(`=`)[0],e=e.trim().replace(ce,``),e.length<2)return``;for(;e.length%4!=0;)e+=`=`;return e}function ue(e,t){t||=1/0;let n,r=e.length,i=null,a=[];for(let o=0;o<r;++o){if(n=e.charCodeAt(o),n>55295&&n<57344){if(!i){if(n>56319){(t-=3)>-1&&a.push(239,191,189);continue}else if(o+1===r){(t-=3)>-1&&a.push(239,191,189);continue}i=n;continue}if(n<56320){(t-=3)>-1&&a.push(239,191,189),i=n;continue}n=(i-55296<<10|n-56320)+65536}else i&&(t-=3)>-1&&a.push(239,191,189);if(i=null,n<128){if(--t<0)break;a.push(n)}else if(n<2048){if((t-=2)<0)break;a.push(n>>6|192,n&63|128)}else if(n<65536){if((t-=3)<0)break;a.push(n>>12|224,n>>6&63|128,n&63|128)}else if(n<1114112){if((t-=4)<0)break;a.push(n>>18|240,n>>12&63|128,n>>6&63|128,n&63|128)}else throw Error(`Invalid code point`)}return a}function de(e){let t=[];for(let n=0;n<e.length;++n)t.push(e.charCodeAt(n)&255);return t}function fe(e,t){let n,r,i,a=[];for(let o=0;o<e.length&&!((t-=2)<0);++o)n=e.charCodeAt(o),r=n>>8,i=n%256,a.push(i),a.push(r);return a}function U(e){return t.toByteArray(le(e))}function W(e,t,n,r){let i;for(i=0;i<r&&!(i+n>=t.length||i>=e.length);++i)t[i+n]=e[i];return i}function G(e,t){return e instanceof t||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===t.name}function pe(e){return e!==e}var me=(function(){let e=`0123456789abcdef`,t=Array(256);for(let n=0;n<16;++n){let r=n*16;for(let i=0;i<16;++i)t[r+i]=e[n]+e[i]}return t})();function he(e){return typeof BigInt>`u`?ge:e}function ge(){throw Error(`BigInt not supported`)}}))();typeof window<`u`&&(window.Buffer=Ft.Buffer),typeof self<`u`&&(self.Buffer=Ft.Buffer),globalThis.Buffer=Ft.Buffer;var It=`/k/`;function Lt(e){if(e.source!==navigator.serviceWorker?.controller||e.origin&&e.origin!==window.location.origin)return;let t=e.data;if(!t.type)return;let n=W(),r=t.payload;switch(t.type){case`focusMessage`:n.focusMessage?.(r);break;case`playNotificationSound`:_t(t.payload.id);break;case`share`:n.openChatWithDraft({text:rt(r.url,r.text,r.title),files:h(r.files)});break}}function Rt(){navigator.serviceWorker.removeEventListener(`message`,Lt),navigator.serviceWorker.addEventListener(`message`,Lt),ft()}p&&(window.addEventListener(`load`,async()=>{try{let e=navigator.serviceWorker.controller;if(!e||e.scriptURL.includes(It)){let e=(await navigator.serviceWorker.getRegistrations()).filter(e=>!e.scope.includes(It));e.length&&await Promise.all(e.map(e=>e.unregister()))}if(await navigator.serviceWorker.register(new URL(`data:video/mp2t;base64,aW1wb3J0IHsgREVCVUcgfSBmcm9tICcuLi9jb25maWcnOwppbXBvcnQgeyBwYXVzZSB9IGZyb20gJy4uL3V0aWwvc2NoZWR1bGVycyc7CmltcG9ydCB7IGNsZWFyQXNzZXRDYWNoZSwgcmVzcG9uZFdpdGhDYWNoZSwgcmVzcG9uZFdpdGhDYWNoZU5ldHdvcmtGaXJzdCB9IGZyb20gJy4vYXNzZXRDYWNoZSc7CmltcG9ydCB7IHJlc3BvbmRGb3JEb3dubG9hZCB9IGZyb20gJy4vZG93bmxvYWQnOwppbXBvcnQgeyByZXNwb25kRm9yUHJvZ3Jlc3NpdmUgfSBmcm9tICcuL3Byb2dyZXNzaXZlJzsKaW1wb3J0IHsKICBoYW5kbGVDbGllbnRNZXNzYWdlIGFzIGhhbmRsZU5vdGlmaWNhdGlvbk1lc3NhZ2UsCiAgaGFuZGxlTm90aWZpY2F0aW9uQ2xpY2ssCiAgaGFuZGxlUHVzaCwKfSBmcm9tICcuL3B1c2hOb3RpZmljYXRpb24nOwppbXBvcnQgeyBoYW5kbGVDbGllbnRNZXNzYWdlIGFzIGhhbmRsZVNoYXJlTWVzc2FnZSwgcmVzcG9uZEZvclNoYXJlIH0gZnJvbSAnLi9zaGFyZSc7CgpkZWNsYXJlIGNvbnN0IHNlbGY6IFNlcnZpY2VXb3JrZXJHbG9iYWxTY29wZTsKCmNvbnN0IFJFX05FVFdPUktfRklSU1RfQVNTRVRTID0gL1wuKHdhc218aHRtbCkkLzsKY29uc3QgUkVfQ0FDSEVfRklSU1RfQVNTRVRTID0gL1tcZGEtZl17MjB9LipcLihqc3xjc3N8d29mZjI/fHN2Z3xwbmd8anBnfGpwZWd8dGdzfGpzb258d2FzbSkkLzsKY29uc3QgQUNUSVZBVEVfVElNRU9VVCA9IDMwMDA7CgpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ2luc3RhbGwnLCAoZSkgPT4gewogIGlmIChERUJVRykgewogICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWNvbnNvbGUKICAgIGNvbnNvbGUubG9nKCdTZXJ2aWNlV29ya2VyIGluc3RhbGxlZCcpOwogIH0KCiAgLy8gQWN0aXZhdGUgd29ya2VyIGltbWVkaWF0ZWx5CiAgZS53YWl0VW50aWwoc2VsZi5za2lwV2FpdGluZygpKTsKfSk7CgpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ2FjdGl2YXRlJywgKGUpID0+IHsKICBpZiAoREVCVUcpIHsKICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1jb25zb2xlCiAgICBjb25zb2xlLmxvZygnU2VydmljZVdvcmtlciBhY3RpdmF0ZWQnKTsKICB9CgogIGUud2FpdFVudGlsKAogICAgUHJvbWlzZS5yYWNlKFsKICAgICAgLy8gQW4gYXR0ZW1wdCB0byBmaXggZnJlZXppbmcgVUkgb24gaU9TCiAgICAgIHBhdXNlKEFDVElWQVRFX1RJTUVPVVQpLAogICAgICBQcm9taXNlLmFsbChbCiAgICAgICAgY2xlYXJBc3NldENhY2hlKCksCiAgICAgICAgLy8gQmVjb21lIGF2YWlsYWJsZSB0byBhbGwgcGFnZXMKICAgICAgICBzZWxmLmNsaWVudHMuY2xhaW0oKSwKICAgICAgXSksCiAgICBdKSwKICApOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignZmV0Y2gnLCAoZTogRmV0Y2hFdmVudCkgPT4gewogIGNvbnN0IHsgdXJsIH0gPSBlLnJlcXVlc3Q7CiAgY29uc3QgeyBzY29wZSB9ID0gc2VsZi5yZWdpc3RyYXRpb247CiAgaWYgKCF1cmwuc3RhcnRzV2l0aChzY29wZSkpIHsKICAgIHJldHVybiBmYWxzZTsKICB9CgogIGNvbnN0IHsgcGF0aG5hbWUsIHByb3RvY29sIH0gPSBuZXcgVVJMKHVybCk7CiAgY29uc3QgeyBwYXRobmFtZTogc2NvcGVQYXRobmFtZSB9ID0gbmV3IFVSTChzY29wZSk7CgogIGlmIChwYXRobmFtZS5pbmNsdWRlcygnL3Byb2dyZXNzaXZlLycpKSB7CiAgICBlLnJlc3BvbmRXaXRoKHJlc3BvbmRGb3JQcm9ncmVzc2l2ZShlKSk7CiAgICByZXR1cm4gdHJ1ZTsKICB9CgogIGlmIChwYXRobmFtZS5pbmNsdWRlcygnL2Rvd25sb2FkLycpKSB7CiAgICBlLnJlc3BvbmRXaXRoKHJlc3BvbmRGb3JEb3dubG9hZChlKSk7CiAgICByZXR1cm4gdHJ1ZTsKICB9CgogIGlmIChwYXRobmFtZS5pbmNsdWRlcygnL3NoYXJlLycpKSB7CiAgICBlLnJlc3BvbmRXaXRoKHJlc3BvbmRGb3JTaGFyZShlKSk7CiAgfQoKICBpZiAocHJvdG9jb2wgPT09ICdodHRwOicgfHwgcHJvdG9jb2wgPT09ICdodHRwczonKSB7CiAgICBpZiAocGF0aG5hbWUgPT09IHNjb3BlUGF0aG5hbWUgfHwgcGF0aG5hbWUubWF0Y2goUkVfTkVUV09SS19GSVJTVF9BU1NFVFMpKSB7CiAgICAgIGUucmVzcG9uZFdpdGgocmVzcG9uZFdpdGhDYWNoZU5ldHdvcmtGaXJzdChlKSk7CiAgICAgIHJldHVybiB0cnVlOwogICAgfQoKICAgIGlmIChwYXRobmFtZS5tYXRjaChSRV9DQUNIRV9GSVJTVF9BU1NFVFMpKSB7CiAgICAgIGUucmVzcG9uZFdpdGgocmVzcG9uZFdpdGhDYWNoZShlKSk7CiAgICAgIHJldHVybiB0cnVlOwogICAgfQogIH0KCiAgcmV0dXJuIGZhbHNlOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcigncHVzaCcsIGhhbmRsZVB1c2gpOwpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ25vdGlmaWNhdGlvbmNsaWNrJywgaGFuZGxlTm90aWZpY2F0aW9uQ2xpY2spOwpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCAoZXZlbnQpID0+IHsKICBoYW5kbGVOb3RpZmljYXRpb25NZXNzYWdlKGV2ZW50KTsKICBoYW5kbGVTaGFyZU1lc3NhZ2UoZXZlbnQpOwp9KTsK`,``+import.meta.url),{type:`module`}),await navigator.serviceWorker.ready,await navigator.serviceWorker.getRegistration(),navigator.serviceWorker.controller)Rt();else{let e=window.location.hostname===`localhost`||window.location.hostname===`127.0.0.1`;!k&&!P&&!e&&W().showDialog?.({data:{type:`error`,message:`SERVICE_WORKER_DISABLED`,hasErrorKey:!0}})}}catch{}}),window.addEventListener(`focus`,async()=>{await navigator.serviceWorker.ready,Rt()}));var zt=120*1e3,Bt=[],Vt;Pe(e=>{let t=Vt;Vt=e;let n=b(e)?.isMasterTab,r=t&&b(t)?.isMasterTab;n!==r&&(n&&!r?Ht(e):Ut())}),Pe(e=>{b(e)?.isMasterTab&&vt(e)});function Ht(e){Bt.length||(yt(),Bt.push(window.setInterval(Wt,zt)),vt(e))}function Ut(){yt(),Bt.forEach(e=>clearInterval(e)),Bt=[]}function Wt(){let e=q();if(!e.isInited)return;let t=u();Object.values(e.stories.byPeerId).forEach(n=>{Object.values(n.byId).forEach(n=>{n[`@type`]===`story`&&(n.expireDate>t||n.isInProfile||(e=at(e,n.peerId,n.id)))})}),pe(e)}async function Gt(e=!1,t){if(t||=q(),!e&&`byTabId`in t)return;let n=ae(qe);await Me();let r=await Ct(n),i=r||n,{hasPasscode:a,isScreenLocked:o}=i.passcode;if(a&&!o&&(i=nt(i,{isScreenLocked:!0}),Ot()),e&&(i.byTabId=t.byTabId),!r){let e=await wt();e&&(i.sharedState=e)}pe(i)}Dt(),Ae(`initShared`,async(e,t,n)=>{let{force:r}=n||{};await Gt(r,e)}),Ae(`init`,(e,t,n)=>{let{tabId:r=E(),isMasterTab:i}=n||{},a=ae(xe);a.id=r,a.audioPlayer.playbackRate=e.audioPlayer.lastPlaybackRate,a.audioPlayer.isPlaybackRateActive=e.audioPlayer.isLastPlaybackRateActive,a.mediaViewer.playbackRate=e.mediaViewer.lastPlaybackRate,e.lastIsChatInfoShown&&(a.chatInfo={isOpen:!0}),e={...e,byTabId:{...e.byTabId,[r]:a}},i&&(a.isMasterTab=!0),_e&&a.isMasterTab&&St(e.sharedState),Object.keys(e.messages.byChatId).forEach(t=>{let n=e.messages.byChatId[t].threadsById;Object.keys(n).forEach(n=>{let i=Number(n),a=O(e,t,i,`lastViewportIds`);if(!a?.every(n=>et(n)||e.messages.byChatId[t]?.byId[n])){e=st(e,t,i,`lastViewportIds`,void 0);return}e=ct(e,t,i,r),e=ot(e,t,i,`viewportIds`,a,r)})}),Object.keys(e.messages.byChatId).forEach(t=>{let n=e.messages.byChatId[t].threadsById,r=Object.keys(n).reduce((e,t)=>{let r=n[t];return r.localState?.lastViewportIds?(e[t]={...r,localState:{...r.localState,listedIds:r.localState.lastViewportIds}},e):(e[t]=r,e)},{});e={...e,messages:{...e.messages,byChatId:{...e.messages.byChatId,[t]:{...e.messages.byChatId[t],threadsById:r}}}}});let o=ht(e.currentUserId);return e.auth.state!==`authorizationStateReady`&&!e.passcode.hasPasscode&&!e.passcode.isScreenLocked&&Object.values(e.byTabId).forEach(({id:t})=>{t!==r&&(e=it(e,{inactiveReason:`auth`},t))}),A().then(t=>{e=q(),e.isCacheApiSupported=t,pe(e)}),e.peerColors&&fe(e.peerColors.general),setTimeout(()=>{Et()},100),it(e,{messageLists:o?[o]:a.messageLists},r)}),Ae(`requestMasterAndCallAction`,async(e,t,n)=>{let{tabId:r=E()}=n;if(b(e,r).isMasterTab){let{action:e,payload:r}=n;t[e](r);return}e.phoneCall||e.groupCalls.activeGroupCallId?(await Ue(je.Calls),`hangUp`in t&&t.hangUp({tabId:r}),`leaveGroupCall`in t&&t.leaveGroupCall({tabId:r})):Te(),e=q(),e=it(e,{multitabNextAction:n},r),pe(e)}),Ae(`clearMultitabNextAction`,(e,t,n)=>{let{tabId:r=E()}=n||{};return it(e,{multitabNextAction:void 0},r)});var Kt=5e3,qt=10,Jt=35,Yt=!1;function Xt(){if(!k)return;let e,t=Date.now();function n(){e||Yt||(e=window.setInterval(Zt,Kt))}window.addEventListener(`focus`,()=>{let e=Date.now();e-t<100||(t=e,n(),Zt())}),window.addEventListener(`blur`,()=>{clearInterval(e),e=void 0}),document.hasFocus()&&(n(),Zt())}async function Zt(){await Qt()<=Jt&&$t()}function Qt(){return new Promise(e=>{let t=[],n=performance.now();T(()=>{let r=performance.now();if(t.push(r-n),n=r,t.length===qt){let n=t.sort()[Math.floor(t.length/2)];return e(Math.round(1e3/n)),!1}return!0},Xe)})}function $t(){Yt=!0;let e=document.createElement(`div`);e.style.cssText=`position: absolute; top: 0; left: 0; width: 0; height: 100%; overflow: hidden;`;let t=document.createElement(`div`),n=window.screen.height*1.5;t.style.cssText=`width: 0; height: ${n}px; transform: translateX(100%); transition: transform 100ms;`,t.innerHTML=`&nbsp;`,e.appendChild(t),document.body.appendChild(e),requestAnimationFrame(()=>{t.addEventListener(`transitionend`,()=>{e.remove()}),t.style.transform=``})}function en(){let e=new BroadcastChannel(Le);e.addEventListener(`message`,e=>{if(e.data!==`A`){let e=q(),t=b(e);e=it(e,{inactiveReason:`otherClient`},t.id),pe(e)}}),e.postMessage(`A`)}function tn(){let e=me(()=>import(`./shared-components-frs1leTi.js`).then(e=>e.vv),__vite__mapDeps([0,1,2]),import.meta.url);async function t(t){if(_)return(await e).invoke(`mark_title_bar_overlay`,{isOverlay:t})}async function n(t,n=!1){return(await e).invoke(`set_notifications_count`,{amount:t,isMuted:n})}async function r(t){return(await e).invoke(`open_new_window_cmd`,{url:t})}async function i(t){return(await e).invoke(`set_window_title`,{title:t})}window.tauri??={},Object.assign(window.tauri,{markTitleBarOverlay:t,setNotificationsCount:n,openNewWindow:r,relaunch:()=>me(async()=>{let{relaunch:e}=await import(`./dist-js-Bl4i7aBQ.js`);return{relaunch:e}},__vite__mapDeps([3,0,1,2]),import.meta.url).then(({relaunch:e})=>e()),checkUpdate:()=>me(async()=>{let{check:e}=await import(`./dist-js-CGEe8O7S.js`);return{check:e}},__vite__mapDeps([4,0,1,2]),import.meta.url).then(({check:e})=>e()),getCurrentWindow:()=>me(async()=>{let{getCurrentWindow:e}=await import(`./window-D18ly4_O.js`);return{getCurrentWindow:e}},__vite__mapDeps([5,0,1,2,6]),import.meta.url).then(({getCurrentWindow:e})=>e()),setWindowTitle:i})}var nn=!1;function rn(){if(nn)return;nn=!0,document.addEventListener(`contextmenu`,e=>{e.preventDefault()}),me(()=>import(`./event-DuyJiIq3.js`),__vite__mapDeps([6,0,1,2]),import.meta.url).then(({listen:e})=>{e(`download-finished`,e=>{e.payload.success||W().showNotification({message:{key:`NativeDownloadFailed`}})})}),document.addEventListener(`keydown`,e=>{if(e.key===`Backspace`||e.code===`Backspace`){let t=e.target;t?.tagName===`INPUT`||t?.tagName===`TEXTAREA`||t?.isContentEditable||e.preventDefault()}},!0),window.open=(e,t,n)=>(e&&an(e),null);function e(e){let t=e.target?.closest(`a[href]`);t&&(t.target===`_blank`||e.ctrlKey||e.metaKey||e.button===ze.Auxiliary)&&(e.preventDefault(),an(t.getAttribute(`href`)))}document.addEventListener(`click`,e),document.addEventListener(`auxclick`,e)}async function an(e){try{let t=e instanceof URL?e:new URL(e,window.location.href);window.location.origin===t.origin?await window.tauri.openNewWindow(t.toString()):await(await me(()=>import(`./dist-js-CHATNMTs.js`),__vite__mapDeps([7,0,1,2]),import.meta.url)).open(t.toString())}catch(e){console.error(`Failed to open link`,e)}}function on(){if(!_)return;let e=document.getElementById(`the-manifest-placeholder`);e&&e.setAttribute(`href`,`site_apple.webmanifest`)}var sn=`input, a, button`,cn=()=>{let e=N(async e=>{e.target instanceof HTMLElement&&(e.target?.closest(sn)||e.target?.closest(`[data-tauri-drag-region]`)&&(await window.tauri?.getCurrentWindow())?.startDragging())},[]);a(()=>{if(Ie&&_)return document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[e])},ln=/^\d+:[A-Za-z0-9_-]{30,}$/,un=i(ge(e=>({auth:e.auth}))(({auth:e})=>{let{setAuthBotToken:t,clearAuthErrorKey:n}=W(),{state:r,isLoading:i,errorKey:a,errorCode:o}=e,[s,c]=x(``),[l,u]=x(),d=s.trim(),f=ln.test(d),p=He(e=>{a&&n(),u(void 0),c(e.target.value.trim())});function m(e){if(e.preventDefault(),!i){if(!f){u(`Invalid bot token. It should look like 123456789:AAE... — copy it from @BotFather.`);return}localStorage.setItem(At,d),t({botToken:d})}}let h=r===`authorizationStateWaitBotToken`,g=o===`BOT_TOKEN_INVALID`||o===`ACCESS_TOKEN_INVALID`?`Invalid bot token. It may have been revoked — copy the current token from @BotFather.`:o?`Login failed (${o}). Try again, or check the token in @BotFather.`:`Invalid bot token. Check it in @BotFather and try again.`;return K(`div`,{id:`auth-bot-token-form`,className:`custom-scroll`,children:H(`div`,{className:`auth-form`,children:[K(`div`,{id:`logo`}),K(`h1`,{children:`Bot Login`}),K(`p`,{className:`note`,children:`Sign in with your bot token from @BotFather. No phone number needed. All Clashgram features work the same after login.`}),H(`form`,{className:`form`,action:``,onSubmit:m,children:[K(Ze,{id:`sign-in-bot-token`,label:`Bot token`,placeholder:`123456789:AAE...`,value:s,error:l||(a?g:void 0),inputMode:`text`,autoComplete:`off`,onChange:p}),K(`p`,{className:`note`,children:`Get it from @BotFather in Telegram: /mybots → your bot → API Token. Keep it secret — anyone with it can control your bot.`}),f&&(h?K(U,{className:`auth-button`,type:`submit`,ripple:!0,isLoading:i,children:`Log in as bot`}):K(Je,{}))]})]})})})),dn=i(ge(e=>({authState:e.auth.state}))(({authState:e})=>K(l,{activeKey:+(e===`authorizationStateReady`),name:`fade`,className:`Auth`,"data-tauri-drag-region":Ie&&_?!0:void 0,children:K(un,{})}))),J=Uint8Array,Y=Uint16Array,fn=Int32Array,pn=new J([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mn=new J([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hn=new J([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gn=function(e,t){for(var n=new Y(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new fn(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},_n=gn(pn,2),vn=_n.b,yn=_n.r;vn[28]=258,yn[258]=28;var bn=gn(mn,0);bn.b;for(var xn=bn.r,Sn=new Y(32768),X=0;X<32768;++X){var Cn=(X&43690)>>1|(X&21845)<<1;Cn=(Cn&52428)>>2|(Cn&13107)<<2,Cn=(Cn&61680)>>4|(Cn&3855)<<4,Sn[X]=((Cn&65280)>>8|(Cn&255)<<8)>>1}for(var wn=(function(e,t,n){for(var r=e.length,i=0,a=new Y(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new Y(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new Y(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Sn[d]>>c]=l}else for(s=new Y(r),i=0;i<r;++i)e[i]&&(s[i]=Sn[o[e[i]-1]++]>>15-e[i]);return s}),Tn=new J(288),X=0;X<144;++X)Tn[X]=8;for(var X=144;X<256;++X)Tn[X]=9;for(var X=256;X<280;++X)Tn[X]=7;for(var X=280;X<288;++X)Tn[X]=8;for(var En=new J(32),X=0;X<32;++X)En[X]=5;var Dn=wn(Tn,9,0),On=wn(En,5,0),kn=function(e){return(e+7)/8|0},An=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new J(e.subarray(t,n))},jn=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Mn=function(e,t,n){var r=Error(t||jn[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Mn),!n)throw r;return r},Nn=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},Pn=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},Fn=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:Hn,l:0};if(i==1){var o=new J(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new Y(f+1),m=In(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new J(p),l:m}},In=function(e,t,n){return e.s==-1?Math.max(In(e.l,t,n+1),In(e.r,t,n+1)):t[e.s]=n},Ln=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new Y(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},Rn=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},zn=function(e,t,n){var r=n.length,i=kn(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},Bn=function(e,t,n,r,i,a,o,s,c,l,u){Nn(t,u++,n),++i[256];for(var d=Fn(i,15),f=d.t,p=d.l,m=Fn(a,15),h=m.t,g=m.l,_=Ln(f),v=_.c,y=_.n,b=Ln(h),x=b.c,S=b.n,C=new Y(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=Fn(C,7),E=T.t,D=T.l,O=19;O>4&&!E[hn[O-1]];--O);var ee=l+5<<3,k=Rn(i,Tn)+Rn(a,En)+o,A=Rn(i,f)+Rn(a,h)+o+14+3*O+Rn(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&ee<=k&&ee<=A)return zn(t,u,e.subarray(c,c+l));var j,M,N,P;if(Nn(t,u,1+(A<k)),u+=2,A<k){j=wn(f,p,0),M=f,N=wn(h,g,0),P=h;var te=wn(E,D,0);Nn(t,u,y-257),Nn(t,u+5,S-1),Nn(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)Nn(t,u+3*w,E[hn[w]]);u+=3*O;for(var F=[v,x],I=0;I<2;++I)for(var L=F[I],w=0;w<L.length;++w){var R=L[w]&31;Nn(t,u,te[R]),u+=E[R],R>15&&(Nn(t,u,L[w]>>5&127),u+=L[w]>>12)}}else j=Dn,M=Tn,N=On,P=En;for(var w=0;w<s;++w){var z=r[w];if(z>255){var R=z>>18&31;Pn(t,u,j[R+257]),u+=M[R+257],R>7&&(Nn(t,u,z>>23&31),u+=pn[R]);var ne=z&31;Pn(t,u,N[ne]),u+=P[ne],ne>3&&(Pn(t,u,z>>5&8191),u+=mn[ne])}else Pn(t,u,j[z]),u+=M[z]}return Pn(t,u,j[256]),u+M[256]},Vn=new fn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Hn=new J(0),Un=function(e,t,n,r,i,a){var o=a.z||e.length,s=new J(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=Vn[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new Y(32768),g=a.h||new Y(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new fn(25e3),x=new Y(288),S=new Y(32),C=0,w=0,T=a.i||0,E=0,D=a.w||0,O=0;T+2<o;++T){var ee=y(T),k=T&32767,A=g[ee];if(h[k]=A,g[ee]=k,D<=T){var j=o-T;if((C>7e3||E>24576)&&(j>423||!l)){u=Bn(e,c,0,b,x,S,w,E,O,T-O,u),E=C=w=0,O=T;for(var M=0;M<286;++M)x[M]=0;for(var M=0;M<30;++M)S[M]=0}var N=2,P=0,te=p,F=k-A&32767;if(j>2&&ee==y(T-F))for(var I=Math.min(f,j)-1,L=Math.min(32767,T),R=Math.min(258,j);F<=L&&--te&&k!=A;){if(e[T+N]==e[T+N-F]){for(var z=0;z<R&&e[T+z]==e[T+z-F];++z);if(z>N){if(N=z,P=F,z>I)break;for(var ne=Math.min(F,z-2),re=0,M=0;M<ne;++M){var B=T-F+M&32767,ie=B-h[B]&32767;ie>re&&(re=ie,A=B)}}}k=A,A=h[k],F+=k-A&32767}if(P){b[E++]=268435456|yn[N]<<18|xn[P];var V=yn[N]&31,ae=xn[P]&31;w+=pn[V]+mn[ae],++x[257+V],++S[ae],D=T+N,++C}else b[E++]=e[T],++x[e[T]]}}for(T=Math.max(T,D);T<o;++T)b[E++]=e[T],++x[e[T]];u=Bn(e,c,l,b,x,S,w,E,O,T-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=T,a.w=D)}else{for(var T=a.w||0;T<o+l;T+=65535){var oe=T+65535;oe>=o&&(c[u/8|0]=l,oe=o),u=zn(c,u+1,e.subarray(T,oe))}a.i=o}return An(s,0,r+kn(u)+i)},Wn=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),Gn=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Wn[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Kn=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new J(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Un(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},qn=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Z=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function Jn(e,t){return Kn(e,t||{},0,0)}var Yn=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=qn(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new J(0),s],Yn(a,o,n,r))}},Xn=typeof TextEncoder<`u`&&new TextEncoder,Zn=typeof TextDecoder<`u`&&new TextDecoder;try{Zn.decode(Hn,{stream:!0})}catch{}function Qn(e,t){if(t){for(var n=new J(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Xn)return Xn.encode(e);for(var i=e.length,a=new J(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new J(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return An(a,0,o)}var $n=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&Mn(9),t+=r+4}return t},er=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=$n(l);Z(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Mn(10),Z(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(Z(e,t,n.crc),Z(e,t+4,a<0?-a-2:a),Z(e,t+8,n.size)),Z(e,t+12,c),Z(e,t+14,d),t+=16,o!=null&&(Z(e,t,u),Z(e,t+6,n.attrs),Z(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;Z(e,t,+m),Z(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},tr=function(e,t,n,r,i){Z(e,t,101010256),Z(e,t+8,n),Z(e,t+10,n),Z(e,t+12,r),Z(e,t+16,i)};function nr(e,t){t||={};var n={},r=[];Yn(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=Qn(o),f=d.length,p=l.comment,m=p&&Qn(p),h=m&&m.length,g=$n(l.extra);f>65535&&Mn(11);var _=u?Jn(c,l):c,v=_.length,y=Gn();y.p(c),r.push(qn(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+v,a+=76+2*(f+g)+(h||0)+v}for(var b=new J(a+22),x=i,S=a-i,C=0;C<r.length;++C){var d=r[C];er(b,d.o,d,d.f,d.u,d.c.length);var w=30+d.f.length+$n(d.extra);b.set(d.c,d.o+w),er(b,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+w+(d.m?d.m.length:0)}return tr(b,i,r.length,S,x),b}var Q={modal:`y0fjrMGR`,container:`cjCItgv9`,description:`OzfjLh6L`,optionsSection:`iUe4mLjo`,sectionHeader:`v2duXS6q`,rangeSelector:`l18waSTN`,rangeButton:`enZbcoe6`,rangeButtonActive:`cGd2-4bp`,dateContainer:`_8LtzfcIh`,slideDown:`sjK1ffUy`,dateField:`gu1CveG5`,dateLabel:`jAAsrs6m`,dateInput:`ajyqkmsb`,checkboxes:`iYIPwgJZ`,progressContainer:`-jNGq5bf`,progressLabel:`ZFWxA4QW`,progressBar:`MjzfMlJh`,progressFill:`nbFZlZ0c`,statusLog:`e2eIKms2`,errorBanner:`_1wu8hgoX`};function rr(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}var ir=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="plane-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="6" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  <rect width="120" height="120" rx="32" fill="url(#bg-grad)" stroke="url(#accent-grad)" stroke-width="1.5"/>
  <circle cx="60" cy="60" r="38" fill="#172554" opacity="0.3" filter="url(#glow)"/>
  <g transform="translate(18, 16)">
    <path d="M72.26 21.05L21.72 40.54C18.28 41.87 18.3 43.78 21.09 44.64L34.05 48.68L64.04 29.77C65.46 28.91 66.75 29.37 65.68 30.32L41.38 52.26L40.44 65.5C41.74 65.5 42.31 64.9 43.04 64.2L49.28 58.13L62.24 67.7C64.63 69.02 66.35 68.34 66.95 65.48L75.44 25.43C76.31 21.87 74.06 20.25 72.26 21.05Z" fill="url(#plane-grad)"/>
    <path d="M40.44 65.5L42.2 59.8L34.05 48.68L40.44 65.5Z" fill="#1d4ed8" opacity="0.6"/>
  </g>
</svg>`,ar=`:root {
  --bg-color: #0e1621;
  --bg-sidebar: #17212b;
  --bg-header: #242f3d;
  --bg-message-received: #182533;
  --bg-message-sent: #2b5278;
  --border-color: #101921;
  --text-primary: #f5f5f5;
  --text-secondary: #7f91a4;
  --text-sent: #fff;
  --accent-color: #5288c1;
  --accent-hover: #6299d1;
  --danger-color: #e53935;
  --transition-speed: 0.2s;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-primary);
  line-height: 1.5;
  height: 100vh;
  overflow: hidden;
}

.app-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  border-left: 1px solid var(--border-color);
  border-right: 1px solid var(--border-color);
}

.app-header {
  background-color: var(--bg-header);
  padding: 16px 24px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-shrink: 0;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 16px;
}

.app-logo {
  width: 48px;
  height: 48px;
  filter: drop-shadow(0 2px 8px rgba(6, 182, 212, 0.4));
}

.chat-info h1 {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.chat-info .subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.search-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.search-input-wrapper {
  position: relative;
  flex-grow: 1;
  min-width: 200px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: var(--text-secondary);
}

#search-input {
  width: 100%;
  padding: 10px 16px 10px 42px;
  background-color: var(--bg-sidebar);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: border-color var(--transition-speed);
}

#search-input:focus {
  border-color: var(--accent-color);
}

.filter-tabs {
  display: flex;
  gap: 8px;
  background-color: var(--bg-sidebar);
  padding: 4px;
  border-radius: 20px;
}

.filter-tab {
  background: none;
  border: none;
  color: var(--text-secondary);
  padding: 6px 16px;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-speed);
}

.filter-tab:hover {
  color: var(--text-primary);
}

.filter-tab.active {
  background-color: var(--accent-color);
  color: var(--text-sent);
}

.chat-viewport {
  flex-grow: 1;
  overflow-y: auto;
  padding: 24px;
  background-image: radial-gradient(circle at 50% 50%, #1c2738 0%, var(--bg-color) 100%);
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.message-row {
  display: flex;
  width: 100%;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.message-row.sent {
  justify-content: flex-end;
}

.message-row.received {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 72%;
  padding: 10px 14px;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 1px 2px rgba(0,0,0,0.15);
}

.message-row.sent .message-bubble {
  background-color: var(--bg-message-sent);
  color: var(--text-sent);
  border-bottom-right-radius: 4px;
}

.message-row.received .message-bubble {
  background-color: var(--bg-message-received);
  color: var(--text-primary);
  border-bottom-left-radius: 4px;
}

.sender-name {
  font-size: 13px;
  color: var(--accent-color);
  font-weight: 600;
  margin-bottom: 4px;
}

.message-row.sent .sender-name {
  color: #a4c7ec;
}

.message-text {
  font-size: 14.5px;
  line-height: 1.45;
  white-space: pre-wrap;
  word-break: break-word;
}

.message-meta {
  font-size: 11px;
  color: var(--text-secondary);
  text-align: right;
  margin-top: 6px;
}

.message-row.sent .message-meta {
  color: rgba(255, 255, 255, 0.65);
}

.media-container {
  margin-top: 8px;
  border-radius: 8px;
  overflow: hidden;
}

img, video {
  max-width: 100%;
  border-radius: 8px;
  max-height: 320px;
  object-fit: cover;
  transition: transform var(--transition-speed);
}

img:hover {
  transform: scale(1.02);
}

audio {
  width: 100%;
  margin-top: 6px;
}

.file-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(0, 0, 0, 0.25);
  padding: 12px;
  border-radius: 10px;
  margin-top: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid rgba(255,255,255,0.05);
  transition: background var(--transition-speed);
}

.file-card:hover {
  background: rgba(0, 0, 0, 0.35);
}

.file-icon {
  font-size: 28px;
  background-color: var(--accent-color);
  padding: 8px;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}

.file-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.file-name {
  font-size: 13.5px;
  font-weight: 500;
  word-break: break-all;
}

.file-size {
  font-size: 11.5px;
  color: var(--text-secondary);
}

.message-row.sent .file-size {
  color: rgba(255, 255, 255, 0.7);
}

.chat-viewport::-webkit-scrollbar {
  width: 8px;
}

.chat-viewport::-webkit-scrollbar-track {
  background: transparent;
}

.chat-viewport::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 4px;
}

.chat-viewport::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.no-messages {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: var(--text-secondary);
  font-size: 16px;
  text-align: center;
}
`,or=`document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const messageRows = document.querySelectorAll('.message-row');
  const messagesList = document.getElementById('messages-list');

  let activeFilter = 'all';
  let searchQuery = '';

  const noResultsEl = document.createElement('div');
  noResultsEl.className = 'no-messages';
  noResultsEl.textContent = 'No messages match your criteria.';
  noResultsEl.style.display = 'none';
  messagesList.appendChild(noResultsEl);

  function applyFilters() {
    let visibleCount = 0;

    messageRows.forEach(row => {
      const textContent = (row.querySelector('.message-text')?.textContent || '').toLowerCase();
      const senderName = (row.querySelector('.sender-name')?.textContent || '').toLowerCase();
      const hasMedia = row.querySelector('.media-container, .file-card') !== null;

      const matchesSearch = textContent.includes(searchQuery) || senderName.includes(searchQuery);

      let matchesType = true;
      if (activeFilter === 'text') {
        matchesType = !hasMedia && textContent.trim().length > 0;
      } else if (activeFilter === 'media') {
        matchesType = hasMedia;
      }

      if (matchesSearch && matchesType) {
        row.style.display = 'flex';
        visibleCount++;
      } else {
        row.style.display = 'none';
      }
    });

    if (visibleCount === 0) {
      noResultsEl.style.display = 'flex';
    } else {
      noResultsEl.style.display = 'none';
    }
  }

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilters();
  });

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.getAttribute('data-filter');
      applyFilters();
    });
  });
});
`,sr=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Clashgram Chat Export: CHAT_TITLE</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <div class="app-layout">
    <header class="app-header">
      <div class="logo-container">
        <img class="app-logo" src="assets/logo.svg" alt="Clashgram Logo">
        <div class="chat-info">
          <h1>CHAT_TITLE</h1>
          <p class="subtitle">Chat Export • MSG_COUNT Messages</p>
        </div>
      </div>
      <div class="search-bar">
        <div class="search-input-wrapper">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" id="search-input" placeholder="Search messages...">
        </div>
        <div class="filter-tabs">
          <button class="filter-tab active" data-filter="all">{lang('ClashgramExportRangeAll')}</button>
          <button class="filter-tab" data-filter="text">Text</button>
          <button class="filter-tab" data-filter="media">Media</button>
        </div>
      </div>
    </header>
    
    <main class="chat-viewport">
      <div class="messages-list" id="messages-list">
        <!-- MESSAGES_HTML -->
      </div>
    </main>
  </div>
  <script src="js/app.js" defer><\/script>
</body>
</html>
`;function cr(e,t,n){let r=t.senderId,i=e.currentUserId?e.users.byId[e.currentUserId]:void 0;if(t.isOutgoing){if(i){let e=[i.firstName,i.lastName].filter(Boolean).join(` `);return e?`You (${e})`:`You`}return`You`}if(!r)return n.title||`Unknown Chat`;let a=e.users.byId[r];if(a)return[a.firstName,a.lastName].filter(Boolean).join(` `)||(a.username?`@${a.username}`:`User ${r}`);let o=e.chats.byId[r];return o?o.title||`Chat ${r}`:`User ${r}`}function lr(e){if(e===void 0||e===0)return`0 Bytes`;let t=1024,n=[`Bytes`,`KB`,`MB`,`GB`],r=Math.floor(Math.log(e)/Math.log(t));return parseFloat((e/t**r).toFixed(2))+` `+n[r]}function ur({isOpen:e,chatId:n,chat:r}){let{closeClashgramExportModal:i}=W(),o=Fe(),[s,l]=x(`html`),[u,d]=x(!0),[f,p]=x(!0),[m,h]=x(!0),[_,v]=x(!0),[y,b]=x(!0),[S,C]=x(!0),[w,T]=x(`all`),[E,D]=x(``),[O,ee]=x(``),[k,A]=x(``),[j,M]=x(!1),[N,P]=x(``),[te,F]=x(0),[I,L]=x(``),R=t(!1);if(a(()=>{e&&(M(!1),P(``),F(0),L(``),R.current=!1,T(`all`),D(``),ee(``),A(``))},[e]),!e||!r)return null;let z=e=>{L(t=>t+`[${new Date().toLocaleTimeString()}] ${e}\n`)};return K(Ve,{isOpen:e,onClose:i,className:B(Q.modal,`narrow`),title:o(`ClashgramExportTitle`),children:H(`div`,{className:Q.container,children:[K(`p`,{className:Q.description,children:o(`ClashgramExportDesc`)}),!j&&te!==100&&H(be,{children:[k&&H(`div`,{className:Q.errorBanner,children:[`⚠️ `,k]}),H(`div`,{className:Q.optionsSection,children:[K(`h4`,{className:Q.sectionHeader,children:o(`ClashgramExportRange`)}),H(`div`,{className:Q.rangeSelector,children:[K(`button`,{type:`button`,className:B(Q.rangeButton,w===`50`&&Q.rangeButtonActive),onClick:()=>{T(`50`),A(``)},children:o(`ClashgramExportRange50`)}),K(`button`,{type:`button`,className:B(Q.rangeButton,w===`100`&&Q.rangeButtonActive),onClick:()=>{T(`100`),A(``)},children:o(`ClashgramExportRange100`)}),K(`button`,{type:`button`,className:B(Q.rangeButton,w===`all`&&Q.rangeButtonActive),onClick:()=>{T(`all`),A(``)},children:`All`}),K(`button`,{type:`button`,className:B(Q.rangeButton,w===`date`&&Q.rangeButtonActive),onClick:()=>{T(`date`),A(``)},children:o(`ClashgramExportRangeDate`)})]})]}),w===`date`&&H(`div`,{className:Q.dateContainer,children:[H(`div`,{className:Q.dateField,children:[K(`label`,{className:Q.dateLabel,children:o(`ClashgramExportStartDate`)}),K(`input`,{type:`date`,className:Q.dateInput,value:E,onChange:e=>{D(e.target.value),A(``)}})]}),H(`div`,{className:Q.dateField,children:[K(`label`,{className:Q.dateLabel,children:o(`ClashgramExportEndDate`)}),K(`input`,{type:`date`,className:Q.dateInput,value:O,onChange:e=>{ee(e.target.value),A(``)}})]})]}),H(`div`,{className:Q.optionsSection,children:[K(`h4`,{className:Q.sectionHeader,children:o(`ClashgramExportFormat`)}),K(ie,{name:`export-format`,options:[{label:o(`ClashgramExportFormatHtml`),value:`html`},{label:o(`ClashgramExportFormatJson`),value:`json`}],selected:s,onChange:e=>l(e)})]}),H(`div`,{className:Q.optionsSection,children:[K(`h4`,{className:Q.sectionHeader,children:o(`ClashgramExportMedia`)}),H(`div`,{className:Q.checkboxes,children:[K(V,{label:o(`ClashgramExportMediaPhotos`),checked:u,onCheck:d}),K(V,{label:o(`ClashgramExportMediaVideos`),checked:f,onCheck:p}),K(V,{label:o(`ClashgramExportMediaAudios`),checked:m,onCheck:h}),K(V,{label:o(`ClashgramExportMediaVoices`),checked:_,onCheck:v}),K(V,{label:o(`ClashgramExportMediaStickers`),checked:y,onCheck:b}),K(V,{label:o(`ClashgramExportMediaDocs`),checked:S,onCheck:C})]})]})]}),(j||te>0)&&H(`div`,{className:Q.progressContainer,children:[K(`span`,{className:Q.progressLabel,children:N}),K(`div`,{className:Q.progressBar,children:K(`div`,{className:Q.progressFill,style:`width: ${te}%`})}),K(`pre`,{className:Q.statusLog,children:I})]}),K(`div`,{className:`dialog-buttons mt-4`,children:j?K(U,{type:`button`,color:`danger`,onClick:()=>{R.current=!0,P(o(`ClashgramExportProgressAborted`)),M(!1),z(`Export aborted by user.`)},children:o(`ClashgramExportButtonCancel`)}):H(be,{children:[K(U,{type:`button`,color:`translucent`,onClick:()=>i(),children:o(`ClashgramExportButtonClose`)}),K(U,{type:`button`,color:`primary`,onClick:async()=>{if(A(``),w===`date`){if(!E||!O){A(o(`ClashgramExportErrBothDates`));return}if(new Date(E)>new Date(O)){A(o(`ClashgramExportErrDateRange`));return}}M(!0),R.current=!1,F(5),P(o(`ClashgramExportProgressFetch`)),z(`Starting export for chat: ${r.title}`);try{let e=0,t=[],n=new Set,i=E?Math.floor(new Date(E).getTime()/1e3):0,a=O?Math.floor(new Date(O).getTime()/1e3)+86399:1/0;for(z(o(`ClashgramExportProgressHistory`));!R.current;){let s=await c(`fetchMessages`,{chat:r,threadId:-1,offsetId:e,limit:100});if(!s||!s.messages||s.messages.length===0)break;let l=0,u=!1;for(let e of s.messages)if(!n.has(e.id)){if(n.add(e.id),w===`date`){if(e.date<i){u=!0;continue}if(e.date>a)continue}t.push(e),l++}if(u){z(`Reached specified start date limit.`);break}if(l===0)break;if(w===`50`&&t.length>=50){t=t.slice(0,50);break}if(w===`100`&&t.length>=100){t=t.slice(0,100);break}P(`${o(`ClashgramExportProgressHistory`)} ${t.length}...`),e=s.messages[s.messages.length-1].id,await new Promise(e=>setTimeout(e,50))}if(R.current){z(`Export cancelled by user.`),M(!1);return}z(`Fetched ${t.length} total messages.`),F(30),P(o(`ClashgramExportProgressMedia`));let l={},d={},p=q(),h=0,v=t.filter(e=>{let t=Ee(p,e);return t?!!(t.mediaType===`photo`&&u||t.mediaType===`video`&&(t.isRound&&_||!t.isRound&&!t.isGif&&f||t.isGif&&f)||t.mediaType===`audio`&&m||t.mediaType===`voice`&&_||t.mediaType===`sticker`&&y||t.mediaType===`document`&&S):!1});z(`Found ${v.length} messages containing media to download.`);let b=0;if(await(async e=>{let t=[];for(let n of e){if(R.current)break;let e=n().then(()=>{t.splice(t.indexOf(e),1)});t.push(e),t.length>=5&&await Promise.race(t)}await Promise.all(t)})(v.map(e=>async()=>{if(R.current)return;let t=Ee(p,e),n=re(t,`download`);if(n){z(`Downloading media for message ID ${e.id}...`);try{let r=await c(`downloadMedia`,{url:n,mediaFormat:Ge.BlobUrl});if(r&&r.dataBlob){let n=await(r.dataBlob instanceof Blob?r.dataBlob:new Blob([r.dataBlob])).arrayBuffer(),i=g(t)||`media-${e.id}`,a=`${e.id}_${i}`;d[`media/${a}`]=new Uint8Array(n),l[e.id]=a,h++}}catch(t){z(`Error downloading media for msg ID ${e.id}: ${t}`)}}let r=++b;P(o(`ClashgramExportProgressMediaProgress`,{completed:r,total:v.length})),F(Math.floor(30+r/v.length*50))})),R.current){z(`Export cancelled by user.`),M(!1);return}if(F(80),P(o(`ClashgramExportProgressStructuring`)),z(`Downloaded ${h} media files.`),s===`json`){let e=t.map(e=>{let t={id:e.id,date:e.date,senderId:e.senderId,isOutgoing:e.isOutgoing,text:e.content.text?.text||``};return l[e.id]&&(t.media=`media/${l[e.id]}`),t}),n=JSON.stringify(e,null,2);d[`messages.json`]=new TextEncoder().encode(n)}else{d[`assets/logo.svg`]=new TextEncoder().encode(ir),d[`css/style.css`]=new TextEncoder().encode(ar),d[`js/app.js`]=new TextEncoder().encode(or);let e=``;for(let n=t.length-1;n>=0;n--){let i=t[n],a=i.isOutgoing?`sent`:`received`,o=cr(p,i,r),s=new Date(i.date*1e3).toLocaleString(),c=``;if(l[i.id]){let e=`media/${l[i.id]}`,t=Ee(p,i);t&&(t.mediaType===`photo`?c=`<div class="media-container"><img src="${e}" /></div>`:t.mediaType===`video`?c=`<div class="media-container"><video src="${e}" controls></video></div>`:t.mediaType===`audio`||t.mediaType===`voice`?c=`<div class="media-container"><audio src="${e}" controls></audio></div>`:t.mediaType===`sticker`?c=`<div class="media-container"><img src="${e}" style="max-width:120px;" /></div>`:t.mediaType===`document`&&(c=`
                  <a href="${e}" download class="file-card">
                    <span class="file-icon">📁</span>
                    <div class="file-info">
                      <span class="file-name">${rr(t.fileName||`Document`)}</span>
                      <span class="file-size">${lr(t.size)}</span>
                    </div>
                  </a>
                `))}let u=rr(i.content.text?.text||``);e+=`
      <div class="message-row ${a}">
        <div class="message-bubble">
          <div class="sender-name">${rr(o)}</div>
          ${u?`<div class="message-text">${u}</div>`:``}
          ${c}
          <div class="message-meta">${s}</div>
        </div>
      </div>`}let n=sr.replace(/CHAT_TITLE/g,()=>rr(r.title)).replace(/MSG_COUNT/g,()=>String(t.length)).replace(/<!-- MESSAGES_HTML -->/,()=>e);d[`index.html`]=new TextEncoder().encode(n)}F(90),P(o(`ClashgramExportProgressCompressing`)),z(o(`ClashgramExportProgressCompressing`));let x=nr(d);F(98),P(o(`ClashgramExportProgressTriggering`)),z(o(`ClashgramExportProgressTriggering`));let C=new Blob([x],{type:`application/zip`}),T=URL.createObjectURL(C),D=document.createElement(`a`);D.href=T,D.download=`Clashgram_Export_${r.title.replace(/\s+/g,`_`)}_${Date.now()}.zip`,document.body.appendChild(D),D.click(),document.body.removeChild(D),URL.revokeObjectURL(T),F(100),P(o(`ClashgramExportProgressSuccess`)),z(o(`ClashgramExportProgressSuccess`))}catch(e){z(`Error during export: ${e}`),P(o(`ClashgramExportProgressFailed`))}finally{M(!1)}},children:o(`ClashgramExportButtonStart`)})]})})]})})}var dr=i(ge(e=>{let t=b(e).clashgramExportModal,n=t?.chatId,r=n?$e(e,n):void 0;return{isOpen:!!t?.isOpen,chatId:n,chat:r}})(ur)),$={modal:`g2DkJQyl`,buttonGroup:`CNlmA-C4`,container:`_3dwlC7Nq`,lockHeader:`qUviwp9m`,iconContainer:`Kpe40h71`,error:`RrBoFhol`,lockIcon:`rpURFURj`,iconRing:`_0EIhc3B4`,shake:`p0U-UNgw`,pulseRing:`EYIbAJwB`,title:`no2IjBcS`,description:`k0hhiTGY`,inputWrapper:`lDAgtCOf`,passcodeInput:`TryXvANJ`,dotsContainer:`_21EWB8Rr`,dotFilled:`dot0v2sy`,dot:`_05ryphhf`,dotActive:`CjexhuzX`,pulseCursor:`Ahl2Qbe2`,errorText:`M97Rrxz-`,fadeIn:`oORQ3Gdc`,forgotBtn:`_2BscDaxM`,warningIcon:`qoYyE0x3`};async function fr(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}function pr({isOpen:e,type:n,targetId:r,pendingAction:i}){let{closeClashgramPasscodeModal:o,openChat:s,setActiveChatFolder:c,signOut:l}=W(),u=Fe(),[d,f]=x(``),[p,m]=x(!1),[h,g]=x(!1),[_,v]=x(!1),[y,b]=x(!1),[S,C]=x(!1),w=t();if(a(()=>{e&&(f(``),m(!1),g(!1),v(!1),b(!1),C(!1),w.current?.focus(),setTimeout(()=>{w.current?.focus()},100))},[e]),!e)return null;let T=()=>{if(n===`chat`&&r?Mt().add(String(r)):n===`folder`&&r!==void 0&&jt().add(String(r)),o(),i){if(i.type===`openChat`)s(i.payload);else if(i.type===`setActiveChatFolder`)c(i.payload);else if(i.type===`clashgramUnlockChat`){let e=[];try{let t=JSON.parse(localStorage.getItem(`clashgramLockedChatIds`)||`[]`);Array.isArray(t)&&(e=t)}catch{}let t=e.filter(e=>e!==String(r));localStorage.setItem(`clashgramLockedChatIds`,JSON.stringify(t)),Mt().delete(String(r)),W().setSharedSettingOption({})}else if(i.type===`clashgramUnlockFolder`){let e=[];try{let t=JSON.parse(localStorage.getItem(`clashgramLockedFolderIds`)||`[]`);Array.isArray(t)&&(e=t)}catch{}let t=e.filter(e=>e!==Number(r));localStorage.setItem(`clashgramLockedFolderIds`,JSON.stringify(t)),jt().delete(String(r)),W().setSharedSettingOption({})}}},E=async e=>{if(e&&e.preventDefault(),y)return;if(S){if(d.length<4){m(!0),g(!0),f(``),setTimeout(()=>{g(!1)},500);return}let e=await fr(d);localStorage.setItem(`clashgramPasscodeHash`,e),T();return}let t=_?localStorage.getItem(`clashgramRecoveryPasscodeHash`)||``:localStorage.getItem(`clashgramPasscodeHash`)||``;if(await fr(d)===t){if(_){C(!0),f(``),m(!1),setTimeout(()=>{w.current?.focus()},100);return}T()}else m(!0),g(!0),f(``),setTimeout(()=>{g(!1)},500)},D=()=>{o(),(n===`chat`?Mt().has(String(r)):jt().has(String(r)))||(n===`chat`?s({id:void 0}):n===`folder`&&c({activeChatFolder:0}))};return K(Ve,{isOpen:e,onClose:D,className:B($.modal,`narrow`),noBackdropClose:!0,children:K(`form`,{onSubmit:E,className:$.container,onClick:e=>{e.target.tagName!==`BUTTON`&&w.current?.focus()},onTouchStart:e=>{e.target.tagName!==`BUTTON`&&w.current?.focus()},children:y?H(`div`,{className:$.lockHeader,children:[H(`div`,{className:B($.iconContainer,$.warningIcon),children:[K(`div`,{className:$.iconRing}),H(`svg`,{className:$.lockIcon,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[K(`path`,{d:`M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z`}),K(`line`,{x1:`12`,y1:`9`,x2:`12`,y2:`13`}),K(`line`,{x1:`12`,y1:`17`,x2:`12.01`,y2:`17`})]})]}),K(`h2`,{className:$.title,children:u(`ClashgramPasscodeResetLogoutTitle`)}),K(`p`,{className:$.description,children:u(`ClashgramPasscodeResetLogoutDesc`)}),H(`div`,{className:$.buttonGroup,children:[K(U,{type:`button`,color:`translucent`,onClick:()=>{b(!1),f(``),m(!1),setTimeout(()=>{w.current?.focus()},100)},children:`Back`}),K(U,{type:`button`,color:`danger`,onClick:()=>{localStorage.removeItem(`clashgramPasscodeHash`),localStorage.removeItem(`clashgramRecoveryPasscodeHash`),localStorage.removeItem(`clashgramLockedChatIds`),localStorage.removeItem(`clashgramLockedFolderIds`),Mt().clear(),jt().clear(),o(),l({forceInitApi:!0})},children:`Logout & Reset`})]})]}):H(be,{children:[H(`div`,{className:$.lockHeader,children:[H(`div`,{className:B($.iconContainer,h&&$.shake,p&&$.error),children:[K(`div`,{className:$.iconRing}),H(`svg`,{className:$.lockIcon,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[K(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),K(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]})]}),K(`h2`,{className:$.title,children:u(S?`ClashgramPasscodeResetPrimary`:_?`ClashgramPasscodeBypassLock`:n===`folder`?`ClashgramPasscodeUnlockFolder`:`ClashgramPasscodeUnlockChat`)}),K(`p`,{className:$.description,children:u(S?`ClashgramPasscodeRecoveryVerifiedSuccess`:_?`ClashgramPasscodeRecoveryBypassDesc`:n===`folder`?`ClashgramPasscodeFolderProtectedDesc`:`ClashgramPasscodeChatProtectedDesc`)})]}),H(`div`,{className:$.inputWrapper,children:[K(`input`,{ref:w,type:`text`,className:$.passcodeInput,style:{WebkitTextSecurity:`disc`,textSecurity:`disc`},autoComplete:`off`,autoCorrect:`off`,autoCapitalize:`off`,spellCheck:!1,value:d,onChange:e=>{m(!1),f(e.target.value)},maxLength:20,autoFocus:!0}),K(`div`,{className:B($.dotsContainer,h&&$.shake,p&&$.error),children:Array.from({length:Math.max(6,d.length)}).map((e,t)=>{let n=t<d.length,r=t===d.length;return K(`div`,{className:B($.dot,n&&$.dotFilled,r&&$.dotActive)},t)})})]}),p&&K(`p`,{className:$.errorText,children:u(S?`ClashgramPasscodeErrMinLength`:_?`ClashgramPasscodeErrIncorrectRecovery`:`ClashgramPasscodeErrIncorrectPrimary`)}),!S&&K(`button`,{type:`button`,className:$.forgotBtn,onClick:()=>{let e=!!localStorage.getItem(`clashgramRecoveryPasscodeHash`);!_&&e?(v(!0),f(``),m(!1),setTimeout(()=>{w.current?.focus()},100)):(b(!0),f(``),m(!1))},children:u(_?`ClashgramPasscodeForgotRecovery`:`ClashgramPasscodeForgot`)}),H(`div`,{className:$.buttonGroup,children:[K(U,{type:`button`,color:`translucent`,onClick:D,children:u(`ClashgramPasscodeButtonCancel`)}),K(U,{type:`submit`,color:`primary`,disabled:!d,children:u(S?`ClashgramPasscodeButtonSaveUnlock`:`ClashgramPasscodeButtonUnlock`)})]})]})})})}var mr=i(ge(e=>{let t=b(e),n=t.clashgramPasscodeModal,r=t.clashgramPendingAction;return{isOpen:!!n?.isOpen,type:n?.type,targetId:n?.targetId,pendingAction:r}})(pr)),hr=({children:e})=>e,gr=i(ge(e=>Ke(b(e),[`notifications`]))(({notifications:e})=>{if(e.length)return K(`div`,{id:`Notifications`,role:`status`,"aria-live":`polite`,"aria-atomic":`false`,children:e.map(e=>K(Re,{notification:e},e.localId))})})),_r=[`400 1em Roboto`,`500 1em Roboto`,`500 1em 'Numbers Rounded'`];function vr(){if(`fonts`in document)return Promise.all(_r.map(e=>document.fonts.load(e)))}var yr={bg:`Y7owXZmb`},br={mask:`Q8l6Ks2K`,main:`dFN6ExCi`,foldersSidebarVisible:`iEADB-Wf`,foldersSidebar:`_1fA0v3-K`,left:`rQsyDQTJ`,middle:`_3Hfz46AV`,right:`j35St2Zy`,blank:`cUBlZo6h`},xr=``+new URL(`mask-CZN7nqR6.svg`,import.meta.url).href,Sr=700,Cr=1e3,wr=10;function Tr(){let{listIds:e,byId:t}=q().chats;if(e.active)return Promise.all(e.active.slice(0,wr).map(async e=>{let n=t[e];if(!n)return;let r=De(n);if(r)return o(r,Ge.BlobUrl)}))}var Er={main:()=>Promise.all([G(je.Main).then(vr),Tr(),r(xr),r(v),ne]),authBotToken:()=>Promise.all([vr(),r(lt)]),lock:()=>Promise.all([vr(),r(gt)]),inactive:()=>{}},Dr=ge((e,{isMobile:t})=>{let n=b(e),{foldersPosition:r}=Oe(e);return{shouldSkipHistoryAnimations:n.shouldSkipHistoryAnimations,uiReadyState:n.uiReadyState,isRightColumnShown:Se(e,t),leftColumnWidth:e.leftColumnWidth,isFoldersSidebarShown:r===`left`&&!t&&w(e)}})(({page:e,children:t,isRightColumnShown:n,shouldSkipHistoryAnimations:r,leftColumnWidth:i,isFoldersSidebarShown:a})=>{let{setIsUiReady:o}=W(),[s,c]=m(),{shouldRender:l,transitionClassNames:u}=tt(!s,void 0,!0);return d(()=>{let t;return Promise.race([M(Sr),e?(async()=>{try{await Er[e]()}catch{}})():Promise.resolve()]).then(()=>{c(),o({uiReadyState:1}),t=window.setTimeout(()=>{o({uiReadyState:2})},Cr)}),()=>{t&&=(clearTimeout(t),void 0),o({uiReadyState:0})}}),H(be,{children:[t,l&&!r&&!!e&&K(`div`,{className:B(br.mask,u),children:e===`main`?H(`div`,{className:B(br.main,a&&br.foldersSidebarVisible),children:[a&&K(`div`,{className:br.foldersSidebar}),K(`div`,{className:br.left,style:i?`width: ${i}px`:void 0}),K(`div`,{className:B(br.middle,yr.bg)}),n&&K(`div`,{className:br.right})]}):e===`inactive`||e===`lock`?K(`div`,{className:B(br.blank,yr.bg)}):K(`div`,{className:br.blank})})]})}),Or=``+new URL(`app-inactive-BUTAE-4c.png`,import.meta.url).href,kr=({inactiveReason:e})=>{let t=Fe(),n=He(()=>{window.location.reload()});return oe({isActive:!0,onBack:n,shouldResetUrlHash:!0}),K(`div`,{id:`AppInactive`,children:H(`div`,{className:`content`,children:[K(`img`,{src:Or,alt:``}),K(`h3`,{className:`title`,children:t(e===`auth`?`AppInactiveAuthTitle`:`AppInactiveOtherClientTitle`)}),K(`div`,{className:`description`,children:se(t(e===`auth`?`AppInactiveAuthDescription`:`AppInactiveOtherClientDescription`),[`br`])}),K(`div`,{className:`actions`,children:K(U,{isText:!0,ripple:!0,onClick:n,children:t(`AppInactiveReload`)})})]})})},Ar=e=>{let{isLocked:t}=e,n=ce(je.Main,`LockScreen`,!t);return n?K(n,{...e}):void 0},jr=e=>{let t=ce(je.Main,`Main`);return t?K(t,{...e}):void 0},Mr=function(e){return e[e.auth=0]=`auth`,e[e.main=1]=`main`,e[e.lock=2]=`lock`,e[e.inactive=3]=`inactive`,e}(Mr||{}),Nr=Object.keys(Mr).length/2,Pr=Ie?S:we,Fr=`${Pr} ${ve}`,Ir=ge(e=>{let{state:t,hasWebAuthTokenFailed:n,hasWebAuthTokenPasswordRequired:r}=e.auth,{clashgramNativeGlass:i,clashgramNativeGlassColorValue:a,clashgramNativeGlassOpacityValue:o,clashgramCustomFont:s}=Oe(e);return{currentUserId:e.currentUserId,authState:t,isScreenLocked:e.passcode?.isScreenLocked,hasPasscode:e.passcode?.hasPasscode,inactiveReason:b(e).inactiveReason,hasWebAuthTokenFailed:n||r,theme:Ye(e),isTestServer:e.config?.isTestServer,actionMessageBg:Be(e),clashgramNativeGlass:i,clashgramNativeGlassColorValue:a,clashgramNativeGlassOpacityValue:o,clashgramCustomFont:s}})(({currentUserId:e,authState:t,isScreenLocked:n,hasPasscode:r,inactiveReason:i,hasWebAuthTokenFailed:o,isTestServer:s,theme:u,actionMessageBg:d,clashgramNativeGlass:p,clashgramNativeGlassColorValue:m,clashgramNativeGlassOpacityValue:h,clashgramCustomFont:g})=>{let{isMobile:_}=he();a(()=>{C&&xt()},[]),a(()=>{(async()=>{let e=mt();if(e.includes(`login`))return;let t=await y();if(t!==void 0){let n=new URL(R(t));e&&(n.hash=e),window.location.replace(n.toString());return}if(!kt()&&!L&&!e){let t=f();Object.keys(t).map(Number).sort((e,t)=>t-e).forEach(n=>{let r=Number(n);if(t[r]){let t=R(r);window.location.replace(`${t}#${e||`login`}`)}})}})(),(async()=>{if(bt()&&L&&await Qe()){let e=R(1);window.location.replace(e)}})()},[]),a(()=>{if(!e)return;function t(t){if(t.key&&!t.key.startsWith(`account`))return;let n=f(),r=Object.entries(n).find(([t,n])=>n.userId===e)?.[0];if(r){let e=Number(r);if(e!==(L||1)){let t=new URL(R(e));window.location.hash&&(t.hash=window.location.hash),window.location.replace(t.toString())}}}return window.addEventListener(`storage`,t),()=>{window.removeEventListener(`storage`,t)}},[e]),a(()=>{let e=document.body,t=e=>{e.preventDefault(),e.dataTransfer&&(e.target.dataset.dropzone?e.dataTransfer.dropEffect=`copy`:e.dataTransfer.dropEffect=`none`)},n=e=>{e.preventDefault()};return e.addEventListener(`drop`,n),e.addEventListener(`dragover`,t),e.addEventListener(`dragenter`,t),()=>{e.removeEventListener(`drop`,n),e.removeEventListener(`dragover`,t),e.removeEventListener(`dragenter`,t)}},[]);let v,b;if(i)v=3;else if(n)b=`lock`,v=2;else if(t)switch(t){case`authorizationStateWaitBotToken`:b=`authBotToken`,v=0;break;case`authorizationStateClosed`:case`authorizationStateClosing`:case`authorizationStateLoggingOut`:case`authorizationStateReady`:b=`main`,v=1;break}else kt()?(b=`main`,v=1):r?v=2:(b=`authBotToken`,v=0);a(()=>{Ne()},[]),a(()=>{i?document.title=Fr:document.title=Pr},[i]),a(()=>{let e,t=0,n=()=>{let n=Date.now();if(n-t<15e3)return;t=n;let r=q(),i=W();if(!(r.auth.state&&r.auth.state!==`authorizationStateReady`&&!kt())){if(r.connectionState===`connectionStateBroken`){i.apiUpdate({"@type":`requestReconnectApi`});return}r.connectionState!==`connectionStateConnecting`&&Promise.race([c(`fetchNearestCountry`),new Promise((t,n)=>{e=setTimeout(()=>n(Error(`timeout`)),1500)})]).then(()=>{e&&clearTimeout(e)}).catch(t=>{e&&clearTimeout(e),console.warn(`Zombie connection detected during focus/online, reconnecting...`,t),i.apiUpdate({"@type":`requestReconnectApi`})})}},r=()=>{document.visibilityState===`visible`&&n()};return window.addEventListener(`online`,n),window.addEventListener(`focus`,n),document.addEventListener(`visibilitychange`,r),()=>{window.removeEventListener(`online`,n),window.removeEventListener(`focus`,n),document.removeEventListener(`visibilitychange`,r),e&&clearTimeout(e)}},[]);let x=dt(v);function S(){switch(v){case 0:return K(dn,{});case 1:return K(jr,{isMobile:_});case 2:return K(Ar,{isLocked:n});case 3:return K(kr,{inactiveReason:i})}}cn(),D(()=>{document.body.classList.add(yr.bg)},[]),D(()=>{document.body.style.setProperty(`--theme-background-color`,u===`dark`?j:ye)},[u]),D(()=>{d&&document.body.style.setProperty(`--action-message-bg`,d)},[d]),D(()=>{pt(p,m,h)},[p,m,h,u]),D(()=>{if(g&&g!=="default"){if(document.body.style.setProperty(`--font-family`,`"${g}", -apple-system, BlinkMacSystemFont, "Segoe UI", "Segoe UI Symbol", Roboto, Helvetica, Arial, sans-serif`),![`arial`,`helvetica`,`georgia`,`impact`,`segoe ui`,`trebuchet ms`,`courier new`,`consolas`,`lucida console`,`comic sans ms`,`avenir next`,`cabinet`,`clash display`,`clash grotesk`,`chillax`,`general sans`,`satoshi`,`telma`].includes(g.toLowerCase())){let e=`gfont-${g.replace(/\s+/g,`-`)}`;if(!document.getElementById(e)){let t=document.createElement(`link`);t.id=e,t.rel=`stylesheet`,t.href=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(g)}:wght@400;500;700&display=swap`,document.head.appendChild(t)}}}else document.body.style.removeProperty(`--font-family`)},[g]);let w=te;return ee(()=>{z(()=>{document.body.classList.toggle(`in-background`,w())},document.body)},[w]),H(Dr,{page:b,isMobile:_,children:[K(hr,{children:K(l,{name:`fade`,activeKey:v,shouldCleanup:!0,className:B(`full-height`,(v===0||x===0)&&`is-auth`),renderCount:Nr,children:S})}),v===0&&s&&K(`div`,{className:`test-server-badge`,children:`Test server`}),K(gr,{}),K(mr,{}),K(dr,{})]})});Ie&&(tn(),rn()),Lr();async function Lr(){await le(),window.isCompatTestPassed&&(Tt(),en(),ke(),await We(`4.0.0`),await Me(),localStorage.setItem(F,`1`),ue(()=>{let e=q();Object.keys(e.byTabId).length===1&&localStorage.removeItem(F)}),await Gt(),W().init(),W().updateShouldEnableDebugLog(),W().updateShouldDebugExportedSenders(),I(Oe(q()).language,!0),Ce(e=>{W().switchMultitabRole({isMasterTab:e},{forceSyncOnIOs:!0})}),s(q().auth.state!==`authorizationStateReady`),n(()=>{on(),de.render(K(ut,{children:K(Ir,{})}),document.getElementById(`root`)),Xt()}))}ue(()=>{let e=W();e.leaveGroupCall?.({isPageUnload:!0}),e.hangUp?.({isPageUnload:!0})});export{Pt as n,un as t};
//# sourceMappingURL=index-CHAKAgOV.js.map