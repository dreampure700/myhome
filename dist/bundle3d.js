(()=>{var is=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Sp=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function bp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=Dr("canvas");return i.style.display="block",i}function vh(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function Hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Hu(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Hu(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){let e=i.join(" ");e in wd||(wd[e]=!0,Be(...i))}function zu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Sh(i,e){return(i%e+e)%e}function wp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function Ap(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function Rp(i,e=1){return e-Math.abs(Sh(i,e*2)-e)}function Cp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ip(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lp(i,e){return i+Math.random()*(e-i)}function Dp(i){return i*(.5-Math.random())}function Np(i){i!==void 0&&(Td=i);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fp(i){return i*Tr}function Up(i){return i*Ys}function Op(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),u=r((e+n)/2),l=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*l,c*h,c*f,a*u);break;case"YZY":i.set(c*f,a*l,c*h,a*u);break;case"ZXZ":i.set(c*h,c*f,a*l,a*u);break;case"XZX":i.set(a*l,c*g,c*p,a*u);break;case"YXY":i.set(c*p,a*l,c*g,a*u);break;case"ZYZ":i.set(c*g,c*p,a*l,a*u);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,e){if(e.constructor===Float32Array)return i;let t=Eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array)return i;let t=Eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Hp(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=e.dot(rs),u=t.dot(rs),l=n.dot(rs);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}function nm(i,e,t,n,s,r,o,a){let c;if(e.side===_n?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Yi,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Jo);return u<t.near||u>t.far?null:{distance:u,point:Jo.clone(),object:i}}function jo(i,e,t,n,s,r,o,a,c,u){i.getVertexPosition(a,Yo),i.getVertexPosition(c,Zo),i.getVertexPosition(u,$o);let l=nm(i,e,t,n,Yo,Zo,$o,Hd);if(l){let h=new F;Ui.getBarycoord(Hd,Yo,Zo,$o,h),s&&(l.uv=Ui.getInterpolatedAttribute(s,a,c,u,h,new re)),r&&(l.uv1=Ui.getInterpolatedAttribute(r,a,c,u,h,new re)),o&&(l.normal=Ui.getInterpolatedAttribute(o,a,c,u,h,new F),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:u,normal:new F,materialIndex:0};Ui.getNormal(Yo,Zo,$o,f.normal),l.face=f,l.barycoord=h}return l}function ta(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ea,wa,Dc,Vd)>n)return;Dc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Dc);if(!(u<e.near||u>e.far))return{distance:u,point:Vd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function wh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,u){s(o,a,u*(a-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,u,l,h){let f=(o-r)/u-(a-r)/(u+l)+(a-o)/l,p=(a-o)/l-(c-o)/(l+h)+(c-a)/h;f*=l,p*=l,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Zd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function sm(i,e){let t=1-i;return t*t*e}function rm(i,e){return 2*(1-i)*i*e}function om(i,e){return i*i*e}function Rr(i,e,t,n){return sm(i,e)+rm(i,t)+om(i,n)}function am(i,e){let t=1-i;return t*t*t*e}function lm(i,e){let t=1-i;return 3*t*t*i*e}function cm(i,e){return 3*(1-i)*i*i*e}function hm(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return am(i,e)+lm(i,t)+cm(i,n)+hm(i,s)}function dm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,u;if(n&&(r=gm(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let l=a,h=c;for(let f=t;f<s;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<c&&(c=g),p>l&&(l=p),g>h&&(h=g)}u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Zr(r,o,t,a,c,u,0),o}function qu(i,e,t,n,s){let r;if(s===Am(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=$d(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=$d(o/n|0,i[o],i[o+1],r);return r&&er(r,r.next)&&(Kr(r),r=r.next),r}function us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Kr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(r?fm(i,n,s,r):um(i)){e.push(c.i,i.i,u.i),Kr(i),i=u.next,a=u.next;continue}if(i=u,i===a){o?o===1?(i=pm(us(i),e),Zr(i,e,t,n,s,r,2)):o===2&&mm(i,e,t,n,s,r):Zr(us(i),e,t,n,s,r,1);break}}}function um(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,u=n.y,l=Math.min(s,r,o),h=Math.min(a,c,u),f=Math.max(s,r,o),p=Math.max(a,c,u),g=n.next;for(;g!==e;){if(g.x>=l&&g.x<=f&&g.y>=h&&g.y<=p&&wr(s,a,r,c,o,u,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,u=o.x,l=s.y,h=r.y,f=o.y,p=Math.min(a,c,u),g=Math.min(l,h,f),M=Math.max(a,c,u),d=Math.max(l,h,f),m=Gc(p,g,e,t,n),x=Gc(M,d,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=x;){if(v.x>=p&&v.x<=M&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&wr(a,l,c,h,u,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=M&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&wr(a,l,c,h,u,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=M&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&wr(a,l,c,h,u,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=M&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&wr(a,l,c,h,u,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!er(n,s)&&Zu(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Kr(t),Kr(t.next),t=i=s),t=t.next}while(t!==i);return us(t)}function mm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Em(o,a)){let c=$u(o,a);o=us(o,o.next),c=us(c,c.next),Zr(o,e,t,n,s,r,0),Zr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function gm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,u=qu(i,a,c,n,!1);u===u.next&&(u.steiner=!0),s.push(bm(u))}s.sort(_m);for(let r=0;r<s.length;r++)t=xm(s[r],t);return t}function _m(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xm(i,e){let t=ym(i,e);if(!t)return e;let n=$u(t,i);return us(n,n.next),us(t,t.next)}function ym(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,u=o.y,l=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Yu(s<u?n:r,s,c,u,s<u?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(h<l||h===l&&(t.x>o.x||t.x===o.x&&Mm(o,t)))&&(o=t,l=h)}t=t.next}while(t!==a);return o}function Mm(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function vm(i,e,t,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Gc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function wr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Yu(i,e,t,n,s,r,o,a)}function Em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wm(i,e)&&($r(i,e)&&$r(e,i)&&Tm(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||er(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function Zu(i,e,t,n){let s=ia(Ut(i,e,t)),r=ia(Ut(i,e,n)),o=ia(Ut(t,n,i)),a=ia(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&na(i,t,e)||r===0&&na(i,n,e)||o===0&&na(t,i,n)||a===0&&na(t,e,n))}function na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ia(i){return i>0?1:i<0?-1:0}function wm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Zu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Tm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){let t=Vc(i.i,i.x,i.y),n=Vc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function $d(i,e,t,n){let s=Vc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Kd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Jd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Pm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(jd(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(jd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function Hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ju(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ju(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Nm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function Qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function ou(i,e){return i.distance-e.distance}function Zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],e,t,!0)}}function Ch(i,e,t,n){let s=Wm(n);switch(t){case ph:return i*e;case gh:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case mh:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case ol:return Math.max(i,16)*Math.max(e,8)/4;case il:case rl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ll:case hl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:case xo:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(i){switch(i){case Mn:case hh:return{byteLength:1,components:1};case hr:case dh:case qn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Wn:case Ja:case Xn:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Xi,qi,au,Kc,lu,ho,Ya,ar,Yi,_n,hn,ms,lr,Jc,jc,Qc,cu,gs,hu,du,uu,fu,pu,mu,gu,_u,eh,th,xu,yu,Mu,vu,Su,bu,Eu,wu,Tu,ha,da,ua,Ws,fa,pa,ma,ga,nh,Au,Ru,ti,ih,sh,rh,uo,oh,ah,lh,ch,_s,cr,Za,$a,Oi,jn,_a,jt,Cu,fo,mn,Ka,vi,Mn,hh,dh,hr,Ja,Wn,Xn,qn,ja,Qa,xs,uh,fh,ph,mh,Yn,gi,Si,gh,el,Zi,tl,nl,po,mo,go,_o,il,sl,rl,ol,al,ll,cl,hl,dl,xo,ul,fl,pl,ml,gl,_l,xl,yl,Ml,vl,Sl,bl,El,wl,Tl,Al,Rl,Cl,Pl,Il,yo,Ll,Pr,xa,la,Bc,kc,Hc,zc,Pu,Dl,Iu,bi,nn,Ir,Lr,vt,ca,Lu,Du,Nu,Fu,_h,Uu,Ou,xh,yh,Bu,Mh,Dn,Xs,wd,qs,Gu,Vn,an,Td,Tr,Ys,Ms,re,Tn,F,pc,Ad,$e,mc,Rd,Cd,ft,Ps,ya,zp,Zs,Gp,_c,gn,Nt,Ma,An,Nr,va,Tt,Is,Hn,Vp,Wp,Ii,Oo,En,Pd,Id,_i,$s,Xp,Ld,Ls,hi,Bo,Mr,qp,Yp,Dd,Nd,Fd,Ud,Zp,Ds,xc,Vt,Bt,$p,Ks,Xu,Li,ko,Je,ln,Fr,Ur,zn,di,Mc,ui,Ns,Fs,Od,vc,Sc,bc,Ec,wc,Tc,Ui,xi,fi,Gn,Ho,Us,Os,Bs,Di,Ni,ss,vr,zo,Go,rs,Gt,Vo,Kp,Nn,Or,Br,pt,Jp,Sr,Rc,cs,jp,Ln,Cc,ks,wn,br,Jt,Wt,Pc,Qp,em,pn,tm,yi,pi,Ic,Wo,Xo,Bi,ki,Bd,os,qo,kd,Yo,Zo,$o,Lc,Ko,Hd,Jo,te,Sa,as,im,Qo,Hi,zd,ba,hs,Ea,wa,Gd,Er,ea,Dc,Vd,Js,Wd,Xd,Ta,kr,ds,Mi,Hr,zr,je,Ve,Aa,Rn,js,Ra,qd,Yd,Nc,Fc,Uc,Qs,Gr,Ca,Vr,Pa,Wr,Xr,qr,Ia,La,Yr,zi,Wc,Qn,Jr,Rm,fs,ps,jr,Cn,tr,Qr,Ku,Lm,Dm,ei,Da,Ce,nr,Na,Fa,Gi,Ua,Oa,Ba,ka,Pn,Vi,Ha,za,Ga,eo,Wi,Va,Wa,ju,Xa,ir,to,Oc,tu,nu,no,ra,oa,Jn,io,Fi,iu,su,cn,Xc,so,ro,qc,sr,zs,Gs,rr,qa,Ah,Um,Rh,Om,Bm,km,Hm,zm,Gm,Vm,Yc,Lt,zM,ru,oo,ao,or,$c,aa,lo,co,Ph=is(()=>{Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},au=0,Kc=1,lu=2,ho=1,Ya=2,ar=3,Yi=0,_n=1,hn=2,ms=0,lr=1,Jc=2,jc=3,Qc=4,cu=5,gs=100,hu=101,du=102,uu=103,fu=104,pu=200,mu=201,gu=202,_u=203,eh=204,th=205,xu=206,yu=207,Mu=208,vu=209,Su=210,bu=211,Eu=212,wu=213,Tu=214,ha=0,da=1,ua=2,Ws=3,fa=4,pa=5,ma=6,ga=7,nh=0,Au=1,Ru=2,ti=0,ih=1,sh=2,rh=3,uo=4,oh=5,ah=6,lh=7,ch=300,_s=301,cr=302,Za=303,$a=304,Oi=1e3,jn=1001,_a=1002,jt=1003,Cu=1004,fo=1005,mn=1006,Ka=1007,vi=1008,Mn=1009,hh=1010,dh=1011,hr=1012,Ja=1013,Wn=1014,Xn=1015,qn=1016,ja=1017,Qa=1018,xs=1020,uh=35902,fh=35899,ph=1021,mh=1022,Yn=1023,gi=1026,Si=1027,gh=1028,el=1029,Zi=1030,tl=1031,nl=1033,po=33776,mo=33777,go=33778,_o=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37488,dl=37489,xo=37490,ul=37491,fl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,yl=37814,Ml=37815,vl=37816,Sl=37817,bl=37818,El=37819,wl=37820,Tl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Il=36284,yo=36285,Ll=36286,Pr=2300,xa=2301,la=2302,Bc=2303,kc=2400,Hc=2401,zc=2402,Pu=3200,Dl=0,Iu=1,bi="",nn="srgb",Ir="srgb-linear",Lr="linear",vt="srgb",ca=7680,Lu=519,Du=512,Nu=513,Fu=514,_h=515,Uu=516,Ou=517,xh=518,yh=519,Bu=35044,Mh="300 es",Dn=2e3,Xs=2001;wd={},qs=null;Gu={[ha]:ha,[ua]:ma,[fa]:fa,[Ws]:pa,[da]:da,[ma]:ua,[ga]:ga,[pa]:Ws},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,Tr=Math.PI/180,Ys=180/Math.PI;Ms={DEG2RAD:Tr,RAD2DEG:Ys,generateUUID:ys,clamp:nt,euclideanModulo:Sh,mapLinear:wp,inverseLerp:Tp,lerp:Ar,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Dp,seededRandom:Np,degToRad:Fp,radToDeg:Up,isPowerOfTwo:Op,ceilPowerOfTwo:Bp,floorPowerOfTwo:bh,setQuaternionFromProperEuler:kp,normalize:Wu,denormalize:Vu},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],u=n[s+1],l=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],M=r[o+3];if(h!==M||c!==f||u!==p||l!==g){let d=c*f+u*p+l*g+h*M;d<0&&(f=-f,p=-p,g=-g,M=-M,d=-d);let m=1-a;if(d<.9995){let x=Math.acos(d),v=Math.sin(x);m=Math.sin(m*x)/v,a=Math.sin(a*x)/v,c=c*m+f*a,u=u*m+p*a,l=l*m+g*a,h=h*m+M*a}else{c=c*m+f*a,u=u*m+p*a,l=l*m+g*a,h=h*m+M*a;let x=1/Math.sqrt(c*c+u*u+l*l+h*h);c*=x,u*=x,l*=x,h*=x}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],u=n[s+2],l=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+l*h+c*p-u*f,e[t+1]=c*g+l*f+u*h-a*p,e[t+2]=u*g+l*p+a*f-c*h,e[t+3]=l*g-a*h-c*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"YXZ":this._x=f*l*h+u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"ZXY":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h-f*p*g;break;case"ZYX":this._x=f*l*h-u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h+f*p*g;break;case"YZX":this._x=f*l*h+u*p*g,this._y=u*p*h+f*l*g,this._z=u*l*g-f*p*h,this._w=u*l*h-f*p*g;break;case"XZY":this._x=f*l*h-u*p*g,this._y=u*p*h-f*l*g,this._z=u*l*g+f*p*h,this._w=u*l*h+f*p*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],u=t[2],l=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(l-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,u=t._z,l=t._w;return this._x=n*l+o*a+s*u-r*c,this._y=s*l+o*c+r*a-n*u,this._z=r*l+o*u+n*c-s*a,this._w=o*l-n*a-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let u=Math.acos(a),l=Math.sin(u);c=Math.sin(c*u)/l,t=Math.sin(t*u)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*s-a*n),l=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*u+o*h-a*l,this.y=n+c*l+a*u-r*h,this.z=s+c*h+r*l-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new F,Ad=new Tn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u)}set(e,t,n,s,r,o,a,c,u){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],l=n[4],h=n[7],f=n[2],p=n[5],g=n[8],M=s[0],d=s[3],m=s[6],x=s[1],v=s[4],y=s[7],b=s[2],T=s[5],_=s[8];return r[0]=o*M+a*x+c*b,r[3]=o*d+a*v+c*T,r[6]=o*m+a*y+c*_,r[1]=u*M+l*x+h*b,r[4]=u*d+l*v+h*T,r[7]=u*m+l*y+h*_,r[2]=f*M+p*x+g*b,r[5]=f*d+p*v+g*T,r[8]=f*m+p*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8];return t*o*l-t*a*u-n*r*l+n*a*c+s*r*u-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],h=l*o-a*u,f=a*c-l*r,p=u*r-o*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=h*M,e[1]=(s*u-l*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(l*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=p*M,e[7]=(n*c-u*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*a)+o+e,-s*u,s*c,-s*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new $e,Rd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=Hp();ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Dr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Gp=0,_c=new F,gn=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=mn,o=vi,a=Yn,c=Mn,u=i.DEFAULT_ANISOTROPY,l=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ys(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=ch;gn.DEFAULT_ANISOTROPY=1;Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,u=c[0],l=c[4],h=c[8],f=c[1],p=c[5],g=c[9],M=c[2],d=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+d)<.1&&Math.abs(u+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(u+1)/2,y=(p+1)/2,b=(m+1)/2,T=(l+f)/4,_=(h+M)/4,S=(g+d)/4;return v>y&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-g)*(d-g)+(h-M)*(h-M)+(f-l)*(f-l));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(h-M)/x,this.z=(f-l)/x,this.w=Math.acos((u+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},va=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,u,l,h,f,p,g,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,u,l,h,f,p,g,M,d)}set(e,t,n,s,r,o,a,c,u,l,h,f,p,g,M,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=u,m[6]=l,m[10]=h,m[14]=f,m[3]=p,m[7]=g,m[11]=M,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*l,p=o*h,g=a*l,M=a*h;t[0]=c*l,t[4]=-c*h,t[8]=u,t[1]=p+g*u,t[5]=f-M*u,t[9]=-a*c,t[2]=M-f*u,t[6]=g+p*u,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,p=c*h,g=u*l,M=u*h;t[0]=f+M*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*h,t[5]=o*l,t[9]=-a,t[2]=p*a-g,t[6]=M+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,p=c*h,g=u*l,M=u*h;t[0]=f-M*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*l,t[9]=M-f*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,p=o*h,g=a*l,M=a*h;t[0]=c*l,t[4]=g*u-p,t[8]=f*u+M,t[1]=c*h,t[5]=M*u+f,t[9]=p*u-g,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*u,g=a*c,M=a*u;t[0]=c*l,t[4]=M-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*l,t[9]=-a*l,t[2]=-u*l,t[6]=p*h+g,t[10]=f-M*h}else if(e.order==="XZY"){let f=o*c,p=o*u,g=a*c,M=a*u;t[0]=c*l,t[4]=-h,t[8]=u*l,t[1]=f*h+M,t[5]=o*l,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*l,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ii.crossVectors(n,En),Ii.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ii.crossVectors(n,En)),Ii.normalize(),Oo.crossVectors(En,Ii),s[0]=Ii.x,s[4]=Oo.x,s[8]=En.x,s[1]=Ii.y,s[5]=Oo.y,s[9]=En.y,s[2]=Ii.z,s[6]=Oo.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],l=n[1],h=n[5],f=n[9],p=n[13],g=n[2],M=n[6],d=n[10],m=n[14],x=n[3],v=n[7],y=n[11],b=n[15],T=s[0],_=s[4],S=s[8],D=s[12],R=s[1],C=s[5],P=s[9],O=s[13],L=s[2],k=s[6],W=s[10],z=s[14],se=s[3],q=s[7],j=s[11],ie=s[15];return r[0]=o*T+a*R+c*L+u*se,r[4]=o*_+a*C+c*k+u*q,r[8]=o*S+a*P+c*W+u*j,r[12]=o*D+a*O+c*z+u*ie,r[1]=l*T+h*R+f*L+p*se,r[5]=l*_+h*C+f*k+p*q,r[9]=l*S+h*P+f*W+p*j,r[13]=l*D+h*O+f*z+p*ie,r[2]=g*T+M*R+d*L+m*se,r[6]=g*_+M*C+d*k+m*q,r[10]=g*S+M*P+d*W+m*j,r[14]=g*D+M*O+d*z+m*ie,r[3]=x*T+v*R+y*L+b*se,r[7]=x*_+v*C+y*k+b*q,r[11]=x*S+v*P+y*W+b*j,r[15]=x*D+v*O+y*z+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],u=e[13],l=e[2],h=e[6],f=e[10],p=e[14],g=e[3],M=e[7],d=e[11],m=e[15],x=c*p-u*f,v=a*p-u*h,y=a*f-c*h,b=o*p-u*l,T=o*f-c*l,_=o*h-a*l;return t*(M*x-d*v+m*y)-n*(g*x-d*b+m*T)+s*(g*v-M*b+m*_)-r*(g*y-M*T+d*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],u=e[6],l=e[10];return t*(o*l-a*u)-n*(r*l-a*c)+s*(r*u-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],u=e[7],l=e[8],h=e[9],f=e[10],p=e[11],g=e[12],M=e[13],d=e[14],m=e[15],x=t*a-n*o,v=t*c-s*o,y=t*u-r*o,b=n*c-s*a,T=n*u-r*a,_=s*u-r*c,S=l*M-h*g,D=l*d-f*g,R=l*m-p*g,C=h*d-f*M,P=h*m-p*M,O=f*m-p*d,L=x*O-v*P+y*C+b*R-T*D+_*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*O-c*P+u*C)*k,e[1]=(s*P-n*O-r*C)*k,e[2]=(M*_-d*T+m*b)*k,e[3]=(f*T-h*_-p*b)*k,e[4]=(c*R-o*O-u*D)*k,e[5]=(t*O-s*R+r*D)*k,e[6]=(d*y-g*_-m*v)*k,e[7]=(l*_-f*y+p*v)*k,e[8]=(o*P-a*R+u*S)*k,e[9]=(n*R-t*P-r*S)*k,e[10]=(g*T-M*y+m*x)*k,e[11]=(h*y-l*T-p*x)*k,e[12]=(a*D-o*C-c*S)*k,e[13]=(t*C-n*D+s*S)*k,e[14]=(M*v-g*b-d*x)*k,e[15]=(l*b-h*v+f*x)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,u=r*o,l=r*a;return this.set(u*o+n,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+n,l*c-s*o,0,u*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,u=r+r,l=o+o,h=a+a,f=r*u,p=r*l,g=r*h,M=o*l,d=o*h,m=a*h,x=c*u,v=c*l,y=c*h,b=n.x,T=n.y,_=n.z;return s[0]=(1-(M+m))*b,s[1]=(p+y)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(f+m))*T,s[6]=(d+x)*T,s[7]=0,s[8]=(g+v)*_,s[9]=(d-x)*_,s[10]=(1-(f+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),c=Is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);let u=1/o,l=1/a,h=1/c;return Hn.elements[0]*=u,Hn.elements[1]*=u,Hn.elements[2]*=u,Hn.elements[4]*=l,Hn.elements[5]*=l,Hn.elements[6]*=l,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Dn,c=!1){let u=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,M;if(c)g=r/(o-r),M=o*r/(o-r);else if(a===Dn)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Xs)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Dn,c=!1){let u=this.elements,l=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,M;if(c)g=1/(o-r),M=o/(o-r);else if(a===Dn)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===Xs)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new F,Hn=new Tt,Vp=new F(0,0,0),Wp=new F(1,1,1),Ii=new F,Oo=new F,En=new F,Pd=new Tt,Id=new Tn,_i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],u=s[5],l=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";$s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Ld=new F,Ls=new Tn,hi=new Tt,Bo=new F,Mr=new F,qp=new F,Yp=new Tn,Dd=new F(1,0,0),Nd=new F(0,1,0),Fd=new F(0,0,1),Ud={type:"added"},Zp={type:"removed"},Ds={type:"childadded",child:null},xc={type:"childremoved",child:null},Vt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new _i,n=new Tn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new $e}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Mr,Bo,this.up):hi.lookAt(Bo,Mr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(hi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let h=c[u];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),l=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let u in a){let l=a[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new F(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,n),m=this._getHandJoint(u,M);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let l=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=l.position.distanceTo(h.position),p=.02,g=.005;u.inputState.pinching&&f>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ko={h:0,s:0,l:0};Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Sh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yc(o,r,e+1/3),this.g=yc(o,r,e),this.b=yc(o,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Xu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ft.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,u,l=(a+o)/2;if(a===o)c=0,u=0;else{let h=o-a;switch(u=l<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=nn){ft.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ko);let n=Ar(Li.h,ko.h,t),s=Ar(Li.s,ko.s,t),r=Ar(Li.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Je;Je.NAMES=Xu;Fr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ur=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new F,di=new F,Mc=new F,ui=new F,Ns=new F,Fs=new F,Od=new F,vc=new F,Sc=new F,bc=new F,Ec=new Nt,wc=new Nt,Tc=new Nt,Ui=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),di.subVectors(n,t),Mc.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(di),c=zn.dot(Mc),u=di.dot(di),l=di.dot(Mc),h=o*u-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(u*c-a*l)*f,g=(o*l-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ec.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Ec.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ec,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),di.subVectors(e,t),zn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),zn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),vc.subVectors(e,n);let c=Ns.dot(vc),u=Fs.dot(vc);if(c<=0&&u<=0)return t.copy(n);Sc.subVectors(e,s);let l=Ns.dot(Sc),h=Fs.dot(Sc);if(l>=0&&h<=l)return t.copy(s);let f=c*h-l*u;if(f<=0&&c>=0&&l<=0&&c-l>0)return o=c/(c-l),t.copy(n).addScaledVector(Ns,o);bc.subVectors(e,r);let p=Ns.dot(bc),g=Fs.dot(bc);if(g>=0&&p<=g)return t.copy(r);let M=p*u-c*g;if(M<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(n).addScaledVector(Fs,a);let d=l*g-p*h;if(d<=0&&h-l>=0&&p-g>=0)return Od.subVectors(r,s),a=(h-l)/(h-l+(p-g)),t.copy(s).addScaledVector(Od,a);let m=1/(d+M+f);return o=M*m,a=f*m,t.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),zo.subVectors(this.max,vr),Us.subVectors(e.a,vr),Os.subVectors(e.b,vr),Bs.subVectors(e.c,vr),Di.subVectors(Os,Us),Ni.subVectors(Bs,Os),ss.subVectors(Us,Bs);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ss.z,ss.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ss.z,0,-ss.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ss.y,ss.x,0];return!Ac(t,Us,Os,Bs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,Us,Os,Bs,zo))?!1:(Go.crossVectors(Di,Ni),t=[Go.x,Go.y,Go.z],Ac(t,Us,Os,Bs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new F,new F,new F,new F,new F,new F,new F,new F],Gn=new F,Ho=new xi,Us=new F,Os=new F,Bs=new F,Di=new F,Ni=new F,ss=new F,vr=new F,zo=new F,Go=new F,rs=new F;Gt=new F,Vo=new re,Kp=0,Nn=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?Eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}},Or=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Br=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jp=new xi,Sr=new F,Rc=new F,cs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Rc)),this.expandByPoint(Sr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,Ln=new Tt,Cc=new Vt,ks=new F,wn=new xi,br=new xi,Jt=new F,Wt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(wn.min,br.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,br.max),wn.expandByPoint(Jt)):(wn.expandByPoint(br.min),wn.expandByPoint(br.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)Jt.fromBufferAttribute(a,u),c&&(ks.fromBufferAttribute(e,u),Jt.add(ks)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],u=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new F,c[D]=new F;let l=new F,h=new F,f=new F,p=new re,g=new re,M=new re,d=new F,m=new F;function x(D,R,C){u[D]=u[R]=u[C]=1,l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,D),g.fromBufferAttribute(r,R),M.fromBufferAttribute(r,C),h.sub(l),f.sub(l),g.sub(p),M.sub(p);let P=1/(g.x*M.y-M.x*g.y);isFinite(P)&&(d.copy(h).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(P),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(P),a[D].add(d),a[R].add(d),a[C].add(d),c[D].add(m),c[R].add(m),c[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,R=v.length;D<R;++D){let C=v[D],P=C.start,O=C.count;for(let L=P,k=P+O;L<k;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new F,b=new F,T=new F,_=new F;function S(D){T.fromBufferAttribute(s,D),_.copy(T);let R=a[D];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),b.crossVectors(_,R);let P=b.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,P)}for(let D=0,R=n.count;D<R;++D)u[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,u=new F,l=new F,h=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),M=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,d),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,d),a.add(l),c.add(l),u.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,r),h.subVectors(s,r),l.cross(h),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let u=a.array,l=a.itemSize,h=a.normalized,f=new u.constructor(c.length*l),p=0,g=0;for(let M=0,d=c.length;M<d;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*l;for(let m=0;m<l;m++)f[g++]=u[p++]}return new Nn(f,l,h)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],u=e(c,n);t.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let c=[],u=r[a];for(let l=0,h=u.length;l<h;l++){let f=u[l],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let h=0,f=u.length;h<f;h++){let p=u[h];l.push(p.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let l=s[u];this.setAttribute(u,l.clone(t))}let r=e.morphAttributes;for(let u in r){let l=[],h=r[u];for(let f=0,p=h.length;f<p;f++)l.push(h[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,l=o.length;u<l;u++){let h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new F,Qp=new F,em=new $e,pn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pc.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,yi=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=lr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pi=new F,Ic=new F,Wo=new F,Xo=new F,Bi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ic.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=Xo.dot(this.direction),c=-Xo.dot(Wo),u=Xo.lengthSq(),l=Math.abs(1-o*o),h,f,p,g;if(l>0)if(h=o*c-a,f=o*a-c,g=r*l,h>=0)if(f>=-g)if(f<=g){let M=1/l;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+u}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+u;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+u;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+u):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+u);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ic).addScaledVector(Wo,f),p}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,u=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),l>=0?(r=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,u=a.y,l=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,g=t.x-o.x,M=t.y-o.y,d=t.z-o.z,m=n.x-o.x,x=n.y-o.y,v=n.z-o.z,y=Math.abs(c),b=Math.abs(u),T=Math.abs(l),_,S,D,R,C,P,O,L,k,W,z,se;if(y>=b&&y>=T?(D=c,P=h,k=g,se=m,c>=0?(_=u,S=l,R=f,C=p,O=M,L=d,W=x,z=v):(_=l,S=u,R=p,C=f,O=d,L=M,W=v,z=x)):b>=T?(D=u,P=f,k=M,se=x,u>=0?(_=l,S=c,R=p,C=h,O=d,L=g,W=v,z=m):(_=c,S=l,R=h,C=p,O=g,L=d,W=m,z=v)):(D=l,P=p,k=d,se=v,l>=0?(_=c,S=u,R=h,C=f,O=g,L=M,W=m,z=x):(_=u,S=c,R=f,C=h,O=M,L=g,W=x,z=m)),D===0)return null;let q=_/D,j=S/D,ie=1/D,Ee=R-q*P,We=C-j*P,$=O-q*k,Me=L-j*k,Re=W-q*se,He=z-j*se,ve=Re*Me-He*$,ze=Ee*He-We*Re,It=$*We-Me*Ee;if(s){if(ve<0||ze<0||It<0)return null}else if((ve<0||ze<0||It<0)&&(ve>0||ze>0||It>0))return null;let Xe=ve+ze+It;if(Xe===0)return null;let rt=ie*(ve*P+ze*k+It*se);return(Xe>0?rt<0:rt>0)?null:this.at(rt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new Tt,os=new Bi,qo=new cs,kd=new F,Yo=new F,Zo=new F,$o=new F,Lc=new F,Ko=new F,Hd=new F,Jo=new F,te=class extends Vt{constructor(e=new Wt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let l=a[c],h=r[c];l!==0&&(Lc.fromBufferAttribute(h,e),o?Ko.addScaledVector(Lc,l):Ko.addScaledVector(Lc.sub(t),l))}t.add(Ko)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(qo.containsPoint(os.origin)===!1&&(os.intersectSphere(qo,kd)===null||os.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Bd.copy(r).invert(),os.copy(e.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let d=f[g],m=o[d.materialIndex],x=Math.max(d.start,p.start),v=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let y=x,b=v;y<b;y+=3){let T=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=jo(this,m,e,n,u,l,h,T,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let d=g,m=M;d<m;d+=3){let x=a.getX(d),v=a.getX(d+1),y=a.getX(d+2);s=jo(this,o,e,n,u,l,h,x,v,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){let d=f[g],m=o[d.materialIndex],x=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let y=x,b=v;y<b;y+=3){let T=y,_=y+1,S=y+2;s=jo(this,m,e,n,u,l,h,T,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let d=g,m=M;d<m;d+=3){let x=d,v=d+1,y=d+2;s=jo(this,o,e,n,u,l,h,x,v,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};Sa=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,c,u=jt,l=jt,h,f){super(null,o,a,c,u,l,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=new cs,im=new re(.5,.5),Qo=new F,Hi=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,o=new pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],u=r[3],l=r[4],h=r[5],f=r[6],p=r[7],g=r[8],M=r[9],d=r[10],m=r[11],x=r[12],v=r[13],y=r[14],b=r[15];if(s[0].setComponents(u-o,p-l,m-g,b-x).normalize(),s[1].setComponents(u+o,p+l,m+g,b+x).normalize(),s[2].setComponents(u+a,p+h,m+M,b+v).normalize(),s[3].setComponents(u-a,p-h,m-M,b-v).normalize(),n)s[4].setComponents(c,f,d,y).normalize(),s[5].setComponents(u-c,p-f,m-d,b-y).normalize();else if(s[4].setComponents(u-c,p-f,m-d,b-y).normalize(),t===Dn)s[5].setComponents(u+c,p+f,m+d,b+y).normalize();else if(t===Xs)s[5].setComponents(c,f,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=im.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qo.x=s.normal.x>0?e.max.x:e.min.x,Qo.y=s.normal.y>0?e.max.y:e.min.y,Qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zd=new Tt,ba=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(zd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},hs=class extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ea=new F,wa=new F,Gd=new Tt,Er=new Bi,ea=new cs,Dc=new F,Vd=new F,Js=class extends Vt{constructor(e=new Wt,t=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ea.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(wa);e.setAttribute("lineDistance",new pt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;Gd.copy(s).invert(),Er.copy(e.ray).applyMatrix4(Gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let M=p,d=g-1;M<d;M+=u){let m=l.getX(M),x=l.getX(M+1),v=ta(this,e,Er,c,m,x,M);v&&t.push(v)}if(this.isLineLoop){let M=l.getX(g-1),d=l.getX(p),m=ta(this,e,Er,c,M,d,g-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let M=p,d=g-1;M<d;M+=u){let m=ta(this,e,Er,c,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=ta(this,e,Er,c,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Wd=new F,Xd=new F,Ta=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wd.fromBufferAttribute(t,s),Xd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wd.distanceTo(Xd);e.setAttribute("lineDistance",new pt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kr=class extends gn{constructor(e=[],t=_s,n,s,r,o,a,c,u,l){super(e,t,n,s,r,o,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends gn{constructor(e,t,n,s,r,o,a,c,u){super(e,t,n,s,r,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class extends gn{constructor(e,t,n=Wn,s,r,o,a=jt,c=jt,u,l=gi,h=1){if(l!==gi&&l!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends Mi{constructor(e,t=Wn,n=_s,s,r,o=jt,a=jt,c,u=gi){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,s,r,o,a,c,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},je=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],l=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2));function g(M,d,m,x,v,y,b,T,_,S,D){let R=y/_,C=b/S,P=y/2,O=b/2,L=T/2,k=_+1,W=S+1,z=0,se=0,q=new F;for(let j=0;j<W;j++){let ie=j*C-O;for(let Ee=0;Ee<k;Ee++){let We=Ee*R-P;q[M]=We*x,q[d]=ie*v,q[m]=L,u.push(q.x,q.y,q.z),q[M]=0,q[d]=0,q[m]=T>0?1:-1,l.push(q.x,q.y,q.z),h.push(Ee/_),h.push(1-j/S),z+=1}}for(let j=0;j<S;j++)for(let ie=0;ie<_;ie++){let Ee=f+ie+k*j,We=f+ie+k*(j+1),$=f+(ie+1)+k*(j+1),Me=f+(ie+1)+k*j;c.push(Ee,We,Me),c.push(We,$,Me),se+=6}a.addGroup(p,se,D),p+=se,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ve=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],f=[],p=[],g=0,M=[],d=n/2,m=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function x(){let y=new F,b=new F,T=0,_=(t-e)/n;for(let S=0;S<=r;S++){let D=[],R=S/r,C=R*(t-e)+e;for(let P=0;P<=s;P++){let O=P/s,L=O*c+a,k=Math.sin(L),W=Math.cos(L);b.x=C*k,b.y=-R*n+d,b.z=C*W,h.push(b.x,b.y,b.z),y.set(k,_,W).normalize(),f.push(y.x,y.y,y.z),p.push(O,1-R),D.push(g++)}M.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let R=M[D][S],C=M[D+1][S],P=M[D+1][S+1],O=M[D][S+1];(e>0||D!==0)&&(l.push(R,C,O),T+=3),(t>0||D!==r-1)&&(l.push(C,P,O),T+=3)}u.addGroup(m,T,0),m+=T}function v(y){let b=g,T=new re,_=new F,S=0,D=y===!0?e:t,R=y===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,d*R,0),f.push(0,R,0),p.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let L=P/s*c+a,k=Math.cos(L),W=Math.sin(L);_.x=D*W,_.y=d*R,_.z=D*k,h.push(_.x,_.y,_.z),f.push(0,R,0),T.x=k*.5+.5,T.y=W*.5*R+.5,p.push(T.x,T.y),g++}for(let P=0;P<s;P++){let O=b+P,L=C+P;y===!0?l.push(L,L+1,O):l.push(L+1,L,O),S+=3}u.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),u(n),l(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new F,y=new F,b=new F;for(let T=0;T<t.length;T+=3)p(t[T+0],v),p(t[T+1],y),p(t[T+2],b),c(v,y,b,x)}function c(x,v,y,b){let T=b+1,_=[];for(let S=0;S<=T;S++){_[S]=[];let D=x.clone().lerp(y,S/T),R=v.clone().lerp(y,S/T),C=T-S;for(let P=0;P<=C;P++)P===0&&S===T?_[S][P]=D:_[S][P]=D.clone().lerp(R,P/C)}for(let S=0;S<T;S++)for(let D=0;D<2*(T-S)-1;D++){let R=Math.floor(D/2);D%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function u(x){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(x),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function l(){let x=new F;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let y=d(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;o.push(y,1-b)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],y=o[x+2],b=o[x+4],T=Math.max(v,y,b),_=Math.min(v,y,b);T>.9&&_<.1&&(v<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,v){let y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let x=new F,v=new F,y=new F,b=new F,T=new re,_=new re,S=new re;for(let D=0,R=0;D<r.length;D+=9,R+=6){x.set(r[D+0],r[D+1],r[D+2]),v.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),T.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),b.copy(x).add(v).add(y).divideScalar(3);let C=d(b);M(T,R+0,x,C),M(_,R+2,v,C),M(S,R+4,y,C)}}function M(x,v,y,b){b<0&&x.x===1&&(o[v]=x.x-1),y.x===0&&y.z===0&&(o[v]=b/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=n[s]-o,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,p=(o-l)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new re:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,c=new Tt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let u=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),h<=u&&(u=h,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=u-this.aY;c=f*l-p*h+this.aX,u=f*h+p*l+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ra=class extends js{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};qd=new F,Yd=new F,Nc=new wh,Fc=new wh,Uc=new wh,Qs=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let u,l;this.closed||a>0?u=s[(a-1)%r]:(Yd.subVectors(s[0],s[1]).add(s[0]),u=Yd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(l),p);M<1e-4&&(M=1),g<1e-4&&(g=M),d<1e-4&&(d=M),Nc.initNonuniformCatmullRom(u.x,h.x,f.x,l.x,g,M,d),Fc.initNonuniformCatmullRom(u.y,h.y,f.y,l.y,g,M,d),Uc.initNonuniformCatmullRom(u.z,h.z,f.z,l.z,g,M,d)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(u.x,h.x,f.x,l.x,this.tension),Fc.initCatmullRom(u.y,h.y,f.y,l.y,this.tension),Uc.initCatmullRom(u.z,h.z,f.z,l.z,this.tension));return n.set(Nc.calc(c),Fc.calc(c),Uc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Gr=class extends Rn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Rn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y),Cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends Rn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Rn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Rn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(e,s.x,r.x,o.x),Rr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Rn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(e,s.x,r.x,o.x),Rr(e,s.y,r.y,o.y),Rr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],u=s[o],l=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Zd(a,c.x,u.x,l.x,h.x),Zd(a,c.y,u.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ra,CatmullRomCurve3:Qs,CubicBezierCurve:Gr,CubicBezierCurve3:Ca,EllipseCurve:js,LineCurve:Vr,LineCurve3:Pa,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:Xr,SplineCurve:qr}),La=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),u=c===0?0:1-o/c;return a.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let u=0;u<c.length;u++){let l=c[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yr=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let u=new js(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zi=class extends Yr{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Yr().fromJSON(s))}return this}};Wc=class{static triangulate(e,t,n=2){return dm(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kd(e),Jd(n,e);let o=e.length;t.forEach(Kd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Jd(n,t[c]);let a=Wc.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Jr=class i extends Wt{constructor(e=new zi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let u=e[a];o(u)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let c=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Rm,v,y=!1,b,T,_,S;if(m){v=m.getSpacedPoints(l),y=!0,f=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(l,ne),T=new F,_=new F,S=new F}f||(d=0,p=0,g=0,M=0);let D=a.extractPoints(u),R=D.shape,C=D.holes;if(!Qn.isClockWise(R)){R=R.reverse();for(let ne=0,ue=C.length;ne<ue;ne++){let ce=C[ne];Qn.isClockWise(ce)&&(C[ne]=ce.reverse())}}function O(ne){let ce=10000000000000001e-36,Ae=ne[0];for(let ye=1;ye<=ne.length;ye++){let et=ye%ne.length,Fe=ne[et],lt=Fe.x-Ae.x,ht=Fe.y-Ae.y,_t=lt*lt+ht*ht,B=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ht=ce*B*B;if(_t<=Ht){ne.splice(et,1),ye--;continue}Ae=Fe}}O(R),C.forEach(O);let L=C.length,k=R;for(let ne=0;ne<L;ne++){let ue=C[ne];R=R.concat(ue)}function W(ne,ue,ce){return ue||Ye("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ue,ce)}let z=R.length;function se(ne,ue,ce){let Ae,ye,et,Fe=ne.x-ue.x,lt=ne.y-ue.y,ht=ce.x-ne.x,_t=ce.y-ne.y,B=Fe*Fe+lt*lt,Ht=Fe*_t-lt*ht;if(Math.abs(Ht)>Number.EPSILON){let ot=Math.sqrt(B),Et=Math.sqrt(ht*ht+_t*_t),ge=ue.x-lt/ot,Ot=ue.y+Fe/ot,Ge=ce.x-_t/Et,Ze=ce.y+ht/Et,I=((Ge-ge)*_t-(Ze-Ot)*ht)/(Fe*_t-lt*ht);Ae=ge+Fe*I-ne.x,ye=Ot+lt*I-ne.y;let E=Ae*Ae+ye*ye;if(E<=2)return new re(Ae,ye);et=Math.sqrt(E/2)}else{let ot=!1;Fe>Number.EPSILON?ht>Number.EPSILON&&(ot=!0):Fe<-Number.EPSILON?ht<-Number.EPSILON&&(ot=!0):Math.sign(lt)===Math.sign(_t)&&(ot=!0),ot?(Ae=-lt,ye=Fe,et=Math.sqrt(B)):(Ae=Fe,ye=lt,et=Math.sqrt(B/2))}return new re(Ae/et,ye/et)}let q=[];for(let ne=0,ue=k.length,ce=ue-1,Ae=ne+1;ne<ue;ne++,ce++,Ae++)ce===ue&&(ce=0),Ae===ue&&(Ae=0),q[ne]=se(k[ne],k[ce],k[Ae]);let j=[],ie,Ee=q.concat();for(let ne=0,ue=L;ne<ue;ne++){let ce=C[ne];ie=[];for(let Ae=0,ye=ce.length,et=ye-1,Fe=Ae+1;Ae<ye;Ae++,et++,Fe++)et===ye&&(et=0),Fe===ye&&(Fe=0),ie[Ae]=se(ce[Ae],ce[et],ce[Fe]);j.push(ie),Ee=Ee.concat(ie)}let We;if(d===0)We=Qn.triangulateShape(k,C);else{let ne=[],ue=[];for(let ce=0;ce<d;ce++){let Ae=ce/d,ye=p*Math.cos(Ae*Math.PI/2),et=g*Math.sin(Ae*Math.PI/2)+M;for(let Fe=0,lt=k.length;Fe<lt;Fe++){let ht=W(k[Fe],q[Fe],et);ze(ht.x,ht.y,-ye),Ae===0&&ne.push(ht)}for(let Fe=0,lt=L;Fe<lt;Fe++){let ht=C[Fe];ie=j[Fe];let _t=[];for(let B=0,Ht=ht.length;B<Ht;B++){let ot=W(ht[B],ie[B],et);ze(ot.x,ot.y,-ye),Ae===0&&_t.push(ot)}Ae===0&&ue.push(_t)}}We=Qn.triangulateShape(ne,ue)}let $=We.length,Me=g+M;for(let ne=0;ne<z;ne++){let ue=f?W(R[ne],Ee[ne],Me):R[ne];y?(_.copy(b.normals[0]).multiplyScalar(ue.x),T.copy(b.binormals[0]).multiplyScalar(ue.y),S.copy(v[0]).add(_).add(T),ze(S.x,S.y,S.z)):ze(ue.x,ue.y,0)}for(let ne=1;ne<=l;ne++)for(let ue=0;ue<z;ue++){let ce=f?W(R[ue],Ee[ue],Me):R[ue];y?(_.copy(b.normals[ne]).multiplyScalar(ce.x),T.copy(b.binormals[ne]).multiplyScalar(ce.y),S.copy(v[ne]).add(_).add(T),ze(S.x,S.y,S.z)):ze(ce.x,ce.y,h/l*ne)}for(let ne=d-1;ne>=0;ne--){let ue=ne/d,ce=p*Math.cos(ue*Math.PI/2),Ae=g*Math.sin(ue*Math.PI/2)+M;for(let ye=0,et=k.length;ye<et;ye++){let Fe=W(k[ye],q[ye],Ae);ze(Fe.x,Fe.y,h+ce)}for(let ye=0,et=C.length;ye<et;ye++){let Fe=C[ye];ie=j[ye];for(let lt=0,ht=Fe.length;lt<ht;lt++){let _t=W(Fe[lt],ie[lt],Ae);y?ze(_t.x,_t.y+v[l-1].y,v[l-1].x+ce):ze(_t.x,_t.y,h+ce)}}}Re(),He();function Re(){let ne=s.length/3;if(f){let ue=0,ce=z*ue;for(let Ae=0;Ae<$;Ae++){let ye=We[Ae];It(ye[2]+ce,ye[1]+ce,ye[0]+ce)}ue=l+d*2,ce=z*ue;for(let Ae=0;Ae<$;Ae++){let ye=We[Ae];It(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let ue=0;ue<$;ue++){let ce=We[ue];It(ce[2],ce[1],ce[0])}for(let ue=0;ue<$;ue++){let ce=We[ue];It(ce[0]+z*l,ce[1]+z*l,ce[2]+z*l)}}n.addGroup(ne,s.length/3-ne,0)}function He(){let ne=s.length/3,ue=0;ve(k,ue),ue+=k.length;for(let ce=0,Ae=C.length;ce<Ae;ce++){let ye=C[ce];ve(ye,ue),ue+=ye.length}n.addGroup(ne,s.length/3-ne,1)}function ve(ne,ue){let ce=ne.length;for(;--ce>=0;){let Ae=ce,ye=ce-1;ye<0&&(ye=ne.length-1);for(let et=0,Fe=l+d*2;et<Fe;et++){let lt=z*et,ht=z*(et+1),_t=ue+Ae+lt,B=ue+ye+lt,Ht=ue+ye+ht,ot=ue+Ae+ht;Xe(_t,B,Ht,ot)}}}function ze(ne,ue,ce){c.push(ne),c.push(ue),c.push(ce)}function It(ne,ue,ce){rt(ne),rt(ue),rt(ce);let Ae=s.length/3,ye=x.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);at(ye[0]),at(ye[1]),at(ye[2])}function Xe(ne,ue,ce,Ae){rt(ne),rt(ue),rt(Ae),rt(ue),rt(ce),rt(Ae);let ye=s.length/3,et=x.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);at(et[0]),at(et[1]),at(et[3]),at(et[1]),at(et[2]),at(et[3])}function rt(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function at(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,e.options)}},Rm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new re(r,o),new re(a,c),new re(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],u=e[n*3],l=e[n*3+1],h=e[n*3+2],f=e[s*3],p=e[s*3+1],g=e[s*3+2],M=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-u)?[new re(o,1-c),new re(u,1-h),new re(f,1-g),new re(M,1-m)]:[new re(a,1-c),new re(l,1-h),new re(p,1-g),new re(d,1-m)]}};fs=class i extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ps=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),u=a+1,l=c+1,h=e/a,f=t/c,p=[],g=[],M=[],d=[];for(let m=0;m<l;m++){let x=m*f-o;for(let v=0;v<u;v++){let y=v*h-r;g.push(y,-x,0),M.push(0,0,1),d.push(v/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let v=x+u*m,y=x+u*(m+1),b=x+1+u*(m+1),T=x+1+u*m;p.push(v,y,T),p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},jr=class i extends Wt{constructor(e=new zi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(o,2));function u(l){let h=s.length/3,f=l.extractPoints(t),p=f.shape,g=f.holes;Qn.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){let x=g[d];Qn.isClockWise(x)===!0&&(g[d]=x.reverse())}let M=Qn.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){let x=g[d];p=p.concat(x)}for(let d=0,m=p.length;d<m;d++){let x=p[d];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let d=0,m=M.length;d<m;d++){let x=M[d],v=x[0]+h,y=x[1]+h,b=x[2]+h;n.push(v,y,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Pm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};Cn=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),u=0,l=[],h=new F,f=new F,p=[],g=[],M=[],d=[];for(let m=0;m<=n;m++){let x=[],v=m/n,y=o+v*a,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b),_=0;m===0&&o===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let D=S/t,R=s+D*r;h.x=-T*Math.cos(R),h.y=b,h.z=T*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),d.push(D+_,1-v),x.push(u++)}l.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let v=l[m][x+1],y=l[m][x],b=l[m+1][x],T=l[m+1][x+1];(m!==0||o>0)&&p.push(v,y,T),(m!==n-1||c<Math.PI)&&p.push(y,b,T)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tr=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],u=[],l=[],h=[],f=new F,p=new F,g=new F;for(let M=0;M<=n;M++){let d=o+M/n*a;for(let m=0;m<=s;m++){let x=m/s*r;p.x=(e+t*Math.cos(d))*Math.cos(x),p.y=(e+t*Math.cos(d))*Math.sin(x),p.z=t*Math.sin(d),u.push(p.x,p.y,p.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(p,f).normalize(),l.push(g.x,g.y,g.z),h.push(m/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let d=1;d<=s;d++){let m=(s+1)*M+d-1,x=(s+1)*(M-1)+d-1,v=(s+1)*(M-1)+d,y=(s+1)*M+d;c.push(m,x,y),c.push(x,v,y)}this.setIndex(c),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Qr=class i extends Wt{constructor(e=new Xr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,u=new re,l=new F,h=[],f=[],p=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(p,2));function M(){for(let v=0;v<t;v++)d(v);d(r===!1?t:0),x(),m()}function d(v){l=e.getPointAt(v/t,l);let y=o.normals[v],b=o.binormals[v];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,S=Math.sin(_),D=-Math.cos(_);c.x=D*y.x+S*b.x,c.y=D*y.y+S*b.y,c.z=D*y.z+S*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let b=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),_=(s+1)*v+y,S=(s+1)*(v-1)+y;g.push(b,T,S),g.push(T,_,S)}}function x(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)u.x=v/t,u.y=y/s,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ia[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Ku={clone:vs,merge:dn},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends Ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Na=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,a=2*t-n;break;case zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,c=2*n-t;break;case zc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let u=(n-t)*.5,l=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,l=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,d=M*g,m=-f*d+2*f*M-f*g,x=(1+f)*d+(-1.5-2*f)*M+(-.5+f)*g+1,v=(-1-p)*d+(1.5+p)*M+.5*g,y=p*d-p*M;for(let b=0;b!==a;++b)r[b]=m*o[l+b]+x*o[u+b]+v*o[c+b]+y*o[h+b];return r}},Oa=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,l=(n-t)/(s-t),h=1-l;for(let f=0;f!==a;++f)r[f]=o[u+f]*h+o[c+f]*l;return r}},Ba=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,l=this.inTangents,h=this.outTangents;if(!l||!h){let g=(n-t)/(s-t),M=1-g;for(let d=0;d!==a;++d)r[d]=o[u+d]*M+o[c+d]*g;return r}let f=a*2,p=e-1;for(let g=0;g!==a;++g){let M=o[u+g],d=o[c+g],m=p*f+g*2,x=h[m],v=h[m+1],y=e*f+g*2,b=l[y],T=l[y+1],_=Fm(n,t,x,b,s);r[g]=Ju(_,M,v,T,d)}return r}};Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sa(e.settings)&&(n.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case xa:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case Bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sa(this.settings)&&(Qd(this.settings.inTangents,e),Qd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sa(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ye("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ep(s))for(let a=0,c=s.length;a!==c;++a){let u=s[a];if(isNaN(u)){Ye("KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,u=e[a],l=e[a+1];if(u!==l&&(a!==1||u!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let M=t[h+g];if(M!==t[f+g]||M!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,u=0;u!==n;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=xa;Vi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Pr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Ha=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";za=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="number";Ga=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),u=e*a;for(let l=u+a;u!==l;u+=4)Tn.slerpFlat(r,0,o,u-a,o,u,c);return r}},eo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;Wi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Pr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";Wa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return u.push(l,h),this},this.removeHandler=function(l){let h=u.indexOf(l);return h!==-1&&u.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=u.length;h<f;h+=2){let p=u[h],g=u[h+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ju=new Wa,Xa=class{constructor(e){this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";ir=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Oc=new Tt,tu=new F,nu=new F,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(tu),nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new F,oa=new Tn,Jn=new F,io=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,oa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ra,oa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fi=new F,iu=new re,su=new re,cn=class extends io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xc=class extends no{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ro=class extends io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends no{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zs=-90,Gs=1,rr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(zs,Gs,e,t);s.layers=this.layers,this.add(s);let r=new cn(zs,Gs,e,t);r.layers=this.layers,this.add(r);let o=new cn(zs,Gs,e,t);o.layers=this.layers,this.add(o);let a=new cn(zs,Gs,e,t);a.layers=this.layers,this.add(a);let c=new cn(zs,Gs,e,t);c.layers=this.layers,this.add(c);let u=new cn(zs,Gs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let u of t)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,u,l]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qa=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ah="\\[\\]\\.:\\/",Um=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",Om="[^"+Ah.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",Rh),km=/(WCOD+)?/.source.replace("WCOD",Om),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Gm=new RegExp("^"+Bm+km+Hm+zm+"$"),Vm=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Yc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];zM=new Float32Array(1),ru=new Tt,oo=class{constructor(e,t,n=0,s=1/0){this.ray=new Bi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(e,t=!0,n=[]){return Zc(e,this,n,t),n.sort(ou),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,n,t);return n.sort(ou),n}};ao=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Be("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},or=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},$c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},aa=new xi,lo=class extends Ta{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Wt;r.setIndex(new Nn(n,1)),r.setAttribute("position",new Nn(s,3)),super(r,new hs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&aa.setFromObject(this.object),aa.isEmpty())return;let e=aa.min,t=aa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},co=class extends Vn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function vf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qm(i){let e=new WeakMap;function t(a,c){let u=a.array,l=a.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,l),a.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,u){let l=c.array,h=c.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,l);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let M=h[p];i.bufferSubData(u,M.start*l.BYTES_PER_ELEMENT,l,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:s,remove:r,update:o}}function A_(i,e,t,n,s,r){let o=new Je(0),a=s===!0?0:1,c,u,l=null,h=0,f=null;function p(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let y=x.backgroundBlurriness>0;v=e.get(v,y)}return v}function g(x){let v=!1,y=p(x);y===null?d(o,a):y&&y.isColor&&(d(y,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,v){let y=p(v);y&&y.isCubeTexture?(u===void 0&&(u=new te(new je(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:vs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sf),u.material.toneMapped=ft.getTransfer(y.colorSpace)!==vt,(l!==y||h!==y.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,l=y,h=y.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new te(new ps(2,2),new ei({name:"BackgroundMaterial",uniforms:vs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ft.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||h!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,l=y,h=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,v){x.getRGB(Nl,Th(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,v,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,d(o,a)},render:g,addToRenderList:M,dispose:m}}function R_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,P,O,L,k){let W=!1,z=h(C,L,O,P);r!==z&&(r=z,u(r.object)),W=p(C,L,O,k),W&&g(C,L,O,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(C,P,O,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function u(C){return i.bindVertexArray(C)}function l(C){return i.deleteVertexArray(C)}function h(C,P,O,L){let k=L.wireframe===!0,W=n[P.id];W===void 0&&(W={},n[P.id]=W);let z=C.isInstancedMesh===!0?C.id:0,se=W[z];se===void 0&&(se={},W[z]=se);let q=se[O.id];q===void 0&&(q={},se[O.id]=q);let j=q[k];return j===void 0&&(j=f(c()),q[k]=j),j}function f(C){let P=[],O=[],L=[];for(let k=0;k<t;k++)P[k]=0,O[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,P,O,L){let k=r.attributes,W=P.attributes,z=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let ie=k[q],Ee=W[q];if(Ee===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),ie===void 0||ie.attribute!==Ee||Ee&&ie.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(C,P,O,L){let k={},W=P.attributes,z=0,se=O.getAttributes();for(let q in se)if(se[q].location>=0){let ie=W[q];ie===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let Ee={};Ee.attribute=ie,ie&&ie.data&&(Ee.data=ie.data),k[q]=Ee,z++}r.attributes=k,r.attributesNum=z,r.index=L}function M(){let C=r.newAttributes;for(let P=0,O=C.length;P<O;P++)C[P]=0}function d(C){m(C,0)}function m(C,P){let O=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;O[C]=1,L[C]===0&&(i.enableVertexAttribArray(C),L[C]=1),k[C]!==P&&(i.vertexAttribDivisor(C,P),k[C]=P)}function x(){let C=r.newAttributes,P=r.enabledAttributes;for(let O=0,L=P.length;O<L;O++)P[O]!==C[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function v(C,P,O,L,k,W,z){z===!0?i.vertexAttribIPointer(C,P,O,k,W):i.vertexAttribPointer(C,P,O,L,k,W)}function y(C,P,O,L){M();let k=L.attributes,W=O.getAttributes(),z=P.defaultAttributeValues;for(let se in W){let q=W[se];if(q.location>=0){let j=k[se];if(j===void 0&&(se==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),se==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let ie=j.normalized,Ee=j.itemSize,We=e.get(j);if(We===void 0)continue;let $=We.buffer,Me=We.type,Re=We.bytesPerElement,He=Me===i.INT||Me===i.UNSIGNED_INT||j.gpuType===Ja;if(j.isInterleavedBufferAttribute){let ve=j.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,It=j.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Xe=0;Xe<q.locationSize;Xe++)m(q.location+Xe,ve.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Xe=0;Xe<q.locationSize;Xe++)d(q.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Xe=0;Xe<q.locationSize;Xe++)v(q.location+Xe,Ee/q.locationSize,Me,ie,ze*Re,(It+Ee/q.locationSize*Xe)*Re,He)}else{if(j.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve,j.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ve=0;ve<q.locationSize;ve++)d(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<q.locationSize;ve++)v(q.location+ve,Ee/q.locationSize,Me,ie,Ee*Re,Ee/q.locationSize*ve*Re,He)}}else if(z!==void 0){let ie=z[se];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(q.location,ie);break;case 3:i.vertexAttrib3fv(q.location,ie);break;case 4:i.vertexAttrib4fv(q.location,ie);break;default:i.vertexAttrib1fv(q.location,ie)}}}}x()}function b(){D();for(let C in n){let P=n[C];for(let O in P){let L=P[O];for(let k in L){let W=L[k];for(let z in W)l(W[z].object),delete W[z];delete L[k]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let O in P){let L=P[O];for(let k in L){let W=L[k];for(let z in W)l(W[z].object),delete W[z];delete L[k]}}delete n[C.id]}function _(C){for(let P in n){let O=n[P];for(let L in O){let k=O[L];if(k[C.id]===void 0)continue;let W=k[C.id];for(let z in W)l(W[z].object),delete W[z];delete k[C.id]}}}function S(C){for(let P in n){let O=n[P],L=C.isInstancedMesh===!0?C.id:0,k=O[L];if(k!==void 0){for(let W in k){let z=k[W];for(let se in z)l(z[se].object),delete z[se];delete k[W]}delete O[L],Object.keys(O).length===0&&delete n[P]}}}function D(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:d,disableUnusedAttributes:x}}function C_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,l){l!==0&&(i.drawArraysInstanced(n,c,u,l),t.update(u,n,l))}function a(c,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,l);let f=0;for(let p=0;p<l;p++)f+=u[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function P_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Xn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=c(u);l!==u&&(Be("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,maxSamples:b,samples:T}}function I_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new pn,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=l(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,M=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!d)r?l(null):u();else{let x=r?0:n,v=x*4,y=m.clippingState||null;c.value=y,y=l(g,f,v,p);for(let b=0;b!==v;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,f,p,g){let M=h!==null?h.length:0,d=null;if(M!==0){if(d=c.value,g!==!0||d===null){let m=p+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,y=p;v!==M;++v,y+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(d,y),d[y+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}function ef(i,e,t){return new So(i,{minFilter:vi,generateMipmaps:e,type:qn,colorSpace:Ir,depthBuffer:t})}function bo(i,e,t){return new ei({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:_n,blending:ms,depthTest:!1,depthWrite:!1})}function O_(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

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
	`)}function B_(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`)}function k_(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D_}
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
	`)}function tf(){return bo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return bo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Za||p===$a)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let M=new So(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",u),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Za||p===$a,M=p===_s||p===cr;if(g||M){let d=t.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ul(i)),d=g?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let x=f.image;return g&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new Ul(i)),d=g?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",l),d.texture):null}}}return f}function a(f,p){return p===Za?f.mapping=_s:p===$a&&(f.mapping=cr),f}function c(f){let p=0,g=6;for(let M=0;M<g;M++)f[M]!==void 0&&p++;return p===g}function u(f){let p=f.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function l(f){let p=f.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function z_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function l(g){let M=g.attributes;for(let d in M)e.update(M[d],i.ARRAY_BUFFER)}function h(g){let M=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let x=M!==null?M.array.length:d.array.length/3-1,v=d.count>=65535?Br:Or,y=new v(Math.ceil(x/3)*6,1),b=y.array;if(M!==null){let _=M.array;m=M.version;for(let S=0,D=0;S<x;S+=3){let R=_[S+0],C=_[S+1],P=_[S+2];b[D++]=R,b[D++]=C,b[D++]=C,b[D++]=P,b[D++]=P,b[D++]=R}}else{m=d.version;for(let _=0,S=0;_<x;_+=3){let D=_+0,R=_+1,C=_+2;b[S++]=D,b[S++]=R,b[S++]=R,b[S++]=C,b[S++]=C,b[S++]=D}}y.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function f(g){let M=r.get(g);if(M){let d=g.index;d!==null&&M.version<d.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:u,update:l,getWireframeAttribute:f,dispose:p}}function V_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function u(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function l(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let M=0;for(let d=0;d<p;d++)M+=f[d];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function W_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,c){let u=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==h){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),M===!0&&(v=3);let y=a.attributes.position.count*v,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*h),_=new Nr(T,y,b,h);_.type=Xn,_.needsUpdate=!0;let S=v*4;for(let R=0;R<h;R++){let C=d[R],P=m[R],O=x[R],L=y*b*4*R;for(let k=0;k<C.count;k++){let W=k*S;p===!0&&(s.fromBufferAttribute(C,k),T[L+W+0]=s.x,T[L+W+1]=s.y,T[L+W+2]=s.z,T[L+W+3]=0),g===!0&&(s.fromBufferAttribute(P,k),T[L+W+4]=s.x,T[L+W+5]=s.y,T[L+W+6]=s.z,T[L+W+7]=0),M===!0&&(s.fromBufferAttribute(O,k),T[L+W+8]=s.x,T[L+W+9]=s.y,T[L+W+10]=s.z,T[L+W+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new re(y,b)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function q_(i,e,t,n,s){let r=new WeakMap;function o(u){let l=s.render.frame,h=u.geometry,f=e.get(u,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let p=u.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function a(){r=new WeakMap}function c(u){let l=u.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}function Z_(i,e,t,n,s,r){let o=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,u=null,l=new Wt;l.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new pt([0,2,0,0,2,0],2));let h=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new te(l,h),p=new ro(-1,1,1,-1,0,1),g=null,M=null,d=!1,m,x=null,v=[],y=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),c!==null&&c.setSize(b,T);for(let _=0;_<v.length;_++){let S=v[_];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){v=b,y=v.length>0&&v[0].isRenderPass===!0;let T=o.width,_=o.height;v.length>0&&a===null&&(a=new An(T,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}),c=new An(T,_,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(D=>D.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Mi(T,_),r===!0&&(u.format=Si,u.type=xs)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let D=0;D<v.length;D++){let R=v[D];R.setSize&&R.setSize(T,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(b,T){if(d||b.toneMapping===ti&&v.length===0)return!1;if(x=T,T!==null){let _=T.width,S=T.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=ti,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=m,d=!0;let _=o,S=a;for(let D=0;D<v.length;D++){let R=v[D];R.enabled!==!1&&(R.render(b,S,_,T),R.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(g!==b.outputColorSpace||M!==b.toneMapping){g=b.outputColorSpace,M=b.toneMapping,h.defines={},ft.getTransfer(g)===vt&&(h.defines.SRGB_TRANSFER="");let D=Y_[M];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(f,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bl(i,e){let t=rf[e];t===void 0&&(t=new Int32Array(e),rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;lf.set(n),i.uniformMatrix2fv(this.addr,!1,lf),qt(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;af.set(n),i.uniformMatrix3fv(this.addr,!1,af),qt(t,n)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;of.set(n),i.uniformMatrix4fv(this.addr,!1,of),qt(t,n)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function kl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(Tf):r=wf,t.setTexture2D(e||r,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cf,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(Af):r=Pf,t.setTextureCube(e||r,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rf,s)}function px(i){switch(i){case 5126:return $_;case 35664:return K_;case 35665:return J_;case 35666:return j_;case 35674:return Q_;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}function mx(i,e){i.uniform1fv(this.addr,e)}function gx(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function _x(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function xx(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function yx(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mx(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sx(i,e){i.uniform1iv(this.addr,e)}function bx(i,e){i.uniform2iv(this.addr,e)}function Ex(i,e){i.uniform3iv(this.addr,e)}function wx(i,e){i.uniform4iv(this.addr,e)}function Tx(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Rx(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Px(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kl(Tf):o=wf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cf,r[o])}function Lx(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kl(Af):o=Pf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Dx(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Rf,r[o])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return xx;case 35674:return yx;case 35675:return Mx;case 35676:return vx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function cf(i,e){i.seq.push(e),i.map[e.id]=e}function Fx(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",u=r[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===s){cf(t,u===void 0?new Dh(a,i,e):new Nh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Fh(a),cf(t,h)),t=h}}}function hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function kx(i){ft._getMatrix(df,ft.workingColorSpace,i);let e=`mat3( ${df.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bx(i.getShaderSource(e),a)}else return r}function Hx(i,e){let t=kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Gx(i,e){let t=zx[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Vx(){ft.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function vo(i){return i!==""}function ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Uh(i){return i.replace(Yx,Zx)}function Zx(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}function mf(i){return i.replace($x,Kx)}function Kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function jx(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ey(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ty[i.combine]||"ENVMAP_BLENDING_NONE"}function iy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=jx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=ey(t),h=ny(t),f=Wx(t),p=Xx(r),g=s.createProgram(),M,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vo).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vo).join(`
`),d.length>0&&(d+=`
`)):(M=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),d=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?st.tonemapping_pars_fragment:"",t.toneMapping!==ti?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),o=Uh(o),o=ff(o,t),o=pf(o,t),a=Uh(a),a=ff(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+M+o,v=m+d+a,y=hf(s,s.VERTEX_SHADER,x),b=hf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,y),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(b)||"",L=C.trim(),k=P.trim(),W=O.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,b);else{let q=uf(s,y,"vertex"),j=uf(s,b,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+q+`
`+j)}else L!==""?Be("WebGLProgram: Program Info Log:",L):(k===""||W==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:L,vertexShader:{log:k,prefix:M},fragmentShader:{log:W,prefix:d}})}s.deleteShader(y),s.deleteShader(b),_=new dr(s,g),S=qx(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Ux)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}function ry(i){return i===Zi||i===xo||i===yo}function oy(i,e,t,n,s,r){let o=new $s,a=new Oh,c=new Set,u=[],l=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,D,R,C,P){let O=R.fog,L=C.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||k,W),se=f[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Be("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=j!==void 0?j.length:0,Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let We,$,Me,Re;if(se){let Se=ii[se];We=Se.vertexShader,$=Se.fragmentShader}else{We=_.vertexShader,$=_.fragmentShader;let Se=a.getVertexShaderStage(_),bt=a.getFragmentShaderStage(_);a.update(_,Se,bt),Me=Se.id,Re=bt.id}let He=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ze=C.isInstancedMesh===!0,It=C.isBatchedMesh===!0,Xe=!!_.map,rt=!!_.matcap,at=!!z,ne=at&&z.isPMREMTexture===!0,ue=!!_.aoMap,ce=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,et=!!_.displacementMap,Fe=!!_.emissiveMap,lt=!!_.metalnessMap,ht=!!_.roughnessMap,_t=_.anisotropy>0,B=_.clearcoat>0,Ht=_.diffuseRoughness>0,ot=_.dispersion>0,Et=_.retroreflectivity>0,ge=_.iridescence>0,Ot=_.sheen>0,Ge=_.transmission>0,Ze=_t&&!!_.anisotropyMap,I=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,oe=Ht&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,he=ge&&!!_.iridescenceThicknessMap,_e=Ot&&!!_.sheenColorMap,K=Ot&&!!_.sheenRoughnessMap,J=!!_.specularMap,fe=!!_.specularColorMap,N=!!_.specularIntensityMap,Q=Ge&&!!_.transmissionMap,Y=Ge&&!!_.thicknessMap,pe=!!_.gradientMap,le=!!_.alphaMap,de=_.alphaTest>0,Ue=!!_.alphaHash,it=!!_.extensions,ae=ti;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Oe=ne?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,tt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:$,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:It,batchingColor:It&&C._colorsTexture!==null,instancing:ze,instancingColor:ze&&C.instanceColor!==null,instancingMorph:ze&&C.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:rt,envMap:at,envMapMode:at&&z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Oe.length-1:null,envMapSize:ne?Oe[0].width:null,aoMap:ue,lightMap:ce,bumpMap:Ae,normalMap:ye,displacementMap:et,emissiveMap:Fe,normalMapObjectSpace:ye&&_.normalMapType===Iu,normalMapTangentSpace:ye&&_.normalMapType===Dl,packedNormalMap:ye&&_.normalMapType===Dl&&ry(_.normalMap.format),metalnessMap:lt,roughnessMap:ht,anisotropy:_t,anisotropyMap:Ze,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Ht,diffuseRoughnessMap:oe,dispersion:ot,retroreflection:Et,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Ot,sheenColorMap:_e,sheenRoughnessMap:K,specularMap:J,specularColorMap:fe,specularIntensityMap:N,transmission:Ge,transmissionMap:Q,thicknessMap:Y,gradientMap:pe,opaque:_.transparent===!1&&_.blending===lr&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:Ue,combine:_.combine,mapUv:Xe&&p(_.map.channel),aoMapUv:ue&&p(_.aoMap.channel),lightMapUv:ce&&p(_.lightMap.channel),bumpMapUv:Ae&&p(_.bumpMap.channel),normalMapUv:ye&&p(_.normalMap.channel),displacementMapUv:et&&p(_.displacementMap.channel),emissiveMapUv:Fe&&p(_.emissiveMap.channel),metalnessMapUv:lt&&p(_.metalnessMap.channel),roughnessMapUv:ht&&p(_.roughnessMap.channel),anisotropyMapUv:Ze&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:fe&&p(_.specularColorMap.channel),specularIntensityMapUv:N&&p(_.specularIntensityMap.channel),transmissionMapUv:Q&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:le&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||_t),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Xe||le),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ft.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:Fe&&_.emissiveMap.isVideoTexture===!0&&ft.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function M(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(d(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function d(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let S=f[_.type],D;if(S){let R=ii[S];D=Ku.clone(R.uniforms)}else D=_.uniforms;return D}function v(_,S){let D=l.get(S);return D!==void 0?++D.usedTimes:(D=new iy(i,S,_,s),u.push(D),l.set(S,D)),D}function y(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),l.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:v,releaseProgram:y,releaseShaderCache:b,programs:u,dispose:T}}function ay(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ly(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,M,d,m){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:d,group:m},i[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=g,x.materialVariant=o(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=d,x.group=m),e++,x}function c(f,p,g,M,d,m,x){x.reversedDepth===!0&&(d=-d);let v=a(f,p,g,M,d,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function u(f,p,g,M,d,m){let x=a(f,p,g,M,d,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function l(f,p){t.length>1&&t.sort(f||ly),n.length>1&&n.sort(p||_f),s.length>1&&s.sort(p||_f)}function h(){for(let f=e,p=i.length;f<p;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:h,sort:l}}function cy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xf,i.set(n,[o])):s>=r.length?(o=new xf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Je};break;case"SpotLight":t={position:new F,direction:new F,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function fy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function py(i){let e=new hy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new F);let s=new F,r=new Tt,o=new Tt;function a(u){let l=0,h=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let p=0,g=0,M=0,d=0,m=0,x=0,v=0,y=0,b=0,T=0,_=0,S=0,D=0,R=0;u.sort(fy);for(let P=0,O=u.length;P<O;P++){let L=u[P],k=L.color,W=L.intensity,z=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=k.r*W,h+=k.g*W,f+=k.b*W;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],W);R++}else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=se;let Ee=j.getViewportCount();for(let We=0;We<Ee;We++)n.sunShadowMatrix[M+We]=j.getMatrix(We),n.sunShadowCascade[M+We]=j._cascadeData[We];M+=Ee,g++}n.sun[p]=q,p++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.directionalShadow[d]=ie,n.directionalShadowMap[d]=se,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(W),q.distance=z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;let j=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,j.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[x]=j.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=se,_++}x++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(k).multiplyScalar(W),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=q,v++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let j=L.shadow,ie=t.get(L);ie.shadowIntensity=j.intensity,ie.shadowBias=j.bias,ie.shadowNormalBias=j.normalBias,ie.shadowRadius=j.radius,ie.shadowMapSize=j.mapSize,ie.shadowCameraNear=j.camera.near,ie.shadowCameraFar=j.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=se,n.pointShadowMatrix[m]=L.shadow.matrix,T++}n.point[m]=q,m++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(W),q.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[y]=q,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==p||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==v||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,C.sunLength=p,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=v,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=R,n.version=uy++)}function c(u,l){let h=0,f=0,p=0,g=0,M=0,d=0,m=l.matrixWorldInverse;for(let x=0,v=u.length;x<v;x++){let y=u[x];if(y.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let b=n.hemi[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}}}return{setup:a,setupView:c,state:n}}function yf(i){let e=new py(i),t=[],n=[],s=[];function r(h){l.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a}}function my(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yf(i),e.set(s,[a])):r>=o.length?(a=new yf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function My(i,e,t){let n=new Hi,s=new re,r=new re,o=new Nt,a=new Na,c=new Fa,u={},l=t.maxTextureSize,h={[Yi]:_n,[_n]:Yi,[hn]:hn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:gy,fragmentShader:_y}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new te(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ho;let m=this.type;this.render=function(T,_,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Ya&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ho);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ms),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=m!==this.type;O&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=T.length;L<k;L++){let W=T[L],z=W.shadow;if(z===void 0){Be("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();s.multiply(se),r.copy(z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/se.y),s.y=r.y*se.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ar){if(W.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new An(s.x,s.y,{format:Zi,type:qn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Mi(s.x,s.y,Xn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt}else W.isPointLight?(z.map=new So(s.x),z.map.depthTexture=new Hr(s.x,Wn)):(z.map=new An(s.x,s.y),z.map.depthTexture=new Mi(s.x,s.y,Wn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=gi,this.type===ho?(z.map.depthTexture.compareFunction=q?xh:_h,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,S);let ie=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Ee=0;Ee<j;Ee++){let We=z.getCamera(Ee);if(W.isPointLight){let $=z.camera,Me=z.matrix,Re=W.distance||$.far;Re!==$.far&&($.far=Re,$.updateProjectionMatrix()),Mo.setFromMatrixPosition(W.matrixWorld),$.position.copy(Mo),Lh.copy($.position),Lh.add(xy[Ee]),$.up.copy(yy[Ee]),$.lookAt(Lh),$.updateMatrixWorld(),Me.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Mf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Mf,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(z.map),i.clear());let $=z.getViewport(Ee);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),P.viewport(o)}n=z.getFrustum(Ee),y(_,S,We,W,ie,this.type)}z.isPointLightShadow!==!0&&this.type===ar&&x(z,S),z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(D,R,C)};function x(T,_){let S=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new An(s.x,s.y,{format:Zi,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,S,p,M,null)}function v(T,_,S,D){let R=null,C=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)R=C;else if(R=S.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=R.uuid,O=_.uuid,L=u[P];L===void 0&&(L={},u[P]=L);let k=L[O];k===void 0&&(k=R.clone(),L[O]=k,_.addEventListener("dispose",b)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,D===ar?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=i.properties.get(R);P.light=S}return R}function y(T,_,S,D,R,C){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===ar)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let L=e.update(T),k=T.material;if(Array.isArray(k)){let W=L.groups;for(let z=0,se=W.length;z<se;z++){let q=W[z],j=k[q.materialIndex];if(j&&j.visible){let ie=v(T,j,D,C);T.onBeforeShadow(i,T,_,S,L,ie,q),i.renderBufferDirect(S,null,L,ie,T,q),T.onAfterShadow(i,T,_,S,L,ie,q)}}}else if(k.visible){let W=v(T,k,D,C);T.onBeforeShadow(i,T,_,S,L,W,null),i.renderBufferDirect(S,null,L,W,T,null),T.onAfterShadow(i,T,_,S,L,W,null)}}let O=T.children;for(let L=0,k=O.length;L<k;L++)y(O[L],_,S,D,R,C)}function b(T){T.target.removeEventListener("dispose",b);for(let S in u){let D=u[S],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function vy(i,e){function t(){let N=!1,Q=new Nt,Y=null,pe=new Nt(0,0,0,0);return{setMask:function(le){Y!==le&&!N&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){N=le},setClear:function(le,de,Ue,it,ae){ae===!0&&(le*=it,de*=it,Ue*=it),Q.set(le,de,Ue,it),pe.equals(Q)===!1&&(i.clearColor(le,de,Ue,it),pe.copy(Q))},reset:function(){N=!1,Y=null,pe.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,Y=null,pe=null,le=null;return{setReversed:function(de){if(Q!==de){let Ue=e.get("EXT_clip_control");de?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Q=de;let it=le;le=null,this.setClear(it)}},getReversed:function(){return Q},setTest:function(de){de?ve(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(de){Y!==de&&!N&&(i.depthMask(de),Y=de)},setFunc:function(de){if(Q&&(de=Gu[de]),pe!==de){switch(de){case ha:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=de}},setLocked:function(de){N=de},setClear:function(de){le!==de&&(le=de,Q&&(de=1-de),i.clearDepth(de))},reset:function(){N=!1,Y=null,pe=null,le=null,Q=!1}}}function s(){let N=!1,Q=null,Y=null,pe=null,le=null,de=null,Ue=null,it=null,ae=null;return{setTest:function(Oe){N||(Oe?ve(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Oe){Q!==Oe&&!N&&(i.stencilMask(Oe),Q=Oe)},setFunc:function(Oe,tt,Se){(Y!==Oe||pe!==tt||le!==Se)&&(i.stencilFunc(Oe,tt,Se),Y=Oe,pe=tt,le=Se)},setOp:function(Oe,tt,Se){(de!==Oe||Ue!==tt||it!==Se)&&(i.stencilOp(Oe,tt,Se),de=Oe,Ue=tt,it=Se)},setLocked:function(Oe){N=Oe},setClear:function(Oe){ae!==Oe&&(i.clearStencil(Oe),ae=Oe)},reset:function(){N=!1,Q=null,Y=null,pe=null,le=null,de=null,Ue=null,it=null,ae=null}}}let r=new t,o=new n,a=new s,c={},u=new WeakMap,l={},h={},f={},p=new WeakMap,g=[],M=null,d=!1,m=null,x=null,v=null,y=null,b=null,T=null,_=null,S=new Je(0,0,0),D=0,R=!1,C=null,P=null,O=null,L=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,se=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=se>=2);let j=null,ie={},Ee=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),$=new Nt().fromArray(Ee),Me=new Nt().fromArray(We);function Re(N,Q,Y,pe){let le=new Uint8Array(4),de=i.createTexture();i.bindTexture(N,de),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<Y;Ue++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Q+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return de}let He={};He[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Ws),Ae(!1),ye(Kc),ve(i.CULL_FACE),ue(ms);function ve(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function ze(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function It(N,Q){return f[N]!==Q?(i.bindFramebuffer(N,Q),f[N]=Q,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Xe(N,Q){let Y=g,pe=!1;if(N){Y=p.get(Q),Y===void 0&&(Y=[],p.set(Q,Y));let le=N.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ue=le.length;de<Ue;de++)Y[de]=i.COLOR_ATTACHMENT0+de;Y.length=le.length,pe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,pe=!0);pe&&i.drawBuffers(Y)}function rt(N){return M!==N?(i.useProgram(N),M=N,!0):!1}let at={[gs]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};at[uu]=i.MIN,at[fu]=i.MAX;let ne={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(N,Q,Y,pe,le,de,Ue,it,ae,Oe){if(N===ms){d===!0&&(ze(i.BLEND),d=!1);return}if(d===!1&&(ve(i.BLEND),d=!0),N!==cu){if(N!==m||Oe!==R){if((x!==gs||b!==gs)&&(i.blendEquation(i.FUNC_ADD),x=gs,b=gs),Oe)switch(N){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",N);break}else switch(N){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",N);break}v=null,y=null,T=null,_=null,S.set(0,0,0),D=0,m=N,R=Oe}return}le=le||Q,de=de||Y,Ue=Ue||pe,(Q!==x||le!==b)&&(i.blendEquationSeparate(at[Q],at[le]),x=Q,b=le),(Y!==v||pe!==y||de!==T||Ue!==_)&&(i.blendFuncSeparate(ne[Y],ne[pe],ne[de],ne[Ue]),v=Y,y=pe,T=de,_=Ue),(it.equals(S)===!1||ae!==D)&&(i.blendColor(it.r,it.g,it.b,ae),S.copy(it),D=ae),m=N,R=!1}function ce(N,Q){N.side===hn?ze(i.CULL_FACE):ve(i.CULL_FACE);let Y=N.side===_n;Q&&(Y=!Y),Ae(Y),N.blending===lr&&N.transparent===!1?ue(ms):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;a.setTest(pe),pe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ye(N){N!==au?(ve(i.CULL_FACE),N!==P&&(N===Kc?i.cullFace(i.BACK):N===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),P=N}function et(N){N!==O&&(z&&i.lineWidth(N),O=N)}function Fe(N,Q,Y){N?(ve(i.POLYGON_OFFSET_FILL),(L!==Q||k!==Y)&&(L=Q,k=Y,o.getReversed()&&(Q=-Q,Y=-Y),i.polygonOffset(Q,Y))):ze(i.POLYGON_OFFSET_FILL)}function lt(N){N?ve(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function ht(N){N===void 0&&(N=i.TEXTURE0+W-1),j!==N&&(i.activeTexture(N),j=N)}function _t(N,Q,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+W-1:Y=j);let pe=ie[Y];pe===void 0&&(pe={type:void 0,texture:void 0},ie[Y]=pe),(pe.type!==N||pe.texture!==Q)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(N,Q||He[N]),pe.type=N,pe.texture=Q)}function B(){let N=ie[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function Ze(){try{i.texStorage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){Ye("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){Ye("WebGLState:",N)}}function oe(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ee(N,Q){h[N]!==Q&&(i.pixelStorei(N,Q),h[N]=Q)}function he(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function _e(N){Me.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Me.copy(N))}function K(N,Q){let Y=u.get(Q);Y===void 0&&(Y=new WeakMap,u.set(Q,Y));let pe=Y.get(N);pe===void 0&&(pe=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,pe,pe),Y.set(N,pe))}function J(N,Q,Y){let le=u.get(Q).get(N);c[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),c[le]=Y)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},h={},j=null,ie={},f={},c={},p=new WeakMap,g=[],M=null,d=!1,m=null,x=null,v=null,y=null,b=null,T=null,_=null,S=new Je(0,0,0),D=0,R=!1,C=null,P=null,O=null,L=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:ze,bindFramebuffer:It,drawBuffers:Xe,useProgram:rt,setBlending:ue,setMaterial:ce,setFlipSided:Ae,setCullFace:ye,setLineWidth:et,setPolygonOffset:Fe,setScissorTest:lt,activeTexture:ht,bindTexture:_t,unbindTexture:B,compressedTexImage2D:Ht,compressedTexImage3D:ot,texImage2D:E,texImage3D:G,pixelStorei:ee,getParameter:oe,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Ze,texStorage3D:I,texSubImage2D:Et,texSubImage3D:ge,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ge,scissor:he,viewport:_e,reset:fe}}function Sy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new re,l=new WeakMap,h=new Set,f,p=new WeakMap,g=new Set,M=new FinalizationRegistry(I=>g.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return d?new OffscreenCanvas(I,E):Dr("canvas")}function x(I,E,G){let oe=1,ee=Ze(I);if((ee.width>G||ee.height>G)&&(oe=G/Math.max(ee.width,ee.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(oe*ee.width),_e=Math.floor(oe*ee.height);f===void 0&&(f=m(he,_e));let K=E?m(he,_e):f;return K.width=he,K.height=_e,K.getContext("2d").drawImage(I,0,0,he,_e),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+_e+")."),K}else return"data"in I&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function v(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,E,G,oe,ee,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.R16_EXT),G===i.SHORT&&_e&&(K=_e.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),E===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.RG16_EXT),G===i.SHORT&&_e&&(K=_e.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&(K=_e.RGB16_EXT),G===i.SHORT&&_e&&(K=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let J=he?Lr:ft.getTransfer(ee);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=J===vt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&(K=_e.RGBA16_EXT),G===i.SHORT&&_e&&(K=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(I,E){let G;return I?E===null||E===Wn||E===xs?G=i.DEPTH24_STENCIL8:E===Xn?G=i.DEPTH32F_STENCIL8:E===hr&&(G=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wn||E===xs?G=i.DEPTH_COMPONENT24:E===Xn?G=i.DEPTH_COMPONENT32F:E===hr&&(G=i.DEPTH_COMPONENT16),G}function S(I,E){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function D(I){let E=new WeakRef(I);n.get(I).__ref=E,g.add(E),M.register(I,E,E)}function R(I){let E=n.get(I).__ref;E!==void 0&&(g.delete(E),M.unregister(E))}function C(I){O(I.target)}function P(I){L(I.target)}function O(I){I.removeEventListener("dispose",C),R(I),W(I),I.isVideoTexture&&l.delete(I),I.isHTMLTexture&&h.delete(I)}function L(I){I.removeEventListener("dispose",P),R(I),se(I)}function k(){for(let I of g){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):O(E))}g.clear(),h.clear()}function W(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,oe=p.get(G);if(oe){let ee=oe[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(I),Object.keys(oe).length===0&&p.delete(G)}n.remove(I)}function z(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,oe=p.get(G);delete oe[E.__cacheKey],o.memory.textures--}function se(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&O(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let he=0;he<E.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(E.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=I.textures;for(let ee=0,he=oe.length;ee<he;ee++){let _e=n.get(oe[ee]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(oe[ee])}n.remove(I)}let q=0;function j(){q=0}function ie(){return q}function Ee(I){q=I}function We(){let I=q;return I>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function $(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Me(I,E){let G=n.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let oe=I.image;if(oe===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Re(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ce(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function He(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ce(G,I,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function ve(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Ae(G,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let ze={[Oi]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},It={[jt]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Xe={[Du]:i.NEVER,[yh]:i.ALWAYS,[Nu]:i.LESS,[_h]:i.LEQUAL,[Fu]:i.EQUAL,[xh]:i.GEQUAL,[Uu]:i.GREATER,[Ou]:i.NOTEQUAL};function rt(I,E){if(E.type===Xn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===Ka||E.magFilter===fo||E.magFilter===vi||E.minFilter===mn||E.minFilter===Ka||E.minFilter===fo||E.minFilter===vi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ze[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ze[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ze[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,It[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,It[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==fo&&E.minFilter!==vi||E.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function at(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),D(E));let oe=E.source,ee=p.get(oe);ee===void 0&&(ee={},p.set(oe,ee));let he=$(E);if(he!==I.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[he].usedTimes++;let _e=ee[I.__cacheKey];_e!==void 0&&(ee[I.__cacheKey].usedTimes--,_e.usedTimes===0&&z(E)),I.__cacheKey=he,I.__webglTexture=ee[he].texture}return G}function ne(I,E,G){return Math.floor(Math.floor(I/G)/E)}function ue(I,E,G,oe){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,oe,E.data);else{he.sort((N,Q)=>N.start-Q.start);let _e=0;for(let N=1;N<he.length;N++){let Q=he[_e],Y=he[N],pe=Q.start+Q.count,le=ne(Y.start,E.width,4),de=ne(Q.start,E.width,4);Y.start<=pe+1&&le===de&&ne(Y.start+Y.count-1,E.width,4)===le?Q.count=Math.max(Q.count,Y.start+Y.count-Q.start):(++_e,he[_e]=Y)}he.length=_e+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,Q=he.length;N<Q;N++){let Y=he[N],pe=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),de=pe%E.width,Ue=Math.floor(pe/E.width),it=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,de,Ue,it,ae,G,oe,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ce(I,E,G){let oe=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=i.TEXTURE_3D);let ee=at(I,E),he=E.source;t.bindTexture(oe,I.__webglTexture,i.TEXTURE0+G);let _e=n.get(he);if(he.version!==_e.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=ft.getPrimaries(ft.workingColorSpace),Oe=E.colorSpace===bi?null:ft.getPrimaries(E.colorSpace),tt=E.colorSpace===bi||ae===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let J=x(E.image,!1,s.maxTextureSize);J=Ge(E,J);let fe=r.convert(E.format,E.colorSpace),N=r.convert(E.type),Q=T(E.internalFormat,fe,N,E.normalized,E.colorSpace,E.isVideoTexture);rt(oe,E);let Y,pe=E.mipmaps,le=E.isVideoTexture!==!0,de=_e.__version===void 0||ee===!0,Ue=he.dataReady,it=S(E,J);if(E.isDepthTexture)Q=_(E.format===Si,E.type),de&&(le?t.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,fe,N,null));else if(E.isDataTexture)if(pe.length>0){le&&de&&t.texStorage2D(i.TEXTURE_2D,it,Q,pe[0].width,pe[0].height);for(let ae=0,Oe=pe.length;ae<Oe;ae++)Y=pe[ae],le?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,N,Y.data):t.texImage2D(i.TEXTURE_2D,ae,Q,Y.width,Y.height,0,fe,N,Y.data);E.generateMipmaps=!1}else le?(de&&t.texStorage2D(i.TEXTURE_2D,it,Q,J.width,J.height),Ue&&ue(E,J,fe,N)):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,fe,N,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,Q,pe[0].width,pe[0].height,J.depth);for(let ae=0,Oe=pe.length;ae<Oe;ae++)if(Y=pe[ae],E.format!==Yn)if(fe!==null)if(le){if(Ue)if(E.layerUpdates.size>0){let tt=Ch(Y.width,Y.height,E.format,E.type);for(let Se of E.layerUpdates){let bt=Y.data.subarray(Se*tt/Y.data.BYTES_PER_ELEMENT,(Se+1)*tt/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Se,Y.width,Y.height,1,fe,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,fe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Q,Y.width,Y.height,J.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,fe,N,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Q,Y.width,Y.height,J.depth,0,fe,N,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&de&&t.texStorage2D(i.TEXTURE_2D,it,Q,pe[0].width,pe[0].height);for(let ae=0,Oe=pe.length;ae<Oe;ae++)Y=pe[ae],E.format!==Yn?fe!==null?le?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Q,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,fe,N,Y.data):t.texImage2D(i.TEXTURE_2D,ae,Q,Y.width,Y.height,0,fe,N,Y.data)}else if(E.isDataArrayTexture)if(le){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,Q,J.width,J.height,J.depth),Ue)if(E.layerUpdates.size>0){let ae=Ch(J.width,J.height,E.format,E.type);for(let Oe of E.layerUpdates){let tt=J.data.subarray(Oe*ae/J.data.BYTES_PER_ELEMENT,(Oe+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,J.width,J.height,1,fe,N,tt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,N,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,fe,N,J.data);else if(E.isData3DTexture)le?(de&&t.texStorage3D(i.TEXTURE_3D,it,Q,J.width,J.height,J.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,N,J.data)):t.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,fe,N,J.data);else if(E.isFramebufferTexture){if(de)if(le)t.texStorage2D(i.TEXTURE_2D,it,Q,J.width,J.height);else{let ae=J.width,Oe=J.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,Q,ae,Oe,0,fe,N,null),ae>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),h.add(E),ae.onpaint=Oe=>{let tt=Oe.changedElements;for(let Se of h)tt.includes(Se.image)&&(Se.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let tt=i.RGBA,Se=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Se,bt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&de){let ae=Ze(pe[0]);t.texStorage2D(i.TEXTURE_2D,it,Q,ae.width,ae.height)}for(let ae=0,Oe=pe.length;ae<Oe;ae++)Y=pe[ae],le?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,N,Y):t.texImage2D(i.TEXTURE_2D,ae,Q,fe,N,Y);E.generateMipmaps=!1}else if(le){if(de){let ae=Ze(J);t.texStorage2D(i.TEXTURE_2D,it,Q,ae.width,ae.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,N,J)}else t.texImage2D(i.TEXTURE_2D,0,Q,fe,N,J);v(E)&&E.mipmapsAutoUpdate===!0&&y(oe),_e.__version=he.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ae(I,E,G){if(E.image.length!==6)return;let oe=at(I,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let he=n.get(ee);if(ee.version!==he.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let _e=ft.getPrimaries(ft.workingColorSpace),K=E.colorSpace===bi?null:ft.getPrimaries(E.colorSpace),J=E.colorSpace===bi||_e===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let Se=0;Se<6;Se++)!fe&&!N?Q[Se]=x(E.image[Se],!0,s.maxCubemapSize):Q[Se]=N?E.image[Se].image:E.image[Se],Q[Se]=Ge(E,Q[Se]);let Y=Q[0],pe=r.convert(E.format,E.colorSpace),le=r.convert(E.type),de=T(E.internalFormat,pe,le,E.normalized,E.colorSpace),Ue=E.isVideoTexture!==!0,it=he.__version===void 0||oe===!0,ae=ee.dataReady,Oe=S(E,Y);rt(i.TEXTURE_CUBE_MAP,E);let tt;if(E.isDepthTexture){if(de=_(E.format===Si,E.type),it)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,Y.width,Y.height,0,pe,le,null)}else if(fe){Ue&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,Y.width,Y.height);for(let Se=0;Se<6;Se++){tt=Q[Se].mipmaps;for(let bt=0;bt<tt.length;bt++){let $t=tt[bt];E.format!==Yn?pe!==null?Ue?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,$t.width,$t.height,pe,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,de,$t.width,$t.height,0,$t.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,$t.width,$t.height,pe,le,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,de,$t.width,$t.height,0,pe,le,$t.data)}}}else{if(tt=E.mipmaps,Ue&&it){tt.length>0&&Oe++;let Se=Ze(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Q[Se].width,Q[Se].height,pe,le,Q[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,Q[Se].width,Q[Se].height,0,pe,le,Q[Se].data);for(let bt=0;bt<tt.length;bt++){let Ci=tt[bt].image[Se].image;Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,Ci.width,Ci.height,pe,le,Ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,de,Ci.width,Ci.height,0,pe,le,Ci.data)}}else{Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,pe,le,Q[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,pe,le,Q[Se]);for(let bt=0;bt<tt.length;bt++){let $t=tt[bt];Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,pe,le,$t.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,de,pe,le,$t.image[Se])}}}v(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ye(I,E,G,oe,ee,he){let _e=r.convert(G.format,G.colorSpace),K=r.convert(G.type),J=T(G.internalFormat,_e,K,G.normalized,G.colorSpace),fe=n.get(E),N=n.get(G);if(N.__renderTarget=E,!fe.__hasExternalTextures){let Q=Math.max(1,E.width>>he),Y=Math.max(1,E.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,J,Q,Y,E.depth,0,_e,K,null):t.texImage2D(ee,he,J,Q,Y,0,_e,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ee,N.__webglTexture,0,Et(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ee,N.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let oe=E.depthTexture,ee=oe&&oe.isDepthTexture?oe.type:null,he=_(E.stencilBuffer,ee),_e=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),he,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,I)}else{let oe=E.textures;for(let ee=0;ee<oe.length;ee++){let he=oe[ee],_e=r.convert(he.format,he.colorSpace),K=r.convert(he.type),J=T(he.internalFormat,_e,K,he.normalized,he.colorSpace);ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),J,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),J,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,J,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(I,E,G){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let he=oe?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),oe?ve(E.depthTexture,0):Me(E.depthTexture,0);let _e=ee.__webglTexture,K=Et(E),J=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=E.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===gi)ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,_e,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,_e,0);else if(E.depthTexture.format===Si)ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,_e,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ee)};oe.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=oe}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Fe(E.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?Fe(E.__webglFramebuffer[0],I,0):Fe(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=i.createRenderbuffer(),et(E.__webglDepthbuffer[oe],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),et(E.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,E,G){let oe=n.get(I);E!==void 0&&ye(oe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&lt(I)}function _t(I){let E=I.texture,G=n.get(I),oe=n.get(E);I.addEventListener("dispose",P),D(I);let ee=I.textures,he=I.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=E.version,o.memory.textures++),he){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let J=0;J<E.mipmaps.length;J++)G.__webglFramebuffer[K][J]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let K=0,J=ee.length;K<J;K++){let fe=n.get(ee[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ge(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let J=ee[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let fe=r.convert(J.format,J.colorSpace),N=r.convert(J.type),Q=T(J.internalFormat,fe,N,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),Y=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),rt(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)ye(G.__webglFramebuffer[K][J],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ye(G.__webglFramebuffer[K],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let K=0,J=ee.length;K<J;K++){let fe=ee[K],N=n.get(fe),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),rt(Q,fe),ye(G.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+K,Q,0),v(fe)&&y(Q)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),rt(K,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)ye(G.__webglFramebuffer[J],I,E,i.COLOR_ATTACHMENT0,K,J);else ye(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,K,0);v(E)?y(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function B(I){let E=I.textures;for(let G=0,oe=E.length;G<oe;G++){let ee=E[G];if(v(ee)&&ee.mipmapsAutoUpdate===!0){let he=b(I),_e=n.get(ee).__webglTexture;t.bindTexture(he,_e),y(he),t.unbindTexture()}}}let Ht=[];function ot(I){if(I.samples>0){if(ge(I)===!1){let E=I.textures,G=I.width,oe=I.height,ee=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(I),K=E.length>1;if(K)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,ee,i.NEAREST),c===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ht.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function ge(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(I){let E=o.render.frame;l.get(I)!==E&&(l.set(I,E),I.update())}function Ge(I,E){let G=I.colorSpace,oe=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ir&&G!==bi&&(ft.getTransfer(G)===vt?(oe!==Yn||ee!==Mn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",G)),E}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=We,this.resetTextureUnits=j,this.getTextureUnits=ie,this.setTextureUnits=Ee,this.setTexture2D=Me,this.setTexture2DArray=Re,this.setTexture3D=He,this.setTextureCube=ve,this.rebindTextures=ht,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ge,this.dispose=k}function by(i,e){function t(n,s=bi){let r,o=ft.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===dh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===Yn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===_o)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ll||n===cl||n===hl||n===dl||n===xo||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ll)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===Ml||n===vl||n===Sl||n===bl||n===El||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===yo||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Ay(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Th(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),l(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),M(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,x,v):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===_n&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===_n&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=e.get(m),v=x.envMap,y=x.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(If),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,x,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=v*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function M(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ry(i,e,t,n){let s={},r={};function o(x,v){let y=v.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,v){let y=s[x.id];y===void 0&&(g(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",d));let b=v.program;n.updateUBOMapping(x,b);let T=e.render.frame;r[x.id]!==T&&(u(x),r[x.id]=T)}function c(x){let v=i.createBuffer(),y=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function u(x){let v=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,_=y.length;T<_;T++){let S=y[T];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)l(S[D],T,D,b);else l(S,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(x,v,y,b){if(f(x,v,y,b)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){let R=_[D],C=M(R,!0);h(R,x.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function h(x,v,y){typeof x=="number"||typeof x=="boolean"?v[y]=x:x.isMatrix3?(v[y]=x.elements[0],v[y+1]=x.elements[1],v[y+2]=x.elements[2],v[y+3]=0,v[y+4]=x.elements[3],v[y+5]=x.elements[4],v[y+6]=x.elements[5],v[y+7]=0,v[y+8]=x.elements[6],v[y+9]=x.elements[7],v[y+10]=x.elements[8],v[y+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-y),y):x.toArray(v,y)}function f(x,v,y,b){let T=x.value,_=v+"_"+y;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);let S=b[_],D=!1;for(let R=0;R<T.length;R++)p(T[R],S,R)===!0&&(D=!0);return D}return p(T,b,_)}function p(x,v,y){if(v[y]===void 0)return typeof x=="number"||typeof x=="boolean"?v[y]=x:ArrayBuffer.isView(x)?v[y]=x.slice():v[y]=x.clone(),!0;{let b=v[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return v[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function g(x){let v=x.uniforms,y=0,b=16;for(let _=0,S=v.length;_<S;_++){let D=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,C=D.length;R<C;R++){let P=D[R],O=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(v[_])||Array.isArray(P.value),k=y;for(let z=0,se=O.length;z<se;z++){let q=O[z],j=M(q,L),ie=y%b,Ee=ie%j.boundary,We=ie+Ee;y+=Ee,We!==0&&b-We<j.storage&&(y+=b-We),z===0&&(k=y),y+=j.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}let T=y%b;return T>0&&(y+=b-T),x.__size=y,x.__cache={},this}function M(x,v){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let v=x.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}function Py(){return ni===null&&(ni=new Sa(Cy,16,16,Zi,qn),ni.name="DFG_LUT",ni.minFilter=mn,ni.magFilter=mn,ni.wrapS=jn,ni.wrapT=jn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Ym,Zm,$m,Km,Jm,jm,Qm,e0,t0,n0,i0,s0,r0,o0,a0,l0,c0,h0,d0,u0,f0,p0,m0,g0,_0,x0,y0,M0,v0,S0,b0,E0,w0,T0,A0,R0,C0,P0,I0,L0,D0,N0,F0,U0,O0,B0,k0,H0,z0,G0,V0,W0,X0,q0,Y0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,dg,ug,fg,pg,mg,gg,_g,xg,yg,Mg,vg,Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Og,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,d_,u_,f_,p_,m_,g_,__,x_,y_,M_,v_,S_,b_,E_,w_,st,be,ii,Nl,T_,Sf,So,Qu,L_,D_,bf,Ef,N_,F_,U_,Ul,Y_,wf,Tf,Af,Rf,Cf,Pf,sf,rf,of,af,lf,Dh,Nh,Fh,Ih,dr,Ux,Ox,df,zx,Fl,Yx,$x,Jx,Qx,ty,sy,Oh,Bh,uy,gy,_y,xy,yy,Mf,Mo,Lh,Ey,wy,kh,Hh,Ty,If,Cy,ni,Ol,zh=is(()=>{Ph();Ph();Ym=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,_0=`vec3 transformedNormal = objectNormal;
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
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,x_=`#define TOON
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
}`,y_=`#define TOON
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
}`,M_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 color;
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
}`,E_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Ym,alphahash_pars_fragment:Zm,alphamap_fragment:$m,alphamap_pars_fragment:Km,alphatest_fragment:Jm,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:o0,bumpmap_pars_fragment:a0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:d0,color_fragment:u0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:_0,displacementmap_pars_vertex:x0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:v0,colorspace_fragment:S0,colorspace_pars_fragment:b0,envmap_fragment:E0,envmap_common_pars_fragment:w0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:P0,fog_fragment:I0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:U0,lights_pars_begin:O0,lights_toon_fragment:k0,lights_toon_pars_fragment:H0,lights_phong_fragment:z0,lights_phong_pars_fragment:G0,lights_physical_fragment:V0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:dg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:vg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:Eg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Fg,specularmap_fragment:Ug,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Hg,transmission_pars_fragment:zg,uv_pars_fragment:Gg,uv_pars_vertex:Vg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:$g,cube_vert:Kg,cube_frag:Jg,depth_vert:jg,depth_frag:Qg,distance_vert:e_,distance_frag:t_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:o_,meshbasic_frag:a_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:d_,meshnormal_vert:u_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:__,meshtoon_vert:x_,meshtoon_frag:y_,points_vert:M_,points_frag:v_,shadow_vert:S_,shadow_frag:b_,sprite_vert:E_,sprite_frag:w_},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ii={basic:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:dn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:dn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:dn([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:dn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:dn([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:dn([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:dn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:dn([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ii.physical={uniforms:dn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};Nl={r:0,b:0,g:0},T_=new Tt,Sf=new $e;Sf.set(-1,0,0,0,1,0,0,0,1);So=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ms});r.uniforms.tEquirect.value=t;let o=new te(s,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=mn),new rr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qu=256,L_=3,D_=20,bf=256,Ef=16,N_=3,F_=new F,U_=new Je,Ul=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new te(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=F_}=r,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(U_));let d=new rr(n,s,l);return d.position.copy(a),d.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=M,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,bh(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===cr?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-L_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_s||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O_(),this._integrationMaterial=B_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-N_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(bf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};Y_={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};wf=new gn,Tf=new Mi(1,1),Af=new Hr(1),Rf=new Nr,Cf=new va,Pf=new kr,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nx(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Fx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Ux=37297,Ox=0;df=new $e;zx={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[uo]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[oh]:"Custom"};Fl=new F;Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;$x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Jx={[ho]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};Qx={[cr]:"ENVMAP_MODE_REFRACTION"};ty={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};sy=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bh(e),t.set(e,n)),n}},Bh=class{constructor(e){this.id=sy++,this.code=e,this.usedTimes=0}};uy=0;gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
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
}`,xy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],yy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mf=new Tt,Mo=new F,Lh=new F;Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:Ey,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new te(new ps(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,u=null,l=null,h=null,f=null,p=null,g=null,M=typeof XRWebGLBinding<"u",d=new kh,m={},x=t.getContextAttributes(),v=null,y=null,b=[],T=[],_=new re,S=null,D=null,R=new cn;R.viewport=new Nt;let C=new cn;C.viewport=new Nt;let P=[R,C],O=new qa,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Me=b[$];return Me===void 0&&(Me=new Ks,b[$]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function($){let Me=b[$];return Me===void 0&&(Me=new Ks,b[$]=Me),Me.getGripSpace()},this.getHand=function($){let Me=b[$];return Me===void 0&&(Me=new Ks,b[$]=Me),Me.getHandSpace()};function W($){let Me=T.indexOf($.inputSource);if(Me===-1)return;let Re=b[Me];Re!==void 0&&(Re.update($.inputSource,$.frame,u||o),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let $=0;$<b.length;$++){let Me=T[$];Me!==null&&(T[$]=null,b[$].disconnect(Me))}L=null,k=null,d.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(v),p=null,f=null,h=null,s=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,He=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?Si:gi,He=x.stencil?xs:Wn);let ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new An(f.textureWidth,f.textureHeight,{format:Yn,type:Mn,depthTexture:new Mi(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new An(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function se($){for(let Me=0;Me<$.removed.length;Me++){let Re=$.removed[Me],He=T.indexOf(Re);He>=0&&(T[He]=null,b[He].disconnect(Re))}for(let Me=0;Me<$.added.length;Me++){let Re=$.added[Me],He=T.indexOf(Re);if(He===-1){for(let ze=0;ze<b.length;ze++)if(ze>=T.length){T.push(Re),He=ze;break}else if(T[ze]===null){T[ze]=Re,He=ze;break}if(He===-1)break}let ve=b[He];ve&&ve.connect(Re)}}function q($,Me){Me===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Me.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Me=$.near,Re=$.far;d.texture!==null&&(d.depthNear>0&&(Me=d.depthNear),d.depthFar>0&&(Re=d.depthFar)),O.near=C.near=R.near=Me,O.far=C.far=R.far=Re,(L!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,k=O.far),O.layers.mask=$.layers.mask|6,R.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let He=$.parent,ve=O.cameras;q(O,He);for(let ze=0;ze<ve.length;ze++)q(ve[ze],He);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),j($,O,He)};function j($,Me,Re){Re===null?$.matrix.copy(Me.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(Me.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Me.projectionMatrix),$.projectionMatrixInverse.copy(Me.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(O)},this.getCameraTexture=function($){return m[$]};let ie=null;function Ee($,Me){if(l=Me.getViewerPose(u||o),g=Me,l!==null){let Re=l.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let He=!1;Re.length!==O.cameras.length&&(O.cameras.length=0,He=!0);for(let Xe=0;Xe<Re.length;Xe++){let rt=Re[Xe],at=null;if(p!==null)at=p.getViewport(rt);else{let ue=h.getViewSubImage(f,rt);at=ue.viewport,Xe===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let ne=P[Xe];ne===void 0&&(ne=new cn,ne.layers.enable(Xe),ne.viewport=new Nt,P[Xe]=ne),ne.matrix.fromArray(rt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(rt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(at.x,at.y,at.width,at.height),Xe===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),He===!0&&O.cameras.push(ne)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let Xe=h.getDepthInformation(Re[0]);Xe&&Xe.isValid&&Xe.texture&&d.init(Xe,s.renderState)}if(ve&&ve.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<Re.length;Xe++){let rt=Re[Xe].camera;if(rt){let at=m[rt];at||(at=new zr,m[rt]=at);let ne=h.getCameraImage(rt);at.sourceTexture=ne}}}}for(let Re=0;Re<b.length;Re++){let He=T[Re],ve=b[Re];He!==null&&ve!==void 0&&ve.update(He,Me,u||o)}ie&&ie($,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),g=null}let We=new vf;We.setAnimationLoop(Ee),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Ty=new Tt,If=new $e;If.set(-1,0,0,0,1,0,0,0,1);Cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;Ol=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=p,d=new Set([nl,tl,el]),m=new Set([Mn,Wn,hr,xs,ja,Qa]),x=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,T=null,_=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,P=null,O=null,L=null,k=null;this._outputColorSpace=nn;let W=0,z=0,se=null,q=-1,j=null,ie=new Nt,Ee=new Nt,We=null,$=new Je(0),Me=0,Re=t.width,He=t.height,ve=1,ze=null,It=null,Xe=new Nt(0,0,Re,He),rt=new Nt(0,0,Re,He),at=!1,ne=new Hi,ue=new ba,ce=!1,Ae=!1,ye=new Tt,et=new F,Fe=new Nt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function _t(){return se===null?ve:1}let B=n;function Ht(w,U){return t.getContext(w,U)}let ot,Et,ge,Ot,Ge,Ze,I,E,G,oe,ee,he,_e,K,J,fe,N,Q,Y,pe,le,de,Ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let U="webgl2";if(B=Ht(U,w),B===null)throw Ht(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ye("WebGLRenderer: "+w.message),w}function it(){ot=new z_(B),ot.init(),le=new by(B,ot),Et=new P_(B,ot,e,le),ge=new vy(B,ot),Et.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),O=B.createFramebuffer(),L=B.createFramebuffer(),k=B.createFramebuffer(),Ot=new W_(B),Ge=new ay,Ze=new Sy(B,ot,ge,Ge,Et,le,Ot),I=new H_(R),E=new qm(B),de=new R_(B,E),G=new G_(B,E,Ot,de),oe=new q_(B,G,E,de,Ot),Q=new X_(B,Et,Ze),J=new I_(Ge),ee=new oy(R,I,ot,Et,de,J),he=new Ay(R,Ge),_e=new cy,K=new my(ot),N=new A_(R,I,ge,oe,g,c),fe=new My(R,oe,Et),Ue=new Ry(B,Ot,Et,ge),Y=new C_(B,ot,Ot),pe=new V_(B,ot,Ot),Ot.programs=ee.programs,R.capabilities=Et,R.extensions=ot,R.properties=Ge,R.renderLists=_e,R.shadowMap=fe,R.state=ge,R.info=Ot}M!==Mn&&(D=new Z_(M,t.width,t.height,a,s,r));let ae=new Hh(R,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w!==void 0&&(ve=w,this.setSize(Re,He,!1))},this.getSize=function(w){return w.set(Re,He)},this.setSize=function(w,U,X=!0){if(ae.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,He=U,t.width=Math.floor(w*ve),t.height=Math.floor(U*ve),X===!0&&(t.style.width=w+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Re*ve,He*ve).floor()},this.setDrawingBufferSize=function(w,U,X){Re=w,He=U,ve=X,t.width=Math.floor(w*X),t.height=Math.floor(U*X),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(M===Mn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ie)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,U,X,H){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,U,X,H),ge.viewport(ie.copy(Xe).multiplyScalar(_t()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,U,X,H){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,U,X,H),ge.scissor(Ee.copy(rt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(w){ge.setScissorTest(at=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){It=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,X=!0){let H=0;if(w){let V=!1;if(se!==null){let xe=se.texture.format;V=d.has(xe)}if(V){let xe=se.texture.type,Pe=m.has(xe),me=N.getClearColor(),we=N.getClearAlpha(),De=me.r,Ke=me.g,dt=me.b;Pe?(x[0]=De,x[1]=Ke,x[2]=dt,x[3]=we,B.clearBufferuiv(B.COLOR,0,x)):(v[0]=De,v[1]=Ke,v[2]=dt,v[3]=we,B.clearBufferiv(B.COLOR,0,v))}else H|=B.COLOR_BUFFER_BIT}U&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),_e.dispose(),K.dispose(),Ze.dispose(),Ge.dispose(),I.dispose(),oe.dispose(),G.dispose(),de.dispose(),Ue.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",md),ae.removeEventListener("sessionend",gd),es.stop()};function Oe(w){w.preventDefault(),vh("WebGLRenderer: Context Lost."),C=!0}function tt(){vh("WebGLRenderer: Context Restored."),C=!1;let w=Ot.autoReset,U=fe.enabled,X=fe.autoUpdate,H=fe.needsUpdate,V=fe.type;it(),Ot.autoReset=w,fe.enabled=U,fe.autoUpdate=X,fe.needsUpdate=H,fe.type=V}function Se(w){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function bt(w){let U=w.target;U.removeEventListener("dispose",bt),$t(U)}function $t(w){Ci(w),Ge.remove(w)}function Ci(w){let U=Ge.get(w).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,X,H,V,xe){U===null&&(U=lt);let Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=yp(w,U,X,H,V);ge.setMaterial(H,Pe);let we=X.index,De=1;if(H.wireframe===!0){if(we=G.getWireframeAttribute(X),we===void 0)return;De=2}let Ke=X.drawRange,dt=X.attributes.position,Ie=Ke.start*De,ut=(Ke.start+Ke.count)*De;xe!==null&&(Ie=Math.max(Ie,xe.start*De),ut=Math.min(ut,(xe.start+xe.count)*De)),we!==null?(Ie=Math.max(Ie,0),ut=Math.min(ut,we.count)):dt!=null&&(Ie=Math.max(Ie,0),ut=Math.min(ut,dt.count));let zt=ut-Ie;if(zt<0||zt===1/0)return;de.setup(V,H,me,X,we);let Ct,wt=Y;if(we!==null&&(Ct=E.get(we),wt=pe,wt.setIndex(Ct)),V.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*_t()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(V.isLine){let rn=H.linewidth;rn===void 0&&(rn=1),ge.setLineWidth(rn*_t()),V.isLineSegments?wt.setMode(B.LINES):V.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else V.isPoints?wt.setMode(B.POINTS):V.isSprite&&wt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))wt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let rn=V._multiDrawStarts,Le=V._multiDrawCounts,fn=V._multiDrawCount,yt=we?E.get(we).bytesPerElement:1,ts=Ge.get(H).currentProgram.getUniforms();for(let on=0;on<fn;on++)ts.setValue(B,"_gl_DrawID",on),wt.render(rn[on]/yt,Le[on])}else if(V.isInstancedMesh)wt.renderInstances(Ie,zt,V.count);else if(X.isInstancedBufferGeometry){let rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,rn);wt.renderInstances(Ie,zt,Le)}else wt.render(Ie,zt)};function pd(w,U,X,H){P!==null&&w.isNodeMaterial&&P.setObject(H,w),ce===!0&&J.setState(w,X,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,yr(w,U,H),w.side=Yi,w.needsUpdate=!0,yr(w,U,H),w.side=hn):yr(w,U,H)}this.compile=function(w,U,X=null){X===null&&(X=w),P!==null&&P.renderStart(w,U,X),T=K.get(X),T.init(U),S.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Ae),ce===!0&&J.setGlobalState(this.clippingPlanes,U),P!==null&&fe.render(T.state.shadowsArray,X,U);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let me=xe[Pe];pd(me,X,U,V),H.add(me)}else pd(xe,X,U,V),H.add(xe)}),T=S.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(w,U,X=null){let H=this.compile(w,U,X);return new Promise(V=>{function xe(){if(H.forEach(function(Pe){let we=Ge.get(Pe).currentProgram;(we===void 0||we.isReady())&&H.delete(Pe)}),H.size===0){V(w);return}setTimeout(xe,10)}ot.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let uc=null;function _p(w){uc&&uc(w)}function md(){es.stop()}function gd(){es.start()}let es=new vf;es.setAnimationLoop(_p),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(w){uc=w,ae.setAnimationLoop(w),w===null?es.stop():es.start()},ae.addEventListener("sessionstart",md),ae.addEventListener("sessionend",gd),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(w,U);let X=ae.enabled===!0&&ae.isPresenting===!0,H=D!==null&&(se===null||X)&&D.begin(R,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,U,se),T=K.get(w,S.length),T.init(U),T.state.textureUnits=Ze.getTextureUnits(),S.push(T),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ue.setFromArrayCamera(U):ne.setFromProjectionMatrix(ye,Dn,U.reversedDepth),Ae=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Ae),b=_e.get(w,_.length),b.init(),_.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&fc(Pe,U,-1/0,R.sortObjects)}fc(w,U,0,R.sortObjects),b.finish(),P!==null&&P.updateLights(T.state.lightsArray),R.sortObjects===!0&&b.sort(ze,It),ht=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ht&&N.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();let V=T.state.shadowsArray;if(fe.render(V,w,U),ce===!0&&J.endShadows(),(H&&D.hasRenderPass())===!1){let Pe=b.opaque,me=b.transmissive;if(T.setupLights(),U.isArrayCamera){let we=U.cameras;if(me.length>0)for(let De=0,Ke=we.length;De<Ke;De++){let dt=we[De];xd(Pe,me,w,dt)}ht&&N.render(w);for(let De=0,Ke=we.length;De<Ke;De++){let dt=we[De];_d(b,w,dt,dt.viewport)}}else me.length>0&&xd(Pe,me,w,U),ht&&N.render(w),_d(b,w,U)}se!==null&&z===0&&(Ze.updateMultisampleRenderTarget(se),Ze.updateRenderTargetMipmap(se)),H&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,U),de.resetDefaultState(),q=-1,j=null,S.pop(),S.length>0?(T=S[S.length-1],Ze.setTextureUnits(T.state.textureUnits),ce===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,P!==null&&P.renderEnd()};function fc(w,U,X,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Pe=U.isArrayCamera?ue:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){H&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let me=oe.update(w),we=w.material;we.visible&&b.push(w,me,we,X,Fe.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=U.isArrayCamera?ue:ne;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let me=oe.update(w),we=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Fe.copy(me.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){let De=me.groups;for(let Ke=0,dt=De.length;Ke<dt;Ke++){let Ie=De[Ke],ut=we[Ie.materialIndex];ut&&ut.visible&&b.push(w,me,ut,X,Fe.z,Ie,U)}}else we.visible&&b.push(w,me,we,X,Fe.z,null,U)}}}let xe=w.children;for(let Pe=0,me=xe.length;Pe<me;Pe++)fc(xe[Pe],U,X,H)}function _d(w,U,X,H){let{opaque:V,transmissive:xe,transparent:Pe}=w;T.setupLightsView(X),ce===!0&&J.setGlobalState(R.clippingPlanes,X),H&&ge.viewport(ie.copy(H)),V.length>0&&Fo(V,U,X),xe.length>0&&Fo(xe,U,X),Pe.length>0&&Fo(Pe,U,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function xd(w,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ie=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new An(1,1,{generateMipmaps:!0,type:Ie?qn:Mn,minFilter:vi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let xe=T.state.transmissionRenderTarget[H.id],Pe=H.viewport||ie;xe.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),we=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor($),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),ht&&N.render(X);let Ke=R.toneMapping;R.toneMapping=ti;let dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),ce===!0&&J.setGlobalState(R.clippingPlanes,H),Fo(w,X,H),Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ut=0,zt=U.length;ut<zt;ut++){let Ct=U[ut],{object:wt,geometry:rn,material:Le,group:fn}=Ct;if(Le.side===hn&&wt.layers.test(H.layers)){let yt=Le.side;Le.side=_n,Le.needsUpdate=!0,yd(wt,X,H,rn,Le,fn),Le.side=yt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe))}R.setRenderTarget(me,we,De),R.setClearColor($,Me),dt!==void 0&&(H.viewport=dt),R.toneMapping=Ke}function Fo(w,U,X){let H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,xe=w.length;V<xe;V++){let Pe=w[V],{object:me,geometry:we,group:De}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&H!==null&&(Ke=H),me.layers.test(X.layers)&&yd(me,U,X,we,Ke,De)}}function yd(w,U,X,H,V,xe){P!==null&&V.isNodeMaterial&&P.setObject(w,V),w.onBeforeRender(R,U,X,H,V,xe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,U,X,H,w,xe),V.transparent===!0&&V.side===hn&&V.forceSinglePass===!1?(V.side=_n,V.needsUpdate=!0,R.renderBufferDirect(X,U,H,V,w,xe),V.side=Yi,V.needsUpdate=!0,R.renderBufferDirect(X,U,H,V,w,xe),V.side=hn):R.renderBufferDirect(X,U,H,V,w,xe),w.onAfterRender(R,U,X,H,V,xe)}function Md(w){let U=0;for(let X of w)X.texture!==null&&U++;return U}function yr(w,U,X){U.isScene!==!0&&(U=lt);let H=Ge.get(w),V=T.state.lights,xe=T.state.shadowsArray,Pe=V.state.version,me=ee.getParameters(w,V.state,xe,U,X,T.state.lightProbeGridArray),we=ee.getProgramCacheKey(me),De=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=I.get(w.envMap||H.environment,Ke),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",bt),De=new Map,H.programs=De,H.programVariants=new Map);let dt=De.get(we);if(dt!==void 0){if(H.currentProgram===dt&&H.lightsStateVersion===Pe)return Sd(w,me),dt}else me.uniforms=ee.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,X,me),w.onBeforeCompile(me,R),dt=ee.acquireProgram(me,we),De.set(we,dt),H.uniforms=me.uniforms;let Ie=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=J.uniform),Sd(w,me),H.needsLights=vp(w),H.lightsStateVersion=Pe,H.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Md(T.state.lightProbeGridArray),H.currentProgram=dt,H.uniformsList=null,dt}function xp(w,U,X,H,V){let xe=Ge.get(w),Pe=xe.currentProgram.id+","+H+","+V,me=xe.programVariants.get(Pe);return me===void 0?(me=yr(w,U,X),xe.programVariants.set(Pe,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=H,xe.toneMapping=V),me}function vd(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=dr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Sd(w,U){let X=Ge.get(w);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function yp(w,U,X,H,V){U.isScene!==!0&&(U=lt),Ze.resetTextureUnits();let xe=U.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,me=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ft.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=I.get(H.envMap||Pe,we),Ke=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,dt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,zt=!!X.morphAttributes.color,Ct=ti;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=wt!==void 0?wt.length:0,Le=Ge.get(H),fn=T.state.lights;if(ce===!0&&(Ae===!0||w!==j)){let Ft=w===j&&H.id===q;J.setState(H,w,Ft)}let yt=!1,ts=!1;H.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==fn.state.version||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==De||H.fog===!0&&Le.fog!==xe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==Ke||Le.vertexTangents!==dt||Le.morphTargets!==Ie||Le.morphNormals!==ut||Le.morphColors!==zt||Le.morphTargetsCount!==rn||Le.numLightProbeGrids!==Md(T.state.lightProbeGridArray)?yt=!0:(Le.outputColorSpace!==me||Le.toneMapping!==Ct)&&(ts=!0):(yt=!0,Le.__version=H.version);let on=Le.currentProgram;(yt===!0||ts===!0)&&(on=ts===!0?xp(H,U,V,me,Ct):yr(H,U,V),P&&H.isNodeMaterial&&P.onUpdateProgram(H,on,Le));let Uo=!1,Pi=!1,ns=!1,mt=on.getUniforms(),tn=Le.uniforms;if(ge.useProgram(on.program)&&(Uo=!0,Pi=!0,ns=!0),H.id!==q&&(q=H.id,Pi=!0),Uo||j!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",w.projectionMatrix),mt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(B,et.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Pi=!0,ns=!0)}if(Le.needsLights&&(fn.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",fn.state.sunShadowMap,Ze),fn.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",fn.state.directionalShadowMap,Ze),fn.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",fn.state.spotShadowMap,Ze),fn.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",fn.state.pointShadowMap,Ze)),V.isSkinnedMesh){mt.setOptional(B,V,"bindMatrix"),mt.setOptional(B,V,"bindMatrixInverse");let Ft=V.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),mt.setValue(B,"boneTexture",Ft.boneTexture,Ze))}V.isBatchedMesh&&(mt.setOptional(B,V,"batchingTexture"),mt.setValue(B,"batchingTexture",V._matricesTexture,Ze),mt.setOptional(B,V,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",V._indirectTexture,Ze),mt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",V._colorsTexture,Ze));let kn=X.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Q.update(V,X,on),(Pi||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,mt.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(tn.envMapIntensity.value=U.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Py()),Pi){if(mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Mp(tn,ns),xe&&H.fog===!0&&he.refreshFogUniforms(tn,xe),he.refreshMaterialUniforms(tn,H,ve,He,T.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ft=y,Kt=0;for(let ci of T.state.lightProbeGridArray)ci.texture!==null&&(Ft.textures[Kt]=ci.texture,Ft.min[Kt]=ci.boundingBox.min,Ft.max[Kt]=ci.boundingBox.max,Ft.resolution[Kt]=ci.resolution,Kt++);for(let ci in Ft)Ft[ci].length=Kt;tn.probesSH.value=Ft.textures,tn.probesMin.value=Ft.min,tn.probesMax.value=Ft.max,tn.probesResolution.value=Ft.resolution}dr.upload(B,vd(Le),tn,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(dr.upload(B,vd(Le),tn,Ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(B,"center",V.center),mt.setValue(B,"modelViewMatrix",V.modelViewMatrix),mt.setValue(B,"normalMatrix",V.normalMatrix),mt.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Ft=H.uniformsGroups;for(let Kt=0,ci=Ft.length;Kt<ci;Kt++){let Ed=Ft[Kt];Ue.update(Ed,on),Ue.bind(Ed,on)}}return on}function Mp(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function vp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,U,X){let H=Ge.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=U,Ge.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let X=Ge.get(w);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,X=0){se=w,W=U,z=X;let H=null,V=!1,xe=!1;if(w){let me=Ge.get(w);if(me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),ie.copy(w.viewport),Ee.copy(w.scissor),We=w.scissorTest,ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(We),q=-1;return}else if(me.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(me.__hasExternalTextures)Ze.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(me.__boundDepthTexture!==Ke){if(Ke!==null&&Ge.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let De=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[U])?H=De[U][X]:H=De[U],V=!0):w.samples>0&&Ze.useMultisampledRTT(w)===!1?H=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[X]:H=De,ie.copy(w.viewport),Ee.copy(w.scissor),We=w.scissorTest}else ie.copy(Xe).multiplyScalar(ve).floor(),Ee.copy(rt).multiplyScalar(ve).floor(),We=at;if(X!==0&&(H=O),ge.bindFramebuffer(B.FRAMEBUFFER,H)&&ge.drawBuffers(w,H),ge.viewport(ie),ge.scissor(Ee),ge.setScissorTest(We),V){let me=Ge.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,X)}else if(xe){let me=U;for(let we=0;we<w.textures.length;we++){let De=Ge.get(w.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,De.__webglTexture,X,me)}}else if(w!==null&&X!==0){let me=Ge.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,X)}q=-1};function bd(w){let U=Ge.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=Et.textureFormatReadable(w.format),U.__typeReadable=Et.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,X,H,V,xe,Pe,me=0){if(!(w&&w.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we){ge.bindFramebuffer(B.FRAMEBUFFER,we);try{let De=w.textures[me],Ke=De.format,dt=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Ie=bd(De);if(Ie.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&X>=0&&X<=w.height-V&&B.readPixels(U,X,H,V,le.convert(Ke),le.convert(dt),xe)}finally{let De=se!==null?Ge.get(se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,U,X,H,V,xe,Pe,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=w.width-H&&X>=0&&X<=w.height-V){ge.bindFramebuffer(B.FRAMEBUFFER,we);let De=w.textures[me],Ke=De.format,dt=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Ie=bd(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(U,X,H,V,le.convert(Ke),le.convert(dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let zt=se!==null?Ge.get(se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,zt);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await zu(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(Ct),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,X=0){let H=Math.pow(2,-X),V=Math.floor(w.image.width*H),xe=Math.floor(w.image.height*H),Pe=U!==null?U.x:0,me=U!==null?U.y:0;Ze.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Pe,me,V,xe),ge.unbindTexture()},this.copyTextureToTexture=function(w,U,X=null,H=null,V=0,xe=0){let Pe,me,we,De,Ke,dt,Ie,ut,zt,Ct=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(X!==null)Pe=X.max.x-X.min.x,me=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Ke=X.min.y,dt=X.isBox3?X.min.z:0;else{let mt=Math.pow(2,-V);Pe=Math.floor(Ct.width*mt),me=Math.floor(Ct.height*mt),w.isDataArrayTexture?we=Ct.depth:w.isData3DTexture?we=Math.floor(Ct.depth*mt):we=1,De=0,Ke=0,dt=0}H!==null?(Ie=H.x,ut=H.y,zt=H.z):(Ie=0,ut=0,zt=0);let wt=le.convert(U.format),rn=le.convert(U.type),Le;U.isData3DTexture?(Ze.setTexture3D(U,0),Le=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ze.setTexture2DArray(U,0),Le=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(U,0),Le=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let fn=ge.getParameter(B.UNPACK_ROW_LENGTH),yt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),ts=ge.getParameter(B.UNPACK_SKIP_PIXELS),on=ge.getParameter(B.UNPACK_SKIP_ROWS),Uo=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,De),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);let Pi=w.isDataArrayTexture||w.isData3DTexture,ns=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let mt=Ge.get(w),tn=Ge.get(U),kn=Ge.get(mt.__renderTarget),Ft=Ge.get(tn.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,kn.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Kt=0;Kt<we;Kt++)Pi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,V,dt+Kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(U).__webglTexture,xe,zt+Kt)),B.blitFramebuffer(De,Ke,De+Pe,Ke+me,Ie,ut,Ie+Pe,ut+me,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ge.has(w)){let mt=Ge.get(w),tn=Ge.get(U);ge.bindFramebuffer(B.READ_FRAMEBUFFER,L),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let kn=0;kn<we;kn++)Pi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,V,dt+kn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,V),ns?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,xe,zt+kn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,xe),V!==0?B.blitFramebuffer(De,Ke,De+Pe,Ke+me,Ie,ut,Ie+Pe,ut+me,B.COLOR_BUFFER_BIT,B.NEAREST):ns?B.copyTexSubImage3D(Le,xe,Ie,ut,zt+kn,De,Ke,Pe,me):B.copyTexSubImage2D(Le,xe,Ie,ut,De,Ke,Pe,me);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ns?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Le,xe,Ie,ut,zt,Pe,me,we,wt,rn,Ct.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,xe,Ie,ut,zt,Pe,me,we,wt,Ct.data):B.texSubImage3D(Le,xe,Ie,ut,zt,Pe,me,we,wt,rn,Ct):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Ie,ut,Pe,me,wt,rn,Ct.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Ie,ut,Ct.width,Ct.height,wt,Ct.data):B.texSubImage2D(B.TEXTURE_2D,xe,Ie,ut,Pe,me,wt,rn,Ct);ge.pixelStorei(B.UNPACK_ROW_LENGTH,fn),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,ts),ge.pixelStorei(B.UNPACK_SKIP_ROWS,on),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Uo),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),ge.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ze.setTextureCube(w,0):w.isData3DTexture?Ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ze.setTexture2DArray(w,0):Ze.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){W=0,z=0,se=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function Dy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ny(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nf),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Uy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Vh)}function Oy(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function By(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nf))}function ky(i){this.enabled!==!1&&this._handleKeyDown(i)}function Hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Vh)}function zy(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function Gy(i){this.enabled!==!1&&i.preventDefault()}function Vy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Lf,Vh,Nf,Hl,Df,Ly,Yt,vn,Mt,Gh,zl,Ff=is(()=>{zh();Lf={type:"change"},Vh={type:"start"},Nf={type:"end"},Hl=new Bi,Df=new pn,Ly=Math.cos(70*Ms.DEG2RAD),Yt=new F,vn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gh=1e-6,zl=class extends co{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Tn,this._lastTargetPosition=new F,this._quat=new Tn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new or,this._sphericalDelta=new or,this._scale=1,this._panOffset=new F,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new F,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ny.bind(this),this._onPointerDown=Dy.bind(this),this._onPointerUp=Fy.bind(this),this._onContextMenu=Gy.bind(this),this._onMouseWheel=By.bind(this),this._onKeyDown=ky.bind(this),this._onTouchStart=Hy.bind(this),this._onTouchMove=zy.bind(this),this._onMouseDown=Uy.bind(this),this._onMouseMove=Oy.bind(this),this._interceptControlDown=Vy.bind(this),this._interceptControlUp=Wy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lf),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Yt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let u=new F(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<Ly?this.object.lookAt(this.target):(Df.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Df,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gh||this._lastTargetPosition.distanceToSquared(this.target)>Gh?(this.dispatchEvent(Lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Uf(i){return i.x1-i.x0>=i.y1-i.y0}function Gl(i=[],e,t=.254){return i.map(n=>{let s={...n};if(n.curtain||Number.isFinite(n.height)&&n.height<3)return s.modelledThicknessM=0,s;if(Uf(n))if(n.exterior&&n.y0<=1e-4)s.y1=s.y0+t;else if(n.exterior&&Number.isFinite(e)&&n.y1>=e-1e-4)s.y0=s.y1-t;else{let r=(n.y0+n.y1)/2;s.y0=r-t/2,s.y1=r+t/2}else if(n.exterior&&n.x0<0)s.x1=s.x0+t;else if(n.exterior&&n.x1>0)s.x0=s.x1-t;else{let r=(n.x0+n.x1)/2;s.x0=r-t/2,s.x1=r+t/2}return s.modelledThicknessM=t,s})}function fr(i=[],e=[],t=.254){let n=new Map(e.map(s=>[s.id,s]));return i.map(s=>{let r=n.get(s.wallId);if(!r)return{...s};let o=s.orientation==="H"?r.y1-r.y0:r.x1-r.x0,a={...s,thickness:r.modelledThicknessM||o||t};return s.orientation==="H"&&Number.isFinite(s.y)&&(a.y=(r.y0+r.y1)/2),s.orientation==="V"&&Number.isFinite(s.x)&&(a.x=(r.x0+r.x1)/2),a})}function Vl(i=[],e=[],t=[]){let n=(s,r,o,a,c,u)=>{let l=s[r];for(let h=0;h<e.length;h+=1){let f=e[h],p=t[h];if(Uf(f)!==(o==="y"))continue;let g=o==="x"?f.y0:f.x0,M=o==="x"?f.y1:f.x1;if(Math.min(u,M)-Math.max(c,g)<=1e-4)continue;let d=a==="low"?o==="x"?f.x1:f.y1:o==="x"?f.x0:f.y0;if(Math.abs(d-s[r])>.015)continue;let m=a==="low"?o==="x"?p.x1:p.y1:o==="x"?p.x0:p.y0;l=a==="low"?Math.max(l,m):Math.min(l,m)}return l};return i.map(s=>{let r=n(s,"x0","x","low",s.y0,s.y1),o=n(s,"x1","x","high",s.y0,s.y1),a=n(s,"y0","y","low",s.x0,s.x1),c=n(s,"y1","y","high",s.x0,s.x1);(o-r<.35||c-a<.35)&&({x0:r,x1:o,y0:a,y1:c}=s);let u=(s.x1-s.x0)*(s.y1-s.y0),l=(o-r)*(c-a),h=u>1e-4?l/u:1,f={...s,x0:r,x1:o,y0:a,y1:c};return Number.isFinite(s.areaOverrideSqM)&&(f.areaOverrideSqM=+(s.areaOverrideSqM*h).toFixed(2)),Number.isFinite(s.areaM2)&&(f.areaM2=+l.toFixed(2)),f})}function Of(i,e){let t={x0:Math.max(i.x0,e.x0),y0:Math.max(i.y0,e.y0),x1:Math.min(i.x1,e.x1),y1:Math.min(i.y1,e.y1)};return t.x1-t.x0>1e-4&&t.y1-t.y0>1e-4?t:null}function Xy(i,e){let t=Of(i,e);return t?[{x0:i.x0,x1:i.x1,y0:i.y0,y1:t.y0},{x0:i.x0,x1:i.x1,y0:t.y1,y1:i.y1},{x0:i.x0,x1:t.x0,y0:t.y0,y1:t.y1},{x0:t.x1,x1:i.x1,y0:t.y0,y1:t.y1}].filter(n=>n.x1-n.x0>1e-4&&n.y1-n.y0>1e-4):[i]}function qy(i){let e=i.filter(s=>s&&s.x1-s.x0>1e-4&&s.y1-s.y0>1e-4),t=[...new Set(e.flatMap(s=>[s.x0,s.x1]))].sort((s,r)=>s-r),n=0;for(let s=0;s<t.length-1;s+=1){let r=t[s],o=t[s+1],a=e.filter(h=>h.x0<o-1e-4&&h.x1>r+1e-4).map(h=>[h.y0,h.y1]).sort((h,f)=>h[0]-f[0]),c=0,u=null,l=null;a.forEach(([h,f])=>{u===null?(u=h,l=f):h<=l+1e-4?l=Math.max(l,f):(c+=l-u,u=h,l=f)}),u!==null&&(c+=l-u),n+=(o-r)*c}return n}function Wl(i=[],{bounds:e,exclusions:t=[]}={}){let n=i.filter(s=>s.modelledThicknessM>0).map(({x0:s,y0:r,x1:o,y1:a})=>({x0:s,y0:r,x1:o,y1:a}));return e&&(n=n.map(s=>Of(s,e)).filter(Boolean)),t.forEach(s=>{n=n.flatMap(r=>Xy(r,s))}),+qy(n).toFixed(3)}function Xl(i=[],e=.254){return i.map(t=>{let n=Number.isFinite(t.thickness)?t.thickness:e;return t.orientation==="H"?{x0:t.x0,x1:t.x1,y0:t.y-n/2,y1:t.y+n/2}:{x0:t.x-n/2,x1:t.x+n/2,y0:t.y0,y1:t.y1}})}var Wh=is(()=>{});function Yl(i="plan1"){let e=Ss(i),t=e.rooms.map(S=>{let D=+(S.x1-S.x0).toFixed(2),R=+(S.y1-S.y0).toFixed(2),C=+(S.areaOverrideSqM!==void 0?S.areaOverrideSqM:D*R).toFixed(2),P=+(C*10.76391).toFixed(1);return{...S,widthM:D,lengthM:R,areaSqM:C,areaSqFt:P}}),n=+t.reduce((S,D)=>S+D.areaSqM,0).toFixed(2),s=+(n*10.76391).toFixed(1),r=e.houseLengthM||Ne.lengthM,o=+(Ne.widthM*r).toFixed(2),a=+(o*10.76391).toFixed(1),c=+(Ne.porchWidthM*Ne.porchDepthM).toFixed(2),u=+(c*10.76391).toFixed(1),l=+(o+c).toFixed(2),h=+(l*10.76391).toFixed(1),f=+e.wallAreaSqM.toFixed(2),p=+(f*10.76391).toFixed(1),g=+(o-f).toFixed(2),M=+(g*10.76391).toFixed(1),d=+(g+c).toFixed(2),m=+(d*10.76391).toFixed(1),x=+(l/40.46856).toFixed(3),v=+(l/At.areaSqM*100).toFixed(1),y=+(At.areaSqM-l).toFixed(2),b=+(y*10.76391).toFixed(1),T=+(At.areaCents-x).toFixed(3),_=+(100-v).toFixed(1);return{roomStats:t,houseLengthM:r,carpetSqM:n,carpetSqFt:s,mainFootprintSqM:o,mainFootprintSqFt:a,porchSqM:c,porchSqFt:u,totalBuiltSqM:l,totalBuiltSqFt:h,wallThicknessIn:10,wallThicknessM:.254,wallSqM:f,wallSqFt:p,netIndoorSqM:g,netIndoorSqFt:M,netUsableSqM:d,netUsableSqFt:m,usedCents:x,usedPct:v,openSqM:y,openSqFt:b,openCents:T,openPct:_}}function Kh(i){let e=Math.round(i*39.3700787),t=Math.floor(e/12),n=e%12;return`${t}' ${n}"`}function Zy(i,e){if(e>=9)return i.map(s=>({...s}));let t={f_mbath_wc:{hy:-1,name:"Bath 1 WC"},f_mbath_sink:{hx:-.22,hy:-.98,name:"Bath 1 Vanity Sink"},f_bath2_wc:{hx:.07,hy:-.87,name:"Bath 2 WC"},f_bath2_sink:{hx:-.05,hy:-.84,name:"Bath 2 Vanity Sink"},f_bed2_bed:{hy:-.3},f_bed2_wardrobe:{hy:-.3},f_bed2_desk:{hy:-.4},f_bath3_wc:{hy:.21},f_bath3_sink:{hy:.21},f_laundry_set:{hy:-.17},f_master_bed:{name:'Bedroom 1 Queen Bed (75"\xD760")'},f_master_desk:{name:"Bedroom 1 Study Desk"},f_master_wardrobe:{name:"Bedroom 1 Wardrobe"},f_kids_bunk1:{name:'Bedroom 3 Queen Bed (75"\xD760")'},f_kids_desk1:{name:"Bedroom 3 Study Desk 1"},f_kids_desk2:{name:"Bedroom 3 Study Desk 2"}},n={f_mbath_wc:s=>s.hy>5,f_mbath_sink:s=>s.hy>5,f_bath2_wc:s=>s.hy>5,f_bath2_sink:s=>s.hy>5,f_bed2_bed:s=>s.hy>7.4,f_bed2_wardrobe:s=>s.hy>8.7,f_bed2_desk:s=>s.hy>7.5,f_bath3_wc:s=>s.hy<9.85,f_bath3_sink:s=>s.hy<9.85,f_laundry_set:s=>s.hy>10};return i.map(s=>{let r=t[s.id];if(!r)return{...s};let o=n[s.id]?.(s)??!0;return{...s,...o&&Number.isFinite(r.hx)?{hx:+(s.hx+r.hx).toFixed(2)}:{},...o&&Number.isFinite(r.hy)?{hy:+(s.hy+r.hy).toFixed(2)}:{},...r.name?{name:r.name}:{}}})}function Jh(i){let e=Math.max(0,Math.min(1,i/At.depthM));return(At.frontSouthM+(At.backNorthM-At.frontSouthM)*e)/2}function Ss(i="plan1"){let e=Eo[i]||Eo.plan1;if(!e._wallAdjusted){let t=e.houseLengthM||Ne.lengthM,n=e.walls,s=Gl(n,t);e.rooms=Vl(e.rooms,n,s),e.doors=fr(e.doors,s),e.windows=fr(e.windows,s),e.walls=s,e.wallThicknessM=.254,e.wallAreaSqM=Wl(s,{bounds:{x0:-Ne.widthM/2,x1:Ne.widthM/2,y0:0,y1:t},exclusions:Xl(e.doors)}),e._wallAdjusted=!0}return e}function Vf(){try{let i=new URLSearchParams(window.location.search).get("plan");if(i&&Eo[i])return localStorage.setItem(Xh,i),i;let e=localStorage.getItem(Xh);if(e&&Eo[e])return e}catch{}return"plan1"}function ed(i){let e=Eo[i]?i:"plan1";try{localStorage.setItem(Xh,e);let t=new URL(window.location.href);t.searchParams.set("plan",e),window.history.replaceState({},"",t.toString())}catch{}return e}function td(i="plan1"){let e=Ss(i),t=e.defaultFurniture;try{let n=localStorage.getItem(e.storageKey);if(!n&&e.id==="plan1"&&(n=localStorage.getItem(zf)),n){let s=JSON.parse(n),r=Number.isFinite(s?.layoutVersion)?s.layoutVersion:0,o=Number.isFinite(s?.architecture?.stair?.hx)?s.architecture.stair.hx:Fn.stair.hx,a=Number.isFinite(s?.architecture?.commonBath?.hx)?s.architecture.commonBath.hx:Fn.commonBath.hx,c=Number.isFinite(s?.architecture?.commonBath?.hy)?s.architecture.commonBath.hy:Fn.commonBath.hy,u=r<10,l=r<11,h=r<12,f=r<14,p=r<15,g=e.id==="plan1"&&r<16,M=r<17,d=e.id==="plan1"&&r<18||e.id==="plan2"&&r<19,m=Array.isArray(s?.furniture),x=m?s.furniture.find(P=>P.id==="f_kitchen_l"):null,v=e.id==="plan2"?{hx:1.875,hy:12.775,w:3.15,d:3.05,rotDeg:0}:{hx:-1.65,hy:10.72,w:3.55,d:3.32,rotDeg:0},y=u?a-.125:a,b=f?Fn.commonBath.hx:h?Math.max(1.775,Math.min(2.3,y-.05)):y,T=f?Fn.commonBath.hy:h?Math.max(5.5,Math.min(6.4,c-.3)):c,_=s?.openings&&typeof s.openings=="object"?Object.fromEntries(Object.entries(s.openings).filter(([,P])=>Number.isFinite(P?.offsetM)).map(([P,O])=>[P,{offsetM:O.offsetM}])):{},S=s?.electricalPoints&&typeof s.electricalPoints=="object"?Object.fromEntries(Object.entries(s.electricalPoints).filter(([,P])=>Number.isFinite(P?.hx)&&Number.isFinite(P?.hy)).map(([P,O])=>[P,{hx:O.hx,hy:O.hy}])):{};l&&(delete _.D6,delete _.D8),f&&(delete _.D7,delete _.W9,delete _.W16),g&&["D4","D5","D6","D8","D_KITCH","W3","W4","W7","W8","W11","W13","W15","V2"].forEach(P=>delete _[P]);let D=m?Zy(s.furniture,r):t.map(P=>({...P})),R=["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep","f_fridge","f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"],C=D.filter(P=>P.id!=="f_cbath_sink"&&P.id!=="f_kitchen_l"&&!(g&&P.id==="f_kids_desk2")).map(P=>{let O=u&&P.id==="f_cbath_wc"?{...P,hx:+(P.hx-.125).toFixed(2)}:{...P};if(f&&m&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].includes(P.id)){let L=t.find(k=>k.id===P.id);L&&(O={...L})}if((p||g)&&m&&R.includes(P.id)){let L=t.find(k=>k.id===P.id);L&&(O={...L})}if(l){let L=["f_bath3_wc","f_bath3_sink","f_laundry_set"].includes(P.id)?3.4666:["f_kids_bunk1","f_kids_desk1","f_kids_desk2","f_kids_ward1"].includes(P.id)?-1.9:0;L&&(O={...O,hy:+(O.hy+L).toFixed(2)})}return O});if(M){let P=x&&!p&&!g?x:v,O=Number.isFinite(P.w)&&P.w>0?P.w/v.w:1,L=Number.isFinite(P.d)&&P.d>0?P.d/v.d:1,k=(Number.isFinite(P.rotDeg)?P.rotDeg:0)*Math.PI/180;t.filter(z=>["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep"].includes(z.id)).forEach(z=>{let se=(z.hx-v.hx)*O*(P.flipX?-1:1),q=(z.hy-v.hy)*L,j={...z,hx:+(P.hx+se*Math.cos(k)-q*Math.sin(k)).toFixed(3),hy:+(P.hy+se*Math.sin(k)+q*Math.cos(k)).toFixed(3),w:+(z.w*O).toFixed(3),d:+(z.d*L).toFixed(3),rotDeg:(Number.isFinite(P.rotDeg)?P.rotDeg:0)+(z.rotDeg||0),flipX:!!P.flipX};["hobOffsetX","sinkOffsetX","boardOffsetX"].forEach(Ee=>{Number.isFinite(j[Ee])&&(j[Ee]*=O)}),["hobOffsetY","sinkOffsetY","boardOffsetY"].forEach(Ee=>{Number.isFinite(j[Ee])&&(j[Ee]*=L)});let ie=C.findIndex(Ee=>Ee.id===j.id);ie>=0?C[ie]=j:C.push(j)})}return f&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].forEach(P=>{if(C.some(L=>L.id===P))return;let O=t.find(L=>L.id===P);O&&C.push({...O})}),(p||g)&&R.forEach(P=>{if(C.some(L=>L.id===P))return;let O=t.find(L=>L.id===P);O&&C.push({...O})}),{layoutVersion:ql,housePlacement:{xOffsetM:Number.isFinite(s?.housePlacement?.xOffsetM)?s.housePlacement.xOffsetM:0,yOffsetM:Number.isFinite(s?.housePlacement?.yOffsetM)?s.housePlacement.yOffsetM:Ne.yOffsetM},architecture:{stair:{hx:f||d?Fn.stair.hx:u?Math.max(2.3,Math.min(2.4,o-.1)):o,hy:f||d?Fn.stair.hy:Number.isFinite(s?.architecture?.stair?.hy)?s.architecture.stair.hy:Fn.stair.hy},commonBath:{hx:b,hy:T}},openings:_,electricalPoints:S,furniture:C}}}catch{}return{layoutVersion:ql,housePlacement:{...Gf},architecture:structuredClone(Fn),openings:{},electricalPoints:{},furniture:t.map(n=>({...n}))}}function Sn(i,e="plan1"){let t=Ss(e);try{i.layoutVersion=ql,localStorage.setItem(t.storageKey,JSON.stringify(i))}catch{}}function Wf(i="plan1"){let e=Ss(i);try{localStorage.removeItem(e.storageKey),e.id==="plan1"&&localStorage.removeItem(zf)}catch{}return{layoutVersion:ql,housePlacement:{...Gf},architecture:structuredClone(Fn),openings:{},electricalPoints:{},furniture:e.defaultFurniture.map(t=>({...t}))}}var At,Ne,qh,St,Hf,Yh,Zh,$h,zf,ql,Gf,Fn,jh,Qh,Bf,$y,Ky,Jy,jy,Qy,eM,tM,nM,iM,kf,sM,rM,oM,aM,lM,cM,hM,dM,uM,fM,pM,mM,gM,Xh,Eo,Xf=is(()=>{Wh();At={areaCents:5.735,areaSqM:232.09,areaSqFt:2498.2,frontSouthM:9.08,backNorthM:9.94,westRoadM:24.56,eastM:24.55,depthM:24.55,corners:[{x:-4.54,y:0,label:"SW"},{x:4.54,y:0,label:"SE"},{x:4.97,y:24.55,label:"NE"},{x:-4.97,y:24.55,label:"NW"}]},Ne={widthM:7.3,lengthM:14.5,yOffsetM:6.6,porchDepthM:1.6,porchWidthM:3.5,porchX0:.15,porchX1:3.65,wallHeightM:3.1,plinthHeightM:.45,extWallT:.254,spineWallT:.254,partWallT:.254,spineX0:.225-.254/2,spineX1:.225+.254/2},qh=[{id:"living",name:"Living Room & Foyer",shortName:"Living Room",wing:"public",x0:.3,x1:3.45,y0:.2,y1:4.8,color:"#d9e8dc",floorType:"tile_warm",notes:"Open 14.49 m\xB2 living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},{id:"staircase",name:"Staircase Hall (To Terrace)",shortName:"Stairs (To Terrace)",wing:"public",x0:.3,x1:3.45,y0:4.8,y1:8.05,areaOverrideSqM:8.86,color:"#ebe4d6",floorType:"tile_warm",notes:"Plan 1 uses a compact 1.56 m diameter spiral stair at the east side of the hall, rising directly to the terrace and leaving the west 0.95 m walkway clear."},{id:"common_bath",name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",wing:"public",x0:2.35,x1:3.45,y0:4.8,y1:6.05,color:"#cfe9f0",floorType:"tile_bath",notes:"Compact 1.10 \xD7 1.25 m guest WC at the east living-room corner, with floor sunken 0.32 m below plinth level and a step-down inside D7."},{id:"dining",name:"Dining Area (Open Plan)",shortName:"Dining",wing:"public",x0:.3,x1:3.45,y0:8.05,y1:11.25,color:"#e5ead8",floorType:"tile_warm",notes:"Bright dining zone with compact extendable six-seat table and wide east window W2; opens directly west into the Kitchen via D_KITCH and north into Bedroom 3 via D5."},{id:"kitchen",name:"U-\u0D30\u0D42\u0D2A\u0D24\u0D4D\u0D24\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",shortName:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",wing:"public",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#f2e1d5",floorType:"tile_slate",notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D8 \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."},{id:"bedroom_1",name:"Bedroom 1",shortName:"Bedroom 1",wing:"private",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#dde5f0",floorType:"wood",notes:"Bedroom 1; same planned floor area as Bedroom 2."},{id:"bath_1",name:"Bedroom 1 Ensuite (Bath 1)",shortName:"Bath 1 (Bed 1)",wing:"private",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 1; clear dimensions and net area are listed in the schedule after the 10-inch walls."},{id:"bath_2",name:"Bedroom 2 Ensuite (Bath 2)",shortName:"Bath 2 (Bed 2)",wing:"private",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 2. Provide a mechanical exhaust duct to roof level; clear dimensions include the 10-inch wall allowance."},{id:"bedroom_2",name:"Bedroom 2",shortName:"Bedroom 2",wing:"private",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",floorType:"wood_light",notes:"Bedroom 2; same planned floor area as Bedroom 1."},{id:"kids_room",name:"Bedroom 3",shortName:"Bedroom 3",wing:"private",x0:.3,x1:3.45,y0:11.25,y1:14.3,color:"#eae0f0",floorType:"wood_light",notes:"North-east Bedroom 3 entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall. Clear dimensions are listed in the schedule."},{id:"bath_3",name:"Bedroom 3 Ensuite (Bath 3)",shortName:"Bath 3 (Bed 3)",wing:"private",x0:-1.6,x1:.15,y0:12.5,y1:14.3,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 3, positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8. Clear dimensions are listed in the schedule."},{id:"laundry_storage",name:"Laundry & Storage Room",shortName:"Laundry / Store",wing:"private",x0:-3.45,x1:-1.7,y0:12.5,y1:14.3,color:"#efe7d6",floorType:"tile_slate",notes:"North-west Laundry & Storage directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard. Clear dimensions are listed in the schedule."}],St={id:"porch",name:"Front Sit-Out Porch",shortName:"Sit-Out Porch",x0:.15,x1:3.65,y0:-1.6,y1:0,color:"#e8dfd1"},Hf={hx:2.35,hy:7.03,radiusM:.78,openingHalfM:.88,treadCount:17},Yh=[{id:"ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"ext_north",x0:-3.65,y0:14.3,x1:3.65,y1:14.5,exterior:!0},{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:14.3,exterior:!0},{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:14.3,exterior:!0},{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:14.3,exterior:!1},{id:"part_mb_bath1",x0:-3.45,y0:3.559,x1:.15,y1:3.659,exterior:!1},{id:"part_bath1_bed2",x0:-3.45,y0:5.459,x1:.15,y1:5.559,exterior:!1},{id:"part_bed2_bed3",x0:-3.45,y0:8.941,x1:.15,y1:9.041,exterior:!1},{id:"part_bed3_service",x0:-3.45,y0:12.423,x1:.15,y1:12.523,exterior:!1},{id:"part_bath1_bath2",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667,exterior:!1},{id:"part_bath3_laundry",x0:-1.699,y0:12.5,x1:-1.599,y1:14.3,exterior:!1},{id:"screen_liv_din",x0:1.25,y0:4.68,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"screen_return",x0:1.25,y0:4.46,x1:1.33,y1:4.78,exterior:!1,height:2.55},{id:"screen_wc_return",x0:2.27,y0:4.46,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"part_din_bed3",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1},{id:"cbath_west",x0:2.25,y0:4.8,x1:2.35,y1:6.05,exterior:!1,height:2.2},{id:"cbath_south",x0:2.35,y0:4.68,x1:3.45,y1:4.8,exterior:!1,height:2.55},{id:"cbath_north",x0:2.35,y0:6.05,x1:3.45,y1:6.15,exterior:!1,height:2.05}],Zh=[{id:"D1",label:"D1 (Main Double)",wallId:"ext_south",orientation:"H",x0:.6,x1:2.1,y:.1,thickness:.2,height:2.2,swingDir:"+y",doubleDoor:!0,hingeEnd:"start"},{id:"D2",label:"D2 (Bedroom 1)",wallId:"spine_south",orientation:"V",x:.225,y0:2.45,y1:3.33,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"end"},{id:"D3",label:"D3 (Bath 1)",wallId:"part_mb_bath1",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D9",label:"D9 (Bedroom 2)",wallId:"spine_south",orientation:"V",x:.225,y0:6.15,y1:7.03,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},{id:"D10",label:"D10 (Bath 2)",wallId:"part_bath1_bed2",orientation:"H",x0:-1.2,x1:-.45,y:5.5167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D4",label:"D4 (Bath 3 from Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:12.8,y1:13.55,thickness:.15,height:2.05,swingDir:"-x",hingeEnd:"end"},{id:"D5",label:"D5 (Bedroom 3 from Dining)",wallId:"part_din_bed3",orientation:"H",x0:.45,x1:1.33,y:11.25,thickness:.1,height:2.1,swingDir:"+y",hingeEnd:"start"},{id:"D_KITCH",label:"D_KITCH (Dining \u2192 Kitchen Entrance)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.65,thickness:.15,height:2.35,openArch:!0,swingDir:"-x",hingeEnd:"start"},{id:"D8",label:"D8 (Kitchen \u2192 Laundry / Store)",wallId:"part_bed3_service",orientation:"H",x0:-2.65,x1:-1.8,y:12.45,thickness:.1,height:2.1,openArch:!0,swingDir:"+y",hingeEnd:"start"},{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-2.65,x1:-1.8,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"},{id:"D7",label:"D7 (Sunken Guest Common WC)",wallId:"cbath_south",orientation:"H",x0:2.55,x1:3.2,y:4.74,thickness:.12,height:2,swingDir:"+y",hingeEnd:"end"}],$h=[{id:"W1",label:"W1",wallId:"ext_east",orientation:"V",x:3.55,y0:1.65,y1:3.55,sill:.85,height:1.35},{id:"W9",label:"W9 (Stair Mid-Landing)",wallId:"ext_east",orientation:"V",x:3.55,y0:6.75,y1:7.8,sill:1.85,height:1},{id:"W2",label:"W2",wallId:"ext_east",orientation:"V",x:3.55,y0:8.65,y1:10.65,sill:.85,height:1.35},{id:"W3",label:"W3 (Bedroom 3 East)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.95,y1:13.55,sill:.85,height:1.35},{id:"W4",label:"W4 (Bedroom 3 North)",wallId:"ext_north",orientation:"H",x0:1.55,x1:2.85,y:14.4,sill:.85,height:1.35},{id:"W12",label:"W12 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:7.12,y1:7.92,sill:2.12,height:.58},{id:"W14",label:"W14 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:1,y1:1.8,sill:2.12,height:.58},{id:"W5",label:"W5",wallId:"ext_south",orientation:"H",x0:-2.4,x1:-.9,y:.1,sill:.85,height:1.35},{id:"W6",label:"W6",wallId:"ext_west",orientation:"V",x:-3.55,y0:1.25,y1:2.95,sill:.85,height:1.35},{id:"W10",label:"W10",wallId:"ext_west",orientation:"V",x:-3.55,y0:6.95,y1:8.35,sill:.85,height:1.35},{id:"W7",label:"W7 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_west",orientation:"V",x:-3.55,y0:10.05,y1:11.45,sill:1,height:1.2},{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-1.25,x1:-.35,y:14.4,sill:1.4,height:.7},{id:"V1",label:"V1",wallId:"ext_west",orientation:"V",x:-3.55,y0:4.7,y1:5.3,sill:1.75,height:.48},{id:"V2",label:"V2 (Laundry Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.05,y1:13.85,sill:1.45,height:.65},{id:"W16",label:"W16 (Sunken Common WC High Window)",wallId:"ext_east",orientation:"V",x:3.55,y0:5.05,y1:5.65,sill:1.32,height:.48}];zf="homeplan_edits_v8",ql=19;Gf={xOffsetM:0,yOffsetM:Ne.yOffsetM},Fn={stair:{hx:2.35,hy:6.45},commonBath:{hx:2.9,hy:5.425}};jh=[{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:-2.075,hy:9.36,w:2.7,d:.6,rotDeg:0,hobOffsetX:.075,hobOffsetY:0,hoodSide:"south"},{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:-3.125,hy:10.595,w:.6,d:1.87,rotDeg:0,sinkOffsetX:0,sinkOffsetY:.225,wallSide:"west"},{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:-1.55,hy:12.08,w:1.65,d:.6,rotDeg:0,boardOffsetX:0,boardOffsetY:0,wallSide:"north"},{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:-.26,hy:11.88,w:.72,d:.74,rotDeg:0},{id:"f_dining_6",type:"dining_set_6",name:"Extendable 4-to-6-Seater Table",hx:2,hy:9.55,w:.9,d:1.4,rotDeg:0},{id:"f_living_rug",type:"rug",name:"Living Area Rug",hx:2.28,hy:2.75,w:1.68,d:2.15,rotDeg:0},{id:"f_sectional",type:"sofa3",name:"Living Three-Seater Sofa",hx:3,hy:2.6,w:1.96,d:.84,rotDeg:90},{id:"f_single_seat",type:"lounge_chair",name:"Living Accent Lounge Chair",hx:1.85,hy:3.76,w:.58,d:.62,rotDeg:0},{id:"f_coffee_tbl",type:"coffee_table",name:"Living Coffee Table",hx:1.98,hy:2.6,w:.56,d:.78,rotDeg:0},{id:"f_library",type:"bookcase",name:"Timber Partition Book Library",hx:1.8,hy:4.57,w:.92,d:.22,rotDeg:180},{id:"f_desktop",type:"desktop_desk",name:"Living Desktop Workstation",hx:3.17,hy:.72,w:.9,d:.52,rotDeg:90},{id:"f_cbath_wc",type:"indian_wc",name:"Common Indian Squat WC",hx:2.74,hy:5.6,w:.58,d:.78,rotDeg:0},{id:"f_cbath_tap",type:"tap",name:"Common WC Tap",hx:2.74,hy:6,w:.12,d:.12,rotDeg:0},{id:"f_porch_ch1",type:"lounge_chair",name:"Porch Lounge Chair 1",hx:2.5,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_porch_ch2",type:"lounge_chair",name:"Porch Lounge Chair 2",hx:3.2,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_master_bed",type:"queen_bed",name:'Bedroom 1 Queen Bed (75"\xD760")',hx:-2.4,hy:2.05,w:2.05,d:1.62,rotDeg:0},{id:"f_master_desk",type:"desk",name:"Bedroom 1 Study Desk",hx:-.2,hy:2.15,w:.6,d:.84,rotDeg:0},{id:"f_master_wardrobe",type:"wardrobe",name:"Bedroom 1 Wardrobe",hx:-.45,hy:.58,w:1.07,d:.64,rotDeg:0},{id:"f_mbath_wc",type:"wc",name:"Bath 1 WC",hx:-3.02,hy:4.58,w:.78,d:.6,rotDeg:0},{id:"f_mbath_sink",type:"sink",name:"Bath 1 Vanity Sink",hx:-2.12,hy:4.58,w:.58,d:.62,rotDeg:0},{id:"f_bath2_wc",type:"wc",name:"Bath 2 WC",hx:-.45,hy:4.58,w:.76,d:.58,rotDeg:0},{id:"f_bath2_sink",type:"sink",name:"Bath 2 Vanity Sink",hx:-1.21,hy:4.58,w:.54,d:.6,rotDeg:0},{id:"f_bed2_bed",type:"queen_bed",name:'Bedroom 2 Queen Bed (75"\xD760")',hx:-2.4,hy:7.25,w:2.05,d:1.62,rotDeg:0},{id:"f_bed2_wardrobe",type:"wardrobe",name:"Bedroom 2 Wardrobe",hx:-.45,hy:8.55,w:1.05,d:.62,rotDeg:180},{id:"f_bed2_desk",type:"desk",name:"Bedroom 2 Study Desk",hx:-.2,hy:7.25,w:.6,d:.84,rotDeg:0},{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:2.4,hy:12.25,w:2.05,d:1.62,rotDeg:180,colorKey:"kidsBlanket1"},{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk",hx:2.45,hy:13.98,w:.6,d:.84,rotDeg:-90},{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:.9,hy:13.98,w:1.05,d:.6,rotDeg:0},{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-1.18,hy:13.85,w:.76,d:.58,rotDeg:0},{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-1.28,hy:13.05,w:.54,d:.6,rotDeg:180},{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-3.09,hy:13.4,w:1.44,d:.68,rotDeg:90}],Qh=[{type:"sectional_sofa",name:"Sectional Sofa (L-Shape)",w:2.28,d:3.34},{type:"sofa3",name:"3-Seater Sofa",w:2,d:.84},{type:"lounge_chair",name:"Lounge Chair",w:.58,d:.62},{type:"coffee_table",name:"Coffee Table",w:.8,d:1},{type:"queen_bed",name:'Queen Bed (75"\xD760")',w:2.05,d:1.62},{type:"desk",name:"Study Desk + Chair",w:.6,d:.84},{type:"wardrobe",name:"Wardrobe",w:.95,d:.6},{type:"kitchen_bar",name:"\u0D2A\u0D4D\u0D30\u0D3E\u0D24\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D07\u0D30\u0D3F\u0D2A\u0D4D\u0D2A\u0D3F\u0D1F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02",w:1.32,d:.58},{type:"dining_set_6",name:"Compact Extendable Dining Table (6 Seats)",w:.9,d:1.7},{type:"fridge",name:"\u0D07\u0D30\u0D1F\u0D4D\u0D1F\u0D35\u0D3E\u0D24\u0D3F\u0D7D \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",w:.72,d:.74},{type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",w:.6,d:2.3,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},{type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:.6,d:1.5,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},{type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",w:2.25,d:.6,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},{type:"kitchen_l",name:"L-\u0D06\u0D15\u0D43\u0D24\u0D3F\u0D2F\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:1.92,d:2.66},{type:"laundry_set",name:"Washing Machine + Rack",w:1.44,d:.68},{type:"plant",name:"Potted Plant",w:.48,d:.48},{type:"bookcase",name:"Timber Book Library",w:1.25,d:.22},{type:"desktop_desk",name:"Desktop Computer Workstation",w:.8,d:.52}],Bf={living:{notes:"Open living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},common_bath:{name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",notes:"Compact 1.10 \xD7 1.25 m guest WC in the living-room corner, with floor sunken 0.32 m below plinth level (step down inside D7)."},staircase:{notes:"Plan 2 uses the compact 1.56 m diameter spiral stair to the terrace. It stays north of the sunken corner WC and leaves the west 0.95 m walking route clear."},dining:{x0:.3,x1:3.45,y0:8.05,y1:11.25,notes:"Bright dining zone with extendable six-seat table and wide east window W2; open to the NE Kitchen with a full-width ceiling curtain track."},kitchen:{x0:.3,x1:3.45,y0:11.25,y1:14.3,notes:"\u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D15\u0D3F\u0D34\u0D15\u0D4D\u0D15\u0D7B U-\u0D30\u0D42\u0D2A \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D07\u0D1F\u0D24\u0D4D \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D32\u0D24\u0D4D \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D7B \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D30\u0D3F\u0D15\u0D3F\u0D32\u0D46 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D \u0D0E\u0D28\u0D4D\u0D28\u0D3F\u0D35 \u0D2A\u0D4D\u0D30\u0D24\u0D4D\u0D2F\u0D47\u0D15\u0D02 \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D35\u0D41\u0D28\u0D4D\u0D28\u0D24\u0D3E\u0D23\u0D4D. \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D24\u0D41\u0D31\u0D2A\u0D4D\u0D2A\u0D3F\u0D32\u0D42\u0D1F\u0D46 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D33\u0D4D\u0D33 \u0D35\u0D34\u0D3F \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28\u0D3F\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02. \u0D2D\u0D3F\u0D24\u0D4D\u0D24\u0D3F \u0D15\u0D28\u0D02 \u0D15\u0D41\u0D31\u0D1A\u0D4D\u0D1A\u0D41\u0D33\u0D4D\u0D33 \u0D09\u0D33\u0D4D\u0D33\u0D33\u0D35\u0D41\u0D15\u0D7E \u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D2F\u0D3F\u0D7D \u0D15\u0D3E\u0D23\u0D3E\u0D02."},kids_room:{x0:-3.45,x1:.15,y0:9.0334,y1:12.423,notes:"Bedroom 3 in the west private wing, sized to match Bedrooms 1 and 2; directly followed by Bath 3 and Laundry/Storage."},bath_3:{x0:-3.45,x1:-1.7,y0:12.523,y1:14.3,notes:"Ensuite Bath 3 at the NW corner, matching Baths 1 and 2 in clear internal size, with rear window W8 and west ventilator V2."},laundry_storage:{x0:-1.6,x1:.15,y0:12.523,y1:14.3,notes:"Laundry & Storage beside Bath 3; opens directly into the NE Kitchen and exits to the rear yard via D6."}},$y=qh.map(i=>Bf[i.id]?{...i,...Bf[i.id]}:i),Ky=Yh.filter(i=>i.id!=="part_din_bed3").map(i=>i.id==="spine_south"?{...i,y1:12.4}:i).concat([{id:"curtain_dining_kitchen",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1,height:2.55,curtain:!0}]),Jy={D4:{id:"D4",label:"D4 (Bath 3)",wallId:"part_bed3_service",orientation:"H",x0:-3.1,x1:-2.35,y:12.45,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"start"},D5:{id:"D5",label:"D5 (Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.13,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},D6:{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-1.5,x1:-.6,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"start"}},jy=Zh.filter(i=>!["D_KITCH","D8"].includes(i.id)).map(i=>Jy[i.id]||i),Qy={W3:{id:"W3",label:"W3 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D3E\u0D32\u0D15\u0D02)",wallId:"ext_east",orientation:"V",x:3.55,y0:12.25,y1:13.65,sill:1.05,height:1.15},W4:{id:"W4",label:"W4 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_north",orientation:"H",x0:1.85,x1:3.05,y:14.4,sill:1.05,height:1.15},W7:{id:"W7",label:"W7 (Bedroom 3)",wallId:"ext_west",orientation:"V",x:-3.55,y0:9.85,y1:11.45,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-3.2,x1:-1.9,y:14.4,sill:1.35,height:.85},V2:{id:"V2",label:"V2 (Bath 3 Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.3167,y1:13.9167,sill:1.75,height:.48}},eM=$h.map(i=>Qy[i.id]||i).concat([{id:"W11",label:"W11 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.15,y1:12.2,sill:.9,height:1.35},{id:"W13",label:"W13 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:10.22,y1:11.02,sill:2.12,height:.58},{id:"W15",label:"W15 (Laundry)",wallId:"ext_north",orientation:"H",x0:-.35,x1:.1,y:14.4,sill:1.05,height:1.15}]),tM={f_kitchen_hob:{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:.6,hy:12.55,w:.6,d:2.3,rotDeg:0,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},f_kitchen_sink:{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:3.15,hy:12.95,w:.6,d:1.5,rotDeg:0,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},f_kitchen_prep:{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:2.325,hy:14,w:2.25,d:.6,rotDeg:0,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},f_fridge:{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:1.7,hy:11.7,w:.72,d:.74,rotDeg:0},f_kids_bunk1:{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:-2.4,hy:10.92,w:2.05,d:1.62,rotDeg:0,colorKey:"kidsBlanket1"},f_kids_desk1:{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk 1",hx:-.2,hy:11.8,w:.6,d:.84,rotDeg:0},f_kids_ward1:{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:-2.8,hy:9.5,w:1.05,d:.6,rotDeg:180},f_bath3_wc:{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-3.04,hy:13.4,w:.76,d:.58,rotDeg:0},f_bath3_sink:{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-2.04,hy:13.4,w:.54,d:.6,rotDeg:0},f_laundry_set:{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-.72,hy:12.9,w:1.44,d:.68,rotDeg:0}},nM=jh.map(i=>tM[i.id]||{...i}).concat([{id:"f_kids_desk2",type:"desk",name:"Bedroom 3 Study Desk 2",hx:-.2,hy:10.75,w:.6,d:.84,rotDeg:0}]),iM=new Set(["kids_room","bath_3","laundry_storage"]),kf={staircase:{name:"Stair Hall (To First Floor)",shortName:"Stairs / Landing",notes:"Compact 1.80 m diameter spiral stair beside the living-room guest WC rises only to the first-floor hall. The 2.10 m square opening is through the first-floor slab only; the roof slab remains solid."},dining:{x0:.3,x1:3.45,y0:8.05,y1:12.4,notes:"Expanded bright dining zone (3.15 \xD7 4.35 m) extending north to align flush with the West Kitchen for a complete rectangular footprint; opens west into the Kitchen via D_KITCH with east window W2 and north window W4."},kitchen:{notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D6 \u0D35\u0D34\u0D3F \u0D2A\u0D3F\u0D7B\u0D35\u0D36\u0D24\u0D4D\u0D24\u0D46 \u0D2E\u0D41\u0D31\u0D4D\u0D31\u0D24\u0D4D\u0D24\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D02 \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."}},sM=qh.filter(i=>!iM.has(i.id)).map(i=>kf[i.id]?{...i,...kf[i.id]}:i),rM=new Set(["part_bed3_service","part_bath3_laundry","part_din_bed3"]),oM={ext_north:{id:"ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},ext_west:{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},ext_east:{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},spine_south:{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:12.4,exterior:!1}},aM=Yh.filter(i=>!rM.has(i.id)).map(i=>oM[i.id]||i),lM=new Set(["D4","D5","D8"]),cM={D6:{id:"D6",label:"D6 (Kitchen to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-3.28,x1:-2.43,y:12.5,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"}},hM=Zh.filter(i=>!lM.has(i.id)).map(i=>cM[i.id]||i),dM=new Set(["W3","V2"]),uM={W2:{id:"W2",label:"W2 (Dining East)",wallId:"ext_east",orientation:"V",x:3.55,y0:9.1,y1:11.35,sill:.85,height:1.35},W4:{id:"W4",label:"W4 (Dining North)",wallId:"ext_north",orientation:"H",x0:1.15,x1:2.65,y:12.5,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D4D)",wallId:"ext_north",orientation:"H",x0:-2.15,x1:-.95,y:12.5,sill:1.05,height:1.15}},fM=$h.filter(i=>!dM.has(i.id)).map(i=>uM[i.id]||i),pM=new Set(["f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"]),mM={f_dining_6:{id:"f_dining_6",type:"dining_set_6",name:"Extendable 6-Seater Dining Table",hx:1.92,hy:10.25,w:.95,d:1.7,rotDeg:0}},gM=jh.filter(i=>!pM.has(i.id)).map(i=>mM[i.id]||{...i}),Xh="homeplan_active_plan",Eo={plan1:{id:"plan1",title:"Plan 1",badge:"Plan 1 \u2022 West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)",storageKey:"homeplan_edits_v8_plan1",houseLengthM:14.5,rooms:qh,walls:Yh,doors:Zh,windows:$h,defaultFurniture:jh},plan2:{id:"plan2",title:"Plan 2",badge:"Plan 2 \u2022 Equal Bedrooms (130.6 sf) + NE Kitchen (103.4 sf)",storageKey:"homeplan_edits_v8_plan2",houseLengthM:14.5,rooms:$y,walls:Ky,doors:jy,windows:eM,defaultFurniture:nM},plan3:{id:"plan3",title:"Plan 3",badge:"Plan 3 \u2022 Ground: 2 Bed / First: 3 Ensuite Beds (7.30 \xD7 12.60 m)",storageKey:"homeplan_edits_v8_plan3",houseLengthM:12.6,rooms:sM,walls:aM,doors:hM,windows:fM,defaultFurniture:gM}}});function pr(i=0,e=0){let t=Ki.openingHalfM,n=Ki.hx+i,s=Ki.hy+e;return{x0:n-t,x1:n+t,y0:s-t,y1:s+t,label:"First-floor stair opening \xB7 trim beams"}}function wo(i=0,e=0){let t=pr(i,e),n={x0:.3,x1:3.45,y0:4.8,y1:Math.max(8.1,t.y1)},s={x0:.3,x1:3.45,y0:n.y1,y1:10.5},r=[{x0:n.x0,x1:t.x0,y0:n.y0,y1:n.y1},{x0:t.x0,x1:n.x1,y0:n.y0,y1:t.y0},{x0:t.x0,x1:n.x1,y0:t.y1,y1:n.y1},{x0:t.x1,x1:n.x1,y0:t.y0,y1:t.y1}].filter(a=>a.x1-a.x0>.01&&a.y1-a.y0>.01),o=r.reduce((a,c)=>a+(c.x1-c.x0)*(c.y1-c.y0),0);return{opening:t,landing:n,northLanding:s,landingRects:r,landingAreaM2:o}}function qf(i=0,e=0){return wo(i,e).landingRects}function Zf(i,e,t={x:0,y:0}){let n=[{label:"A",x:-3.65+.254/2},{label:"B",x:.225},{label:"C",x:3.65-.254/2}],s=3.609,r=5.509,o=8.991,c=(e<=13?[.254/2,s,r,o,e-.254/2]:[.254/2,s,r,o,11.2,e-.254/2]).map((u,l)=>({label:String(l+1),y:u}));return{xAxes:n,yAxes:c,stairOpening:i==="plan3"?pr(t.x,t.y):{x0:1.47,x1:3.23,y0:6.15,y1:7.91,label:"Spiral opening \xB7 trim beams"}}}var Ki,_M,$i,ct,Yf,$f=is(()=>{Wh();Ki={hx:2.25,hy:7.05,radiusM:.9,innerRadiusM:.11,openingHalfM:1.05,treadCount:17};_M=pr(),$i=wo(),ct={id:"plan3-upper",title:"Plan 3 \xB7 First Floor over Kitchen Wing",lengthM:12.6,stairOpening:_M,rooms:[{id:"upper_bed1",name:"Bedroom 1",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#e2ecdf",areaM2:12.12},{id:"upper_bath1",name:"Ensuite 1",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bath2",name:"Ensuite 2",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bed2",name:"Bedroom 2",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",areaM2:12.12},{id:"upper_bed3",name:"Bedroom 3",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#eae0f0",areaM2:12.12},{id:"upper_bath3",name:"Ensuite 3",x0:.3,x1:2.05,y0:10.623,y1:12.4,color:"#d4ebf2",areaM2:3.15},{id:"upper_lounge",name:"Open Hall / Lounge",x0:.3,x1:3.45,y0:.2,y1:4.68,color:"#e5ead8",areaM2:14.11},{id:"upper_landing",name:"Stair Hall / Landing",...$i.landing,floorRects:$i.landingRects,labelHx:.7,labelHy:6.43,color:"#ebe4d6",areaM2:+$i.landingAreaM2.toFixed(2)},{id:"upper_north_landing",name:"Open Hall \xB7 Bedroom Access",...$i.northLanding,color:"#e5ead8",areaM2:+($i.northLanding.x1-$i.northLanding.x0)*($i.northLanding.y1-$i.northLanding.y0)},{id:"upper_linen",name:"Open Hall / Reading Nook",x0:2.15,x1:3.45,y0:10.6,y1:12.4,color:"#efe7d6",areaM2:2.34}],walls:[{id:"u_ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"u_ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},{id:"u_ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},{id:"u_ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},{id:"u_spine",x0:.15,y0:.2,x1:.3,y1:12.4},{id:"u_bath_row_south",x0:-3.45,y0:3.559,x1:.15,y1:3.659},{id:"u_bath_row_north",x0:-3.45,y0:5.459,x1:.15,y1:5.559},{id:"u_bath_split",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667},{id:"u_bed2_north",x0:-3.45,y0:8.941,x1:.15,y1:9.041},{id:"u_bed3_bath_south",x0:.3,y0:10.523,x1:2.05,y1:10.623},{id:"u_bed3_bath_east",x0:2.05,y0:10.6,x1:2.15,y1:12.4}],doors:[{id:"U-D1",label:"Bedroom 1",wallId:"u_spine",orientation:"V",x:.225,y0:2.42,y1:3.3},{id:"U-D2",label:"Ensuite 1",wallId:"u_bath_row_south",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167},{id:"U-D3",label:"Ensuite 2",wallId:"u_bath_row_north",orientation:"H",x0:-1.15,x1:-.4,y:5.5167},{id:"U-D4",label:"Bedroom 2",wallId:"u_spine",orientation:"V",x:.225,y0:6.12,y1:7},{id:"U-D5",label:"Bedroom 3",wallId:"u_spine",orientation:"V",x:.225,y0:9.15,y1:10.03},{id:"U-D6",label:"Ensuite 3",wallId:"u_spine",orientation:"V",x:.225,y0:10.76,y1:11.52}],windows:[{id:"U-W0",label:"Family Lounge",wallId:"u_ext_south",orientation:"H",x0:.72,x1:2.78,y:.1,sill:.85,height:1.5},{id:"U-W1",label:"Bed 1",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:.95,y1:2.55,sill:.9,height:1.35},{id:"U-W2",label:"Bath 1 high vent",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:4,y1:4.75,sill:1.45,height:.45},{id:"U-W3",label:"Bed 2",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:6.25,y1:7.85,sill:.9,height:1.35},{id:"U-W4",label:"Bed 3",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:9.65,y1:11.25,sill:.9,height:1.35},{id:"U-W5",label:"Bath 3 high vent",wallId:"u_ext_north",orientation:"H",x0:.72,x1:1.42,y:12.5,sill:1.55,height:.45},{id:"U-W6",label:"Landing",wallId:"u_ext_east",orientation:"V",x:3.55,y0:8.55,y1:9.85,sill:1,height:1.25}],wetStack:{x0:1.72,x1:2.02,y0:11.95,y1:12.25,label:"Soil / vent stack"},bath2Vent:{x0:-.15,x1:.15,y0:4.2,y1:4.5,label:"Exhaust duct to roof"},beds:[{id:"bed1",x0:-2.95,x1:-.9,y0:.95,y1:2.57},{id:"bed2",x0:-2.95,x1:-.9,y0:6.15,y1:7.77},{id:"bed3",x0:-2.95,x1:-.9,y0:9.6,y1:11.22}],fixtures:[{type:"wc",x0:-3.34,x1:-2.58,y0:4.38,y1:4.96},{type:"sink",x0:-2.34,x1:-1.8,y0:3.92,y1:4.52},{type:"wc",x0:-1.49,x1:-.73,y0:4.38,y1:4.96},{type:"sink",x0:-.55,x1:-.01,y0:3.92,y1:4.52},{type:"wc",x0:.4,x1:1.16,y0:11.32,y1:11.9},{type:"sink",x0:1.4,x1:1.94,y0:11.54,y1:12.14}]},Yf=ct.walls;ct.walls=Gl(Yf,ct.lengthM);ct.rooms=Vl(ct.rooms,Yf,ct.walls);ct.doors=fr(ct.doors,ct.walls);ct.windows=fr(ct.windows,ct.walls);ct.wallThicknessM=.254;ct.wallAreaSqM=Wl(ct.walls,{bounds:{x0:-3.65,x1:3.65,y0:0,y1:ct.lengthM},exclusions:[ct.stairOpening,...Xl(ct.doors)]})});function Kf(i){if("serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")){let n=!!navigator.serviceWorker.controller,s=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{!n||s||(s=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update().catch(()=>{})).catch(()=>{})})}let e=document.getElementById(i);if(!e)return;let t=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),t=n,e.classList.remove("hidden")}),e.addEventListener("click",async()=>{if(t){t.prompt();let{outcome:n}=await t.userChoice;n==="accepted"&&e.classList.add("hidden"),t=null}}),window.addEventListener("appinstalled",()=>{e.classList.add("hidden"),t=null})}var Jf=is(()=>{});var kM=Sp(()=>{zh();Ff();Xf();$f();Jf();Kf("btn-install-app");var sc=At.depthM/2,ke=Vf();ed(ke);var Pt=Ss(ke),Qe=td(ke),Bn=[],np="homeplan_unit_mode";function xM(){let i=localStorage.getItem(np);return["both","ft","m"].includes(i)?i:"both"}function Zt(i){return Z.unitMode==="m"?`${i.toFixed(2)} m`:Z.unitMode==="ft"?Kh(i):`${i.toFixed(2)} m (${Kh(i)})`}function oi(i,e){let t=Number(e).toLocaleString(void 0,{maximumFractionDigits:1});return Z.unitMode==="m"?`${i.toFixed(2)} m\xB2`:Z.unitMode==="ft"?`${t} sq.ft`:`${t} sq.ft (${i.toFixed(2)} m\xB2)`}function sd(i){return`${i<0?"\u2212":"+"}${Zt(Math.abs(i))}`}function sn(i){let e=Fn[i],t=Qe.architecture?.[i]||e;return{x:t.hx-e.hx,y:t.hy-e.hy}}function rc(){let i=sn("stair"),e=ke==="plan3"?Ki:Hf;return{...e,hx:e.hx+i.x,hy:e.hy+i.y}}function yM(i,e,t,n,s,r){let o=r.radiusM,a=r.innerRadiusM||.13,c=r.treadCount,u=(s-.02)/c,l=Math.PI,h=xt(e,t),f=Math.PI*2/c;for(let d=0;d<c;d++){let m=l+d*f,x=l+(d+1)*f,v=new zi;v.moveTo(a*Math.cos(m),a*Math.sin(m)),v.lineTo(o*Math.cos(m),o*Math.sin(m)),v.absarc(0,0,o,m,x,!1),v.lineTo(a*Math.cos(x),a*Math.sin(x)),v.absarc(0,0,a,x,m,!0),v.closePath();let y=new Jr(v,{depth:.085,bevelEnabled:!1,curveSegments:8});y.rotateX(-Math.PI/2);let b=new te(y,d%2?A.woodMed:A.woodLight);b.position.set(h.x,n+(d+1)*u-.085,h.z),b.scale.x=Z.mirrorX?-1:1,b.castShadow=!0,b.receiveShadow=!0,i.add(b)}let p=s-.02,g=new te(new Ve(a*.85,a*.85,p,24),A.frame);g.position.set(h.x,n+p/2,h.z),g.castShadow=!0,g.receiveShadow=!0,i.add(g);function M(d){let m=[],x=c*5,v=.12,y=.88;for(let _=0;_<=x;_++){let S=v+_/x*(y-v),D=l+S*Math.PI*2,R=xt(e+d*Math.cos(D),t+d*Math.sin(D));m.push(new F(R.x,n+S*p+.94,R.z))}let b=new Qs(m),T=new te(new Qr(b,x,.022,8,!1),A.frame);T.castShadow=!0,i.add(T)}M(o-.08),M(a+.07);for(let d=2;d<c-2;d+=2){let m=(d+1)/c,x=l+m*Math.PI*2,v=xt(e+(o-.08)*Math.cos(x),t+(o-.08)*Math.sin(x)),y=new te(new je(.025,.9,.025),A.frame);y.position.set(v.x,n+m*p+.45,v.z),y.castShadow=!0,i.add(y)}}function ld(i){if(!i.id.startsWith("cbath_"))return i;let e=sn("commonBath");return{...i,x0:i.x0+e.x,x1:i.x1+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function ip(i){if(i.id==="W16"){let t=sn("commonBath");return{...i,y0:i.y0+t.y,y1:i.y1+t.y}}if(i.id!=="D7")return{...i};let e=sn("commonBath");return i.orientation==="H"?{...i,x0:i.x0+e.x,x1:i.x1+e.x,y:i.y+e.y}:{...i,x:i.x+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function cd(i){let e=ip(i),t=Qe.openings?.[i.id]?.offsetM||0;return e.orientation==="H"?(e.x0+=t,e.x1+=t):(e.y0+=t,e.y1+=t),e}function Kl(i){return cd(i)}function nd(i){return cd(i)}function MM(i,e){let t=[...Pt.doors,...Pt.windows].find(x=>x.id===i);if(!t)return;let n=ip(t),s=ld(Pt.walls.find(x=>x.id===t.wallId)),r=t.orientation==="H",o=r?"x0":"y0",a=r?"x1":"y1",c=r?s.x0:s.y0,u=r?s.x1:s.y1,l=n[a]-n[o],h=[...Pt.doors,...Pt.windows].filter(x=>x.wallId===t.wallId&&x.id!==i).map(cd).sort((x,v)=>x[o]-v[o]),f=.1,p=[],g=c+.05;h.forEach(x=>{let v=x[o]-l-f;v>=g&&p.push([g,v]),g=Math.max(g,x[a]+f)});let M=u-l-.05;if(M>=g&&p.push([g,M]),!p.length)return;let d=n[o]+e,m=p.map(([x,v])=>Math.max(x,Math.min(v,d))).sort((x,v)=>Math.abs(x-d)-Math.abs(v-d))[0];Qe.openings||={},Qe.openings[i]={offsetM:+(m-n[o]).toFixed(2)}}function Kn(){Bn.push(JSON.stringify(Qe)),Bn.length>30&&Bn.shift()}var Z={mirrorX:!1,buildingView:"all",showStructure:!1,roofMode:"full",showYard:!0,showFurniture:!0,showLabels:!0,unitMode:xM(),lighting:"day",selectedRoomId:null,editMode:!1,walkMode:!1,snapGrid:!0,selectedFurnitureId:null};function xt(i,e,t=Z.mirrorX){let n=(t?-i:i)+Qe.housePlacement.xOffsetM,s=Qe.housePlacement.yOffsetM+e;return{x:n,z:sc-s}}function Ri(i,e,t=Z.mirrorX){let n=i-Qe.housePlacement.xOffsetM,s=t?-n:n,r=sc-e-Qe.housePlacement.yOffsetM;return{hx:s,hy:r}}function Ei(i,e){return{x:i,z:sc-e}}var $n=document.getElementById("viewport"),bs=document.getElementById("labels-layer"),Zn=document.getElementById("room-card"),jf=document.getElementById("compass-needle"),yn=new Ur;yn.background=new Je(14412020);yn.fog=new Fr(14412020,.0085);var gt=new cn(45,$n.clientWidth/$n.clientHeight,.1,200);gt.position.set(17.5,16.5,22.5);var Dt=new Ol({antialias:!0,powerPreference:"high-performance"});Dt.setSize($n.clientWidth,$n.clientHeight);Dt.setPixelRatio(Math.min(window.devicePixelRatio,2));Dt.shadowMap.enabled=!0;Dt.shadowMap.type=Ya;Dt.toneMapping=uo;Dt.toneMappingExposure=1.08;$n.appendChild(Dt.domElement);var Rt=new zl(gt,Dt.domElement);Rt.enableDamping=!0;Rt.dampingFactor=.06;Rt.maxPolarAngle=Math.PI/2-.03;Rt.minDistance=4;Rt.maxDistance=55;Rt.target.set(-2.2,1,-.5);var Jl=new to(16186367,8162159,.78);yn.add(Jl);var kt=new sr(16774885,1.45);kt.position.set(16,26,14);kt.castShadow=!0;kt.shadow.mapSize.width=2048;kt.shadow.mapSize.height=2048;kt.shadow.camera.near=2;kt.shadow.camera.far=70;var oc=18;kt.shadow.camera.left=-oc;kt.shadow.camera.right=oc;kt.shadow.camera.top=oc;kt.shadow.camera.bottom=-oc;kt.shadow.bias=-5e-4;yn.add(kt);var sp=new sr(13230079,.35);sp.position.set(-14,12,-14);yn.add(sp);var Ro=[];function _r(i,e,t=.45){let n=new so(16768944,t,9.5,1.6),s=xt(i,e,!1);n.position.set(s.x,Ne.plinthHeightM+2.65,s.z),n.userData={hx:i,hy:e,baseIntensity:t},yn.add(n),Ro.push(n)}_r(1.85,2.6,.4);_r(1.85,7.5,.4);_r(1.85,12.8,.35);_r(-1.65,2.7,.35);_r(-1.65,11.6,.35);_r(1.9,-.8,.3);function Ao(i,e,t=6,n=6){let s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,256,256);let o=256/t;for(let c=0;c<t;c++)for(let u=0;u<t;u++){let l=Math.floor((Math.random()-.5)*n);r.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`,r.fillRect(c*o,u*o,o,o)}r.strokeStyle=e,r.lineWidth=2;for(let c=0;c<=t;c++)r.beginPath(),r.moveTo(c*o,0),r.lineTo(c*o,256),r.stroke(),r.beginPath(),r.moveTo(0,c*o),r.lineTo(256,c*o),r.stroke();let a=new ds(s);return a.wrapS=a.wrapT=Oi,a.colorSpace=nn,a}function Qf(i="#b88656",e="#946338"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=32){n.strokeStyle=e,n.lineWidth=2,n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke(),n.fillStyle="rgba(0,0,0,0.03)";for(let o=0;o<14;o++)n.fillRect(Math.random()*256,r+Math.random()*28,30+Math.random()*60,1.5)}let s=new ds(t);return s.wrapS=s.wrapT=Oi,s.colorSpace=nn,s}function vM(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4f5a65",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"#444e58":"#586470",e.fillRect(0,n,256,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,n+14,256,2);for(let n=0;n<256;n+=32)e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(n,0,2,256);let t=new ds(i);return t.wrapS=t.wrapT=Oi,t.repeat.set(4,4),t.colorSpace=nn,t}var A={extWall:new Ce({color:16052714,roughness:.85}),intWall:new Ce({color:16447472,roughness:.88}),plinth:new Ce({color:7370106,roughness:.92}),woodDark:new Ce({color:6044708,roughness:.65}),woodMed:new Ce({color:10185539,roughness:.62}),woodLight:new Ce({color:13808780,roughness:.7}),screenWood:new Ce({color:8213299,roughness:.58}),curtain:new Ce({color:14207152,roughness:.9,side:hn}),walkway:new Ce({color:12178675,transparent:!0,opacity:.24,roughness:.85,depthWrite:!1}),glass:new nr({color:10212074,transparent:!0,opacity:.42,roughness:.08,metalness:.1,reflectivity:.9}),frame:new Ce({color:2896440,roughness:.45,metalness:.35}),granite:new Ce({color:2435116,roughness:.25,metalness:.15}),cabinet:new Ce({color:15130579,roughness:.55}),steel:new Ce({color:13620956,roughness:.28,metalness:.82}),ceramic:new Ce({color:16777215,roughness:.18}),sofaFabric:new Ce({color:6058624,roughness:.9}),sofaCushion:new Ce({color:14261094,roughness:.85}),bedLinen:new Ce({color:15660023,roughness:.92}),bedBlanket:new Ce({color:4746114,roughness:.88}),kidsBlanket1:new Ce({color:6458228,roughness:.88}),kidsBlanket2:new Ce({color:12745576,roughness:.88}),rug:new Ce({color:14208962,roughness:.96}),roofMain:new Ce({map:vM(),roughness:.72,metalness:.08,side:hn}),roofCutaway:new Ce({color:5398894,transparent:!0,opacity:.24,roughness:.5,depthWrite:!1,side:hn}),roofWire:new ki({color:3886430,wireframe:!0,transparent:!0,opacity:.45}),fascia:new Ce({color:15262940,roughness:.6}),grass:new Ce({color:8233826,roughness:.95}),paver:new Ce({map:Ao("#b8afa4","#948b80",4,14),roughness:.9}),asphalt:new Ce({color:3817285,roughness:.94}),compound:new Ce({color:14209992,roughness:.88}),brass:new Ce({color:13938487,roughness:.25,metalness:.85}),chrome:new Ce({color:15265266,roughness:.14,metalness:.92}),tvScreen:new Ce({color:724759,roughness:.12,metalness:.4}),lampShade:new Ce({color:16511968,emissive:16765578,emissiveIntensity:.45,roughness:.7}),mirror:new Ce({color:14282231,roughness:.06,metalness:.92}),pillowAccent:new Ce({color:13139285,roughness:.85}),bookBlue:new Ce({color:3497085,roughness:.7}),bookGreen:new Ce({color:6062964,roughness:.7}),carBody:new nr({color:2902635,roughness:.22,metalness:.55,clearcoat:.8}),tire:new Ce({color:1777186,roughness:.88}),ridgeCap:new Ce({color:3686730,roughness:.55})},si={tile_warm:new Ce({map:Ao("#ebe3d5","#cfc5b4",5,10),roughness:.45}),tile_slate:new Ce({map:Ao("#cfd4d8","#adb4ba",6,8),roughness:.45}),tile_bath:new Ce({map:Ao("#dce8ee","#b6cad4",8,8),roughness:.35}),wood:new Ce({map:Qf("#a9784c","#855832"),roughness:.52}),wood_light:new Ce({map:Qf("#cba173","#a67d52"),roughness:.55}),porch:new Ce({map:Ao("#cbbba6","#a89782",4,12),roughness:.7})},en=new Bt,qe=new Bt,un=new Bt,Qt=new Bt,wi=new Bt,ec=new Bt;yn.add(en,qe,un,Qt,wi,ec);var Co=[],rd=[],od=[],mr=[];function Te(i,e,t,n,s,r,o,a,c=!0,u=!0){let l=xt(e,n),h=xt(t,s),f=Math.min(l.x,h.x),p=Math.max(l.x,h.x),g=Math.min(l.z,h.z),M=Math.max(l.z,h.z),d=Math.max(.01,p-f),m=Math.max(.01,M-g),x=Math.max(.01,o-r),v=new te(new je(d,x,m),a);return v.position.set((f+p)/2,(r+o)/2,(g+M)/2),v.castShadow=c,v.receiveShadow=u,i.add(v),v}function SM(){if(un.clear(),ke!=="plan3")return;let i=Ne.plinthHeightM+Ne.wallHeightM,e=.18,t=Ne.wallHeightM,n=sn("stair"),s=wo(n.x,n.y),r=s.opening;[[-3.65,3.65,0,r.y0],[-3.65,3.65,r.y1,ct.lengthM],[-3.65,r.x0,r.y0,r.y1],[r.x1,3.65,r.y0,r.y1]].forEach(([b,T,_,S])=>{T-b>.01&&S-_>.01&&Te(un,b,T,_,S,i-e,i,A.plinth,!0,!0)});let o={"#e2ecdf":si.wood_light,"#eae0f0":si.wood_light,"#d4ebf2":si.tile_bath,"#ebe4d6":si.tile_warm,"#e5ead8":si.tile_warm,"#efe7d6":si.tile_slate};ct.rooms.forEach(b=>{(b.id==="upper_landing"?qf(n.x,n.y):b.id==="upper_north_landing"?[s.northLanding]:b.floorRects||[{x0:b.x0,x1:b.x1,y0:b.y0,y1:b.y1}]).forEach(_=>{Te(un,_.x0,_.x1,_.y0,_.y1,i+.002,i+.025,o[b.color]||si.tile_warm,!1,!0)})});let a=[...ct.doors,...ct.windows];ct.walls.forEach(b=>{let T=b.x1-b.x0>=b.y1-b.y0,_=T?b.x0:b.y0,S=T?b.x1:b.y1,D=a.filter(P=>P.wallId===b.id).map(P=>({opening:P,start:T?P.x0:P.y0,end:T?P.x1:P.y1})).sort((P,O)=>P.start-O.start),R=(P,O,L=i,k=i+t)=>{O-P<.01||k-L<.01||(T?Te(un,P,O,b.y0,b.y1,L,k,b.exterior?A.extWall:A.intWall):Te(un,b.x0,b.x1,P,O,L,k,b.exterior?A.extWall:A.intWall))},C=_;D.forEach(({opening:P,start:O,end:L})=>{R(C,O),P.sill!==void 0?(R(O,L,i,i+P.sill),R(O,L,i+P.sill+P.height,i+t),T?Te(un,O,L,b.y0+.035,b.y1-.035,i+P.sill+.08,i+P.sill+P.height-.08,A.glass,!1,!1):Te(un,b.x0+.035,b.x1-.035,O,L,i+P.sill+.08,i+P.sill+P.height-.08,A.glass,!1,!1)):R(O,L,i+2.1,i+t),C=Math.max(C,L)}),R(C,S)}),ct.beds.forEach(b=>{Te(un,b.x0-.04,b.x1+.04,b.y0-.04,b.y1+.04,i+.03,i+.14,A.woodMed,!0,!1),Te(un,b.x0,b.x1,b.y0,b.y1,i+.14,i+.3,new Ce({color:16317180,roughness:.8}),!1,!0),Te(un,b.x0+.12,b.x1-.12,b.y0+.12,b.y0+.5,i+.3,i+.36,new Ce({color:14870768,roughness:.9}),!1,!1)}),ct.fixtures.forEach(b=>{let T=new Ce({color:16317180,roughness:.28});Te(un,b.x0,b.x1,b.y0,b.y1,i+.03,i+.27,T,!1,!0)});let c=ct.wetStack,u=xt((c.x0+c.x1)/2,(c.y0+c.y1)/2),l=t*2+Ne.plinthHeightM,h=new te(new Ve(.045,.045,l,12),new Ce({color:11817737,roughness:.65}));h.position.set(u.x,l/2+.05,u.z),un.add(h);let f=ct.bath2Vent,p=xt((f.x0+f.x1)/2,(f.y0+f.y1)/2),g=t+.55,M=new te(new Ve(.035,.035,g,10),new Ce({color:947344,roughness:.7}));M.position.set(p.x,i+g/2,p.z),un.add(M);let d=i+.025,m=i+1.02,x=.48,v=Ki.hy+n.y-x,y=Ki.hy+n.y+x;[[r.x0,r.x1,r.y0-.04,r.y0+.035],[r.x0,r.x1,r.y1-.035,r.y1+.04],[r.x1-.035,r.x1+.04,r.y0,r.y1],[r.x0-.04,r.x0+.035,r.y0,v],[r.x0-.04,r.x0+.035,y,r.y1]].forEach(([b,T,_,S])=>Te(un,b,T,_,S,d,m,A.frame,!1,!1))}function bM(){wi.clear();let i=Pt.houseLengthM||Ne.lengthM,e=Zf(ke,i,sn("stair")),t=new Ce({color:561586,metalness:.25,roughness:.52}),n=new Ce({color:3359061,metalness:.18,roughness:.58}),s=Ne.plinthHeightM,r=Ne.plinthHeightM+Ne.wallHeightM,o=r+Ne.wallHeightM,a=ke==="plan3"?o:r,c=ke==="plan3"?[r,o]:[r],u=.2;e.xAxes.forEach(l=>e.yAxes.forEach(h=>{Te(wi,l.x-u/2,l.x+u/2,h.y-u/2,h.y+u/2,s,a,t,!1,!1)})),c.forEach(l=>{let h=ke==="plan3"&&l>r?null:e.stairOpening,f=l-.12,p=l+.06;if(e.yAxes.forEach(g=>{for(let M=0;M<e.xAxes.length-1;M++){let d=e.xAxes[M].x,m=e.xAxes[M+1].x;h&&g.y>h.y0&&g.y<h.y1&&d<h.x1&&m>h.x0?(h.x0>d&&Te(wi,d,Math.min(m,h.x0),g.y-.09,g.y+.09,f,p,n,!1,!1),h.x1<m&&Te(wi,Math.max(d,h.x1),m,g.y-.09,g.y+.09,f,p,n,!1,!1)):Te(wi,d,m,g.y-.09,g.y+.09,f,p,n,!1,!1)}}),e.xAxes.forEach(g=>{for(let M=0;M<e.yAxes.length-1;M++)Te(wi,g.x-.09,g.x+.09,e.yAxes[M].y,e.yAxes[M+1].y,f,p,n,!1,!1)}),h){let g=h;[[g.x0-.09,g.x1+.09,g.y0-.09,g.y0+.09],[g.x0-.09,g.x1+.09,g.y1-.09,g.y1+.09],[g.x0-.09,g.x0+.09,g.y0,g.y1],[g.x1-.09,g.x1+.09,g.y0,g.y1]].forEach(([M,d,m,x])=>Te(wi,M,d,m,x,f,p,new Ce({color:15357964,roughness:.6}),!1,!1))}})}function EM(){en.clear();let i=new te(new ps(140,140),new Ce({color:12963256,roughness:.98}));i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,en.add(i);let e=new zi,t=Ei(At.corners[0].x,At.corners[0].y),n=Ei(At.corners[1].x,At.corners[1].y),s=Ei(At.corners[2].x,At.corners[2].y),r=Ei(At.corners[3].x,At.corners[3].y);e.moveTo(t.x,-t.z),e.lineTo(n.x,-n.z),e.lineTo(s.x,-s.z),e.lineTo(r.x,-r.z),e.closePath();let o=new jr(e),a=new te(o,A.grass);a.rotation.x=-Math.PI/2,a.position.y=0,a.receiveShadow=!0,en.add(a);let c=[t,n,s,r,t].map(S=>new F(S.x,.03,S.z)),u=new Js(new Wt().setFromPoints(c),new hs({color:16044894,linewidth:2}));en.add(u);let l=new te(new je(4.4,.06,32),A.asphalt);l.position.set(-7.15,-.01,0),l.rotation.y=-.0175,l.receiveShadow=!0,en.add(l);for(let S=-13;S<=13;S+=3){let D=new te(new je(.14,.015,1.5),new Ce({color:15787702}));D.position.set(-7.15+S*.0175,.025,S),en.add(D)}let h=new te(new je(22,.06,4.2),A.asphalt);h.position.set(-1.5,-.01,sc+2.3),h.receiveShadow=!0,en.add(h);let f=Math.min(-1.6,-(Qe.housePlacement.yOffsetM-.15)),p=xt(Ne.porchX0-.4,f),g=xt(Ne.porchX1+.2,0),M=Math.abs(g.x-p.x),d=Math.abs(g.z-p.z),m=new te(new je(M,.04,d),A.paver);m.position.set((p.x+g.x)/2,.02,(p.z+g.z)/2),m.receiveShadow=!0,en.add(m);function x(S,D,R=1.25,C=.16){let P=D.x-S.x,O=D.z-S.z,L=Math.hypot(P,O),k=new te(new je(L,R,C),A.compound);k.position.set((S.x+D.x)/2,R/2,(S.z+D.z)/2),k.rotation.y=-Math.atan2(O,P),k.castShadow=!0,k.receiveShadow=!0,en.add(k)}x(n,s),x(s,r),x(r,t);let v=Ei(-1.2,0),y=Ei(2.8,0);if(x(t,v),x(y,n),[v,y].forEach((S,D)=>{let R=new te(new je(.35,1.75,.35),A.plinth);R.position.set(S.x,.875,S.z),R.castShadow=!0,en.add(R);let C=new te(new je(.24,.14,.24),A.lampShade);C.position.set(S.x,1.82,S.z),en.add(C);let P=new Bt,O=new te(new je(1.65,1.35,.05),A.frame);O.position.set(D===0?.82:-.82,.72,0),O.castShadow=!0,P.add(O),P.position.set(S.x,0,S.z),P.rotation.y=D===0?-1.35:1.35,en.add(P)}),Math.max(0,Qe.housePlacement.yOffsetM-Ne.porchDepthM)>=3.8){let S=new Bt,D=new te(new je(1.74,.52,4.15),A.carBody);D.position.y=.44,D.castShadow=!0,S.add(D);let R=new te(new je(1.48,.48,2.15),A.carBody);R.position.set(0,.9,-.15),R.castShadow=!0,S.add(R);let C=new te(new je(1.42,.42,2.22),A.glass);C.position.set(0,.9,-.15),S.add(C),[[-.86,1.25],[.86,1.25],[-.86,-1.25],[.86,-1.25]].forEach(([O,L])=>{let k=new te(new Ve(.3,.3,.22,18),A.tire);k.rotation.z=Math.PI/2,k.position.set(O,.3,L),k.castShadow=!0,S.add(k);let W=new te(new Ve(.18,.18,.23,12),A.chrome);W.rotation.z=Math.PI/2,W.position.set(O,.3,L),S.add(W)}),[-.6,.6].forEach(O=>{let L=new te(new je(.28,.1,.04),A.lampShade);L.position.set(O,.5,-2.08),S.add(L);let k=new te(new je(.28,.1,.04),new Ce({color:13378082,emissive:5570560}));k.position.set(O,.52,2.08),S.add(k)});let P=xt((Ne.porchX0+Ne.porchX1)/2-.15,-Ne.porchDepthM-2.35);S.position.set(P.x,.04,P.z),en.add(S)}let T=new Ce({color:4947262,roughness:.9});[[-3.6,.9],[-2.9,.9],[-2.2,.9],[3.6,.9]].forEach(([S,D])=>{let R=Ei(S,D),C=new te(new fs(.36,1),T);C.scale.set(1.2,.75,1),C.position.set(R.x,.24,R.z),C.castShadow=!0,en.add(C)});function _(S,D,R=1){let C=Ei(S,D),P=new Bt,O=new te(new Ve(.11*R,.16*R,1.8*R,8),A.woodDark);O.position.y=.9*R,O.castShadow=!0,P.add(O);let L=new Ce({color:5209922,roughness:.85}),k=new Ce({color:6461009,roughness:.85}),W=new te(new fs(1.05*R,1),L);W.position.y=2.4*R,W.castShadow=!0,P.add(W);let z=new te(new fs(.78*R,1),k);z.position.set(.45*R,2.05*R,.25*R),z.castShadow=!0,P.add(z),P.position.set(C.x,0,C.z),en.add(P)}_(-3.5,2.2,1.05),_(3.5,23,1.15),_(-3.8,22.8,.95),_(3.95,1.25,.65)}function wM(){qe.clear(),Co.length=0,rd.length=0,od.length=0;let i=Ne.plinthHeightM,e=Ne.wallHeightM,t=Pt.houseLengthM||Ne.lengthM,n=sn("commonBath"),s=.32,r=2.35+n.x,o=3.45+n.x,a=4.8+n.y,c=6.05+n.y;[[-3.65,3.65,0,a],[-3.65,3.65,c,t],[-3.65,r,a,c],[o,3.65,a,c]].forEach(([d,m,x,v])=>{Te(qe,d,m,x,v,0,i,A.plinth)}),Te(qe,r,o,a,c,0,i-s,A.plinth),Te(qe,St.x0,St.x1,St.y0,St.y1,0,i-.04,A.plinth);for(let d=0;d<3;d++){let m=St.y0-(d+1)*.3,x=St.y0-d*.3,v=(i-.04)*((3-d)/3.4);Te(qe,St.x0+.5,St.x1-.5,m,x,0,v,A.paver)}let u=Te(qe,St.x0+.05,St.x1-.05,St.y0+.05,St.y1,i-.04,i-.01,si.porch,!1,!0);u.userData={roomId:"porch"},Co.push(u);let l=.24;Te(qe,St.x0+.05,St.x0+.05+l,St.y0+.05,St.y0+.05+l,i-.02,i+2.75,A.extWall),Te(qe,St.x1-.05-l,St.x1-.05,St.y0+.05,St.y0+.05+l,i-.02,i+2.75,A.extWall),Pt.rooms.forEach(d=>{let m=d.id==="common_bath"?sn("commonBath"):{x:0,y:0},x={...d,x0:d.x0+m.x,x1:d.x1+m.x,y0:d.y0+m.y,y1:d.y1+m.y},v=si[x.floorType].clone();v.map&&(v.map=v.map.clone(),v.map.needsUpdate=!0,v.map.repeat.set((x.x1-x.x0)/1.8,(x.y1-x.y0)/1.8));let y=x.id==="common_bath",b=y?i-s:i,T=Te(qe,x.x0,x.x1,x.y0,x.y1,b,b+.02,v,!1,!0);T.userData={roomId:x.id,baseColor:v.color.getHex()},Co.push(T),y&&(Te(qe,x.x0+.14,x.x1-.12,x.y0,x.y0+.2,b+.02,i-s/2,A.woodMed,!1,!0),Te(qe,x.x1-.015,x.x1,x.y0,x.y1,b+.02,i,A.intWall,!1,!0))}),Te(qe,.3,1.25,4.8,8.05,i+.021,i+.025,A.walkway,!1,!1),Pt.walls.forEach(d=>{let m=ld(d);if(m.id==="screen_return"||m.id==="screen_wc_return"){let C=m.height||2.55;Te(qe,m.x0,m.x1,m.y0,m.y1,i,i+C-.06,A.woodLight),Te(qe,m.x0,m.x1,m.y0,m.y1,i+C-.06,i+C,A.woodDark);return}if(m.id==="screen_liv_din"){let C=m.height||2.55,P=2.08;Te(qe,m.x0,m.x1,m.y0,m.y1,i,i+P,A.woodLight),Te(qe,m.x0,m.x0+.06,m.y0,m.y1,i+P,i+C-.06,A.woodDark),Te(qe,m.x1-.06,m.x1,m.y0,m.y1,i+P,i+C-.06,A.woodDark),Te(qe,m.x0,m.x1,m.y0,m.y1,i+C-.06,i+C,A.woodDark);let O=11,L=(m.x1-m.x0-.16)/(O-1);for(let k=0;k<O;k++){let W=m.x0+.08+k*L;Te(qe,W-.018,W+.018,m.y0+.02,m.y1-.02,i+P,i+C-.06,A.screenWood)}return}if(m.curtain){let C=(m.y0+m.y1)/2;Te(qe,m.x0,m.x1,C-.025,C+.025,i+m.height-.08,i+m.height-.03,A.brass);for(let[P,O]of[[m.x0+.08,m.x0+.48],[m.x1-.48,m.x1-.08]])for(let L=0;L<5;L++){let k=P+L/4*(O-P);Te(qe,k-.035,k+.035,C-.018,C+.018,i+.05,i+m.height-.12,A.curtain,!1,!1)}return}let x=m.height||(m.exterior?e:e-.015),v=m.exterior?A.extWall:A.intWall,y=m.x1-m.x0>=m.y1-m.y0,b=[];Pt.doors.map(Kl).filter(C=>C.wallId===m.id).forEach(C=>{b.push({start:y?C.x0:C.y0,end:y?C.x1:C.y1,sill:0,top:C.height})}),Pt.windows.map(nd).filter(C=>C.wallId===m.id).forEach(C=>{b.push({start:y?C.x0:C.y0,end:y?C.x1:C.y1,sill:C.sill,top:C.sill+C.height})}),b.sort((C,P)=>C.start-P.start);let T=y?m.x0:m.y0,_=y?m.x1:m.y1,S=T;function D(C,P,O,L){P-C<.01||L-O<.01||(y?Te(qe,C,P,m.y0,m.y1,i+O,i+L,v):Te(qe,m.x0,m.x1,C,P,i+O,i+L,v))}let R=m.id.startsWith("cbath_")?-s:0;b.forEach(C=>{D(S,C.start,R,x),C.sill>R+.01&&D(C.start,C.end,R,C.sill),C.top<x-.01&&D(C.start,C.end,C.top,x),S=C.end}),D(S,_,R,x)}),Pt.doors.map(Kl).forEach(d=>{if(d.orientation==="H"){let x=d.x1-d.x0,v=d.y-d.thickness/2,y=d.y+d.thickness/2;if(Te(qe,d.x0,d.x0+.05,v,y,i,i+d.height,A.woodDark),Te(qe,d.x1-.05,d.x1,v,y,i,i+d.height,A.woodDark),Te(qe,d.x0,d.x1,v,y,i+d.height-.05,i+d.height,A.woodDark),d.doubleDoor){let b=(x-.1)/2-.01,T=xt(d.x0+.05,d.y),_=new Bt,S=new te(new je(b,d.height-.05,.045),A.woodDark);S.position.set((Z.mirrorX?-1:1)*b/2,(d.height-.05)/2,0),S.castShadow=!0,_.add(S);let D=new te(new je(.14,d.height-.55,.052),A.glass);D.position.set((Z.mirrorX?-1:1)*(b-.16),(d.height-.05)/2+.05,0),_.add(D);let R=new te(new je(.03,.24,.08),A.brass);R.position.set((Z.mirrorX?-1:1)*(b-.07),1.02,0),_.add(R),_.position.set(T.x,i,T.z),_.rotation.y=(Z.mirrorX?-1:1)*.45,qe.add(_);let C=xt(d.x1-.05,d.y),P=new Bt,O=new te(new je(b,d.height-.05,.045),A.woodDark);O.position.set((Z.mirrorX?1:-1)*b/2,(d.height-.05)/2,0),O.castShadow=!0,P.add(O);let L=new te(new je(.14,d.height-.55,.052),A.glass);L.position.set((Z.mirrorX?1:-1)*(b-.16),(d.height-.05)/2+.05,0),P.add(L);let k=new te(new je(.03,.24,.08),A.brass);k.position.set((Z.mirrorX?1:-1)*(b-.07),1.02,0),P.add(k),P.position.set(C.x,i,C.z),P.rotation.y=(Z.mirrorX?1:-1)*-.12,qe.add(P)}else if(!d.openArch){let b=x-.1,T=d.hingeEnd==="start"?d.x0+.05:d.x1-.05,_=d.hingeEnd==="start"?1:-1,S=d.swingDir==="+y"?1:-1,D=xt(T,d.y),R=new te(new je(b,d.height-.05,.04),A.woodMed);R.geometry.translate((Z.mirrorX?-1:1)*_*b/2,(d.height-.05)/2,0),R.position.set(D.x,i,D.z),R.rotation.y=(Z.mirrorX?-1:1)*_*S*.48,R.castShadow=!0,qe.add(R)}}else{let x=d.y1-d.y0,v=d.x-d.thickness/2,y=d.x+d.thickness/2;if(Te(qe,v,y,d.y0,d.y0+.05,i,i+d.height,A.woodDark),Te(qe,v,y,d.y1-.05,d.y1,i,i+d.height,A.woodDark),Te(qe,v,y,d.y0,d.y1,i+d.height-.05,i+d.height,A.woodDark),d.pocket){Te(qe,v+.015,y-.015,d.y0+.05,d.y1-.05,i+.03,i+d.height-.05,A.woodMed);return}if(d.openArch)return;let b=x-.05*2,T=d.hingeEnd==="start"?d.y0+.05:d.y1-.05,_=d.hingeEnd==="start"?1:-1,S=d.swingDir==="-x"?-1:1,D=xt(d.x,T),R=new te(new je(.04,d.height-.05,b),A.woodMed);R.geometry.translate(0,(d.height-.05)/2,-_*b/2),R.position.set(D.x,i,D.z),R.rotation.y=(Z.mirrorX?-1:1)*_*S*-.5,R.castShadow=!0,qe.add(R)}}),Pt.windows.map(nd).forEach(d=>{if(d.orientation==="H"){let x=d.y-.04,v=d.y+.04;Te(qe,d.x0,d.x1,d.y-.12,d.y+.12,i+d.sill-.03,i+d.sill,A.plinth),Te(qe,d.x0,d.x0+.045,x,v,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,d.x1-.045,d.x1,x,v,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,d.x0,d.x1,x,v,i+d.sill+d.height-.045,i+d.sill+d.height,A.frame);let y=(d.x0+d.x1)/2;Te(qe,y-.02,y+.02,x,v,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,d.x0+.045,d.x1-.045,d.y-.01,d.y+.01,i+d.sill+.02,i+d.sill+d.height-.045,A.glass,!1,!1)}else{let x=d.x-.04,v=d.x+.04;Te(qe,d.x-.12,d.x+.12,d.y0,d.y1,i+d.sill-.03,i+d.sill,A.plinth),Te(qe,x,v,d.y0,d.y0+.045,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,x,v,d.y1-.045,d.y1,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,x,v,d.y0,d.y1,i+d.sill+d.height-.045,i+d.sill+d.height,A.frame);let y=(d.y0+d.y1)/2;Te(qe,x,v,y-.02,y+.02,i+d.sill,i+d.sill+d.height,A.frame),Te(qe,d.x-.01,d.x+.01,d.y0+.045,d.y1-.045,i+d.sill+.02,i+d.sill+d.height-.045,A.glass,!1,!1)}});let h=new ki({transparent:!0,opacity:0,depthWrite:!1,side:hn});[...Pt.doors.map(Kl),...Pt.windows.map(nd)].forEach(d=>{let m=d.orientation==="H",x=m?xt(d.x0,d.y):xt(d.x,d.y0),v=m?xt(d.x1,d.y):xt(d.x,d.y1),y=new te(new je(m?Math.abs(v.x-x.x)+.16:.34,.04,m?.34:Math.abs(v.z-x.z)+.16),h);y.position.set((x.x+v.x)/2,i+.1,(x.z+v.z)/2),y.userData.openingId=d.id,qe.add(y),od.push(y)});let f=i+.02,p=rc();yM(qe,p.hx,p.hy,f,e-.02,p);let g=new ki({transparent:!0,opacity:0,depthWrite:!1,side:hn}),M=sn("commonBath");[{id:"stair",x0:p.hx-p.radiusM,x1:p.hx+p.radiusM,y0:p.hy-p.radiusM,y1:p.hy+p.radiusM},{id:"commonBath",x0:2.25+M.x,x1:3.45+M.x,y0:4.68+M.y,y1:6.15+M.y}].forEach(d=>{let m=xt(d.x0,d.y0),x=xt(d.x1,d.y1),v=new te(new je(Math.abs(x.x-m.x),.025,Math.abs(x.z-m.z)),g);v.position.set((m.x+x.x)/2,i+(d.id==="commonBath"?.12:.08),(m.z+x.z)/2),v.userData.architectureId=d.id,qe.add(v),rd.push(v)}),SM()}function rp(){if(Qt.clear(),Z.roofMode==="off")return;let i=ke==="plan3"&&Z.buildingView!=="ground",e=Ne.plinthHeightM+Ne.wallHeightM*(i?2:1),t=.16,n=.03,s=.88,r=Z.roofMode==="full"?A.extWall:Z.roofMode==="cutaway"?A.roofCutaway:A.roofWire,o=Z.roofMode==="full"?si.porch:Z.roofMode==="cutaway"?A.roofCutaway:A.roofWire,a=Z.roofMode==="full"?A.extWall:Z.roofMode==="cutaway"?A.roofCutaway:A.roofWire,c=Pt.houseLengthM||Ne.lengthM,u=sn("stair"),l=rc(),f=ke!=="plan3"||Z.buildingView==="ground"?ke==="plan3"?pr(u.x,u.y):{x0:l.hx-l.openingHalfM,x1:l.hx+l.openingHalfM,y0:l.hy-l.openingHalfM,y1:l.hy+l.openingHalfM}:null;(f?[[-3.65,3.65,0,f.y0],[-3.65,3.65,f.y1,c],[-3.65,f.x0,f.y0,f.y1],[f.x1,3.65,f.y0,f.y1]]:[[-3.65,3.65,0,c]]).forEach(([v,y,b,T])=>{if(!(y-v<.01||T-b<.01)&&(Te(Qt,v,y,b,T,e,e+t,r,Z.roofMode==="full",!0),Z.roofMode==="full")){let _=Math.max(v,-3.49),S=Math.min(y,3.49),D=Math.max(b,.16),R=Math.min(T,c-.16);if(S>_&&R>D){let C=o.clone();C.map&&(C.map=C.map.clone(),C.map.needsUpdate=!0,C.map.repeat.set((S-_)/1.8,(R-D)/1.8)),Te(Qt,_,S,D,R,e+t,e+t+n,C,!1,!0)}}});let g=e+t+s,M=e+t,d=.16;[[-3.65,3.65,0,d],[-3.65,3.65,c-d,c],[-3.65,-3.65+d,d,c-d],[3.65-d,3.65,d,c-d]].forEach(([v,y,b,T])=>{Te(Qt,v,y,b,T,M,g,a,Z.roofMode==="full",!0),Z.roofMode==="full"&&Te(Qt,v-.02,y+.02,b-.02,T+.02,g,g+.05,A.plinth,!0,!0)});let m=M+.92;if(f&&(ke==="plan1"||ke==="plan2"||ke==="plan3")){let v=l.hy-.48,y=l.hy+.48;[[f.x0,f.x1,f.y1-.02,f.y1+.04],[f.x0-.04,f.x0+.02,f.y0,v],[f.x0-.04,f.x0+.02,y,f.y1],[f.x1-.02,f.x1+.04,f.y0,f.y1],[f.x0,f.x1,f.y0-.04,f.y0+.02]].forEach(([b,T,_,S])=>{Te(Qt,b,T,_,S,M+.06,m-.06,A.glass,!1,!1),Te(Qt,b,T,_-.01,S+.01,m-.05,m,A.frame)}),[[f.x0,f.y0],[f.x1,f.y0],[f.x0,f.y1],[f.x1,f.y1],[f.x0,v],[f.x0,y]].forEach(([b,T])=>{Te(Qt,b-.04,b+.04,T-.04,T+.04,M,m+.02,A.frame)})}else if(f){let v=2.35+u.x;Te(Qt,f.x0,f.x1,f.y1-.02,f.y1+.04,M+.06,m-.06,A.glass,!1,!1),Te(Qt,f.x0,f.x1,f.y1-.03,f.y1+.05,m-.05,m,A.frame),Te(Qt,f.x0,v,f.y0-.04,f.y0+.02,M+.06,m-.06,A.glass,!1,!1),Te(Qt,f.x0,v,f.y0-.05,f.y0+.03,m-.05,m,A.frame),Te(Qt,f.x0-.04,f.x0+.02,f.y0,f.y1,M+.06,m-.06,A.glass,!1,!1),Te(Qt,f.x0-.05,f.x0+.03,f.y0,f.y1,m-.05,m,A.frame),[[f.x0,f.y0],[v,f.y0],[f.x0,f.y1],[f.x1,f.y1]].forEach(([y,b])=>{Te(Qt,y-.04,y+.04,b-.04,b+.04,M,m+.02,A.frame)})}let x=Ne.plinthHeightM+2.76;Te(Qt,St.x0-.15,St.x1+.15,St.y0-.2,St.y1+.05,x,x+.18,r,Z.roofMode==="full",!0)}var ac=[],Po=new Map,Ji=new lo(new Vt,16096779);Ji.visible=!1;yn.add(Ji);function TM(i){let e=new Bt,t=(Z.mirrorX?-1:1)*(i.flipX?-1:1);function n(l,h,f,p,g,M,d){let m=l*t,x=h*t,v=Math.min(m,x),y=Math.max(m,x),b=Math.max(.01,y-v),T=Math.max(.01,p-f),_=Math.max(.01,M-g),S=new te(new je(b,T,_),d);return S.position.set((v+y)/2,(f+p)/2,(g+M)/2),S.castShadow=!0,S.receiveShadow=!0,e.add(S),S}function s(l,h,f,p=!1){let g=new Bt;if(p){let M=new te(new Ve(.025,.03,.34,8),A.chrome);M.position.y=.23,g.add(M);for(let x=0;x<5;x++){let v=x*Math.PI*2/5,y=new te(new je(.03,.025,.25),A.frame);y.position.set(Math.sin(v)*.12,.06,Math.cos(v)*.12),y.rotation.y=v,g.add(y);let b=new te(new Cn(.024,6,6),A.tire);b.position.set(Math.sin(v)*.23,.024,Math.cos(v)*.23),g.add(b)}let d=new te(new je(.45,.06,.44),A.frame);d.position.y=.44,d.castShadow=!0,g.add(d);let m=new te(new je(.42,.48,.05),A.frame);m.position.set(0,.7,-.2),m.rotation.x=-.1,m.castShadow=!0,g.add(m),[-.22,.22].forEach(x=>{let v=new te(new je(.035,.03,.26),A.frame);v.position.set(x,.6,-.04),g.add(v);let y=new te(new je(.03,.16,.03),A.chrome);y.position.set(x,.52,-.08),g.add(y)})}else{let M=new te(new je(.42,.055,.42),A.sofaFabric);M.position.y=.45,M.castShadow=!0,g.add(M);let d=new te(new je(.44,.03,.44),A.woodDark);d.position.y=.42,g.add(d);let m=new te(new je(.41,.42,.045),A.sofaFabric);m.position.set(0,.68,-.2),m.rotation.x=-.09,m.castShadow=!0,g.add(m),[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([x,v])=>{let y=new te(new Ve(.02,.013,.43,8),A.woodDark);y.position.set(x,.215,v),y.castShadow=!0,g.add(y)})}g.position.set(l*t,0,h),g.rotation.y=f*t,e.add(g)}function r(l,h,f,p=1){let g=new te(new Ve(.06*p,.08*p,.04*p,12),A.brass);g.position.set(l*t,h+.02*p,f),e.add(g);let M=new te(new Ve(.012*p,.015*p,.22*p,8),A.brass);M.position.set(l*t,h+.14*p,f),e.add(M);let d=new te(new Ve(.08*p,.13*p,.16*p,14),A.lampShade);d.position.set(l*t,h+.28*p,f),d.castShadow=!0,e.add(d)}function o(l,h,f,p=0){let g=new Bt,M=new te(new je(.32,.015,.22),A.steel);M.position.y=.008,g.add(M);let d=new te(new je(.32,.21,.012),A.frame);d.position.set(0,.11,-.105),d.rotation.x=-.22,g.add(d);let m=new te(new je(.29,.18,.004),A.mirror);m.position.set(0,.11,-.098),m.rotation.x=-.22,g.add(m),g.position.set(l*t,h,f),g.rotation.y=p*t,e.add(g)}switch(i.type){case"kitchen_hob":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let f=Math.max(-l+.25,Math.min(l-.25,i.hobOffsetX||0)),p=-Math.max(-h+.23,Math.min(h-.23,i.hobOffsetY||0));n(f-.23,f+.23,.9,.93,p-.22,p+.22,A.frame),[-.11,.11].forEach(g=>[-.1,.1].forEach(M=>{let d=new te(new Ve(.065,.065,.018,16),A.steel);d.position.set((f+g)*t,.945,p+M),e.add(d)})),i.hoodSide==="west"?n(-l-.01,-l+.025,.93,1.55,p-.28,p+.28,A.granite):n(f-.28,f+.28,.93,1.55,h-.025,h+.01,A.granite),n(f-.28,f+.28,1.86,2.04,p-.29,p+.29,A.steel),n(f-.12,f+.12,2.04,2.62,p-.13,p+.13,A.steel),i.hoodSide==="west"?n(l-.025,l+.01,.18,.48,-h+.12,h-.12,A.woodLight):n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight);break}case"kitchen_sink":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let f=Math.max(-l+.23,Math.min(l-.23,i.sinkOffsetX||0)),p=-Math.max(-h+.2,Math.min(h-.2,i.sinkOffsetY||0));n(f-.22,f+.22,.9,.93,p-.19,p+.19,A.steel),n(f-.17,f+.17,.91,.925,p-.14,p+.14,A.frame);let g=new te(new Ve(.018,.018,.22,10),A.chrome);g.position.set((f+.16)*t,1.02,p+.11),e.add(g),n(f+.1,f+.23,1.11,1.14,p+.06,p+.1,A.chrome),i.w>i.d?n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight):i.wallSide==="east"?n(-l-.01,-l+.025,.18,.48,-h+.12,h-.12,A.woodLight):n(l-.025,l+.01,.18,.48,-h+.12,h-.12,A.woodLight);break}case"kitchen_prep":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let f=Math.min(.9,Math.max(.25,i.w-.1)),p=Math.min(.44,Math.max(.2,i.d-.1)),g=Math.max(-l+f/2+.04,Math.min(l-f/2-.04,i.boardOffsetX||0)),M=-Math.max(-h+p/2+.04,Math.min(h-p/2-.04,i.boardOffsetY||0));n(g-f/2,g+f/2,.905,.93,M-p/2,M+p/2,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([d,m,x])=>{let v=new te(new Cn(.045,10,8),x);v.scale.set(1.2,.38,.8),v.position.set((g+d)*t,.965,M-m),e.add(v)}),i.wallSide==="north"?n(-l+.12,l-.12,.18,.48,h-.025,h+.01,A.woodLight):n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight);break}case"kitchen_u_ne":{let l=i.w/2,h=i.d/2;[[-l,-l+.6,-h+.15,h-.6],[l-.6,l,-h+.95,h-.6],[-l+.9,l,h-.6,h]].forEach(([y,b,T,_])=>{n(y,b,0,.84,T,_,A.cabinet),n(y-.015,b+.015,.84,.9,T-.015,_+.015,A.granite)}),[-1,0,1].forEach(y=>n(-l+.57,-l+.6,.18,.48,y*.52-.2,y*.52+.2,A.woodLight)),[-1,0,1].forEach(y=>n(l-.6,l-.57,.18,.48,y*.48-.16,y*.48+.16,A.woodLight)),[-.45,.15,.75,1.35].forEach(y=>n(y-.22,y+.22,.18,.48,h-.6,h-.57,A.woodLight));let p=-l+.3,g=-.175;n(p-.23,p+.23,.9,.93,g-.22,g+.22,A.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(b=>{let T=new te(new Ve(.065,.065,.018,16),A.steel);T.position.set((p+y)*t,.945,g+b),e.add(T)})),n(-l+.02,-l+.045,.93,1.55,g-.28,g+.28,A.granite),n(-l+.02,-l+.58,1.86,2.04,g-.25,g+.25,A.steel),n(-l+.18,-l+.43,2.04,2.62,g-.11,g+.11,A.steel);let M=l-.3,d=.075;n(M-.23,M+.23,.9,.93,d-.19,d+.19,A.steel),n(M-.18,M+.18,.91,.925,d-.14,d+.14,A.frame);let m=new te(new Ve(.018,.018,.22,10),A.chrome);m.position.set((M+.16)*t,1.02,d-.08),e.add(m),n(M+.1,M+.23,1.11,1.14,d-.1,d-.06,A.chrome);let x=-.075,v=h-.3;n(x-.47,x+.43,.905,.93,v-.22,v+.22,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([y,b,T])=>{let _=new te(new Cn(.045,10,8),T);_.scale.set(1.2,.38,.8),_.position.set((x+y)*t,.965,v+b),e.add(_)});break}case"kitchen_u":{let l=i.w/2,h=i.d/2;[[-l,-l+.6,-h+.85,h-.6],[-l,l-.85,h-.6,h],[-l+1.05,l-.85,-h,-h+.6]].forEach(([y,b,T,_])=>{n(y,b,0,.84,T,_,A.cabinet),n(y-.015,b+.015,.84,.9,T-.015,_+.015,A.granite)}),[-.45,.05,.55].forEach(y=>n(-l+.57,-l+.6,.18,.48,y-.2,y+.2,A.woodLight)),[-1.15,-.55,.05,.55].forEach(y=>n(y-.22,y+.22,.18,.48,h-.6,h-.57,A.woodLight)),[-.4,.15,.65].forEach(y=>n(y-.2,y+.2,.18,.48,-h+.57,-h+.6,A.woodLight));let p=-.35,g=h-.3;n(p-.23,p+.23,.9,.93,g-.22,g+.22,A.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(b=>{let T=new te(new Ve(.065,.065,.018,16),A.steel);T.position.set((p+y)*t,.945,g+b),e.add(T)})),n(p-.28,p+.28,.93,1.55,h-.045,h-.02,A.granite),n(p-.25,p+.25,1.86,2.04,h-.58,h-.02,A.steel),n(p-.11,p+.11,2.04,2.62,h-.43,h-.18,A.steel);let M=-l+.3,d=-.1;n(M-.2,M+.2,.9,.93,d-.23,d+.23,A.steel),n(M-.15,M+.15,.91,.925,d-.18,d+.18,A.frame);let m=new te(new Ve(.018,.018,.22,10),A.chrome);m.position.set((M-.16)*t,1.02,d),e.add(m),n(M-.22,M-.08,1.11,1.14,d-.02,d+.02,A.chrome);let x=.1,v=-h+.3;n(x-.45,x+.45,.905,.93,v-.2,v+.2,A.woodLight),[[-.25,-.05,A.kidsBlanket1],[-.05,.05,A.pillowAccent],[.18,.08,A.sofaCushion]].forEach(([y,b,T])=>{let _=new te(new Cn(.045,10,8),T);_.scale.set(1.2,.38,.8),_.position.set((x+y)*t,.965,v+b),e.add(_)});break}case"kitchen_l":{n(.34,.94,0,.85,-1.31,1.32,A.cabinet),n(.3,.95,.85,.9,-1.32,1.34,A.granite),n(-.95,.34,0,.85,-1.31,-.71,A.cabinet),n(-.97,.32,.85,.9,-1.32,-.69,A.granite),[-.9,-.35,.2,.8].forEach(p=>{n(.325,.34,.65,.78,p,p+.02,A.chrome)}),[-.75,-.25,.15].forEach(p=>{n(p,p+.02,.65,.78,-.71,-.695,A.chrome)}),n(-.62,.12,.9,.935,-1.24,-.77,A.tvScreen),[[-.44,-1.11],[-.06,-1.11],[-.44,-.9],[-.06,-.9]].forEach(([p,g])=>{let M=new te(new Ve(.075,.08,.025,16),A.frame);M.position.set(p*t,.945,g),e.add(M)}),n(-.65,.15,1.68,1.78,-1.3,-.82,A.steel),n(-.38,-.12,1.78,2.55,-1.3,-1.04,A.steel),n(.42,.82,.88,.91,-.28,.52,A.chrome),n(.46,.78,.89,.915,-.24,.48,A.frame);let l=new te(new Ve(.016,.018,.24,10),A.chrome);l.position.set(.84*t,1.02,.12),e.add(l);let h=new te(new tr(.07,.014,8,14,Math.PI),A.chrome);h.position.set(.77*t,1.14,.12),e.add(h);let f=new te(new Ve(.07,.09,.2,12),A.steel);f.position.set(.62*t,1,-.85),f.castShadow=!0,e.add(f),n(.58,.94,1.55,2.25,.85,1.42,A.cabinet),n(.57,.585,1.62,1.85,.9,.92,A.chrome);break}case"kitchen_bar":{let l=i.w/2,h=i.d/2;n(-l,l,0,.88,-h+.08,h-.04,A.woodDark),n(-l-.04,l+.04,.88,.93,-h,h,A.granite),[-.36,.36].forEach(p=>{let g=new te(new Ve(.025,.03,.64,10),A.chrome);g.position.set(p*t,.32,h+.22),e.add(g);let M=new te(new Ve(.16,.16,.02,14),A.chrome);M.position.set(p*t,.01,h+.22),e.add(M);let d=new te(new Ve(.18,.17,.06,16),A.sofaCushion);d.position.set(p*t,.66,h+.22),d.castShadow=!0,e.add(d)});let f=new te(new Ve(.14,.11,.04,14),A.woodMed);f.position.set(0,.95,0),e.add(f);break}case"fridge":{n(-.36,.36,.02,1.9,-.37,.37,A.steel),n(-.365,-.355,.06,1.88,-.015,.015,A.frame),n(-.365,-.355,.72,.74,-.36,.36,A.frame),n(-.38,-.355,1.15,1.48,-.22,-.1,A.tvScreen),n(-.39,-.365,.95,1.65,-.07,-.04,A.chrome),n(-.39,-.365,.95,1.65,.04,.07,A.chrome);break}case"dining_set_8":{n(-.48,.48,.72,.78,-1.02,1.02,A.woodDark),n(-.44,.44,.68,.72,-.96,.96,A.woodMed),[[-.38,-.92],[.38,-.92],[-.38,.92],[.38,.92]].forEach(([p,g])=>{let M=new te(new Ve(.04,.025,.69,10),A.woodDark);M.position.set(p*t,.345,g),M.castShadow=!0,e.add(M)}),n(-.13,.13,.78,.788,-.88,.88,A.pillowAccent);let l=new te(new Ve(.15,.08,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let h=new te(new Cn(.042,10,10),A.kidsBlanket1);h.position.set(-.04,.87,.02),e.add(h);let f=new te(new Cn(.042,10,10),A.sofaCushion);f.position.set(.04,.87,-.02),e.add(f),[-.64,0,.64].forEach(p=>{[-.28,.28].forEach(g=>{let M=new te(new Ve(.1,.08,.015,16),A.ceramic);M.position.set(g*t,.788,p),e.add(M)}),s(-.76,p,Math.PI/2),s(.76,p,-Math.PI/2)}),s(0,-1.3,0),s(0,1.3,Math.PI);break}case"dining_set_6":{n(-.4,.4,.72,.78,-.7,.7,A.woodDark),n(-.36,.36,.68,.72,-.66,.66,A.woodMed),[[-.3,-.48],[.3,-.48],[-.3,.48],[.3,.48]].forEach(([l,h])=>{let f=new te(new Ve(.035,.025,.68,10),A.woodDark);f.position.set(l*t,.34,h),f.castShadow=!0,e.add(f)}),[-.36,.36].forEach(l=>{let h=new te(new Ve(.095,.08,.015,16),A.ceramic);h.position.set(0,.79,l),e.add(h),s(-.58,l,Math.PI/2),s(.58,l,-Math.PI/2)});break}case"laundry_set":{n(-.68,-.06,.02,.86,-.32,.32,A.ceramic),n(-.66,-.08,.72,.84,-.33,-.31,A.steel);let l=new te(new tr(.17,.025,10,20),A.chrome);l.position.set(-.37*t,.43,-.325),e.add(l);let h=new te(new Ve(.15,.15,.02,18),A.glass);h.rotation.x=Math.PI/2,h.position.set(-.37*t,.43,-.32),e.add(h),[[.06,-.28],[.68,-.28],[.06,.28],[.68,.28]].forEach(([f,p])=>{n(f-.02,f+.02,0,1.75,p-.02,p+.02,A.frame)}),[.12,.65,1.18,1.7].forEach(f=>{n(.04,.7,f,f+.03,-.3,.3,A.woodMed)}),n(.12,.62,.15,.45,-.22,.22,A.sofaFabric),n(.14,.38,.68,.94,-.2,.2,A.pillowAccent),n(.42,.64,.68,.9,-.2,.2,A.bookBlue),n(.14,.58,1.21,1.48,-.2,.2,A.cabinet);break}case"dining_set_10":{n(-.52,.52,.72,.78,-1.26,1.26,A.woodDark),n(-.48,.48,.68,.72,-1.2,1.2,A.woodMed),[[-.42,-1.16],[.42,-1.16],[-.42,1.16],[.42,1.16]].forEach(([p,g])=>{let M=new te(new Ve(.04,.025,.69,10),A.woodDark);M.position.set(p*t,.345,g),M.castShadow=!0,e.add(M)}),n(-.14,.14,.78,.788,-1.1,1.1,A.pillowAccent);let l=new te(new Ve(.16,.09,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let h=new te(new Cn(.045,10,10),A.kidsBlanket1);h.position.set(-.04,.87,.02),e.add(h);let f=new te(new Cn(.045,10,10),A.sofaCushion);f.position.set(.04,.87,-.02),e.add(f),[-.95,-.32,.32,.95].forEach(p=>{[-.32,.32].forEach(g=>{let M=new te(new Ve(.11,.09,.015,16),A.ceramic);M.position.set(g*t,.788,p),e.add(M)}),s(-.82,p,Math.PI/2),s(.82,p,-Math.PI/2)}),s(0,-1.55,0),s(0,1.55,Math.PI);break}case"rug":{n(-i.w/2,i.w/2,0,.015,-i.d/2,i.d/2,A.rug);break}case"sofa3":{let l=i.w/2,h=i.d/2;n(-l,l,.08,.28,-h,h,A.woodDark),[-l+.18,0,l-.18].forEach((f,p)=>{let g=(i.w-.36)/3-.02;n(f-g/2+.17*(p===0?1:0)-.17*(p===2?1:0),f+g/2,.28,.43,-h+.18,h-.02,A.sofaFabric)}),n(-l,l,.43,.82,-h,-h+.2,A.sofaFabric),n(-l,-l+.17,.28,.62,-h,h,A.sofaFabric),n(l-.17,l,.28,.62,-h,h,A.sofaFabric),n(-l+.23,-l+.5,.43,.69,-h+.21,-h+.44,A.sofaCushion),n(l-.5,l-.23,.43,.69,-h+.21,-h+.44,A.pillowAccent);break}case"sectional_sofa":{let l=i.w/2,h=i.d/2,f=.17,p=.86;n(-l,l,.08,.16,-h,-h+p,A.woodDark),n(l-p,l,.08,.16,-h+p,h,A.woodDark),n(-l,l,.16,.3,-h,-h+p,A.sofaFabric),n(l-p,l,.16,.3,-h+p,h,A.sofaFabric),[[-.95,-.32],[-.3,.3],[.32,.94]].forEach(([g,M])=>{n(g,M,.3,.44,-h+.2,-h+p-.01,A.sofaFabric),n(g+.02,M-.02,.44,.78,-h+.16,-h+.32,A.sofaFabric)}),[[-.78,-.02],[0,.76],[.78,1.48]].forEach(([g,M])=>{n(l-p+.01,l-.2,.3,.44,g,M,A.sofaFabric),n(l-.32,l-.16,.44,.78,g+.02,M-.02,A.sofaFabric)}),n(-l,l,.3,.85,-h,-h+.16,A.sofaFabric),n(l-.16,l,.3,.85,-h,h,A.sofaFabric),n(-l,-l+f,.3,.64,-h,-h+p,A.sofaFabric),n(l-p,l,.3,.64,h-f,h,A.sofaFabric),n(-l+f+.05,-l+f+.34,.44,.72,-h+.24,-h+.46,A.sofaCushion),n(l-.48,l-.24,.44,.72,-h+.24,-h+.52,A.pillowAccent),n(l-.48,l-.24,.44,.72,h-f-.38,h-f-.08,A.sofaCushion),[[-l+.06,-h+.06],[l-.06,-h+.06],[-l+.06,-h+p-.06],[l-.06,h-.06],[l-p+.06,h-.06]].forEach(([g,M])=>{let d=new te(new Ve(.025,.015,.08,8),A.woodDark);d.position.set(g*t,.04,M),e.add(d)});break}case"coffee_table":{let l=i.w/2,h=i.d/2;n(-l,l,.34,.39,-h,h,A.woodDark),n(-l+.05,l-.05,.14,.17,-h+.06,h-.06,A.woodMed),[[-l+.06,-h+.06],[l-.06,-h+.06],[-l+.06,h-.06],[l-.06,h-.06]].forEach(([p,g])=>{let M=new te(new Ve(.022,.018,.34,8),A.frame);M.position.set(p*t,.17,g),M.castShadow=!0,e.add(M)}),n(-.14,.08,.39,.42,-.18,.04,A.bookBlue),n(-.12,.06,.42,.445,-.16,.02,A.bookGreen);let f=new te(new Ve(.038,.03,.07,10),A.ceramic);f.position.set(.14*t,.425,.16),e.add(f);break}case"lounge_chair":{n(-.28,.28,.28,.36,-.3,.3,A.woodMed),n(-.28,-.23,.28,.56,-.3,.3,A.woodDark),n(.23,.28,.28,.56,-.3,.3,A.woodDark),n(-.26,.26,.36,.8,-.3,-.2,A.woodDark),n(-.22,.22,.36,.45,-.19,.28,A.bedLinen),n(-.22,.22,.45,.78,-.2,-.1,A.bedLinen),[[-.24,-.26],[.24,-.26],[-.24,.26],[.24,.26]].forEach(([l,h])=>{let f=new te(new Ve(.02,.015,.28,8),A.woodDark);f.position.set(l*t,.14,h),e.add(f)});break}case"queen_bed":{let l=i.w/2,h=i.d/2,f=Math.min(1.905,i.w-.14),p=Math.min(1.524,i.d-.09),g=-l+.12,M=g+f,d=p/2;n(-l,l,.1,.4,-h,h,A.woodDark),n(-l,-l+.12,.1,1.08,-h-.02,h+.02,A.woodDark),n(-l+.12,-l+.16,.42,1.02,-d,d,A.sofaFabric),n(g,M,.4,.59,-d,d,A.bedLinen),n(g+f*.42,M,.59,.65,-d,d,A.bedBlanket);let m=.45,x=Math.min(.62,d*.78);[-1,1].forEach(v=>{let y=v*(d/2);n(g+.06,g+.06+m,.6,.72,y-x/2,y+x/2,A.bedLinen)});break}case"l_desk":{n(-.64,.63,.72,.76,-.62,-.12,A.woodLight),n(-.64,-.14,.72,.76,-.12,.63,A.woodLight),n(-.62,.58,0,.72,-.6,-.16,A.woodMed),o(-.1,.76,-.38,Math.PI),r(-.48,.76,-.45,.85),s(.24,.24,-.75,!0);break}case"desk":{n(-.3,.3,.72,.76,-.42,.42,A.woodLight),n(-.26,.28,0,.72,-.4,.4,A.woodMed),o(.05,.76,0,Math.PI/2),n(-.18,.12,.76,.82,.22,.38,A.bookBlue),s(-.58,0,-Math.PI/2,!0);break}case"desktop_desk":{let l=i.w/2,h=i.d/2;n(-l,l,.7,.74,-h,h,A.woodLight),n(-l+.04,-l+.08,0,.7,-h+.04,h-.04,A.woodMed),n(l-.08,l-.04,0,.7,-h+.04,h-.04,A.woodMed),n(-.035,.035,.74,.82,-.16,-.08,A.frame),n(-.18,.18,.82,1.12,-.22,-.18,A.frame),n(-.15,.15,.85,1.09,-.175,-.17,A.bookBlue),n(-.2,.2,.75,.78,.01,.17,A.frame),n(.28,.4,.02,.46,-.16,.16,A.frame),n(.31,.37,.47,.5,-.08,.04,A.brass),s(0,.5,Math.PI,!0);break}case"bookcase":{let l=i.w/2,h=i.d/2,f=[.04,.42,.8,1.18,1.56,1.94],p=2.08;n(-l,-l+.035,0,p,-h,h,A.woodDark),n(l-.035,l,0,p,-h,h,A.woodDark),n(-l+.035,l-.035,0,.04,-h,h,A.woodMed),n(-l+.035,l-.035,p-.04,p,-h,h,A.woodMed),n(-l+.035,l-.035,.04,p-.04,h-.025,h,A.woodLight),f.forEach(x=>n(-l+.035,l-.035,x,x+.032,-h,h,A.woodLight));let g=[A.bookBlue,A.sofaCushion,A.pillowAccent,A.bedBlanket,A.woodDark,A.sofaFabric],M=Math.max(.4,i.w-.12),d=Math.max(3,Math.floor(M/.145)),m=M/d;f.slice(0,5).forEach((x,v)=>{for(let y=0;y<d;y++){let b=-M/2+y*m+.015,T=Math.min(.11,m-.025),_=.24+(y+v)%3*.032,S=g[(y+v)%g.length];n(b,b+T,x+.034,x+.034+_,-h+.02,h-.03,S)}});break}case"wardrobe":{let l=i.w/2,h=i.d/2;n(-l,l,0,2.15,-h,h,A.woodMed),n(-l+.02,-.01,.05,1.72,h-.01,h+.015,A.woodLight),n(.01,l-.02,.05,1.72,h-.01,h+.015,A.woodLight),n(-l+.02,l-.02,1.75,2.12,h-.01,h+.015,A.woodDark),n(-.07,-.04,.85,1.15,h+.015,h+.04,A.brass),n(.04,.07,.85,1.15,h+.015,h+.04,A.brass);break}case"indian_wc":{n(-.31,.31,.025,.075,-.41,.41,A.ceramic);let l=new te(new Ve(.22,.2,.055,24),A.ceramic);l.scale.set(1,1,1.65),l.position.set(0,.085,0),l.castShadow=!0,e.add(l);let h=new Ce({color:4609115,roughness:.42,metalness:.05}),f=new te(new Ve(.145,.13,.012,22),h);f.scale.set(1,1,1.55),f.position.set(0,.115,0),e.add(f),n(-.31,-.18,.045,.065,-.3,.3,A.ceramic),n(.18,.31,.045,.065,-.3,.3,A.ceramic);break}case"wc":{n(-.38,-.14,.34,.78,-.22,.22,A.ceramic);let l=new te(new Ve(.025,.025,.02,10),A.chrome);l.position.set(-.26*t,.79,0),e.add(l);let h=new te(new Ve(.14,.12,.34,16),A.ceramic);h.position.set(.08*t,.17,0),h.castShadow=!0,e.add(h);let f=new te(new Ve(.2,.15,.16,18),A.ceramic);f.scale.set(1.25,1,.92),f.position.set(.12*t,.34,0),f.castShadow=!0,e.add(f);let p=new te(new Ve(.19,.19,.025,18),A.ceramic);p.scale.set(1.22,1,.9),p.position.set(.12*t,.43,0),e.add(p);break}case"sink":{n(-.26,.28,.42,.76,-.32,.32,A.woodMed),n(-.28,.29,.76,.8,-.34,.34,A.ceramic);let l=new te(new Ve(.19,.15,.11,18),A.ceramic);l.position.set(-.04*t,.85,0),l.castShadow=!0,e.add(l);let h=new te(new Ve(.015,.015,.14,10),A.chrome);h.position.set(.18*t,.87,0),e.add(h),n(.25,.29,1.05,1.85,-.28,.28,A.mirror),n(-.28,-.26,.6,.62,.34,.56,A.chrome),n(-.3,-.24,.32,.62,.38,.52,A.pillowAccent);break}case"tap":{n(-.045,.045,.4,.48,-.035,.035,A.chrome);let l=new te(new Ve(.018,.018,.16,10),A.chrome);l.position.set(0,.55,0),e.add(l),n(-.018,.018,.61,.64,-.015,.16,A.chrome),n(-.055,.055,.46,.49,-.035,.035,A.chrome);break}case"bunk_bed":{let l=i.colorKey==="kidsBlanket2"?A.kidsBlanket2:A.kidsBlanket1;[[-.46,-.95],[.46,-.95],[-.46,.95],[.46,.95]].forEach(([h,f])=>{let p=new te(new Ve(.038,.038,1.84,10),A.woodMed);p.position.set(h*t,.92,f),p.castShadow=!0,e.add(p)}),n(-.46,.46,.22,.28,-.95,.95,A.woodDark),n(-.44,.44,.28,.43,-.93,.93,A.bedLinen),n(-.43,.43,.43,.47,-.44,.92,l),n(-.3,.3,.43,.53,-.88,-.58,A.bedLinen),n(-.46,.46,1.22,1.28,-.95,.95,A.woodDark),n(-.44,.44,1.28,1.43,-.93,.93,A.bedLinen),n(-.43,.43,1.43,1.47,-.44,.92,l),n(-.3,.3,1.43,1.53,-.88,-.58,A.bedLinen),n(-.47,-.43,1.56,1.61,-.95,.95,A.woodMed),n(.43,.47,1.56,1.61,-.95,.2,A.woodMed),n(.5,.54,0,1.48,.3,.34,A.woodDark),n(.5,.54,0,1.48,.68,.72,A.woodDark);for(let h=1;h<=4;h++)n(.5,.54,h*.3,h*.3+.03,.32,.7,A.woodDark);break}case"plant":{let l=new te(new Ve(.19,.13,.36,16),A.pillowAccent);l.position.y=.18,l.castShadow=!0,e.add(l);let h=new te(new Ve(.17,.17,.03,14),A.woodDark);h.position.y=.35,e.add(h);let f=new Ce({color:3897922,roughness:.8});for(let p=0;p<6;p++){let g=p*Math.PI*2/6,M=new te(new Cn(.14,10,8),f);M.scale.set(.7,1.6,.45),M.position.set(Math.cos(g)*.12,.55+p%2*.1,Math.sin(g)*.12),M.rotation.z=-Math.cos(g)*.45,M.rotation.x=Math.sin(g)*.45,M.castShadow=!0,e.add(M)}break}}let a=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?sn("commonBath"):{x:0,y:0},c=xt(i.hx+a.x,i.hy+a.y),u=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Ne.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Ne.plinthHeightM-.02:Ne.plinthHeightM+.02;return e.position.set(c.x,u,c.z),e.rotation.y=Ms.degToRad((Z.mirrorX?1:-1)*(i.rotDeg||0)),e.userData.furnitureId=i.id,e.traverse(l=>{l.isMesh&&(l.userData.furnitureId=i.id,ac.push(l))}),e}function xr(){if(ec.clear(),ac.length=0,Po.clear(),Ji.visible=!1,!!Z.showFurniture&&(Qe.furniture.forEach(i=>{let e=TM(i);ec.add(e),Po.set(i.id,e)}),Z.editMode&&Z.selectedFurnitureId)){let i=Po.get(Z.selectedFurnitureId);i&&(Ji.setFromObject(i),Ji.visible=!0)}}function hd(){if(bs.innerHTML="",mr.length=0,!Z.showLabels||Z.showStructure)return;let i=Yl(ke);if(ke==="plan3"&&Z.buildingView==="upper"||i.roomStats.forEach(s=>{let r=s.id==="common_bath"?sn("commonBath"):{x:0,y:0},o=s.id==="staircase"?rc():null,a=o?o.hx:(s.x0+s.x1)/2+r.x,c=o?o.hy:(s.y0+s.y1)/2+r.y,u=xt(a,c),l=document.createElement("div");l.className="label-pill room-label",l.innerHTML=`<strong>${s.shortName}</strong><span>${Zt(s.widthM)} \xD7 ${Zt(s.lengthM)}</span><span>${oi(s.areaSqM,s.areaSqFt)}</span>`,bs.appendChild(l);let h=s.id==="staircase"?2.45:s.id==="common_bath"?2.05:s.id==="bath_2"?2.25:1.55;mr.push({el:l,pos:new F(u.x,Ne.plinthHeightM+h,u.z)})}),ke==="plan3"&&Z.buildingView!=="ground"){let s=Ne.plinthHeightM+Ne.wallHeightM,r=wo(sn("stair").x,sn("stair").y);ct.rooms.filter(o=>["upper_bed1","upper_bed2","upper_bed3","upper_bath1","upper_bath2","upper_bath3","upper_landing","upper_north_landing"].includes(o.id)).forEach(o=>{let a=o.labelHx??(o.x0+o.x1)/2,c=o.id==="upper_north_landing"?(r.northLanding.y0+r.northLanding.y1)/2:o.labelHy??(o.y0+o.y1)/2,u=xt(a,c),l=document.createElement("div");l.className="label-pill room-label";let h=o.id==="upper_landing"?r.landing:o.id==="upper_north_landing"?r.northLanding:o,f=o.id==="upper_landing"?r.landingAreaM2:o.id==="upper_north_landing"?(h.x1-h.x0)*(h.y1-h.y0):o.areaM2;l.innerHTML=`<strong>${o.name}</strong><span>${o.id==="upper_landing"?`Hall around \xD8 ${(Ki.radiusM*2).toFixed(2)} m stair`:`${Zt(h.x1-h.x0)} \xD7 ${Zt(h.y1-h.y0)}`}</span><span>${oi(f,f*10.7639)}</span>`,bs.appendChild(l),mr.push({el:l,pos:new F(u.x,s+1.55,u.z)})})}let e=xt((St.x0+St.x1)/2,(St.y0+St.y1)/2),t=document.createElement("div");t.className="label-pill room-label",t.innerHTML=`<strong>Sit-Out Porch</strong><span>${Zt(Ne.porchWidthM)} \xD7 ${Zt(Ne.porchDepthM)}</span><span>${oi(i.porchSqM,i.porchSqFt)}</span>`,bs.appendChild(t),mr.push({el:t,pos:new F(e.x,Ne.plinthHeightM+1.4,e.z)}),[{px:0,py:.35,y:.7,text:`FRONT (SOUTH) \u2022 ${Zt(At.frontSouthM)}`},{px:0,py:24.8,y:1.8,text:`BACK (NORTH) \u2022 ${Zt(At.backNorthM)}`},{px:-5.4,py:12.275,y:.9,text:`ROAD SIDE (WEST) \u2022 ${Zt(At.westRoadM)}`},{px:5.5,py:12.275,y:.9,text:`EAST \u2022 ${Zt(At.eastM)}`}].forEach(s=>{let r=Ei(s.px,s.py),o=document.createElement("div");o.className="label-pill plot-label",o.textContent=s.text,bs.appendChild(o),mr.push({el:o,pos:new F(r.x,s.y,r.z)})})}function AM(){if(!Z.showLabels)return;let i=$n.clientWidth,e=$n.clientHeight,t=new F,n=document.querySelector(".hud-controls"),s=n&&!n.classList.contains("collapsed")?266:16,r=!Zn.classList.contains("hidden"),o=[];mr.forEach(({el:a,pos:c})=>{if(t.copy(c).project(gt),t.z>1||t.z<-1){a.style.opacity="0";return}let u=Math.max(76,Math.min(i-76,(t.x*.5+.5)*i)),l=Math.max(78,Math.min(e-48,(-t.y*.5+.5)*e));if(u<s&&l<e-110&&l>78){a.style.opacity="0.15",a.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}if(r&&u>i-300&&l>e-180){a.style.opacity="0.15",a.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}let h=a.offsetWidth||110,f=a.offsetHeight||32;for(let p=0;p<4;p++){let g=o.find(M=>Math.abs(M.x-u)<(M.w+h)*.46&&Math.abs(M.y-l)<(M.h+f)*.52);if(!g)break;l=g.y-(g.h+f)*.54}o.push({x:u,y:l,w:h,h:f}),a.style.opacity="1",a.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`})}function bn(){en.visible=Z.showYard&&!Z.showStructure,EM(),wM(),rp(),bM(),xr(),hd();let i=ke==="plan3",e=!i||Z.buildingView!=="upper",t=i&&Z.buildingView!=="ground";qe.visible=e&&!Z.showStructure,un.visible=t&&!Z.showStructure,Qt.visible=!Z.walkMode&&!Z.showStructure&&!(i&&Z.buildingView==="upper"),wi.visible=Z.showStructure,ec.visible=e&&!Z.showStructure&&Z.showFurniture,Ro.forEach(n=>{let s=xt(n.userData.hx,n.userData.hy);n.position.x=s.x,n.position.z=s.z})}function op(i){Z.lighting=i,i==="day"?(yn.background.set(14412020),yn.fog.color.set(14412020),kt.color.set(16774885),kt.intensity=1.45,kt.position.set(16,26,14),Jl.intensity=.78,Ro.forEach(e=>e.intensity=e.userData.baseIntensity)):i==="sunset"?(yn.background.set(15780264),yn.fog.color.set(15780264),kt.color.set(16755302),kt.intensity=1.3,kt.position.set(-22,9,10),Jl.intensity=.55,Ro.forEach(e=>e.intensity=e.userData.baseIntensity*1.8)):(yn.background.set(1252393),yn.fog.color.set(1252393),kt.color.set(7047349),kt.intensity=.35,kt.position.set(12,20,-14),Jl.intensity=.25,Ro.forEach(e=>e.intensity=e.userData.baseIntensity*3.8))}function RM(i){if(Z.walkMode&&cp(!1),i==="overview")gt.position.set(17.5,16.5,22.5),Rt.target.set(-2.2,1,-.5);else if(i==="top")gt.position.set(-2.2,28,.01),Rt.target.set(-2.2,.5,-.8);else if(i==="front")gt.position.set(-2,7.2,22),Rt.target.set(-2,1.5,1.5);else if(i==="road")gt.position.set(-22,9,4.5),Rt.target.set(0,1.5,-1.5);else if(i==="interior"){let e=xt(1.25,.65),t=xt(2.05,4.1);gt.position.set(e.x,Ne.plinthHeightM+1.85,e.z),Rt.target.set(t.x,Ne.plinthHeightM+.95,t.z)}Rt.update()}var On=new oo,Io=new re,jl=new pn(new F(0,1,0),-(Ne.plinthHeightM+.02)),Un=new F,ws={x:0,y:0},Ti=null,ri=null,Es=null,tc=0,nc=0,ap=0,lp=0,Ts=!1,Do=!1,ai=0,Lo=0,gr=null,In=new Set,ep=document.getElementById("item-inspector"),CM=document.getElementById("ii-title"),PM=document.getElementById("ii-coords"),ic=document.getElementById("ii-flip"),IM=document.getElementById("edit-panel"),ad=document.getElementById("btn-edit-mode"),As=document.getElementById("hud-hint"),li=document.getElementById("btn-walk-mode");function lc(){let i=Math.cos(Lo),e=new F(Math.sin(ai)*i,Math.sin(Lo),-Math.cos(ai)*i);gt.lookAt(gt.position.clone().add(e))}function dd(){return ke==="plan3"&&Z.buildingView==="upper"}function LM(){Z.editMode&&fp(!1),gr={position:gt.position.clone(),target:Rt.target.clone(),buildingView:Z.buildingView},ke==="plan3"&&Z.buildingView!=="upper"&&(Z.buildingView="ground",No());let i=dd(),e=i?xt(.92,7.05):xt(1.25,.65);gt.position.set(e.x,Ne.plinthHeightM+(i?Ne.wallHeightM:0)+1.62,e.z),ai=0,Lo=0,Z.walkMode=!0,Rt.enabled=!1,Dt.domElement.style.cursor="crosshair",li&&(li.classList.add("active"),li.setAttribute("aria-pressed","true"),li.textContent="\u2713 Walk Mode ON \xB7 Esc to exit"),As.textContent="Walk Mode: \u2191 / \u2193 move \xB7 \u2190 / \u2192 turn \xB7 A / D sidestep \xB7 drag to look \xB7 Esc to exit",bs.style.display="none",bn(),lc()}function cc(){Z.walkMode&&(Z.walkMode=!1,In.clear(),Do=!1,Rt.enabled=!0,Dt.domElement.style.cursor=Z.editMode?"crosshair":"grab",li&&(li.classList.remove("active"),li.setAttribute("aria-pressed","false"),li.textContent="Walk Inside the House"),gr&&(Z.buildingView=gr.buildingView,gt.position.copy(gr.position),Rt.target.copy(gr.target),gr=null),bs.style.display="",No(),bn(),Rt.update(),As.textContent="Drag to orbit \xB7 Right-drag to pan \xB7 Scroll to zoom \xB7 Click any room floor for exact dimensions")}function cp(i){i?LM():cc()}function tp(i,e){if(i<-4.25||i>4.25||e<-1.9||e>24.7)return!0;let n=dd(),s=n?ct.walls:Pt.walls,r=(n?ct.doors:Pt.doors).map(o=>n?o:Kl(o));for(let o of s){let a=n?o:ld(o);if(!(i+.19>a.x0&&i-.19<a.x1&&e+.19>a.y0&&e-.19<a.y1))continue;if(!r.some(l=>l.wallId!==a.id?!1:l.orientation==="H"?i>=l.x0+.19&&i<=l.x1-.19:e>=l.y0+.19&&e<=l.y1-.19))return!0}if(n){let o=pr(sn("stair").x,sn("stair").y);if(i+.19>o.x0&&i-.19<o.x1&&e+.19>o.y0&&e-.19<o.y1)return!0}return!1}function DM(){if(ke!=="plan3")return;let i=Ri(gt.position.x,gt.position.z),e=rc();if(Math.hypot(i.hx-e.hx,i.hy-e.hy)>1.55){As.textContent="Move closer to the spiral stair, then press E to change floors.";return}let t=!dd();Z.buildingView=t?"upper":"ground";let n=xt(t?.92:e.hx,e.hy);gt.position.set(n.x,Ne.plinthHeightM+(t?Ne.wallHeightM:0)+1.62,n.z),No(),bn(),lc(),As.textContent=`Walk Mode \xB7 ${t?"First floor":"Ground floor"} \xB7 Press E near the stair to change floors \xB7 Esc to exit`}function NM(i){if(!Z.walkMode||In.size===0)return;let e=(In.has("arrowup")||In.has("w")?1:0)-(In.has("arrowdown")||In.has("s")?1:0),t=(In.has("d")?1:0)-(In.has("a")?1:0),n=(In.has("arrowright")?1:0)-(In.has("arrowleft")?1:0);ai+=n*1.85*i;let s=Math.hypot(e,t);if(s>0){let r=Math.min(2.5*i,.15),o=Math.max(1,Math.ceil(r/.06));for(let a=0;a<o;a++){let c=r/o/s,u=(Math.sin(ai)*e+Math.cos(ai)*t)*c,l=(-Math.cos(ai)*e+Math.sin(ai)*t)*c,h=Ri(gt.position.x,gt.position.z),f=Ri(gt.position.x+u,gt.position.z).hx,p=Ri(gt.position.x,gt.position.z+l).hy;tp(f,h.hy)||(gt.position.x+=u);let g=Ri(gt.position.x,gt.position.z);tp(g.hx,p)||(gt.position.z+=l)}}lc()}function Zl(i){return Z.snapGrid?Math.round(i*10)/10:+i.toFixed(2)}function Cs(){return Qe.furniture.find(i=>i.id===Z.selectedFurnitureId)||null}function ji(){let i=Cs();if(!Z.editMode||!i){ep.classList.add("hidden"),Ji.visible=!1;return}Zn.classList.add("hidden"),CM.textContent=i.name,PM.textContent=`X: ${sd(i.hx)}, Y: ${sd(i.hy)} \u2022 Rot: ${i.rotDeg||0}\xB0${i.flipX?" \u2022 Flipped":""}`,ic&&ic.classList.toggle("active",!!i.flipX),ep.classList.remove("hidden");let e=Po.get(i.id);e&&(Ji.setFromObject(e),Ji.visible=!0)}function Rs(i){Z.selectedFurnitureId=i,ji()}function hc(i){let e=Po.get(i.id);if(e){let t=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?sn("commonBath"):{x:0,y:0},n=xt(i.hx+t.x,i.hy+t.y),s=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Ne.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Ne.plinthHeightM-.02:Ne.plinthHeightM+.02;e.position.set(n.x,s,n.z),e.rotation.y=Ms.degToRad((Z.mirrorX?1:-1)*(i.rotDeg||0))}ji()}function ud(i){let e=Dt.domElement.getBoundingClientRect();Io.x=(i.clientX-e.left)/e.width*2-1,Io.y=-((i.clientY-e.top)/e.height)*2+1}Dt.domElement.addEventListener("pointerdown",i=>{if(ws={x:i.clientX,y:i.clientY},Ts=!1,Z.walkMode){i.button===0&&(Do=!0,ws={x:i.clientX,y:i.clientY},Dt.domElement.setPointerCapture(i.pointerId),i.preventDefault());return}if(!Z.editMode||i.button!==0)return;ud(i),On.setFromCamera(Io,gt);let e=On.intersectObjects(od,!1);if(e.length>0){let n=e[0].object.userData.openingId,s=[...Pt.doors,...Pt.windows].find(r=>r.id===n);if(s&&On.ray.intersectPlane(jl,Un)){let r=Ri(Un.x,Un.z);Kn(),Es=n,lp=Qe.openings?.[n]?.offsetM||0,ap=s.orientation==="H"?r.hx:r.hy,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing"}return}let t=On.intersectObjects(ac,!1);if(t.length>0){let n=t[0].object.userData.furnitureId,s=Qe.furniture.find(r=>r.id===n);if(s&&(Kn(),Rs(n),Ti=s,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing",On.ray.intersectPlane(jl,Un))){let r=Ri(Un.x,Un.z);tc=s.hx-r.hx,nc=s.hy-r.hy}}else{let n=On.intersectObjects(rd,!1);if(n.length>0){let s=n[0].object.userData.architectureId,r=Qe.architecture?.[s];if(r&&(Kn(),ri=s,Z.selectedFurnitureId=null,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing",On.ray.intersectPlane(jl,Un))){let o=Ri(Un.x,Un.z);tc=r.hx-o.hx,nc=r.hy-o.hy}}}});Dt.domElement.addEventListener("pointermove",i=>{if(Z.walkMode){Do&&(ai+=(i.clientX-ws.x)*.004,Lo=Ms.clamp(Lo-(i.clientY-ws.y)*.003,-1.1,1.1),ws={x:i.clientX,y:i.clientY},lc());return}if(!(!Z.editMode||!Ti&&!ri&&!Es)&&(ud(i),On.setFromCamera(Io,gt),On.ray.intersectPlane(jl,Un))){let e=Ri(Un.x,Un.z);if(Es){let r=[...Pt.doors,...Pt.windows].find(o=>o.id===Es)?.orientation==="H"?e.hx:e.hy;MM(Es,lp+r-ap),Ts=!0,bn();return}if(ri){let s=Qe.architecture[ri],r=ri==="stair"?2.35:2.9,o=ri==="stair"?2.35:2.9,a=ri==="stair"?ke==="plan1"||ke==="plan2"?6.35:6.45:5.425,c=ri==="stair"?ke==="plan1"||ke==="plan2"?6.5:6.65:5.6;s.hx=Zl(Math.max(r,Math.min(o,e.hx+tc))),s.hy=Zl(Math.max(a,Math.min(c,e.hy+nc))),Ts=!0,bn();return}let t=Zl(Math.max(-4.2,Math.min(4.2,e.hx+tc))),n=Zl(Math.max(-2.2,Math.min(15.2,e.hy+nc)));(t!==Ti.hx||n!==Ti.hy)&&(Ts=!0),Ti.hx=t,Ti.hy=n,hc(Ti)}});Dt.domElement.addEventListener("pointerup",i=>{if(Z.walkMode){Do=!1;return}if(Es){!Ts&&Bn.length>0?Bn.pop():Sn(Qe,ke),Es=null,Rt.enabled=!0,Dt.domElement.style.cursor=Z.editMode?"crosshair":"grab";return}if(ri){!Ts&&Bn.length>0?Bn.pop():Sn(Qe,ke),ri=null,Rt.enabled=!0,Dt.domElement.style.cursor=Z.editMode?"crosshair":"grab";return}if(Ti){!Ts&&Bn.length>0?Bn.pop():Sn(Qe,ke),Ti=null,Rt.enabled=!0,Dt.domElement.style.cursor=Z.editMode?"crosshair":"grab";return}if(Math.hypot(i.clientX-ws.x,i.clientY-ws.y)>6)return;if(ud(i),On.setFromCamera(Io,gt),Z.editMode){let t=On.intersectObjects(ac,!1);t.length>0?Rs(t[0].object.userData.furnitureId):Rs(null);return}let e=On.intersectObjects(Co,!1);if(Co.forEach(t=>{t.material&&t.userData.baseColor!==void 0&&(t.material.color.setHex(t.userData.baseColor),t.material.emissive?.setHex(0))}),e.length>0){let t=e[0].object,n=t.userData.roomId;t.material&&t.material.emissive&&t.material.emissive.setHex(2637650),hp(n)}else Z.selectedRoomId=null,Zn.classList.add("hidden")});Dt.domElement.addEventListener("pointercancel",()=>{Do=!1});function hp(i){Z.selectedRoomId=i;let e=Yl(ke);if(i==="porch"){Zn.innerHTML=`
      <div class="rc-title">${St.name}</div>
      <div class="rc-dim">${Zt(Ne.porchWidthM)} \xD7 ${Zt(Ne.porchDepthM)}</div>
      <div class="rc-area">${oi(e.porchSqM,e.porchSqFt)}</div>
      <p class="rc-note">Raised entry sit-out with 2 lounge chairs, dual columns, and front steps to driveway.</p>
    `,Zn.classList.remove("hidden");return}let t=e.roomStats.find(n=>n.id===i);if(!t){Z.selectedRoomId=null,Zn.classList.add("hidden");return}Zn.innerHTML=`
    <div class="rc-title">${t.name}</div>
    <div class="rc-dim">${Zt(t.widthM)} \xD7 ${Zt(t.lengthM)}</div>
    <div class="rc-area">${oi(t.areaSqM,t.areaSqFt)}</div>
    <p class="rc-note">${t.notes}</p>
  `,Zn.classList.remove("hidden")}var dp=document.getElementById("slider-house-y"),Ql=document.getElementById("slider-house-x"),FM=document.getElementById("lbl-front-setback"),UM=document.getElementById("lbl-side-shift");function Qi(){let i=Pt.houseLengthM||Ne.lengthM,e=Qe.housePlacement.yOffsetM,t=Qe.housePlacement.xOffsetM,n=Math.max(0,e-Ne.porchDepthM),s=Math.max(0,At.depthM-(e+i)),r=Jh(e),o=Math.max(.1,+(r-Ne.widthM/2-.25).toFixed(2));Ql.min=-o,Ql.max=o,dp.value=e.toFixed(1),Ql.value=Math.max(-o,Math.min(o,t)).toFixed(2),FM.textContent=`${Zt(n)} front / ${Zt(s)} rear`,UM.textContent=sd(t)}dp.addEventListener("input",i=>{Qe.housePlacement.yOffsetM=parseFloat(i.target.value);let e=Jh(Qe.housePlacement.yOffsetM),t=Math.max(.1,e-Ne.widthM/2-.25);Qe.housePlacement.xOffsetM=Math.max(-t,Math.min(t,Qe.housePlacement.xOffsetM)),Qi(),bn(),Sn(Qe,ke)});Ql.addEventListener("input",i=>{Qe.housePlacement.xOffsetM=parseFloat(i.target.value),Qi(),bn(),Sn(Qe,ke)});var up=document.getElementById("add-furniture-select");Qh.forEach(i=>{let e=document.createElement("option");e.value=i.type,e.textContent=i.name,up.appendChild(e)});document.getElementById("btn-add-furniture").addEventListener("click",()=>{let i=Qh.find(t=>t.type===up.value);if(!i)return;Kn();let e={...i,id:`f_custom_${Date.now()}`,hx:1.85,hy:3,rotDeg:0};Qe.furniture.push(e),Sn(Qe,ke),xr(),Rs(e.id)});document.getElementById("toggle-snap").addEventListener("change",i=>{Z.snapGrid=i.target.checked});document.getElementById("btn-undo").addEventListener("click",()=>{Bn.length!==0&&(Qe=JSON.parse(Bn.pop()),Sn(Qe,ke),Qi(),bn(),ji())});document.getElementById("btn-reset").addEventListener("click",()=>{Kn(),Qe=Wf(ke),Z.selectedFurnitureId=null,Qi(),bn(),ji()});function fp(i){Z.editMode=i,ad.classList.toggle("edit-on",i),ad.textContent=i?"\u2713 Editing ON (Drag Layout & Openings)":"Edit & Move Items",IM.classList.toggle("hidden",!i),Dt.domElement.style.cursor=i?"crosshair":"grab",i?(Zn.classList.add("hidden"),As.textContent="Edit Mode: Drag furniture, staircase, common bathroom, doors or windows \u2022 R rotates \u2022 F flips",Qi()):(Z.selectedFurnitureId=null,ji(),As.textContent="Drag to orbit \u2022 Right-drag to pan \u2022 Scroll to zoom \u2022 Click any room floor for exact dimensions")}ad.addEventListener("click",()=>fp(!Z.editMode));document.getElementById("ii-close").addEventListener("click",()=>Rs(null));function dc(i){let e=Cs();e&&(Kn(),e.rotDeg=(((e.rotDeg||0)+i)%360+360)%360,hc(e),Sn(Qe,ke))}function pp(){let i=Cs();i&&(Kn(),i.flipX=!i.flipX,Sn(Qe,ke),xr(),Rs(i.id))}document.getElementById("ii-rot-l").addEventListener("click",()=>dc(-45));document.getElementById("ii-rot-r").addEventListener("click",()=>dc(45));document.getElementById("ii-rot-90").addEventListener("click",()=>dc(90));ic&&ic.addEventListener("click",pp);document.querySelectorAll("[data-nudge]").forEach(i=>{i.addEventListener("click",()=>{let e=Cs();if(!e)return;Kn();let[t,n]=i.dataset.nudge.split(",").map(Number);e.hx=+(e.hx+(Z.mirrorX?-t:t)).toFixed(2),e.hy=+(e.hy+n).toFixed(2),hc(e),Sn(Qe,ke)})});document.getElementById("ii-dup").addEventListener("click",()=>{let i=Cs();if(!i)return;Kn();let e={...i,id:`f_copy_${Date.now()}`,hx:+(i.hx+.4).toFixed(2),hy:+(i.hy-.4).toFixed(2)};Qe.furniture.push(e),Sn(Qe,ke),xr(),Rs(e.id)});document.getElementById("ii-del").addEventListener("click",()=>{let i=Cs();i&&(Kn(),Qe.furniture=Qe.furniture.filter(e=>e.id!==i.id),Z.selectedFurnitureId=null,Sn(Qe,ke),xr(),ji())});window.addEventListener("keydown",i=>{if(Z.walkMode){if(["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;let e=i.key.toLowerCase();if(e==="escape"){i.preventDefault(),cc();return}["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(e)?(i.preventDefault(),In.add(e)):e==="e"&&!i.repeat&&(i.preventDefault(),DM());return}if(!(!Z.editMode||!Z.selectedFurnitureId)&&!["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)){if(i.key==="r"||i.key==="R")i.preventDefault(),dc(90);else if(i.key==="f"||i.key==="F")i.preventDefault(),pp();else if(i.key==="Delete"||i.key==="Backspace")i.preventDefault(),document.getElementById("ii-del").click();else if(i.key.startsWith("Arrow")){i.preventDefault();let e=Cs();if(!e)return;Kn();let t=i.shiftKey?.25:.1,n=Z.mirrorX?-1:1;i.key==="ArrowLeft"&&(e.hx=+(e.hx-t*n).toFixed(2)),i.key==="ArrowRight"&&(e.hx=+(e.hx+t*n).toFixed(2)),i.key==="ArrowUp"&&(e.hy=+(e.hy+t).toFixed(2)),i.key==="ArrowDown"&&(e.hy=+(e.hy-t).toFixed(2)),hc(e),Sn(Qe,ke)}}});window.addEventListener("keyup",i=>In.delete(i.key.toLowerCase()));window.addEventListener("blur",()=>In.clear());var id=document.querySelector(".hud-controls"),$l=document.getElementById("btn-toggle-hud");$l&&id&&(window.innerWidth<=768&&(id.classList.add("collapsed"),$l.textContent="Controls",Rt.target.set(0,1,-.5),gt.position.set(18,16,22),Rt.update(),As.textContent="Drag to orbit \u2022 Pinch to zoom \u2022 Tap room for size"),$l.addEventListener("click",()=>{let i=id.classList.toggle("collapsed");$l.textContent=i?window.innerWidth<=768?"Controls":"Show Controls":"Hide Controls"}));var To=document.getElementById("btn-share");To&&To.addEventListener("click",async()=>{let i=window.location.href;if(navigator.share)try{await navigator.share({title:"Our Dream Home 3D Plan (5.735 Cents)",url:i});return}catch{}try{await navigator.clipboard.writeText(i);let e=To.textContent;To.textContent="\u2713 Link Copied",setTimeout(()=>To.textContent=e,1800)}catch{window.prompt("Copy this link to share:",i)}});document.querySelectorAll("[data-cam]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-cam]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),RM(i.dataset.cam)})});li&&li.addEventListener("click",()=>cp(!Z.walkMode));document.querySelectorAll("[data-roof]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-roof]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),Z.roofMode=i.dataset.roof,rp()})});document.querySelectorAll("[data-building-view]").forEach(i=>{i.addEventListener("click",()=>{ke==="plan3"&&(Z.walkMode&&cc(),Z.buildingView=i.dataset.buildingView,document.querySelectorAll("[data-building-view]").forEach(e=>e.classList.toggle("active",e===i)),bn())})});var Ai=document.getElementById("toggle-structure-view");Ai&&Ai.addEventListener("click",()=>{Z.showStructure=!Z.showStructure,Ai.classList.toggle("active",Z.showStructure),Ai.setAttribute("aria-pressed",String(Z.showStructure)),Ai.textContent=Z.showStructure?"\u2713 Structure only shown":"Show structure only",bn()});document.querySelectorAll("[data-light]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-light]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),op(i.dataset.light)})});document.getElementById("toggle-yard").addEventListener("change",i=>{Z.showYard=i.target.checked,en.visible=Z.showYard&&!Z.showStructure});document.getElementById("toggle-furniture").addEventListener("change",i=>{Z.showFurniture=i.target.checked,xr()});document.getElementById("toggle-labels").addEventListener("change",i=>{Z.showLabels=i.target.checked,hd()});var mp=document.getElementById("unit-select-3d");mp.value=Z.unitMode;mp.addEventListener("change",i=>{Z.unitMode=i.target.value,localStorage.setItem(np,Z.unitMode),hd(),fd(),Qi(),Z.selectedRoomId&&!Zn.classList.contains("hidden")&&hp(Z.selectedRoomId),Z.selectedFurnitureId&&ji()});document.getElementById("toggle-mirror").addEventListener("change",i=>{Z.mirrorX=i.target.checked,localStorage.setItem("homeplan_mirrorX",Z.mirrorX?"1":"0"),bn()});function No(){document.querySelectorAll(".plan-pill[data-plan]").forEach(t=>{t.classList.toggle("active",t.dataset.plan===ke)});let i=document.getElementById("plan-badge-3d");i&&(i.textContent=Pt.title);let e=document.getElementById("building-floor-controls");e&&e.classList.toggle("hidden",ke!=="plan3"),document.querySelectorAll("[data-building-view]").forEach(t=>t.classList.toggle("active",t.dataset.buildingView===Z.buildingView)),Ai&&(Ai.classList.toggle("active",Z.showStructure),Ai.setAttribute("aria-pressed",String(Z.showStructure)),Ai.textContent=Z.showStructure?"\u2713 Structure only shown":"Show structure only"),document.querySelectorAll('a[href^="2d-plan.html"]').forEach(t=>{t.setAttribute("href",`2d-plan.html?plan=${ke}`)})}function OM(i){!i||i===ke||(Z.walkMode&&cc(),ke=ed(i),Pt=Ss(ke),Qe=td(ke),Z.buildingView=ke==="plan3"?"all":"ground",Bn.length=0,Z.selectedRoomId=null,Z.selectedFurnitureId=null,Zn.classList.add("hidden"),No(),Qi(),bn(),fd(),ji())}document.querySelectorAll(".plan-pill[data-plan]").forEach(i=>{i.addEventListener("click",()=>OM(i.dataset.plan))});function fd(){let i=Yl(ke),e=ke==="plan3"?Ne.widthM*ct.lengthM-(ct.stairOpening.x1-ct.stairOpening.x0)*(ct.stairOpening.y1-ct.stairOpening.y0):0,t=i.totalBuiltSqM+e,n=+(t*10.76391).toFixed(1),s=ke==="plan3"?ct.wallAreaSqM:0,r=i.wallSqM+s,o=+(r*10.76391).toFixed(1),a=i.netIndoorSqM+Math.max(0,e-s),c=+(a*10.76391).toFixed(1);document.getElementById("plot-dimensions").textContent=`${Pt.badge} \xB7 Front ${Zt(At.frontSouthM)} \xB7 Road ${Zt(At.westRoadM)}`,document.getElementById("stat-plot").textContent=`${At.areaCents} Cents (${oi(At.areaSqM,At.areaSqFt)})`,document.getElementById("stat-built").textContent=`${oi(t,n)}${ke==="plan3"?"":` (${i.usedPct}%)`}`,document.getElementById("stat-wall").textContent=oi(r,o),document.getElementById("stat-usable").textContent=oi(a,c),document.getElementById("stat-open").textContent=`${oi(i.openSqM,i.openSqFt)} (${i.openPct}%)`}No();fd();localStorage.getItem("homeplan_mirrorX")==="1"&&(Z.mirrorX=!0,document.getElementById("toggle-mirror").checked=!0);Qi();bn();op("day");window.addEventListener("resize",()=>{gt.aspect=$n.clientWidth/$n.clientHeight,gt.updateProjectionMatrix(),Dt.setSize($n.clientWidth,$n.clientHeight)});var BM=new ao;function gp(){requestAnimationFrame(gp);let i=Math.min(BM.getDelta(),.05);if(Z.walkMode?NM(i):Rt.update(),AM(),jf){let e=Z.walkMode?ai:Rt.getAzimuthalAngle();jf.style.transform=`rotate(${-e*180/Math.PI}deg)`}Dt.render(yn,gt)}gp()});kM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
