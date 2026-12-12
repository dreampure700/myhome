(()=>{var Qi=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var hp=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=Er("canvas");return i.style.display="block",i}function lh(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function Ru(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Ru(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Ru(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ss(...i){let e=i.join(" ");e in fd||(fd[e]=!0,ze(...i))}function Cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function yp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(pd=i);let e=pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(i){return i*_r}function Ep(i){return i*ks}function wp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),u=r((e+n)/2),l=a((e+n)/2),c=r((e-n)/2),p=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*c,h*p,o*u);break;case"YZY":i.set(h*p,o*l,h*c,o*u);break;case"ZXZ":i.set(h*c,h*p,o*l,o*u);break;case"XZX":i.set(o*l,h*g,h*f,o*u);break;case"YXY":i.set(h*f,o*l,h*g,o*u);break;case"ZYZ":i.set(h*g,h*f,o*l,o*u);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,e){if(e.constructor===Float32Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lu(i,e){if(e.constructor===Float32Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Rp(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),h=e.dot(ts),u=t.dot(ts),l=n.dot(ts);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>o)return!1}return!0}function Wp(i,e,t,n,s,r,a,o){let h;if(e.side===mn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Vi,o),h===null)return null;ka.copy(o),ka.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(ka);return u<t.near||u>t.far?null:{distance:u,point:ka.clone(),object:i}}function Ha(i,e,t,n,s,r,a,o,h,u){i.getVertexPosition(o,Fa),i.getVertexPosition(h,Ua),i.getVertexPosition(u,Oa);let l=Wp(i,e,t,n,Fa,Ua,Oa,Rd);if(l){let c=new F;Li.getBarycoord(Rd,Fa,Ua,Oa,c),s&&(l.uv=Li.getInterpolatedAttribute(s,o,h,u,c,new re)),r&&(l.uv1=Li.getInterpolatedAttribute(r,o,h,u,c,new re)),a&&(l.normal=Li.getInterpolatedAttribute(a,o,h,u,c,new F),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let p={a:o,b:h,c:u,normal:new F,materialIndex:0};Li.getNormal(Fa,Ua,Oa,p.normal),l.face=p,l.barycoord=c}return l}function Va(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fo.fromBufferAttribute(o,s),po.fromBufferAttribute(o,r),t.distanceSqToSegment(fo,po,vc,Id)>n)return;vc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(vc);if(!(u<e.near||u>e.far))return{distance:u,point:Id.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function uh(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,l,c){let p=(a-r)/u-(o-r)/(u+l)+(o-a)/l,f=(o-a)/l-(h-a)/(l+c)+(h-o)/c;p*=l,f*=l,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Ud(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function qp(i,e){let t=1-i;return t*t*e}function Yp(i,e){return 2*(1-i)*i*e}function Zp(i,e){return i*i*e}function yr(i,e,t,n){return qp(i,e)+Yp(i,t)+Zp(i,n)}function $p(i,e){let t=1-i;return t*t*t*e}function Kp(i,e){let t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function jp(i,e){return i*i*i*e}function vr(i,e,t,n,s){return $p(i,e)+Kp(i,t)+Jp(i,n)+jp(i,s)}function Qp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,u;if(n&&(r=sm(i,e,r,t)),i.length>80*t){o=i[0],h=i[1];let l=o,c=h;for(let p=t;p<s;p+=t){let f=i[p],g=i[p+1];f<o&&(o=f),g<h&&(h=g),f>l&&(l=f),g>c&&(c=g)}u=Math.max(l-o,c-h),u=u!==0?32767/u:0}return kr(r,a,t,o,h,u,0),a}function Nu(i,e,t,n,s){let r;if(s===mm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Od(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Od(a/n|0,i[a],i[a+1],r);return r&&qs(r,r.next)&&(zr(r),r=r.next),r}function ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,u=i.next;if(r?tm(i,n,s,r):em(i)){e.push(h.i,i.i,u.i),zr(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=nm(ls(i),e),kr(i,e,t,n,s,r,2)):a===2&&im(i,e,t,n,s,r):kr(ls(i),e,t,n,s,r,1);break}}}function em(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,u=n.y,l=Math.min(s,r,a),c=Math.min(o,h,u),p=Math.max(s,r,a),f=Math.max(o,h,u),g=n.next;for(;g!==e;){if(g.x>=l&&g.x<=p&&g.y>=c&&g.y<=f&&gr(s,o,r,h,a,u,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,h=r.x,u=a.x,l=s.y,c=r.y,p=a.y,f=Math.min(o,h,u),g=Math.min(l,c,p),v=Math.max(o,h,u),d=Math.max(l,c,p),m=Cc(f,g,e,t,n),x=Cc(v,d,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&gr(o,l,h,c,u,p,M.x,M.y)&&Dt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&gr(o,l,h,c,u,p,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=d&&M!==s&&M!==a&&gr(o,l,h,c,u,p,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&gr(o,l,h,c,u,p,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qs(n,s)&&Uu(n,t,t.next,s)&&Hr(n,s)&&Hr(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return ls(t)}function im(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&um(a,o)){let h=Ou(a,o);a=ls(a,a.next),h=ls(h,h.next),kr(a,e,t,n,s,r,0),kr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,u=Nu(i,o,h,n,!1);u===u.next&&(u.steiner=!0),s.push(dm(u))}s.sort(rm);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function rm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function am(i,e){let t=om(i,e);if(!t)return e;let n=Ou(t,i);return ls(n,n.next),ls(t,t.next)}function om(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(qs(i,t))return t;do{if(qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let c=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(c<=n&&c>r&&(r=c,a=t.x<t.next.x?t:t.next,c===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,h=a.x,u=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Fu(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){let c=Math.abs(s-t.y)/(n-t.x);Hr(t,i)&&(c<l||c===l&&(t.x>a.x||t.x===a.x&&lm(a,t)))&&(a=t,l=c)}t=t.next}while(t!==o);return a}function lm(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function cm(i,e,t,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Fu(i,e,t,n,s,r,a,o)}function um(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fm(i,e)&&(Hr(i,e)&&Hr(e,i)&&pm(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||qs(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qs(i,e){return i.x===e.x&&i.y===e.y}function Uu(i,e,t,n){let s=Xa(Dt(i,e,t)),r=Xa(Dt(i,e,n)),a=Xa(Dt(t,n,i)),o=Xa(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||a===0&&Wa(t,i,n)||o===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xa(i){return i>0?1:i<0?-1:0}function fm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Uu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function pm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){let t=Pc(i.i,i.x,i.y),n=Pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Od(i,e,t,n){let s=Pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function _m(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function xm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hd(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ku(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ku(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let h=Sm(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Zd(i,e){return i.distance-e.distance}function Fc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Fc(r[a],e,t,!0)}}function gh(i,e,t,n){let s=Lm(n);switch(t){case th:return i*e;case ih:return i*e/s.components*s.byteLength;case Vo:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case Wo:return i*e*2/s.components*s.byteLength;case nh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Xo:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case qo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case Jo:case Qo:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case oa:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gl:case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(i){switch(i){case vn:case Jc:return{byteLength:1,components:1};case nr:case jc:case Wn:return{byteLength:2,components:1};case zo:case Go:return{byteLength:2,components:4};case Gn:case Ho:case Vn:return{byteLength:4,components:1};case Qc:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var zi,Gi,$d,Oc,Kd,ea,Uo,Qs,Vi,mn,cn,ds,er,Bc,kc,Hc,Jd,us,jd,Qd,eu,tu,nu,iu,su,ru,zc,Gc,au,ou,lu,cu,hu,du,uu,fu,pu,ja,Qa,eo,Us,to,no,io,so,Vc,mu,gu,ei,Wc,Xc,qc,ta,Yc,Zc,$c,Kc,fs,tr,Oo,Bo,Di,Jn,ro,Jt,_u,na,fn,ko,xi,vn,Jc,jc,nr,Ho,Gn,Vn,Wn,zo,Go,ps,Qc,eh,th,nh,Xn,fi,yi,ih,Vo,Wi,Wo,Xo,ia,sa,ra,aa,qo,Yo,Zo,$o,Ko,Jo,jo,Qo,el,oa,tl,nl,il,sl,rl,al,ol,ll,cl,hl,dl,ul,fl,pl,ml,gl,_l,xl,yl,vl,la,Ml,Mr,ao,Ka,wc,Tc,Ac,Rc,xu,Sl,yu,vi,tn,Sr,br,yt,Ja,vu,Mu,Su,bu,sh,Eu,wu,rh,ah,Tu,oh,In,Os,fd,Bs,Pu,zn,an,pd,_r,ks,ir,re,wn,F,tc,md,$e,nc,gd,_d,ut,Ss,oo,Cp,Hs,Pp,sc,pn,Pt,lo,Tn,wr,co,wt,bs,Bn,Ip,Lp,Ai,wa,bn,xd,yd,pi,zs,Dp,vd,Es,oi,Ta,dr,Np,Fp,Md,Sd,bd,Ed,Up,ws,rc,Gt,Ft,Op,Gs,Du,Ri,Aa,Je,on,Tr,Ar,kn,li,oc,ci,Ts,As,wd,lc,cc,hc,dc,uc,fc,Li,mi,hi,Hn,Ra,Rs,Cs,Ps,Ci,Pi,es,ur,Ca,Pa,ts,zt,Ia,Bp,Ln,Rr,Cr,pt,kp,fr,mc,rs,Hp,Pn,gc,Is,En,pr,Kt,Vt,_c,zp,Gp,un,Vp,gi,di,xc,La,Da,Ni,Fi,Td,ns,Na,Ad,Fa,Ua,Oa,yc,Ba,Rd,ka,ee,ho,is,Xp,za,Ui,Cd,uo,as,fo,po,Pd,mr,Ga,vc,Id,Vs,Ld,Dd,mo,Pr,os,_i,Ir,Lr,je,Ge,go,An,Ws,_o,Nd,Fd,Mc,Sc,bc,Xs,Dr,xo,Nr,yo,Fr,Ur,Or,vo,Mo,Br,Oi,Ic,jn,Gr,gm,cs,hs,Vr,Rn,Ys,Wr,Bu,vm,Mm,Qn,So,Ce,Zs,bo,Eo,Bi,wo,To,Ao,Ro,Cn,ki,Co,Po,Io,Xr,Hi,Lo,Do,Hu,No,$s,qr,Ec,Vd,Wd,Yr,Ya,Za,Kn,Zr,Ii,Xd,qd,ln,Lc,$r,Kr,Dc,Ks,Ds,Ns,Js,Fo,ph,Em,mh,wm,Tm,Am,Rm,Cm,Pm,Im,Nc,Ct,wv,Yd,Jr,js,Uc,$a,jr,Qr,_h=Qi(()=>{zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Oc=1,Kd=2,ea=1,Uo=2,Qs=3,Vi=0,mn=1,cn=2,ds=0,er=1,Bc=2,kc=3,Hc=4,Jd=5,us=100,jd=101,Qd=102,eu=103,tu=104,nu=200,iu=201,su=202,ru=203,zc=204,Gc=205,au=206,ou=207,lu=208,cu=209,hu=210,du=211,uu=212,fu=213,pu=214,ja=0,Qa=1,eo=2,Us=3,to=4,no=5,io=6,so=7,Vc=0,mu=1,gu=2,ei=0,Wc=1,Xc=2,qc=3,ta=4,Yc=5,Zc=6,$c=7,Kc=300,fs=301,tr=302,Oo=303,Bo=304,Di=1e3,Jn=1001,ro=1002,Jt=1003,_u=1004,na=1005,fn=1006,ko=1007,xi=1008,vn=1009,Jc=1010,jc=1011,nr=1012,Ho=1013,Gn=1014,Vn=1015,Wn=1016,zo=1017,Go=1018,ps=1020,Qc=35902,eh=35899,th=1021,nh=1022,Xn=1023,fi=1026,yi=1027,ih=1028,Vo=1029,Wi=1030,Wo=1031,Xo=1033,ia=33776,sa=33777,ra=33778,aa=33779,qo=35840,Yo=35841,Zo=35842,$o=35843,Ko=36196,Jo=37492,jo=37496,Qo=37488,el=37489,oa=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,dl=37817,ul=37818,fl=37819,pl=37820,ml=37821,gl=36492,_l=36494,xl=36495,yl=36283,vl=36284,la=36285,Ml=36286,Mr=2300,ao=2301,Ka=2302,wc=2303,Tc=2400,Ac=2401,Rc=2402,xu=3200,Sl=0,yu=1,vi="",tn="srgb",Sr="srgb-linear",br="linear",yt="srgb",Ja=7680,vu=519,Mu=512,Su=513,bu=514,sh=515,Eu=516,wu=517,rh=518,ah=519,Tu=35044,oh="300 es",In=2e3,Os=2001;fd={},Bs=null;Pu={[ja]:ja,[eo]:io,[to]:to,[Us]:no,[Qa]:Qa,[io]:eo,[so]:so,[no]:Us},zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pd=1234567,_r=Math.PI/180,ks=180/Math.PI;ir={DEG2RAD:_r,RAD2DEG:ks,generateUUID:ms,clamp:nt,euclideanModulo:ch,mapLinear:fp,inverseLerp:pp,lerp:xr,damp:mp,pingpong:gp,smoothstep:_p,smootherstep:xp,randInt:yp,randFloat:vp,randFloatSpread:Mp,seededRandom:Sp,degToRad:bp,radToDeg:Ep,isPowerOfTwo:wp,ceilPowerOfTwo:Tp,floorPowerOfTwo:hh,setQuaternionFromProperEuler:Ap,normalize:Lu,denormalize:Iu},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],u=n[s+1],l=n[s+2],c=n[s+3],p=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(c!==v||h!==p||u!==f||l!==g){let d=h*p+u*f+l*g+c*v;d<0&&(p=-p,f=-f,g=-g,v=-v,d=-d);let m=1-o;if(d<.9995){let x=Math.acos(d),M=Math.sin(x);m=Math.sin(m*x)/M,o=Math.sin(o*x)/M,h=h*m+p*o,u=u*m+f*o,l=l*m+g*o,c=c*m+v*o}else{h=h*m+p*o,u=u*m+f*o,l=l*m+g*o,c=c*m+v*o;let x=1/Math.sqrt(h*h+u*u+l*l+c*c);h*=x,u*=x,l*=x,c*=x}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],h=n[s+1],u=n[s+2],l=n[s+3],c=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+l*c+h*f-u*p,e[t+1]=h*g+l*p+u*c-o*f,e[t+2]=u*g+l*f+o*p-h*c,e[t+3]=l*g-o*c-h*p-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,u=o(n/2),l=o(s/2),c=o(r/2),p=h(n/2),f=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=p*l*c+u*f*g,this._y=u*f*c-p*l*g,this._z=u*l*g+p*f*c,this._w=u*l*c-p*f*g;break;case"YXZ":this._x=p*l*c+u*f*g,this._y=u*f*c-p*l*g,this._z=u*l*g-p*f*c,this._w=u*l*c+p*f*g;break;case"ZXY":this._x=p*l*c-u*f*g,this._y=u*f*c+p*l*g,this._z=u*l*g+p*f*c,this._w=u*l*c-p*f*g;break;case"ZYX":this._x=p*l*c-u*f*g,this._y=u*f*c+p*l*g,this._z=u*l*g-p*f*c,this._w=u*l*c+p*f*g;break;case"YZX":this._x=p*l*c+u*f*g,this._y=u*f*c+p*l*g,this._z=u*l*g-p*f*c,this._w=u*l*c-p*f*g;break;case"XZY":this._x=p*l*c-u*f*g,this._y=u*f*c-p*l*g,this._z=u*l*g+p*f*c,this._w=u*l*c+p*f*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],u=t[2],l=t[6],c=t[10],p=n+o+c;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-u)*f,this._z=(a-s)*f}else if(n>o&&n>c){let f=2*Math.sqrt(1+n-o-c);this._w=(l-h)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+u)/f}else if(o>c){let f=2*Math.sqrt(1+o-n-c);this._w=(r-u)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(h+l)/f}else{let f=2*Math.sqrt(1+c-n-o);this._w=(a-s)/f,this._x=(r+u)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+s*u-r*h,this._y=s*l+a*h+r*o-n*u,this._z=r*l+a*u+n*h-s*o,this._w=a*l-n*o-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);h=Math.sin(h*u)/l,t=Math.sin(t*u)/l,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,u=2*(a*s-o*n),l=2*(o*t-r*s),c=2*(r*n-a*t);return this.x=t+h*u+a*c-o*l,this.y=n+h*l+o*u-r*c,this.z=s+h*c+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new F,md=new wn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,h,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u)}set(e,t,n,s,r,a,o,h,u){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],u=n[1],l=n[4],c=n[7],p=n[2],f=n[5],g=n[8],v=s[0],d=s[3],m=s[6],x=s[1],M=s[4],y=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*v+o*x+h*A,r[3]=a*d+o*M+h*b,r[6]=a*m+o*y+h*_,r[1]=u*v+l*x+c*A,r[4]=u*d+l*M+c*b,r[7]=u*m+l*y+c*_,r[2]=p*v+f*x+g*A,r[5]=p*d+f*M+g*b,r[8]=p*m+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*r*l+n*o*h+s*r*u-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],c=l*a-o*u,p=o*h-l*r,f=u*r-a*h,g=t*c+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=c*v,e[1]=(s*u-l*n)*v,e[2]=(o*n-s*a)*v,e[3]=p*v,e[4]=(l*t-s*h)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*h-u*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*o)+a+e,-s*u,s*h,-s*(-u*a+h*o)+o+t,0,0,1),this}scale(e,t){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(e,t)),this}rotate(e){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nc=new $e,gd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=Rp();oo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=Er("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Pp=0,sc=new F,pn=class i extends zn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=fn,a=xi,o=Xn,h=vn,u=i.DEFAULT_ANISOTROPY,l=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ms(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Di:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Di:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Kc;pn.DEFAULT_ANISOTROPY=1;Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,u=h[0],l=h[4],c=h[8],p=h[1],f=h[5],g=h[9],v=h[2],d=h[6],m=h[10];if(Math.abs(l-p)<.01&&Math.abs(c-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(l+p)<.1&&Math.abs(c+v)<.1&&Math.abs(g+d)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(u+1)/2,y=(f+1)/2,A=(m+1)/2,b=(l+p)/4,_=(c+v)/4,S=(g+d)/4;return M>y&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-g)*(d-g)+(c-v)*(c-v)+(p-l)*(p-l));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(c-v)/x,this.z=(p-l)/x,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},co=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,h,u,l,c,p,f,g,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u,l,c,p,f,g,v,d)}set(e,t,n,s,r,a,o,h,u,l,c,p,f,g,v,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=h,m[2]=u,m[6]=l,m[10]=c,m[14]=p,m[3]=f,m[7]=g,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let p=a*l,f=a*c,g=o*l,v=o*c;t[0]=h*l,t[4]=-h*c,t[8]=u,t[1]=f+g*u,t[5]=p-v*u,t[9]=-o*h,t[2]=v-p*u,t[6]=g+f*u,t[10]=a*h}else if(e.order==="YXZ"){let p=h*l,f=h*c,g=u*l,v=u*c;t[0]=p+v*o,t[4]=g*o-f,t[8]=a*u,t[1]=a*c,t[5]=a*l,t[9]=-o,t[2]=f*o-g,t[6]=v+p*o,t[10]=a*h}else if(e.order==="ZXY"){let p=h*l,f=h*c,g=u*l,v=u*c;t[0]=p-v*o,t[4]=-a*c,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*l,t[9]=v-p*o,t[2]=-a*u,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let p=a*l,f=a*c,g=o*l,v=o*c;t[0]=h*l,t[4]=g*u-f,t[8]=p*u+v,t[1]=h*c,t[5]=v*u+p,t[9]=f*u-g,t[2]=-u,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let p=a*h,f=a*u,g=o*h,v=o*u;t[0]=h*l,t[4]=v-p*c,t[8]=g*c+f,t[1]=c,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=f*c+g,t[10]=p-v*c}else if(e.order==="XZY"){let p=a*h,f=a*u,g=o*h,v=o*u;t[0]=h*l,t[4]=-c,t[8]=u*l,t[1]=p*c+v,t[5]=a*l,t[9]=f*c-g,t[2]=g*c-f,t[6]=o*l,t[10]=v*c+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ip,e,Lp)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(n,bn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(n,bn)),Ai.normalize(),wa.crossVectors(bn,Ai),s[0]=Ai.x,s[4]=wa.x,s[8]=bn.x,s[1]=Ai.y,s[5]=wa.y,s[9]=bn.y,s[2]=Ai.z,s[6]=wa.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],u=n[12],l=n[1],c=n[5],p=n[9],f=n[13],g=n[2],v=n[6],d=n[10],m=n[14],x=n[3],M=n[7],y=n[11],A=n[15],b=s[0],_=s[4],S=s[8],D=s[12],R=s[1],C=s[5],L=s[9],U=s[13],I=s[2],k=s[6],W=s[10],z=s[14],se=s[3],q=s[7],J=s[11],ne=s[15];return r[0]=a*b+o*R+h*I+u*se,r[4]=a*_+o*C+h*k+u*q,r[8]=a*S+o*L+h*W+u*J,r[12]=a*D+o*U+h*z+u*ne,r[1]=l*b+c*R+p*I+f*se,r[5]=l*_+c*C+p*k+f*q,r[9]=l*S+c*L+p*W+f*J,r[13]=l*D+c*U+p*z+f*ne,r[2]=g*b+v*R+d*I+m*se,r[6]=g*_+v*C+d*k+m*q,r[10]=g*S+v*L+d*W+m*J,r[14]=g*D+v*U+d*z+m*ne,r[3]=x*b+M*R+y*I+A*se,r[7]=x*_+M*C+y*k+A*q,r[11]=x*S+M*L+y*W+A*J,r[15]=x*D+M*U+y*z+A*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],u=e[13],l=e[2],c=e[6],p=e[10],f=e[14],g=e[3],v=e[7],d=e[11],m=e[15],x=h*f-u*p,M=o*f-u*c,y=o*p-h*c,A=a*f-u*l,b=a*p-h*l,_=a*c-o*l;return t*(v*x-d*M+m*y)-n*(g*x-d*A+m*b)+s*(g*M-v*A+m*_)-r*(g*y-v*b+d*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],h=e[2],u=e[6],l=e[10];return t*(a*l-o*u)-n*(r*l-o*h)+s*(r*u-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],c=e[9],p=e[10],f=e[11],g=e[12],v=e[13],d=e[14],m=e[15],x=t*o-n*a,M=t*h-s*a,y=t*u-r*a,A=n*h-s*o,b=n*u-r*o,_=s*u-r*h,S=l*v-c*g,D=l*d-p*g,R=l*m-f*g,C=c*d-p*v,L=c*m-f*v,U=p*m-f*d,I=x*U-M*L+y*C+A*R-b*D+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(o*U-h*L+u*C)*k,e[1]=(s*L-n*U-r*C)*k,e[2]=(v*_-d*b+m*A)*k,e[3]=(p*b-c*_-f*A)*k,e[4]=(h*R-a*U-u*D)*k,e[5]=(t*U-s*R+r*D)*k,e[6]=(d*y-g*_-m*M)*k,e[7]=(l*_-p*y+f*M)*k,e[8]=(a*L-o*R+u*S)*k,e[9]=(n*R-t*L-r*S)*k,e[10]=(g*b-v*y+m*x)*k,e[11]=(c*y-l*b-f*x)*k,e[12]=(o*D-a*C-h*S)*k,e[13]=(t*C-n*D+s*S)*k,e[14]=(v*M-g*A-d*x)*k,e[15]=(l*A-c*M+p*x)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*h,u*h+s*o,0,u*o+s*h,l*o+n,l*h-s*a,0,u*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,u=r+r,l=a+a,c=o+o,p=r*u,f=r*l,g=r*c,v=a*l,d=a*c,m=o*c,x=h*u,M=h*l,y=h*c,A=n.x,b=n.y,_=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+y)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(p+m))*b,s[6]=(d+x)*b,s[7]=0,s[8]=(g+M)*_,s[9]=(d-x)*_,s[10]=(1-(p+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),h=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let u=1/a,l=1/o,c=1/h;return Bn.elements[0]*=u,Bn.elements[1]*=u,Bn.elements[2]*=u,Bn.elements[4]*=l,Bn.elements[5]*=l,Bn.elements[6]*=l,Bn.elements[8]*=c,Bn.elements[9]*=c,Bn.elements[10]*=c,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=In,h=!1){let u=this.elements,l=2*r/(t-e),c=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(h)g=r/(a-r),v=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Os)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,h=!1){let u=this.elements,l=2/(t-e),c=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(h)g=1/(a-r),v=a/(a-r);else if(o===In)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Os)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new F,Bn=new wt,Ip=new F(0,0,0),Lp=new F(1,1,1),Ai=new F,wa=new F,bn=new F,xd=new wt,yd=new wn,pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],l=s[9],c=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,vd=new F,Es=new wn,oi=new wt,Ta=new F,dr=new F,Np=new F,Fp=new wn,Md=new F(1,0,0),Sd=new F(0,1,0),bd=new F(0,0,1),Ed={type:"added"},Up={type:"removed"},ws={type:"childadded",child:null},rc={type:"childremoved",child:null},Gt=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new pi,n=new wn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new $e}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(dr,Ta,this.up):oi.lookAt(Ta,dr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(oi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),ws.child=e,this.dispatchEvent(ws),ws.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){let c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),u=a(e.textures),l=a(e.images),c=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),c.length>0&&(n.shapes=c),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let h=[];for(let u in o){let l=o[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new F(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ft=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Op={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),m=this._getHandJoint(u,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let l=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],p=l.position.distanceTo(c.position),f=.02,g=.005;u.inputState.pinching&&p>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Op)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Aa={h:0,s:0,l:0};Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=ch(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ac(a,r,e+1/3),this.g=ac(a,r,e),this.b=ac(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ut.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,u,l=(o+a)/2;if(o===a)h=0,u=0;else{let c=a-o;switch(u=l<=.5?c/(a+o):c/(2-a-o),a){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=tn){ut.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Aa);let n=xr(Ri.h,Aa.h,t),s=xr(Ri.s,Aa.s,t),r=xr(Ri.l,Aa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Je;Je.NAMES=Du;Tr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ar=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new F,li=new F,oc=new F,ci=new F,Ts=new F,As=new F,wd=new F,lc=new F,cc=new F,hc=new F,dc=new Pt,uc=new Pt,fc=new Pt,Li=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),li.subVectors(n,t),oc.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(li),h=kn.dot(oc),u=li.dot(li),l=li.dot(oc),c=a*u-o*o;if(c===0)return r.set(0,0,0),null;let p=1/c,f=(u*h-o*l)*p,g=(a*l-o*h)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,ci)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ci.x),h.addScaledVector(a,ci.y),h.addScaledVector(o,ci.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return dc.setScalar(0),uc.setScalar(0),fc.setScalar(0),dc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),li.subVectors(e,t),kn.cross(li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),lc.subVectors(e,n);let h=Ts.dot(lc),u=As.dot(lc);if(h<=0&&u<=0)return t.copy(n);cc.subVectors(e,s);let l=Ts.dot(cc),c=As.dot(cc);if(l>=0&&c<=l)return t.copy(s);let p=h*c-l*u;if(p<=0&&h>=0&&l<=0&&h-l>0)return a=h/(h-l),t.copy(n).addScaledVector(Ts,a);hc.subVectors(e,r);let f=Ts.dot(hc),g=As.dot(hc);if(g>=0&&f<=g)return t.copy(r);let v=f*u-h*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(n).addScaledVector(As,o);let d=l*g-f*c;if(d<=0&&c-l>=0&&f-g>=0)return wd.subVectors(r,s),o=(c-l)/(c-l+(f-g)),t.copy(s).addScaledVector(wd,o);let m=1/(d+v+p);return a=v*m,o=p*m,t.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Ca.subVectors(this.max,ur),Rs.subVectors(e.a,ur),Cs.subVectors(e.b,ur),Ps.subVectors(e.c,ur),Ci.subVectors(Cs,Rs),Pi.subVectors(Ps,Cs),es.subVectors(Rs,Ps);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-es.z,es.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,es.z,0,-es.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-es.y,es.x,0];return!pc(t,Rs,Cs,Ps,Ca)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Rs,Cs,Ps,Ca))?!1:(Pa.crossVectors(Ci,Pi),t=[Pa.x,Pa.y,Pa.z],pc(t,Rs,Cs,Ps,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,Ra=new mi,Rs=new F,Cs=new F,Ps=new F,Ci=new F,Pi=new F,es=new F,ur=new F,Ca=new F,Pa=new F,ts=new F;zt=new F,Ia=new re,Bp=0,Ln=class extends zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Iu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lu(e,this.array)}},Rr=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cr=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pt=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},kp=new mi,fr=new F,mc=new F,rs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(mc)),this.expandByPoint(fr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hp=0,Pn=new wt,gc=new Gt,Is=new F,En=new mi,pr=new mi,Kt=new F,Vt=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dp(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(En.min,pr.min),En.expandByPoint(Kt),Kt.addVectors(En.max,pr.max),En.expandByPoint(Kt)):(En.expandByPoint(pr.min),En.expandByPoint(pr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Kt.fromBufferAttribute(o,u),h&&(Is.fromBufferAttribute(e,u),Kt.add(Is)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],u=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,h[D]=new F;let l=new F,c=new F,p=new F,f=new re,g=new re,v=new re,d=new F,m=new F;function x(D,R,C){u[D]=u[R]=u[C]=1,l.fromBufferAttribute(n,D),c.fromBufferAttribute(n,R),p.fromBufferAttribute(n,C),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,C),c.sub(l),p.sub(l),g.sub(f),v.sub(f);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(d.copy(c).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(L),m.copy(p).multiplyScalar(g.x).addScaledVector(c,-v.x).multiplyScalar(L),o[D].add(d),o[R].add(d),o[C].add(d),h[D].add(m),h[R].add(m),h[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,R=M.length;D<R;++D){let C=M[D],L=C.start,U=C.count;for(let I=L,k=L+U;I<k;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new F,A=new F,b=new F,_=new F;function S(D){b.fromBufferAttribute(s,D),_.copy(b);let R=o[D];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),A.crossVectors(_,R);let L=A.dot(h[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,R=n.count;D<R;++D)u[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,h=new F,u=new F,l=new F,c=new F;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),v=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,d),l.subVectors(a,r),c.subVectors(s,r),l.cross(c),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,d),o.add(l),h.add(l),u.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),l.subVectors(a,r),c.subVectors(s,r),l.cross(c),n.setXYZ(p+0,l.x,l.y,l.z),n.setXYZ(p+1,l.x,l.y,l.z),n.setXYZ(p+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,h){let u=o.array,l=o.itemSize,c=o.normalized,p=new u.constructor(h.length*l),f=0,g=0;for(let v=0,d=h.length;v<d;v++){o.isInterleavedBufferAttribute?f=h[v]*o.data.stride+o.offset:f=h[v]*l;for(let m=0;m<l;m++)p[g++]=u[f++]}return new Ln(p,l,c)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],u=e(h,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let h=[],u=r[o];for(let l=0,c=u.length;l<c;l++){let p=u[l],f=e(p,n);h.push(f)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let u=n[h];e.data.attributes[h]=u.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],l=[];for(let c=0,p=u.length;c<p;c++){let f=u[c];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let l=s[u];this.setAttribute(u,l.clone(t))}let r=e.morphAttributes;for(let u in r){let l=[],c=r[u];for(let p=0,f=c.length;p<f;p++)l.push(c[p].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,l=a.length;u<l;u++){let c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new F,zp=new F,Gp=new $e,un=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_c.subVectors(n,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gp.getNormalMatrix(e),s=this.coplanarPoint(_c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vp=0,gi=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=er,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Gc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},di=new F,xc=new F,La=new F,Da=new F,Ni=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xc.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(xc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),h=-Da.dot(La),u=Da.lengthSq(),l=Math.abs(1-a*a),c,p,f,g;if(l>0)if(c=a*h-o,p=a*o-h,g=r*l,c>=0)if(p>=-g)if(p<=g){let v=1/l;c*=v,p*=v,f=c*(c+a*p+2*o)+p*(a*c+p+2*h)+u}else p=r,c=Math.max(0,-(a*p+o)),f=-c*c+p*(p+2*h)+u;else p=-r,c=Math.max(0,-(a*p+o)),f=-c*c+p*(p+2*h)+u;else p<=-g?(c=Math.max(0,-(-a*r+o)),p=c>0?-r:Math.min(Math.max(-r,-h),r),f=-c*c+p*(p+2*h)+u):p<=g?(c=0,p=Math.min(Math.max(-r,-h),r),f=p*(p+2*h)+u):(c=Math.max(0,-(a*r+o)),p=c>0?r:Math.min(Math.max(-r,-h),r),f=-c*c+p*(p+2*h)+u);else p=a>0?-r:r,c=Math.max(0,-(a*p+o)),f=-c*c+p*(p+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(xc).addScaledVector(La,p),f}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h,u=1/this.direction.x,l=1/this.direction.y,c=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,s=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,s=(e.min.x-p.x)*u),l>=0?(r=(e.min.y-p.y)*l,a=(e.max.y-p.y)*l):(r=(e.max.y-p.y)*l,a=(e.min.y-p.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-p.z)*c,h=(e.max.z-p.z)*c):(o=(e.max.z-p.z)*c,h=(e.min.z-p.z)*c),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,h=o.x,u=o.y,l=o.z,c=e.x-a.x,p=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,d=t.z-a.z,m=n.x-a.x,x=n.y-a.y,M=n.z-a.z,y=Math.abs(h),A=Math.abs(u),b=Math.abs(l),_,S,D,R,C,L,U,I,k,W,z,se;if(y>=A&&y>=b?(D=h,L=c,k=g,se=m,h>=0?(_=u,S=l,R=p,C=f,U=v,I=d,W=x,z=M):(_=l,S=u,R=f,C=p,U=d,I=v,W=M,z=x)):A>=b?(D=u,L=p,k=v,se=x,u>=0?(_=l,S=h,R=f,C=c,U=d,I=g,W=M,z=m):(_=h,S=l,R=c,C=f,U=g,I=d,W=m,z=M)):(D=l,L=f,k=d,se=M,l>=0?(_=h,S=u,R=c,C=p,U=g,I=v,W=m,z=x):(_=u,S=h,R=p,C=c,U=v,I=g,W=x,z=m)),D===0)return null;let q=_/D,J=S/D,ne=1/D,Ee=R-q*L,Ve=C-J*L,Z=U-q*k,ve=I-J*k,Re=W-q*se,Be=z-J*se,Me=Re*ve-Be*Z,ke=Ee*Be-Ve*Re,Rt=Z*Ve-ve*Ee;if(s){if(Me<0||ke<0||Rt<0)return null}else if((Me<0||ke<0||Rt<0)&&(Me>0||ke>0||Rt>0))return null;let We=Me+ke+Rt;if(We===0)return null;let rt=ne*(Me*L+ke*k+Rt*se);return(We>0?rt<0:rt>0)?null:this.at(rt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=new wt,ns=new Ni,Na=new rs,Ad=new F,Fa=new F,Ua=new F,Oa=new F,yc=new F,Ba=new F,Rd=new F,ka=new F,ee=class extends Gt{constructor(e=new Vt,t=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let l=o[h],c=r[h];l!==0&&(yc.fromBufferAttribute(c,e),a?Ba.addScaledVector(yc,l):Ba.addScaledVector(yc.sub(t),l))}t.add(Ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(Na.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Na,Ad)===null||ns.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,c=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let d=p[g],m=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let y=x,A=M;y<A;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Ha(this,m,e,n,u,l,c,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let d=g,m=v;d<m;d+=3){let x=o.getX(d),M=o.getX(d+1),y=o.getX(d+2);s=Ha(this,a,e,n,u,l,c,x,M,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){let d=p[g],m=a[d.materialIndex],x=Math.max(d.start,f.start),M=Math.min(h.count,Math.min(d.start+d.count,f.start+f.count));for(let y=x,A=M;y<A;y+=3){let b=y,_=y+1,S=y+2;s=Ha(this,m,e,n,u,l,c,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(h.count,f.start+f.count);for(let d=g,m=v;d<m;d+=3){let x=d,M=d+1,y=d+2;s=Ha(this,a,e,n,u,l,c,x,M,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};ho=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,h,u=Jt,l=Jt,c,p){super(null,a,o,h,u,l,s,r,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},is=new rs,Xp=new re(.5,.5),za=new F,Ui=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],u=r[3],l=r[4],c=r[5],p=r[6],f=r[7],g=r[8],v=r[9],d=r[10],m=r[11],x=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(u-a,f-l,m-g,A-x).normalize(),s[1].setComponents(u+a,f+l,m+g,A+x).normalize(),s[2].setComponents(u+o,f+c,m+v,A+M).normalize(),s[3].setComponents(u-o,f-c,m-v,A-M).normalize(),n)s[4].setComponents(h,p,d,y).normalize(),s[5].setComponents(u-h,f-p,m-d,A-y).normalize();else if(s[4].setComponents(u-h,f-p,m-d,A-y).normalize(),t===In)s[5].setComponents(u+h,f+p,m+d,A+y).normalize();else if(t===Os)s[5].setComponents(h,p,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=Xp.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new wt,uo=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},as=class extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fo=new F,po=new F,Pd=new wt,mr=new Ni,Ga=new rs,vc=new F,Id=new F,Vs=class extends Gt{constructor(e=new Vt,t=new as){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fo.fromBufferAttribute(t,s-1),po.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fo.distanceTo(po);e.setAttribute("lineDistance",new pt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Pd.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=this.isLineSegments?2:1,l=n.index,p=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let v=f,d=g-1;v<d;v+=u){let m=l.getX(v),x=l.getX(v+1),M=Va(this,e,mr,h,m,x,v);M&&t.push(M)}if(this.isLineLoop){let v=l.getX(g-1),d=l.getX(f),m=Va(this,e,mr,h,v,d,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let v=f,d=g-1;v<d;v+=u){let m=Va(this,e,mr,h,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Va(this,e,mr,h,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ld=new F,Dd=new F,mo=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ld.fromBufferAttribute(t,s),Dd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ld.distanceTo(Dd);e.setAttribute("lineDistance",new pt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pr=class extends pn{constructor(e=[],t=fs,n,s,r,a,o,h,u,l){super(e,t,n,s,r,a,o,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends pn{constructor(e,t,n,s,r,a,o,h,u){super(e,t,n,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},_i=class extends pn{constructor(e,t,n=Gn,s,r,a,o=Jt,h=Jt,u,l=fi,c=1){if(l!==fi&&l!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:c};super(p,s,r,a,o,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ir=class extends _i{constructor(e,t=Gn,n=fs,s,r,a=Jt,o=Jt,h,u=fi){let l={width:e,height:e,depth:1},c=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,h,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},je=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],l=[],c=[],p=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2));function g(v,d,m,x,M,y,A,b,_,S,D){let R=y/_,C=A/S,L=y/2,U=A/2,I=b/2,k=_+1,W=S+1,z=0,se=0,q=new F;for(let J=0;J<W;J++){let ne=J*C-U;for(let Ee=0;Ee<k;Ee++){let Ve=Ee*R-L;q[v]=Ve*x,q[d]=ne*M,q[m]=I,u.push(q.x,q.y,q.z),q[v]=0,q[d]=0,q[m]=b>0?1:-1,l.push(q.x,q.y,q.z),c.push(Ee/_),c.push(1-J/S),z+=1}}for(let J=0;J<S;J++)for(let ne=0;ne<_;ne++){let Ee=p+ne+k*J,Ve=p+ne+k*(J+1),Z=p+(ne+1)+k*(J+1),ve=p+(ne+1)+k*J;h.push(Ee,Ve,ve),h.push(Ve,Z,ve),se+=6}o.addGroup(f,se,D),f+=se,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ge=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let l=[],c=[],p=[],f=[],g=0,v=[],d=n/2,m=0;x(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(f,2));function x(){let y=new F,A=new F,b=0,_=(t-e)/n;for(let S=0;S<=r;S++){let D=[],R=S/r,C=R*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,I=U*h+o,k=Math.sin(I),W=Math.cos(I);A.x=C*k,A.y=-R*n+d,A.z=C*W,c.push(A.x,A.y,A.z),y.set(k,_,W).normalize(),p.push(y.x,y.y,y.z),f.push(U,1-R),D.push(g++)}v.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let R=v[D][S],C=v[D+1][S],L=v[D+1][S+1],U=v[D][S+1];(e>0||D!==0)&&(l.push(R,C,U),b+=3),(t>0||D!==r-1)&&(l.push(C,L,U),b+=3)}u.addGroup(m,b,0),m+=b}function M(y){let A=g,b=new re,_=new F,S=0,D=y===!0?e:t,R=y===!0?1:-1;for(let L=1;L<=s;L++)c.push(0,d*R,0),p.push(0,R,0),f.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let I=L/s*h+o,k=Math.cos(I),W=Math.sin(I);_.x=D*W,_.y=d*R,_.z=D*k,c.push(_.x,_.y,_.z),p.push(0,R,0),b.x=k*.5+.5,b.y=W*.5*R+.5,f.push(b.x,b.y),g++}for(let L=0;L<s;L++){let U=A+L,I=C+L;y===!0?l.push(I,I+1,U):l.push(I+1,I,U),S+=3}u.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},go=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),u(n),l(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let M=new F,y=new F,A=new F;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],A),h(M,y,A,x)}function h(x,M,y,A){let b=A+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let D=x.clone().lerp(y,S/b),R=M.clone().lerp(y,S/b),C=b-S;for(let L=0;L<=C;L++)L===0&&S===b?_[S][L]=D:_[S][L]=D.clone().lerp(R,L/C)}for(let S=0;S<b;S++)for(let D=0;D<2*(b-S)-1;D++){let R=Math.floor(D/2);D%2===0?(p(_[S][R+1]),p(_[S+1][R]),p(_[S][R])):(p(_[S][R+1]),p(_[S+1][R+1]),p(_[S+1][R]))}}function u(x){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function l(){let x=new F;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=d(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(y,1-A)}g(),c()}function c(){for(let x=0;x<a.length;x+=6){let M=a[x+0],y=a[x+2],A=a[x+4],b=Math.max(M,y,A),_=Math.min(M,y,A);b>.9&&_<.1&&(M<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let x=new F,M=new F,y=new F,A=new F,b=new re,_=new re,S=new re;for(let D=0,R=0;D<r.length;D+=9,R+=6){x.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(x).add(M).add(y).divideScalar(3);let C=d(A);v(b,R+0,x,C),v(_,R+2,M,C),v(S,R+4,y,C)}}function v(x,M,y,A){A<0&&x.x===1&&(a[M]=x.x-1),y.x===0&&y.z===0&&(a[M]=A/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let l=n[s],p=n[s+1]-l,f=(a-l)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new re:new F);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,h=new wt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let u=Number.MAX_VALUE,l=Math.abs(s[0].x),c=Math.abs(s[0].y),p=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),c<=u&&(u=c,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(h.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),c=Math.sin(this.aRotation),p=h-this.aX,f=u-this.aY;h=p*l-f*c+this.aX,u=p*c+f*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_o=class extends Ws{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Nd=new F,Fd=new F,Mc=new uh,Sc=new uh,bc=new uh,Xs=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),u=Fd);let c=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(c),f),v=Math.pow(c.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(l),f);v<1e-4&&(v=1),g<1e-4&&(g=v),d<1e-4&&(d=v),Mc.initNonuniformCatmullRom(u.x,c.x,p.x,l.x,g,v,d),Sc.initNonuniformCatmullRom(u.y,c.y,p.y,l.y,g,v,d),bc.initNonuniformCatmullRom(u.z,c.z,p.z,l.z,g,v,d)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(u.x,c.x,p.x,l.x,this.tension),Sc.initCatmullRom(u.y,c.y,p.y,l.y,this.tension),bc.initCatmullRom(u.z,c.z,p.z,l.z,this.tension));return n.set(Mc.calc(h),Sc.calc(h),bc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Dr=class extends An{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends An{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends An{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends An{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends An{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends An{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y),yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(Ud(o,h.x,u.x,l.x,c.x),Ud(o,h.y,u.y,l.y,c.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:Xs,CubicBezierCurve:Dr,CubicBezierCurve3:xo,EllipseCurve:Ws,LineCurve:Nr,LineCurve3:yo,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Ur,SplineCurve:Or}),Mo=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let u=0;u<h.length;u++){let l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Br=class extends Mo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){let u=new Ws(e,t,n,s,r,a,o,h);if(this.curves.length>0){let c=u.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oi=class extends Br{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Br().fromJSON(s))}return this}};Ic=class{static triangulate(e,t,n=2){return Qp(e,t,n)}},jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bd(e),kd(n,e);let a=e.length;t.forEach(Bd);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,kd(n,t[h]);let o=Ic.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};Gr=class i extends Vt{constructor(e=new Oi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];a(u)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,c=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:gm,M,y=!1,A,b,_,S;if(m){M=m.getSpacedPoints(l),y=!0,p=!1;let te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(l,te),b=new F,_=new F,S=new F}p||(d=0,f=0,g=0,v=0);let D=o.extractPoints(u),R=D.shape,C=D.holes;if(!jn.isClockWise(R)){R=R.reverse();for(let te=0,ue=C.length;te<ue;te++){let ce=C[te];jn.isClockWise(ce)&&(C[te]=ce.reverse())}}function U(te){let ce=10000000000000001e-36,Ae=te[0];for(let ye=1;ye<=te.length;ye++){let et=ye%te.length,Ne=te[et],lt=Ne.x-Ae.x,ct=Ne.y-Ae.y,gt=lt*lt+ct*ct,B=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ae.x),Math.abs(Ae.y)),kt=ce*B*B;if(gt<=kt){te.splice(et,1),ye--;continue}Ae=Ne}}U(R),C.forEach(U);let I=C.length,k=R;for(let te=0;te<I;te++){let ue=C[te];R=R.concat(ue)}function W(te,ue,ce){return ue||qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,ce)}let z=R.length;function se(te,ue,ce){let Ae,ye,et,Ne=te.x-ue.x,lt=te.y-ue.y,ct=ce.x-te.x,gt=ce.y-te.y,B=Ne*Ne+lt*lt,kt=Ne*gt-lt*ct;if(Math.abs(kt)>Number.EPSILON){let at=Math.sqrt(B),bt=Math.sqrt(ct*ct+gt*gt),ge=ue.x-lt/at,Nt=ue.y+Ne/at,He=ce.x-gt/bt,Ze=ce.y+ct/bt,P=((He-ge)*gt-(Ze-Nt)*ct)/(Ne*gt-lt*ct);Ae=ge+Ne*P-te.x,ye=Nt+lt*P-te.y;let E=Ae*Ae+ye*ye;if(E<=2)return new re(Ae,ye);et=Math.sqrt(E/2)}else{let at=!1;Ne>Number.EPSILON?ct>Number.EPSILON&&(at=!0):Ne<-Number.EPSILON?ct<-Number.EPSILON&&(at=!0):Math.sign(lt)===Math.sign(gt)&&(at=!0),at?(Ae=-lt,ye=Ne,et=Math.sqrt(B)):(Ae=Ne,ye=lt,et=Math.sqrt(B/2))}return new re(Ae/et,ye/et)}let q=[];for(let te=0,ue=k.length,ce=ue-1,Ae=te+1;te<ue;te++,ce++,Ae++)ce===ue&&(ce=0),Ae===ue&&(Ae=0),q[te]=se(k[te],k[ce],k[Ae]);let J=[],ne,Ee=q.concat();for(let te=0,ue=I;te<ue;te++){let ce=C[te];ne=[];for(let Ae=0,ye=ce.length,et=ye-1,Ne=Ae+1;Ae<ye;Ae++,et++,Ne++)et===ye&&(et=0),Ne===ye&&(Ne=0),ne[Ae]=se(ce[Ae],ce[et],ce[Ne]);J.push(ne),Ee=Ee.concat(ne)}let Ve;if(d===0)Ve=jn.triangulateShape(k,C);else{let te=[],ue=[];for(let ce=0;ce<d;ce++){let Ae=ce/d,ye=f*Math.cos(Ae*Math.PI/2),et=g*Math.sin(Ae*Math.PI/2)+v;for(let Ne=0,lt=k.length;Ne<lt;Ne++){let ct=W(k[Ne],q[Ne],et);ke(ct.x,ct.y,-ye),Ae===0&&te.push(ct)}for(let Ne=0,lt=I;Ne<lt;Ne++){let ct=C[Ne];ne=J[Ne];let gt=[];for(let B=0,kt=ct.length;B<kt;B++){let at=W(ct[B],ne[B],et);ke(at.x,at.y,-ye),Ae===0&&gt.push(at)}Ae===0&&ue.push(gt)}}Ve=jn.triangulateShape(te,ue)}let Z=Ve.length,ve=g+v;for(let te=0;te<z;te++){let ue=p?W(R[te],Ee[te],ve):R[te];y?(_.copy(A.normals[0]).multiplyScalar(ue.x),b.copy(A.binormals[0]).multiplyScalar(ue.y),S.copy(M[0]).add(_).add(b),ke(S.x,S.y,S.z)):ke(ue.x,ue.y,0)}for(let te=1;te<=l;te++)for(let ue=0;ue<z;ue++){let ce=p?W(R[ue],Ee[ue],ve):R[ue];y?(_.copy(A.normals[te]).multiplyScalar(ce.x),b.copy(A.binormals[te]).multiplyScalar(ce.y),S.copy(M[te]).add(_).add(b),ke(S.x,S.y,S.z)):ke(ce.x,ce.y,c/l*te)}for(let te=d-1;te>=0;te--){let ue=te/d,ce=f*Math.cos(ue*Math.PI/2),Ae=g*Math.sin(ue*Math.PI/2)+v;for(let ye=0,et=k.length;ye<et;ye++){let Ne=W(k[ye],q[ye],Ae);ke(Ne.x,Ne.y,c+ce)}for(let ye=0,et=C.length;ye<et;ye++){let Ne=C[ye];ne=J[ye];for(let lt=0,ct=Ne.length;lt<ct;lt++){let gt=W(Ne[lt],ne[lt],Ae);y?ke(gt.x,gt.y+M[l-1].y,M[l-1].x+ce):ke(gt.x,gt.y,c+ce)}}}Re(),Be();function Re(){let te=s.length/3;if(p){let ue=0,ce=z*ue;for(let Ae=0;Ae<Z;Ae++){let ye=Ve[Ae];Rt(ye[2]+ce,ye[1]+ce,ye[0]+ce)}ue=l+d*2,ce=z*ue;for(let Ae=0;Ae<Z;Ae++){let ye=Ve[Ae];Rt(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let ue=0;ue<Z;ue++){let ce=Ve[ue];Rt(ce[2],ce[1],ce[0])}for(let ue=0;ue<Z;ue++){let ce=Ve[ue];Rt(ce[0]+z*l,ce[1]+z*l,ce[2]+z*l)}}n.addGroup(te,s.length/3-te,0)}function Be(){let te=s.length/3,ue=0;Me(k,ue),ue+=k.length;for(let ce=0,Ae=C.length;ce<Ae;ce++){let ye=C[ce];Me(ye,ue),ue+=ye.length}n.addGroup(te,s.length/3-te,1)}function Me(te,ue){let ce=te.length;for(;--ce>=0;){let Ae=ce,ye=ce-1;ye<0&&(ye=te.length-1);for(let et=0,Ne=l+d*2;et<Ne;et++){let lt=z*et,ct=z*(et+1),gt=ue+Ae+lt,B=ue+ye+lt,kt=ue+ye+ct,at=ue+Ae+ct;We(gt,B,kt,at)}}}function ke(te,ue,ce){h.push(te),h.push(ue),h.push(ce)}function Rt(te,ue,ce){rt(te),rt(ue),rt(ce);let Ae=s.length/3,ye=x.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);ot(ye[0]),ot(ye[1]),ot(ye[2])}function We(te,ue,ce,Ae){rt(te),rt(ue),rt(Ae),rt(ue),rt(ce),rt(Ae);let ye=s.length/3,et=x.generateSideWallUV(n,s,ye-6,ye-3,ye-2,ye-1);ot(et[0]),ot(et[1]),ot(et[3]),ot(et[1]),ot(et[2]),ot(et[3])}function rt(te){s.push(h[te*3+0]),s.push(h[te*3+1]),s.push(h[te*3+2])}function ot(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _m(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vo[s.type]().fromJSON(s)),new i(n,e.options)}},gm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new re(r,a),new re(o,h),new re(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],c=e[n*3+2],p=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new re(a,1-h),new re(u,1-c),new re(p,1-g),new re(v,1-m)]:[new re(o,1-h),new re(l,1-c),new re(f,1-g),new re(d,1-m)]}};cs=class i extends go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hs=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),u=o+1,l=h+1,c=e/o,p=t/h,f=[],g=[],v=[],d=[];for(let m=0;m<l;m++){let x=m*p-a;for(let M=0;M<u;M++){let y=M*c-r;g.push(y,-x,0),v.push(0,0,1),d.push(M/o),d.push(1-m/h)}}for(let m=0;m<h;m++)for(let x=0;x<o;x++){let M=x+u*m,y=x+u*(m+1),A=x+1+u*(m+1),b=x+1+u*m;f.push(M,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vr=class i extends Vt{constructor(e=new Oi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(o,h,l),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(a,2));function u(l){let c=s.length/3,p=l.extractPoints(t),f=p.shape,g=p.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,m=g.length;d<m;d++){let x=g[d];jn.isClockWise(x)===!0&&(g[d]=x.reverse())}let v=jn.triangulateShape(f,g);for(let d=0,m=g.length;d<m;d++){let x=g[d];f=f.concat(x)}for(let d=0,m=f.length;d<m;d++){let x=f[d];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let d=0,m=v.length;d<m;d++){let x=v[d],M=x[0]+c,y=x[1]+c,A=x[2]+c;n.push(M,y,A),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};Rn=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),u=0,l=[],c=new F,p=new F,f=[],g=[],v=[],d=[];for(let m=0;m<=n;m++){let x=[],M=m/n,y=a+M*o,A=e*Math.cos(y),b=Math.sqrt(e*e-A*A),_=0;m===0&&a===0?_=.5/t:m===n&&h===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let D=S/t,R=s+D*r;c.x=-b*Math.cos(R),c.y=A,c.z=b*Math.sin(R),g.push(c.x,c.y,c.z),p.copy(c).normalize(),v.push(p.x,p.y,p.z),d.push(D+_,1-M),x.push(u++)}l.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let M=l[m][x+1],y=l[m][x],A=l[m+1][x],b=l[m+1][x+1];(m!==0||a>0)&&f.push(M,y,b),(m!==n-1||h<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ys=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],l=[],c=[],p=new F,f=new F,g=new F;for(let v=0;v<=n;v++){let d=a+v/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(d))*Math.cos(x),f.y=(e+t*Math.cos(d))*Math.sin(x),f.z=t*Math.sin(d),u.push(f.x,f.y,f.z),p.x=e*Math.cos(x),p.y=e*Math.sin(x),g.subVectors(f,p).normalize(),l.push(g.x,g.y,g.z),c.push(m/s),c.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let m=(s+1)*v+d-1,x=(s+1)*(v-1)+d-1,M=(s+1)*(v-1)+d,y=(s+1)*v+d;h.push(m,x,y),h.push(x,M,y)}this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Wr=class i extends Vt{constructor(e=new Ur(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,h=new F,u=new re,l=new F,c=[],p=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let M=0;M<t;M++)d(M);d(r===!1?t:0),x(),m()}function d(M){l=e.getPointAt(M/t,l);let y=a.normals[M],A=a.binormals[M];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,S=Math.sin(_),D=-Math.cos(_);h.x=D*y.x+S*A.x,h.y=D*y.y+S*A.y,h.z=D*y.z+S*A.z,h.normalize(),p.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,c.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let A=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),_=(s+1)*M+y,S=(s+1)*(M-1)+y;g.push(A,b,S),g.push(b,_,S)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)u.x=M/t,u.y=y/s,f.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Bu={clone:gs,merge:hn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},So=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zs=class extends Ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bo=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,o=2*t-n;break;case Rc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ac:a=e,h=2*n-t;break;case Rc:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let u=(n-t)*.5,l=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(h-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,d=v*g,m=-p*d+2*p*v-p*g,x=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-f)*d+(1.5+f)*v+.5*g,y=f*d-f*v;for(let A=0;A!==o;++A)r[A]=m*a[l+A]+x*a[u+A]+M*a[h+A]+y*a[c+A];return r}},To=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=(n-t)/(s-t),c=1-l;for(let p=0;p!==o;++p)r[p]=a[u+p]*c+a[h+p]*l;return r}},Ao=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=this.inTangents,c=this.outTangents;if(!l||!c){let g=(n-t)/(s-t),v=1-g;for(let d=0;d!==o;++d)r[d]=a[u+d]*v+a[h+d]*g;return r}let p=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[u+g],d=a[h+g],m=f*p+g*2,x=c[m],M=c[m+1],y=e*p+g*2,A=l[y],b=l[y+1],_=bm(n,t,x,A,s);r[g]=ku(_,v,M,b,d)}return r}};Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qa(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break;case wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qa(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qa(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){qe("KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){qe("KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&up(s))for(let o=0,h=s.length;o!==h;++o){let u=s[o];if(isNaN(u)){qe("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,u=e[o],l=e[o+1];if(u!==l&&(o!==1||u!==e[0]))if(s)h=!0;else{let c=o*n,p=c-n,f=c+n;for(let g=0;g!==n;++g){let v=t[c+g];if(v!==t[p+g]||v!==t[f+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let c=o*n,p=a*n;for(let f=0;f!==n;++f)t[p+f]=t[c+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,u=0;u!==n;++u)t[h+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ao;ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Mr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;Co=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";Po=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="number";Io=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(s-t),u=e*o;for(let l=u+o;u!==l;u+=4)wn.slerpFlat(r,0,a,u-o,a,u,h);return r}},Xr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;Hi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Mr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;Lo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="vector";Do=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,c){return u.push(l,c),this},this.removeHandler=function(l){let c=u.indexOf(l);return c!==-1&&u.splice(c,2),this},this.getHandler=function(l){for(let c=0,p=u.length;c<p;c+=2){let f=u[c],g=u[c+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Do,No=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";$s=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qr=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ec=new wt,Vd=new F,Wd=new F,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ya=new F,Za=new wn,Kn=new F,Zr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ya,Za,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ya,Za,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ya,Za,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new F,Xd=new re,qd=new re,ln=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lc=class extends Yr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends $s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Kr=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dc=class extends Yr{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ds=-90,Ns=1,Js=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new ln(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new ln(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new ln(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let h=new ln(Ds,Ns,e,t);h.layers=this.layers,this.add(h);let u=new ln(Ds,Ns,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(let u of t)this.remove(u);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,u,l]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(c,p,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ph="\\[\\]\\.:\\/",Em=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",wm="[^"+ph.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",mh),Am=/(WCOD+)?/.source.replace("WCOD",wm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Pm=new RegExp("^"+Tm+Am+Rm+Cm+"$"),Im=["material","materials","bones","map"],Nc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Nc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wv=new Float32Array(1),Yd=new wt,Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ni(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return Fc(e,this,n,t),n.sort(Zd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fc(e[s],this,n,t);return n.sort(Zd),n}};js=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},$a=new mi,jr=class extends mo{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Vt;r.setIndex(new Ln(n,1)),r.setAttribute("position",new Ln(s,3)),super(r,new as({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&$a.setFromObject(this.object),$a.isEmpty())return;let e=$a.min,t=$a.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Qr=class extends zn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function cf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nm(i){let e=new WeakMap;function t(o,h){let u=o.array,l=o.usage,c=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,l),o.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,h,u){let l=h.array,c=h.updateRanges;if(i.bindBuffer(u,o),c.length===0)i.bufferSubData(u,0,l);else{c.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<c.length;f++){let g=c[p],v=c[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,c[p]=v)}c.length=p+1;for(let f=0,g=c.length;f<g;f++){let v=c[f];i.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,h),u.version=o.version}}return{get:s,remove:r,update:a}}function m_(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,h,u,l=null,c=0,p=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(x){let M=!1,y=f(x);y===null?d(a,o):y&&y.isColor&&(d(y,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){let y=f(M);y&&y.isCubeTexture?(u===void 0&&(u=new ee(new je(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:gs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(hf),u.material.toneMapped=ut.getTransfer(y.colorSpace)!==yt,(l!==y||c!==y.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,l=y,c=y.version,p=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new ee(new hs(2,2),new Qn({name:"BackgroundMaterial",uniforms:gs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=ut.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||c!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,l=y,c=y.version,p=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function d(x,M){x.getRGB(bl,fh(i)),t.buffers.color.setClear(bl.r,bl.g,bl.b,M,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),o=M,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,d(a,o)},render:g,addToRenderList:v,dispose:m}}function g_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(C,L,U,I,k){let W=!1,z=c(C,I,U,L);r!==z&&(r=z,u(r.object)),W=f(C,I,U,k),W&&g(C,I,U,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(C,L,U,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function h(){return i.createVertexArray()}function u(C){return i.bindVertexArray(C)}function l(C){return i.deleteVertexArray(C)}function c(C,L,U,I){let k=I.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let z=C.isInstancedMesh===!0?C.id:0,se=W[z];se===void 0&&(se={},W[z]=se);let q=se[U.id];q===void 0&&(q={},se[U.id]=q);let J=q[k];return J===void 0&&(J=p(h()),q[k]=J),J}function p(C){let L=[],U=[],I=[];for(let k=0;k<t;k++)L[k]=0,U[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:I,object:C,attributes:{},index:null}}function f(C,L,U,I){let k=r.attributes,W=L.attributes,z=0,se=U.getAttributes();for(let q in se)if(se[q].location>=0){let ne=k[q],Ee=W[q];if(Ee===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Ee=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Ee=C.instanceColor)),ne===void 0||ne.attribute!==Ee||Ee&&ne.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function g(C,L,U,I){let k={},W=L.attributes,z=0,se=U.getAttributes();for(let q in se)if(se[q].location>=0){let ne=W[q];ne===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ne=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ne=C.instanceColor));let Ee={};Ee.attribute=ne,ne&&ne.data&&(Ee.data=ne.data),k[q]=Ee,z++}r.attributes=k,r.attributesNum=z,r.index=I}function v(){let C=r.newAttributes;for(let L=0,U=C.length;L<U;L++)C[L]=0}function d(C){m(C,0)}function m(C,L){let U=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;U[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),k[C]!==L&&(i.vertexAttribDivisor(C,L),k[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let U=0,I=L.length;U<I;U++)L[U]!==C[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function M(C,L,U,I,k,W,z){z===!0?i.vertexAttribIPointer(C,L,U,k,W):i.vertexAttribPointer(C,L,U,I,k,W)}function y(C,L,U,I){v();let k=I.attributes,W=U.getAttributes(),z=L.defaultAttributeValues;for(let se in W){let q=W[se];if(q.location>=0){let J=k[se];if(J===void 0&&(se==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),se==="instanceColor"&&C.instanceColor&&(J=C.instanceColor)),J!==void 0){let ne=J.normalized,Ee=J.itemSize,Ve=e.get(J);if(Ve===void 0)continue;let Z=Ve.buffer,ve=Ve.type,Re=Ve.bytesPerElement,Be=ve===i.INT||ve===i.UNSIGNED_INT||J.gpuType===Ho;if(J.isInterleavedBufferAttribute){let Me=J.data,ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Rt=J.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let We=0;We<q.locationSize;We++)m(q.location+We,Me.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let We=0;We<q.locationSize;We++)d(q.location+We);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let We=0;We<q.locationSize;We++)M(q.location+We,Ee/q.locationSize,ve,ne,ke*Re,(Rt+Ee/q.locationSize*We)*Re,Be)}else{if(J.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me,J.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Me=0;Me<q.locationSize;Me++)d(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Me=0;Me<q.locationSize;Me++)M(q.location+Me,Ee/q.locationSize,ve,ne,Ee*Re,Ee/q.locationSize*Me*Re,Be)}}else if(z!==void 0){let ne=z[se];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(q.location,ne);break;case 3:i.vertexAttrib3fv(q.location,ne);break;case 4:i.vertexAttrib4fv(q.location,ne);break;default:i.vertexAttrib1fv(q.location,ne)}}}}x()}function A(){D();for(let C in n){let L=n[C];for(let U in L){let I=L[U];for(let k in I){let W=I[k];for(let z in W)l(W[z].object),delete W[z];delete I[k]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let U in L){let I=L[U];for(let k in I){let W=I[k];for(let z in W)l(W[z].object),delete W[z];delete I[k]}}delete n[C.id]}function _(C){for(let L in n){let U=n[L];for(let I in U){let k=U[I];if(k[C.id]===void 0)continue;let W=k[C.id];for(let z in W)l(W[z].object),delete W[z];delete k[C.id]}}}function S(C){for(let L in n){let U=n[L],I=C.isInstancedMesh===!0?C.id:0,k=U[I];if(k!==void 0){for(let W in k){let z=k[W];for(let se in z)l(z[se].object),delete z[se];delete k[W]}delete U[I],Object.keys(U).length===0&&delete n[L]}}}function D(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function __(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,l){l!==0&&(i.drawArraysInstanced(n,h,u,l),t.update(u,n,l))}function o(h,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,l);let p=0;for(let f=0;f<l;f++)p+=u[f];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Xn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==vn&&_!==Vn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=h(u);l!==u&&(ze("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:b}}function y_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,o=new $e,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,p){let f=c.length!==0||p||n!==0||s;return s=p,n=c.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,p){t=l(c,p,0)},this.setState=function(c,p,f){let g=c.clippingPlanes,v=c.clipIntersection,d=c.clipShadows,m=i.get(c);if(!s||g===null||g.length===0||r&&!d)r?l(null):u();else{let x=r?0:n,M=x*4,y=m.clippingState||null;h.value=y,y=l(g,p,M,f);for(let A=0;A!==M;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(c,p,f,g){let v=c!==null?c.length:0,d=null;if(v!==0){if(d=h.value,g!==!0||d===null){let m=f+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(c[M]).applyMatrix4(x,o),a.normal.toArray(d,y),d[y+3]=a.constant}h.value=d,h.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function Gu(i,e,t){return new da(i,{minFilter:xi,generateMipmaps:e,type:Wn,colorSpace:Sr,depthBuffer:t})}function ua(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:mn,blending:ds,depthTest:!1,depthWrite:!1})}function w_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function T_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function A_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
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
	`)}function Vu(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Oo||f===Bo)if(e.has(p)){let g=e.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let v=new da(g.height);return v.fromEquirectangularTexture(i,p),e.set(p,v),p.addEventListener("dispose",u),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===Oo||f===Bo,v=f===fs||f===tr;if(g||v){let d=t.get(p),m=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new wl(i)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let x=p.image;return g&&x&&x.height>0||v&&x&&h(x)?(n===null&&(n=new wl(i)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",l),d.texture):null}}}return p}function o(p,f){return f===Oo?p.mapping=fs:f===Bo&&(p.mapping=tr),p}function h(p){let f=0,g=6;for(let v=0;v<g;v++)p[v]!==void 0&&f++;return f===g}function u(p){let f=p.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function l(p){let f=p.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function C_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("WebGLRenderer: "+n+" extension not supported."),s}}}function P_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){h(g.target)}function h(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function l(g){let v=g.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function c(g){let v=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let x=v!==null?v.array.length:d.array.length/3-1,M=d.count>=65535?Cr:Rr,y=new M(Math.ceil(x/3)*6,1),A=y.array;if(v!==null){let _=v.array;m=v.version;for(let S=0,D=0;S<x;S+=3){let R=_[S+0],C=_[S+1],L=_[S+2];A[D++]=R,A[D++]=C,A[D++]=C,A[D++]=L,A[D++]=L,A[D++]=R}}else{m=d.version;for(let _=0,S=0;_<x;_+=3){let D=_+0,R=_+1,C=_+2;A[S++]=D,A[S++]=R,A[S++]=R,A[S++]=C,A[S++]=C,A[S++]=D}}y.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,y)}function p(g){let v=r.get(g);if(v){let d=g.index;d!==null&&v.version<d.version&&c(g)}else c(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&h(v)}}return{get:u,update:l,getWireframeAttribute:p,dispose:f}}function I_(i,e,t){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function h(c,p){i.drawElements(n,p,r,c*a),t.update(p,n,1)}function u(c,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,c*a,f),t.update(p,n,f))}function l(c,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,c,0,f);let v=0;for(let d=0;d<f;d++)v+=p[d];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=u,this.renderMultiDraw=l}function L_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,h){let u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=l!==void 0?l.length:0,p=n.get(o);if(p===void 0||p.count!==c){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*A*4*c),_=new wr(b,y,A,c);_.type=Vn,_.needsUpdate=!0;let S=M*4;for(let R=0;R<c;R++){let C=d[R],L=m[R],U=x[R],I=y*A*4*R;for(let k=0;k<C.count;k++){let W=k*S;f===!0&&(s.fromBufferAttribute(C,k),b[I+W+0]=s.x,b[I+W+1]=s.y,b[I+W+2]=s.z,b[I+W+3]=0),g===!0&&(s.fromBufferAttribute(L,k),b[I+W+4]=s.x,b[I+W+5]=s.y,b[I+W+6]=s.z,b[I+W+7]=0),v===!0&&(s.fromBufferAttribute(U,k),b[I+W+8]=s.x,b[I+W+9]=s.y,b[I+W+10]=s.z,b[I+W+11]=U.itemSize===4?s.w:1)}}p={count:c,texture:_,size:new re(y,A)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];let g=o.morphTargetsRelative?1:1-f;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function N_(i,e,t,n,s){let r=new WeakMap;function a(u){let l=s.render.frame,c=u.geometry,p=e.get(u,c);if(r.get(p)!==l&&(e.update(p),r.set(p,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return p}function o(){r=new WeakMap}function h(u){let l=u.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}function U_(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,u=null,l=new Vt;l.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new pt([0,2,0,0,2,0],2));let c=new So({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ee(l,c),f=new Kr(-1,1,1,-1,0,1),g=null,v=null,d=!1,m,x=null,M=[],y=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),h!==null&&h.setSize(A,b);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(A,b)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,_=a.height;M.length>0&&o===null&&(o=new Tn(b,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),h=new Tn(b,_,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(D=>D.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new _i(b,_),r===!0&&(u.format=yi,u.type=ps)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let D=0;D<M.length;D++){let R=M[D];R.setSize&&R.setSize(b,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(A,b){if(d||A.toneMapping===ei&&M.length===0)return!1;if(x=b,b!==null){let _=b.width,S=b.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(A,b){A.toneMapping=m,d=!0;let _=a,S=o;for(let D=0;D<M.length;D++){let R=M[D];R.enabled!==!1&&(R.render(A,S,_,b),R.needsSwap!==!1&&(_=S,S=S===o?h:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,c.defines={},ut.getTransfer(g)===yt&&(c.defines.SRGB_TRANSFER="");let D=F_[v];D&&(c.defines[D]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(x),A.render(p,f),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),c.dispose()}}function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Xt(t,n)}}function G_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),Xt(t,n)}}function V_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),Xt(t,n)}}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Rl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function j_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(pf):r=ff,t.setTexture2D(e||r,s)}function Q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_f,s)}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(mf):r=xf,t.setTextureCube(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gf,s)}function nx(i){switch(i){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return H_;case 35674:return z_;case 35675:return G_;case 35676:return V_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return $_;case 36295:return K_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function ix(i,e){i.uniform1fv(this.addr,e)}function sx(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function rx(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function ax(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function ox(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lx(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cx(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hx(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function ux(i,e){i.uniform3iv(this.addr,e)}function fx(i,e){i.uniform4iv(this.addr,e)}function px(i,e){i.uniform1uiv(this.addr,e)}function mx(i,e){i.uniform2uiv(this.addr,e)}function gx(i,e){i.uniform3uiv(this.addr,e)}function _x(i,e){i.uniform4uiv(this.addr,e)}function xx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(pf):a=ff;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function yx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_f,r[a])}function vx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(mf):a=xf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Al(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gf,r[a])}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function bx(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){Ku(t,u===void 0?new vh(o,i,e):new Mh(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new Sh(o),Ku(t,c)),t=c}}}function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Tx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Ax(i){ut._getMatrix(ju,ut.workingColorSpace,i);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(e),o)}else return r}function Rx(i,e){let t=Ax(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Px(i,e){let t=Cx[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ix(){ut.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Dx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ha(i){return i!==""}function ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function bh(i){return i.replace(Fx,Ux)}function Ux(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}function nf(i){return i.replace(Ox,Bx)}function Bx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Hx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=Hx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Gx(t),c=Wx(t),p=Lx(t),f=Dx(r),g=s.createProgram(),v,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ha).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ha).join(`
`),d.length>0&&(d+=`
`)):(v=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),d=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?st.tonemapping_pars_fragment:"",t.toneMapping!==ei?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=bh(a),a=ef(a,t),a=tf(a,t),o=bh(o),o=ef(o,t),o=tf(o,t),a=nf(a),o=nf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+v+a,M=m+d+o,y=Ju(s,s.VERTEX_SHADER,x),A=Ju(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(A)||"",I=C.trim(),k=L.trim(),W=U.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,A);else{let q=Qu(s,y,"vertex"),J=Qu(s,A,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+q+`
`+J)}else I!==""?ze("WebGLProgram: Program Info Log:",I):(k===""||W==="")&&(se=!1);se&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:v},fragmentShader:{log:W,prefix:d}})}s.deleteShader(y),s.deleteShader(A),_=new sr(s,g),S=Nx(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Ex)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}function Yx(i){return i===Wi||i===oa||i===la}function Zx(i,e,t,n,s,r){let a=new zs,o=new Eh,h=new Set,u=[],l=new Map,c=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return h.add(_),_===0?"uv":`uv${_}`}function g(_,S,D,R,C,L){let U=R.fog,I=C.geometry,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||k,W),se=p[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ne=J!==void 0?J.length:0,Ee=0;I.morphAttributes.position!==void 0&&(Ee=1),I.morphAttributes.normal!==void 0&&(Ee=2),I.morphAttributes.color!==void 0&&(Ee=3);let Ve,Z,ve,Re;if(se){let Se=ni[se];Ve=Se.vertexShader,Z=Se.fragmentShader}else{Ve=_.vertexShader,Z=_.fragmentShader;let Se=o.getVertexShaderStage(_),Mt=o.getFragmentShaderStage(_);o.update(_,Se,Mt),ve=Se.id,Re=Mt.id}let Be=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=C.isInstancedMesh===!0,Rt=C.isBatchedMesh===!0,We=!!_.map,rt=!!_.matcap,ot=!!z,te=ot&&z.isPMREMTexture===!0,ue=!!_.aoMap,ce=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,et=!!_.displacementMap,Ne=!!_.emissiveMap,lt=!!_.metalnessMap,ct=!!_.roughnessMap,gt=_.anisotropy>0,B=_.clearcoat>0,kt=_.diffuseRoughness>0,at=_.dispersion>0,bt=_.retroreflectivity>0,ge=_.iridescence>0,Nt=_.sheen>0,He=_.transmission>0,Ze=gt&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,G=B&&!!_.clearcoatRoughnessMap,ae=kt&&!!_.diffuseRoughnessMap,Q=ge&&!!_.iridescenceMap,he=ge&&!!_.iridescenceThicknessMap,_e=Nt&&!!_.sheenColorMap,$=Nt&&!!_.sheenRoughnessMap,K=!!_.specularMap,fe=!!_.specularColorMap,N=!!_.specularIntensityMap,j=He&&!!_.transmissionMap,Y=He&&!!_.thicknessMap,pe=!!_.gradientMap,le=!!_.alphaMap,de=_.alphaTest>0,Fe=!!_.alphaHash,it=!!_.extensions,oe=ei;_.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(oe=i.toneMapping);let Oe=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,tt={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:Z,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Rt,batchingColor:Rt&&C._colorsTexture!==null,instancing:ke,instancingColor:ke&&C.instanceColor!==null,instancingMorph:ke&&C.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:rt,envMap:ot,envMapMode:ot&&z.mapping,envMapPMREM:te,envMapMaxLod:te?Oe.length-1:null,envMapSize:te?Oe[0].width:null,aoMap:ue,lightMap:ce,bumpMap:Ae,normalMap:ye,displacementMap:et,emissiveMap:Ne,normalMapObjectSpace:ye&&_.normalMapType===yu,normalMapTangentSpace:ye&&_.normalMapType===Sl,packedNormalMap:ye&&_.normalMapType===Sl&&Yx(_.normalMap.format),metalnessMap:lt,roughnessMap:ct,anisotropy:gt,anisotropyMap:Ze,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:kt,diffuseRoughnessMap:ae,dispersion:at,retroreflection:bt,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:Nt,sheenColorMap:_e,sheenRoughnessMap:$,specularMap:K,specularColorMap:fe,specularIntensityMap:N,transmission:He,transmissionMap:j,thicknessMap:Y,gradientMap:pe,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:Fe,combine:_.combine,mapUv:We&&f(_.map.channel),aoMapUv:ue&&f(_.aoMap.channel),lightMapUv:ce&&f(_.lightMap.channel),bumpMapUv:Ae&&f(_.bumpMap.channel),normalMapUv:ye&&f(_.normalMap.channel),displacementMapUv:et&&f(_.displacementMap.channel),emissiveMapUv:Ne&&f(_.emissiveMap.channel),metalnessMapUv:lt&&f(_.metalnessMap.channel),roughnessMapUv:ct&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:le&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ye||gt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(We||le),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(d(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function d(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let S=p[_.type],D;if(S){let R=ni[S];D=Bu.clone(R.uniforms)}else D=_.uniforms;return D}function M(_,S){let D=l.get(S);return D!==void 0?++D.usedTimes:(D=new Xx(i,S,_,s),u.push(D),l.set(S,D)),D}function y(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),l.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:u,dispose:b}}function $x(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function af(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,g,v,d,m){let x=i[e];return x===void 0?(x={id:p.id,object:p,geometry:f,material:g,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:d,group:m},i[e]=x):(x.id=p.id,x.object=p,x.geometry=f,x.material=g,x.materialVariant=a(p),x.groupOrder=v,x.renderOrder=p.renderOrder,x.z=d,x.group=m),e++,x}function h(p,f,g,v,d,m,x){x.reversedDepth===!0&&(d=-d);let M=o(p,f,g,v,d,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function u(p,f,g,v,d,m){let x=o(p,f,g,v,d,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function l(p,f){t.length>1&&t.sort(p||Kx),n.length>1&&n.sort(f||rf),s.length>1&&s.sort(f||rf)}function c(){for(let p=e,f=i.length;p<f;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:c,sort:l}}function Jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new af,i.set(n,[a])):s>=r.length?(a=new af,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Je};break;case"SpotLight":t={position:new F,direction:new F,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function ty(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ny(i){let e=new jx,t=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new F);let s=new F,r=new wt,a=new wt;function o(u){let l=0,c=0,p=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,v=0,d=0,m=0,x=0,M=0,y=0,A=0,b=0,_=0,S=0,D=0,R=0;u.sort(ty);for(let L=0,U=u.length;L<U;L++){let I=u[L],k=I.color,W=I.intensity,z=I.distance,se=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?se=I.shadow.map.texture:se=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)l+=k.r*W,c+=k.g*W,p+=k.b*W;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],W);R++}else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=se;let Ee=J.getViewportCount();for(let Ve=0;Ve<Ee;Ve++)n.sunShadowMatrix[v+Ve]=J.getMatrix(Ve),n.sunShadowCascade[v+Ve]=J._cascadeData[Ve];v+=Ee,g++}n.sun[f]=q,f++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.directionalShadow[d]=ne,n.directionalShadowMap[d]=se,n.directionalShadowMatrix[d]=I.shadow.matrix,A++}n.directional[d]=q,d++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(k).multiplyScalar(W),q.distance=z,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[x]=q;let J=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,J.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[x]=J.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,n.spotShadow[x]=ne,n.spotShadowMap[x]=se,_++}x++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(k).multiplyScalar(W),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=q,M++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let J=I.shadow,ne=t.get(I);ne.shadowIntensity=J.intensity,ne.shadowBias=J.bias,ne.shadowNormalBias=J.normalBias,ne.shadowRadius=J.radius,ne.shadowMapSize=J.mapSize,ne.shadowCameraNear=J.camera.near,ne.shadowCameraFar=J.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=se,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=q,m++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(W),q.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[y]=q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=p;let C=n.hash;(C.sunLength!==f||C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=d,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=R,C.sunLength=f,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=R,n.version=ey++)}function h(u,l){let c=0,p=0,f=0,g=0,v=0,d=0,m=l.matrixWorldInverse;for(let x=0,M=u.length;x<M;x++){let y=u[x];if(y.isSunLight){let A=n.sun[c];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),c++}else if(y.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(y.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),d++}}}return{setup:o,setupView:h,state:n}}function of(i){let e=new ny(i),t=[],n=[],s=[];function r(c){l.camera=c,t.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):t.push(c)}function o(c){n.push(c)}function h(){e.setup(t),s.sort((c,p)=>c.priority-p.priority||c.id-p.id)}function u(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o}}function iy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new of(i),e.set(s,[o])):r>=a.length?(o=new of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ly(i,e,t){let n=new Ui,s=new re,r=new re,a=new Pt,o=new bo,h=new Eo,u={},l=t.maxTextureSize,c={[Vi]:mn,[mn]:Vi,[cn]:cn},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(b,_,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Uo&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ds),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=b.length;I<k;I++){let W=b[I],z=W.shadow;if(z===void 0){ze("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();s.multiply(se),r.copy(z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/se.y),s.y=r.y*se.y,z.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qs){if(W.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(s.x,s.y,{format:Wi,type:Wn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new _i(s.x,s.y,Vn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt}else W.isPointLight?(z.map=new da(s.x),z.map.depthTexture=new Ir(s.x,Gn)):(z.map=new Tn(s.x,s.y),z.map.depthTexture=new _i(s.x,s.y,Gn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=fi,this.type===ea?(z.map.depthTexture.compareFunction=q?rh:sh,z.map.depthTexture.minFilter=fn,z.map.depthTexture.magFilter=fn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,S);let ne=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Ee=0;Ee<J;Ee++){let Ve=z.getCamera(Ee);if(W.isPointLight){let Z=z.camera,ve=z.matrix,Re=W.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),ca.setFromMatrixPosition(W.matrixWorld),Z.position.copy(ca),yh.copy(Z.position),yh.add(ay[Ee]),Z.up.copy(oy[Ee]),Z.lookAt(yh),Z.updateMatrixWorld(),ve.makeTranslation(-ca.x,-ca.y,-ca.z),lf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(lf,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Ee);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),L.viewport(a)}n=z.getFrustum(Ee),y(_,S,Ve,W,ne,this.type)}z.isPointLightShadow!==!0&&this.type===Qs&&x(z,S),z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(D,R,C)};function x(b,_){let S=e.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Tn(s.x,s.y,{format:Wi,type:Wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,p,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,v,null)}function M(b,_,S,D){let R=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=S.isPointLight===!0?h:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,U=_.uuid,I=u[L];I===void 0&&(I={},u[L]=I);let k=I[U];k===void 0&&(k=R.clone(),I[U]=k,_.addEventListener("dispose",A)),R=k}if(R.visible=_.visible,R.wireframe=_.wireframe,D===Qs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:c[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=S}return R}function y(b,_,S,D,R,C){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Qs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let I=e.update(b),k=b.material;if(Array.isArray(k)){let W=I.groups;for(let z=0,se=W.length;z<se;z++){let q=W[z],J=k[q.materialIndex];if(J&&J.visible){let ne=M(b,J,D,C);b.onBeforeShadow(i,b,_,S,I,ne,q),i.renderBufferDirect(S,null,I,ne,b,q),b.onAfterShadow(i,b,_,S,I,ne,q)}}}else if(k.visible){let W=M(b,k,D,C);b.onBeforeShadow(i,b,_,S,I,W,null),i.renderBufferDirect(S,null,I,W,b,null),b.onAfterShadow(i,b,_,S,I,W,null)}}let U=b.children;for(let I=0,k=U.length;I<k;I++)y(U[I],_,S,D,R,C)}function A(b){b.target.removeEventListener("dispose",A);for(let S in u){let D=u[S],R=b.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function cy(i,e){function t(){let N=!1,j=new Pt,Y=null,pe=new Pt(0,0,0,0);return{setMask:function(le){Y!==le&&!N&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){N=le},setClear:function(le,de,Fe,it,oe){oe===!0&&(le*=it,de*=it,Fe*=it),j.set(le,de,Fe,it),pe.equals(j)===!1&&(i.clearColor(le,de,Fe,it),pe.copy(j))},reset:function(){N=!1,Y=null,pe.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,Y=null,pe=null,le=null;return{setReversed:function(de){if(j!==de){let Fe=e.get("EXT_clip_control");de?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),j=de;let it=le;le=null,this.setClear(it)}},getReversed:function(){return j},setTest:function(de){de?Me(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(de){Y!==de&&!N&&(i.depthMask(de),Y=de)},setFunc:function(de){if(j&&(de=Pu[de]),pe!==de){switch(de){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=de}},setLocked:function(de){N=de},setClear:function(de){le!==de&&(le=de,j&&(de=1-de),i.clearDepth(de))},reset:function(){N=!1,Y=null,pe=null,le=null,j=!1}}}function s(){let N=!1,j=null,Y=null,pe=null,le=null,de=null,Fe=null,it=null,oe=null;return{setTest:function(Oe){N||(Oe?Me(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!N&&(i.stencilMask(Oe),j=Oe)},setFunc:function(Oe,tt,Se){(Y!==Oe||pe!==tt||le!==Se)&&(i.stencilFunc(Oe,tt,Se),Y=Oe,pe=tt,le=Se)},setOp:function(Oe,tt,Se){(de!==Oe||Fe!==tt||it!==Se)&&(i.stencilOp(Oe,tt,Se),de=Oe,Fe=tt,it=Se)},setLocked:function(Oe){N=Oe},setClear:function(Oe){oe!==Oe&&(i.clearStencil(Oe),oe=Oe)},reset:function(){N=!1,j=null,Y=null,pe=null,le=null,de=null,Fe=null,it=null,oe=null}}}let r=new t,a=new n,o=new s,h={},u=new WeakMap,l={},c={},p={},f=new WeakMap,g=[],v=null,d=!1,m=null,x=null,M=null,y=null,A=null,b=null,_=null,S=new Je(0,0,0),D=0,R=!1,C=null,L=null,U=null,I=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,se=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=se>=2);let J=null,ne={},Ee=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Z=new Pt().fromArray(Ee),ve=new Pt().fromArray(Ve);function Re(N,j,Y,pe){let le=new Uint8Array(4),de=i.createTexture();i.bindTexture(N,de),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Y;Fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(j+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return de}let Be={};Be[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Us),Ae(!1),ye(Oc),Me(i.CULL_FACE),ue(ds);function Me(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function ke(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function Rt(N,j){return p[N]!==j?(i.bindFramebuffer(N,j),p[N]=j,N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=j),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=j),!0):!1}function We(N,j){let Y=g,pe=!1;if(N){Y=f.get(j),Y===void 0&&(Y=[],f.set(j,Y));let le=N.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Fe=le.length;de<Fe;de++)Y[de]=i.COLOR_ATTACHMENT0+de;Y.length=le.length,pe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,pe=!0);pe&&i.drawBuffers(Y)}function rt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ot={[us]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};ot[eu]=i.MIN,ot[tu]=i.MAX;let te={[nu]:i.ZERO,[iu]:i.ONE,[su]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[hu]:i.SRC_ALPHA_SATURATE,[lu]:i.DST_COLOR,[au]:i.DST_ALPHA,[ru]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[pu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(N,j,Y,pe,le,de,Fe,it,oe,Oe){if(N===ds){d===!0&&(ke(i.BLEND),d=!1);return}if(d===!1&&(Me(i.BLEND),d=!0),N!==Jd){if(N!==m||Oe!==R){if((x!==us||A!==us)&&(i.blendEquation(i.FUNC_ADD),x=us,A=us),Oe)switch(N){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",N);break}else switch(N){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",N);break}M=null,y=null,b=null,_=null,S.set(0,0,0),D=0,m=N,R=Oe}return}le=le||j,de=de||Y,Fe=Fe||pe,(j!==x||le!==A)&&(i.blendEquationSeparate(ot[j],ot[le]),x=j,A=le),(Y!==M||pe!==y||de!==b||Fe!==_)&&(i.blendFuncSeparate(te[Y],te[pe],te[de],te[Fe]),M=Y,y=pe,b=de,_=Fe),(it.equals(S)===!1||oe!==D)&&(i.blendColor(it.r,it.g,it.b,oe),S.copy(it),D=oe),m=N,R=!1}function ce(N,j){N.side===cn?ke(i.CULL_FACE):Me(i.CULL_FACE);let Y=N.side===mn;j&&(Y=!Y),Ae(Y),N.blending===er&&N.transparent===!1?ue(ds):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let pe=N.stencilWrite;o.setTest(pe),pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){C!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),C=N)}function ye(N){N!==$d?(Me(i.CULL_FACE),N!==L&&(N===Oc?i.cullFace(i.BACK):N===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),L=N}function et(N){N!==U&&(z&&i.lineWidth(N),U=N)}function Ne(N,j,Y){N?(Me(i.POLYGON_OFFSET_FILL),(I!==j||k!==Y)&&(I=j,k=Y,a.getReversed()&&(j=-j,Y=-Y),i.polygonOffset(j,Y))):ke(i.POLYGON_OFFSET_FILL)}function lt(N){N?Me(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function ct(N){N===void 0&&(N=i.TEXTURE0+W-1),J!==N&&(i.activeTexture(N),J=N)}function gt(N,j,Y){Y===void 0&&(J===null?Y=i.TEXTURE0+W-1:Y=J);let pe=ne[Y];pe===void 0&&(pe={type:void 0,texture:void 0},ne[Y]=pe),(pe.type!==N||pe.texture!==j)&&(J!==Y&&(i.activeTexture(Y),J=Y),i.bindTexture(N,j||Be[N]),pe.type=N,pe.texture=j)}function B(){let N=ne[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function bt(){try{i.texSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function Ze(){try{i.texStorage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ae(N){return c[N]!==void 0?c[N]:i.getParameter(N)}function Q(N,j){c[N]!==j&&(i.pixelStorei(N,j),c[N]=j)}function he(N){Z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function _e(N){ve.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function $(N,j){let Y=u.get(j);Y===void 0&&(Y=new WeakMap,u.set(j,Y));let pe=Y.get(N);pe===void 0&&(pe=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,pe,pe),Y.set(N,pe))}function K(N,j,Y){let le=u.get(j).get(N);h[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),h[le]=Y)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},c={},J=null,ne={},p={},h={},f=new WeakMap,g=[],v=null,d=!1,m=null,x=null,M=null,y=null,A=null,b=null,_=null,S=new Je(0,0,0),D=0,R=!1,C=null,L=null,U=null,I=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:ke,bindFramebuffer:Rt,drawBuffers:We,useProgram:rt,setBlending:ue,setMaterial:ce,setFlipSided:Ae,setCullFace:ye,setLineWidth:et,setPolygonOffset:Ne,setScissorTest:lt,activeTexture:ct,bindTexture:gt,unbindTexture:B,compressedTexImage2D:kt,compressedTexImage3D:at,texImage2D:E,texImage3D:G,pixelStorei:Q,getParameter:ae,updateUBOMapping:$,uniformBlockBinding:K,texStorage2D:Ze,texStorage3D:P,texSubImage2D:bt,texSubImage3D:ge,compressedTexSubImage2D:Nt,compressedTexSubImage3D:He,scissor:he,viewport:_e,reset:fe}}function hy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new re,l=new WeakMap,c=new Set,p,f=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return d?new OffscreenCanvas(P,E):Er("canvas")}function x(P,E,G){let ae=1,Q=Ze(P);if((Q.width>G||Q.height>G)&&(ae=G/Math.max(Q.width,Q.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let he=Math.floor(ae*Q.width),_e=Math.floor(ae*Q.height);p===void 0&&(p=m(he,_e));let $=E?m(he,_e):p;return $.width=he,$.height=_e,$.getContext("2d").drawImage(P,0,0,he,_e),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+_e+")."),$}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,E,G,ae,Q,he=!1){if(P!==null){if(i[P]!==void 0)return i[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;ae&&(_e=e.get("EXT_texture_norm16"),_e||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&_e&&($=_e.R16_EXT),G===i.SHORT&&_e&&($=_e.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),E===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&_e&&($=_e.RG16_EXT),G===i.SHORT&&_e&&($=_e.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&_e&&($=_e.RGB16_EXT),G===i.SHORT&&_e&&($=_e.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),E===i.RGBA){let K=he?br:ut.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=K===yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&_e&&($=_e.RGBA16_EXT),G===i.SHORT&&_e&&($=_e.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(P,E){let G;return P?E===null||E===Gn||E===ps?G=i.DEPTH24_STENCIL8:E===Vn?G=i.DEPTH32F_STENCIL8:E===nr&&(G=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gn||E===ps?G=i.DEPTH_COMPONENT24:E===Vn?G=i.DEPTH_COMPONENT32F:E===nr&&(G=i.DEPTH_COMPONENT16),G}function S(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Jt&&P.minFilter!==fn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function D(P){let E=new WeakRef(P);n.get(P).__ref=E,g.add(E),v.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function C(P){U(P.target)}function L(P){I(P.target)}function U(P){P.removeEventListener("dispose",C),R(P),W(P),P.isVideoTexture&&l.delete(P),P.isHTMLTexture&&c.delete(P)}function I(P){P.removeEventListener("dispose",L),R(P),se(P)}function k(){for(let P of g){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):U(E))}g.clear(),c.clear()}function W(P){let E=n.get(P);if(E.__webglInit===void 0)return;let G=P.source,ae=f.get(G);if(ae){let Q=ae[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(P),Object.keys(ae).length===0&&f.delete(G)}n.remove(P)}function z(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let G=P.source,ae=f.get(G);delete ae[E.__cacheKey],a.memory.textures--}function se(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&U(G),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let he=0;he<E.__webglFramebuffer[Q].length;he++)i.deleteFramebuffer(E.__webglFramebuffer[Q][he]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=P.textures;for(let Q=0,he=ae.length;Q<he;Q++){let _e=n.get(ae[Q]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(ae[Q])}n.remove(P)}let q=0;function J(){q=0}function ne(){return q}function Ee(P){q=P}function Ve(){let P=q;return P>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function Z(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ve(P,E){let G=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let ae=P.image;if(ae===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(G,P,E);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Re(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ce(G,P,E);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Be(P,E){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ce(G,P,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function Me(P,E){let G=n.get(P);if(P.version>0&&G.__version!==P.version){Ae(G,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let ke={[Di]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},Rt={[Jt]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},We={[Mu]:i.NEVER,[ah]:i.ALWAYS,[Su]:i.LESS,[sh]:i.LEQUAL,[bu]:i.EQUAL,[rh]:i.GEQUAL,[Eu]:i.GREATER,[wu]:i.NOTEQUAL};function rt(P,E){if(E.type===Vn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===fn||E.magFilter===ko||E.magFilter===na||E.magFilter===xi||E.minFilter===fn||E.minFilter===ko||E.minFilter===na||E.minFilter===xi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ke[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ke[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ke[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Rt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Rt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,We[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jt||E.minFilter!==na&&E.minFilter!==xi||E.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ot(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),D(E));let ae=E.source,Q=f.get(ae);Q===void 0&&(Q={},f.set(ae,Q));let he=Z(E);if(he!==P.__cacheKey){Q[he]===void 0&&(Q[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[he].usedTimes++;let _e=Q[P.__cacheKey];_e!==void 0&&(Q[P.__cacheKey].usedTimes--,_e.usedTimes===0&&z(E)),P.__cacheKey=he,P.__webglTexture=Q[he].texture}return G}function te(P,E,G){return Math.floor(Math.floor(P/G)/E)}function ue(P,E,G,ae){let he=P.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,ae,E.data);else{he.sort((N,j)=>N.start-j.start);let _e=0;for(let N=1;N<he.length;N++){let j=he[_e],Y=he[N],pe=j.start+j.count,le=te(Y.start,E.width,4),de=te(j.start,E.width,4);Y.start<=pe+1&&le===de&&te(Y.start+Y.count-1,E.width,4)===le?j.count=Math.max(j.count,Y.start+Y.count-j.start):(++_e,he[_e]=Y)}he.length=_e+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,j=he.length;N<j;N++){let Y=he[N],pe=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),de=pe%E.width,Fe=Math.floor(pe/E.width),it=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,de,Fe,it,oe,G,ae,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ce(P,E,G){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let Q=ot(P,E),he=E.source;t.bindTexture(ae,P.__webglTexture,i.TEXTURE0+G);let _e=n.get(he);if(he.version!==_e.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),Oe=E.colorSpace===vi?null:ut.getPrimaries(E.colorSpace),tt=E.colorSpace===vi||oe===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=x(E.image,!1,s.maxTextureSize);K=He(E,K);let fe=r.convert(E.format,E.colorSpace),N=r.convert(E.type),j=b(E.internalFormat,fe,N,E.normalized,E.colorSpace,E.isVideoTexture);rt(ae,E);let Y,pe=E.mipmaps,le=E.isVideoTexture!==!0,de=_e.__version===void 0||Q===!0,Fe=he.dataReady,it=S(E,K);if(E.isDepthTexture)j=_(E.format===yi,E.type),de&&(le?t.texStorage2D(i.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,fe,N,null));else if(E.isDataTexture)if(pe.length>0){le&&de&&t.texStorage2D(i.TEXTURE_2D,it,j,pe[0].width,pe[0].height);for(let oe=0,Oe=pe.length;oe<Oe;oe++)Y=pe[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,fe,N,Y.data):t.texImage2D(i.TEXTURE_2D,oe,j,Y.width,Y.height,0,fe,N,Y.data);E.generateMipmaps=!1}else le?(de&&t.texStorage2D(i.TEXTURE_2D,it,j,K.width,K.height),Fe&&ue(E,K,fe,N)):t.texImage2D(i.TEXTURE_2D,0,j,K.width,K.height,0,fe,N,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,j,pe[0].width,pe[0].height,K.depth);for(let oe=0,Oe=pe.length;oe<Oe;oe++)if(Y=pe[oe],E.format!==Xn)if(fe!==null)if(le){if(Fe)if(E.layerUpdates.size>0){let tt=gh(Y.width,Y.height,E.format,E.type);for(let Se of E.layerUpdates){let Mt=Y.data.subarray(Se*tt/Y.data.BYTES_PER_ELEMENT,(Se+1)*tt/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Se,Y.width,Y.height,1,fe,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,K.depth,fe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,j,Y.width,Y.height,K.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,K.depth,fe,N,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,j,Y.width,Y.height,K.depth,0,fe,N,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&de&&t.texStorage2D(i.TEXTURE_2D,it,j,pe[0].width,pe[0].height);for(let oe=0,Oe=pe.length;oe<Oe;oe++)Y=pe[oe],E.format!==Xn?fe!==null?le?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,fe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,j,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,fe,N,Y.data):t.texImage2D(i.TEXTURE_2D,oe,j,Y.width,Y.height,0,fe,N,Y.data)}else if(E.isDataArrayTexture)if(le){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,j,K.width,K.height,K.depth),Fe)if(E.layerUpdates.size>0){let oe=gh(K.width,K.height,E.format,E.type);for(let Oe of E.layerUpdates){let tt=K.data.subarray(Oe*oe/K.data.BYTES_PER_ELEMENT,(Oe+1)*oe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,K.width,K.height,1,fe,N,tt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,N,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,fe,N,K.data);else if(E.isData3DTexture)le?(de&&t.texStorage3D(i.TEXTURE_3D,it,j,K.width,K.height,K.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,N,K.data)):t.texImage3D(i.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,fe,N,K.data);else if(E.isFramebufferTexture){if(de)if(le)t.texStorage2D(i.TEXTURE_2D,it,j,K.width,K.height);else{let oe=K.width,Oe=K.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,j,oe,Oe,0,fe,N,null),oe>>=1,Oe>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),K.parentNode!==oe){oe.appendChild(K),c.add(E),oe.onpaint=Oe=>{let tt=Oe.changedElements;for(let Se of c)tt.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let tt=i.RGBA,Se=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Se,Mt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(le&&de){let oe=Ze(pe[0]);t.texStorage2D(i.TEXTURE_2D,it,j,oe.width,oe.height)}for(let oe=0,Oe=pe.length;oe<Oe;oe++)Y=pe[oe],le?Fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,fe,N,Y):t.texImage2D(i.TEXTURE_2D,oe,j,fe,N,Y);E.generateMipmaps=!1}else if(le){if(de){let oe=Ze(K);t.texStorage2D(i.TEXTURE_2D,it,j,oe.width,oe.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,N,K)}else t.texImage2D(i.TEXTURE_2D,0,j,fe,N,K);M(E)&&E.mipmapsAutoUpdate===!0&&y(ae),_e.__version=he.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ae(P,E,G){if(E.image.length!==6)return;let ae=ot(P,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let he=n.get(Q);if(Q.version!==he.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);let _e=ut.getPrimaries(ut.workingColorSpace),$=E.colorSpace===vi?null:ut.getPrimaries(E.colorSpace),K=E.colorSpace===vi||_e===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,j=[];for(let Se=0;Se<6;Se++)!fe&&!N?j[Se]=x(E.image[Se],!0,s.maxCubemapSize):j[Se]=N?E.image[Se].image:E.image[Se],j[Se]=He(E,j[Se]);let Y=j[0],pe=r.convert(E.format,E.colorSpace),le=r.convert(E.type),de=b(E.internalFormat,pe,le,E.normalized,E.colorSpace),Fe=E.isVideoTexture!==!0,it=he.__version===void 0||ae===!0,oe=Q.dataReady,Oe=S(E,Y);rt(i.TEXTURE_CUBE_MAP,E);let tt;if(E.isDepthTexture){if(de=_(E.format===yi,E.type),it)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,Y.width,Y.height,0,pe,le,null)}else if(fe){Fe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,Y.width,Y.height);for(let Se=0;Se<6;Se++){tt=j[Se].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){let Zt=tt[Mt];E.format!==Xn?pe!==null?Fe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt,0,0,Zt.width,Zt.height,pe,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt,de,Zt.width,Zt.height,0,Zt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt,0,0,Zt.width,Zt.height,pe,le,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt,de,Zt.width,Zt.height,0,pe,le,Zt.data)}}}else{if(tt=E.mipmaps,Fe&&it){tt.length>0&&Oe++;let Se=Ze(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,de,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,j[Se].width,j[Se].height,pe,le,j[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,j[Se].width,j[Se].height,0,pe,le,j[Se].data);for(let Mt=0;Mt<tt.length;Mt++){let wi=tt[Mt].image[Se].image;Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt+1,0,0,wi.width,wi.height,pe,le,wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt+1,de,wi.width,wi.height,0,pe,le,wi.data)}}else{Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,pe,le,j[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,pe,le,j[Se]);for(let Mt=0;Mt<tt.length;Mt++){let Zt=tt[Mt];Fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt+1,0,0,pe,le,Zt.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Mt+1,de,pe,le,Zt.image[Se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ye(P,E,G,ae,Q,he){let _e=r.convert(G.format,G.colorSpace),$=r.convert(G.type),K=b(G.internalFormat,_e,$,G.normalized,G.colorSpace),fe=n.get(E),N=n.get(G);if(N.__renderTarget=E,!fe.__hasExternalTextures){let j=Math.max(1,E.width>>he),Y=Math.max(1,E.height>>he);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,K,j,Y,E.depth,0,_e,$,null):t.texImage2D(Q,he,K,j,Y,0,_e,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Q,N.__webglTexture,0,bt(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,Q,N.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let ae=E.depthTexture,Q=ae&&ae.isDepthTexture?ae.type:null,he=_(E.stencilBuffer,Q),_e=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(E),he,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(E),he,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let ae=E.textures;for(let Q=0;Q<ae.length;Q++){let he=ae[Q],_e=r.convert(he.format,he.colorSpace),$=r.convert(he.type),K=b(he.internalFormat,_e,$,he.normalized,he.colorSpace);ge(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(E),K,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(P,E,G){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let he=ae?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||he.width!==E.width||he.height!==E.height)&&(he.width=E.width,he.height=E.height,E.depthTexture.needsUpdate=!0),ae?Me(E.depthTexture,0):ve(E.depthTexture,0);let _e=Q.__webglTexture,$=bt(E),K=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,fe=E.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fi)ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,_e,0);else if(E.depthTexture.format===yi)ge(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){let E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",Q)};ae.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=ae}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let ae=0;ae<6;ae++)Ne(E.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],P,0):Ne(E.__webglFramebuffer,P,0);else if(G){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),et(E.__webglDepthbuffer[ae],P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),et(E.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,E,G){let ae=n.get(P);E!==void 0&&ye(ae.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&lt(P)}function gt(P){let E=P.texture,G=n.get(P),ae=n.get(E);P.addEventListener("dispose",L),D(P);let Q=P.textures,he=P.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[$][K]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(_e)for(let $=0,K=Q.length;$<K;$++){let fe=n.get(Q[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ge(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let K=Q[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let fe=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=b(K.internalFormat,fe,N,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),Y=bt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,j,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),rt(i.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ye(G.__webglFramebuffer[$][K],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else ye(G.__webglFramebuffer[$],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let $=0,K=Q.length;$<K;$++){let fe=Q[$],N=n.get(fe),j=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,N.__webglTexture),rt(j,fe),ye(G.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+$,j,0),M(fe)&&y(j)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ae.__webglTexture),rt($,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)ye(G.__webglFramebuffer[K],P,E,i.COLOR_ATTACHMENT0,$,K);else ye(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,$,0);M(E)?y($):E.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&lt(P)}function B(P){let E=P.textures;for(let G=0,ae=E.length;G<ae;G++){let Q=E[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let he=A(P),_e=n.get(Q).__webglTexture;t.bindTexture(he,_e),y(he),t.unbindTexture()}}}let kt=[];function at(P){if(P.samples>0){if(ge(P)===!1){let E=P.textures,G=P.width,ae=P.height,Q=i.COLOR_BUFFER_BIT,he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),$=E.length>1;if($)for(let fe=0;fe<E.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let fe=0;fe<E.length;fe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,ae,0,0,G,ae,Q,i.NEAREST),h===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+fe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&kt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<E.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[fe]);let N=n.get(E[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&h){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function bt(P){return Math.min(s.maxSamples,P.samples)}function ge(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Nt(P){let E=a.render.frame;l.get(P)!==E&&(l.set(P,E),P.update())}function He(P,E){let G=P.colorSpace,ae=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Sr&&G!==vi&&(ut.getTransfer(G)===yt?(ae!==Xn||Q!==vn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",G)),E}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=Ve,this.resetTextureUnits=J,this.getTextureUnits=ne,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ge,this.dispose=k}function dy(i,e){function t(n,s=vi){let r,a=ut.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===jc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Xn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Yo||n===Zo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===Jo||n===jo||n===Qo||n===el||n===oa||n===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===Jo)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===dl||n===ul||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gl||n===_l||n===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===vl||n===la||n===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function my(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,fh(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),c(d,m)):m.isMeshPhongMaterial?(r(d,m),l(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?h(d,m,x,M):m.isSpriteMaterial?u(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===mn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===mn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=e.get(m),M=x.envMap,y=x.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(yf),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function h(d,m,x,M){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=M*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function c(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,e,t,n){let s={},r={};function a(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,M){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",d));let A=M.program;n.updateUBOMapping(x,A);let b=e.render.frame;r[x.id]!==b&&(u(x),r[x.id]=b)}function h(x){let M=i.createBuffer(),y=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function u(x){let M=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)l(S[D],b,D,A);else l(S,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(x,M,y,A){if(p(x,M,y,A)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){let R=_[D],C=v(R,!0);c(R,x.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function c(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function p(x,M,y,A){let b=x.value,_=M+"_"+y;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let S=A[_],D=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(D=!0);return D}return f(b,A,_)}function f(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let A=M[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let M=x.uniforms,y=0,A=16;for(let _=0,S=M.length;_<S;_++){let D=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,C=D.length;R<C;R++){let L=D[R],U=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(M[_])||Array.isArray(L.value),k=y;for(let z=0,se=U.length;z<se;z++){let q=U[z],J=v(q,I),ne=y%A,Ee=ne%J.boundary,Ve=ne+Ee;y+=Ee,Ve!==0&&A-Ve<J.storage&&(y+=A-Ve),z===0&&(k=y),y+=J.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let b=y%A;return b>0&&(y+=A-b),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(x){let M=x.target;M.removeEventListener("dispose",d),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}function xy(){return ti===null&&(ti=new ho(_y,16,16,Wi,Wn),ti.name="DFG_LUT",ti.minFilter=fn,ti.magFilter=fn,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Fm,Um,Om,Bm,km,Hm,zm,Gm,Vm,Wm,Xm,qm,Ym,Zm,$m,Km,Jm,jm,Qm,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,h0,d0,u0,f0,p0,m0,g0,_0,x0,y0,v0,M0,S0,b0,E0,w0,T0,A0,R0,C0,P0,I0,L0,D0,N0,F0,U0,O0,B0,k0,H0,z0,G0,V0,W0,X0,q0,Y0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,ag,og,lg,cg,hg,dg,ug,fg,pg,mg,gg,_g,xg,yg,vg,Mg,Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Og,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,d_,u_,f_,st,be,ni,bl,p_,hf,da,zu,v_,M_,df,uf,S_,b_,E_,wl,F_,ff,pf,mf,gf,_f,xf,Xu,qu,Yu,Zu,$u,vh,Mh,Sh,xh,sr,Ex,wx,ju,Cx,El,Fx,Ox,kx,zx,Vx,qx,Eh,wh,ey,sy,ry,ay,oy,lf,ca,yh,uy,fy,Th,Ah,py,yf,_y,ti,Tl,Rh=Qi(()=>{_h();_h();Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Fm,alphahash_pars_fragment:Um,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:Hm,aomap_fragment:zm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:d0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:_0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:v0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:E0,lights_pars_begin:w0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:F0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:z0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:J0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:dg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:vg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:Eg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Ug,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:Hg,depth_frag:zg,distance_vert:Gg,distance_frag:Vg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:$g,meshlambert_vert:Kg,meshlambert_frag:Jg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:d_,sprite_vert:u_,sprite_frag:f_},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ni={basic:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:hn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:hn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:hn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:hn([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:hn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:hn([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:hn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:hn([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:hn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:hn([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ni.physical={uniforms:hn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};bl={r:0,b:0,g:0},p_=new wt,hf=new $e;hf.set(-1,0,0,0,1,0,0,0,1);da=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ds});r.uniforms.tEquirect.value=t;let a=new ee(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=fn),new Js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zu=256,v_=3,M_=20,df=256,uf=16,S_=3,b_=new F,E_=new Je,wl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Js(1,10,null),this._boxMesh=new ee(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=b_}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let c=h.autoClear,p=h.autoClearColor,f=h.autoClearDepth,g=h.autoClearStencil,v=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(e.background=h.getClearColor(E_));let d=new Js(n,s,l);return d.position.copy(o),d.update(h,e),h.autoClear=c,h.autoClearColor=p,h.autoClearDepth=f,h.autoClearStencil=g,e.background=v,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zu,hh(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===tr?this._setSize(e.image.length===0?zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gu(e,!1,!1),n=Math.log2(e)-v_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=T_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let h=o>0?Math.log2(t)+.5*Math.log2(6/(df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};F_={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};ff=new pn,pf=new _i(1,1),mf=new Ir(1),gf=new wr,_f=new co,xf=new Pr,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nx(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sx(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);bx(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};Ex=37297,wx=0;ju=new $e;Cx={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[ta]:"ACESFilmic",[Zc]:"AgX",[$c]:"Neutral",[Yc]:"Custom"};El=new F;Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;kx={[ea]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};zx={[tr]:"ENVMAP_MODE_REFRACTION"};Vx={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};qx=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wh(e),t.set(e,n)),n}},wh=class{constructor(e){this.id=qx++,this.code=e,this.usedTimes=0}};ey=0;sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],oy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],lf=new wt,ca=new F,yh=new F;uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:uy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends zn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,u=null,l=null,c=null,p=null,f=null,g=null,v=typeof XRWebGLBinding<"u",d=new Th,m={},x=t.getContextAttributes(),M=null,y=null,A=[],b=[],_=new re,S=null,D=null,R=new ln;R.viewport=new Pt;let C=new ln;C.viewport=new Pt;let L=[R,C],U=new Fo,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ve=A[Z];return ve===void 0&&(ve=new Gs,A[Z]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Z){let ve=A[Z];return ve===void 0&&(ve=new Gs,A[Z]=ve),ve.getGripSpace()},this.getHand=function(Z){let ve=A[Z];return ve===void 0&&(ve=new Gs,A[Z]=ve),ve.getHandSpace()};function W(Z){let ve=b.indexOf(Z.inputSource);if(ve===-1)return;let Re=A[ve];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,u||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let Z=0;Z<A.length;Z++){let ve=b[Z];ve!==null&&(b[Z]=null,A[Z].disconnect(ve))}I=null,k=null,d.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(M),f=null,p=null,c=null,s=null,y=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Me=null;x.depth&&(Me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=x.stencil?yi:fi,Be=x.stencil?ps:Gn);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};c=this.getBinding(),p=c.createProjectionLayer(ke),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Tn(p.textureWidth,p.textureHeight,{format:Xn,type:vn,depthTexture:new _i(p.textureWidth,p.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function se(Z){for(let ve=0;ve<Z.removed.length;ve++){let Re=Z.removed[ve],Be=b.indexOf(Re);Be>=0&&(b[Be]=null,A[Be].disconnect(Re))}for(let ve=0;ve<Z.added.length;ve++){let Re=Z.added[ve],Be=b.indexOf(Re);if(Be===-1){for(let ke=0;ke<A.length;ke++)if(ke>=b.length){b.push(Re),Be=ke;break}else if(b[ke]===null){b[ke]=Re,Be=ke;break}if(Be===-1)break}let Me=A[Be];Me&&Me.connect(Re)}}function q(Z,ve){ve===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ve.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ve=Z.near,Re=Z.far;d.texture!==null&&(d.depthNear>0&&(ve=d.depthNear),d.depthFar>0&&(Re=d.depthFar)),U.near=C.near=R.near=ve,U.far=C.far=R.far=Re,(I!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,k=U.far),U.layers.mask=Z.layers.mask|6,R.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let Be=Z.parent,Me=U.cameras;q(U,Be);for(let ke=0;ke<Me.length;ke++)q(Me[ke],Be);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,U,Be)};function J(Z,ve,Re){Re===null?Z.matrix.copy(ve.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ve.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ve.projectionMatrix),Z.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ks*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&f===null))return h},this.setFoveation=function(Z){h=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let ne=null;function Ee(Z,ve){if(l=ve.getViewerPose(u||a),g=ve,l!==null){let Re=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Be=!1;Re.length!==U.cameras.length&&(U.cameras.length=0,Be=!0);for(let We=0;We<Re.length;We++){let rt=Re[We],ot=null;if(f!==null)ot=f.getViewport(rt);else{let ue=c.getViewSubImage(p,rt);ot=ue.viewport,We===0&&(e.setRenderTargetTextures(y,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(y))}let te=L[We];te===void 0&&(te=new ln,te.layers.enable(We),te.viewport=new Pt,L[We]=te),te.matrix.fromArray(rt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(rt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ot.x,ot.y,ot.width,ot.height),We===0&&(U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Be===!0&&U.cameras.push(te)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){c=n.getBinding();let We=c.getDepthInformation(Re[0]);We&&We.isValid&&We.texture&&d.init(We,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let We=0;We<Re.length;We++){let rt=Re[We].camera;if(rt){let ot=m[rt];ot||(ot=new Lr,m[rt]=ot);let te=c.getCameraImage(rt);ot.sourceTexture=te}}}}for(let Re=0;Re<A.length;Re++){let Be=b[Re],Me=A[Re];Be!==null&&Me!==void 0&&Me.update(Be,ve,u||a)}ne&&ne(Z,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ve=new cf;Ve.setAnimationLoop(Ee),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}},py=new wt,yf=new $e;yf.set(-1,0,0,0,1,0,0,0,1);_y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;Tl=class{constructor(e={}){let{canvas:t=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=f,d=new Set([Xo,Wo,Vo]),m=new Set([vn,Gn,nr,ps,zo,Go]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,b=null,_=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,L=null,U=null,I=null,k=null;this._outputColorSpace=tn;let W=0,z=0,se=null,q=-1,J=null,ne=new Pt,Ee=new Pt,Ve=null,Z=new Je(0),ve=0,Re=t.width,Be=t.height,Me=1,ke=null,Rt=null,We=new Pt(0,0,Re,Be),rt=new Pt(0,0,Re,Be),ot=!1,te=new Ui,ue=new uo,ce=!1,Ae=!1,ye=new wt,et=new F,Ne=new Pt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return se===null?Me:1}let B=n;function kt(w,O){return t.getContext(w,O)}let at,bt,ge,Nt,He,Ze,P,E,G,ae,Q,he,_e,$,K,fe,N,j,Y,pe,le,de,Fe;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Oe,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let O="webgl2";if(B=kt(O,w),B===null)throw kt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),qe("WebGLRenderer: "+w.message),w}function it(){at=new C_(B),at.init(),le=new dy(B,at),bt=new x_(B,at,e,le),ge=new cy(B,at),bt.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),U=B.createFramebuffer(),I=B.createFramebuffer(),k=B.createFramebuffer(),Nt=new L_(B),He=new $x,Ze=new hy(B,at,ge,He,bt,le,Nt),P=new R_(R),E=new Nm(B),de=new g_(B,E),G=new P_(B,E,Nt,de),ae=new N_(B,G,E,de,Nt),j=new D_(B,bt,Ze),K=new y_(He),Q=new Zx(R,P,at,bt,de,K),he=new my(R,He),_e=new Jx,$=new iy(at),N=new m_(R,P,ge,ae,g,h),fe=new ly(R,ae,bt),Fe=new gy(B,Nt,bt,ge),Y=new __(B,at,Nt),pe=new I_(B,at,Nt),Nt.programs=Q.programs,R.capabilities=bt,R.extensions=at,R.properties=He,R.renderLists=_e,R.shadowMap=fe,R.state=ge,R.info=Nt}v!==vn&&(D=new U_(v,t.width,t.height,o,s,r));let oe=new Ah(R,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(Re,Be,!1))},this.getSize=function(w){return w.set(Re,Be)},this.setSize=function(w,O,X=!0){if(oe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,Be=O,t.width=Math.floor(w*Me),t.height=Math.floor(O*Me),X===!0&&(t.style.width=w+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Re*Me,Be*Me).floor()},this.setDrawingBufferSize=function(w,O,X){Re=w,Be=O,Me=X,t.width=Math.floor(w*X),t.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===vn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ne)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,O,X,H){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,O,X,H),ge.viewport(ne.copy(We).multiplyScalar(gt()).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,O,X,H){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,O,X,H),ge.scissor(Ee.copy(rt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(w){ge.setScissorTest(ot=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let H=0;if(w){let V=!1;if(se!==null){let xe=se.texture.format;V=d.has(xe)}if(V){let xe=se.texture.type,Pe=m.has(xe),me=N.getClearColor(),we=N.getClearAlpha(),De=me.r,Ke=me.g,ht=me.b;Pe?(x[0]=De,x[1]=Ke,x[2]=ht,x[3]=we,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=De,M[1]=Ke,M[2]=ht,M[3]=we,B.clearBufferiv(B.COLOR,0,M))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Oe,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),_e.dispose(),$.dispose(),Ze.dispose(),He.dispose(),P.dispose(),ae.dispose(),G.dispose(),de.dispose(),Fe.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",id),oe.removeEventListener("sessionend",sd),Ki.stop()};function Oe(w){w.preventDefault(),lh("WebGLRenderer: Context Lost."),C=!0}function tt(){lh("WebGLRenderer: Context Restored."),C=!1;let w=Nt.autoReset,O=fe.enabled,X=fe.autoUpdate,H=fe.needsUpdate,V=fe.type;it(),Nt.autoReset=w,fe.enabled=O,fe.autoUpdate=X,fe.needsUpdate=H,fe.type=V}function Se(w){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let O=w.target;O.removeEventListener("dispose",Mt),Zt(O)}function Zt(w){wi(w),He.remove(w)}function wi(w){let O=He.get(w).programs;O!==void 0&&(O.forEach(function(X){Q.releaseProgram(X)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,H,V,xe){O===null&&(O=lt);let Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=op(w,O,X,H,V);ge.setMaterial(H,Pe);let we=X.index,De=1;if(H.wireframe===!0){if(we=G.getWireframeAttribute(X),we===void 0)return;De=2}let Ke=X.drawRange,ht=X.attributes.position,Ie=Ke.start*De,dt=(Ke.start+Ke.count)*De;xe!==null&&(Ie=Math.max(Ie,xe.start*De),dt=Math.min(dt,(xe.start+xe.count)*De)),we!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,we.count)):ht!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,ht.count));let Ht=dt-Ie;if(Ht<0||Ht===1/0)return;de.setup(V,H,me,X,we);let At,Et=Y;if(we!==null&&(At=E.get(we),Et=pe,Et.setIndex(At)),V.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*gt()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(V.isLine){let sn=H.linewidth;sn===void 0&&(sn=1),ge.setLineWidth(sn*gt()),V.isLineSegments?Et.setMode(B.LINES):V.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else V.isPoints?Et.setMode(B.POINTS):V.isSprite&&Et.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Et.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let sn=V._multiDrawStarts,Le=V._multiDrawCounts,dn=V._multiDrawCount,_t=we?E.get(we).bytesPerElement:1,Ji=He.get(H).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)Ji.setValue(B,"_gl_DrawID",rn),Et.render(sn[rn]/_t,Le[rn])}else if(V.isInstancedMesh)Et.renderInstances(Ie,Ht,V.count);else if(X.isInstancedBufferGeometry){let sn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,sn);Et.renderInstances(Ie,Ht,Le)}else Et.render(Ie,Ht)};function nd(w,O,X,H){L!==null&&w.isNodeMaterial&&L.setObject(H,w),ce===!0&&K.setState(w,X,!1),w.transparent===!0&&w.side===cn&&w.forceSinglePass===!1?(w.side=mn,w.needsUpdate=!0,hr(w,O,H),w.side=Vi,w.needsUpdate=!0,hr(w,O,H),w.side=cn):hr(w,O,H)}this.compile=function(w,O,X=null){X===null&&(X=w),L!==null&&L.renderStart(w,O,X),b=$.get(X),b.init(O),S.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ae),ce===!0&&K.setGlobalState(this.clippingPlanes,O),L!==null&&fe.render(b.state.shadowsArray,X,O);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Pe=0;Pe<xe.length;Pe++){let me=xe[Pe];nd(me,X,O,V),H.add(me)}else nd(xe,X,O,V),H.add(xe)}),b=S.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(w,O,X=null){let H=this.compile(w,O,X);return new Promise(V=>{function xe(){if(H.forEach(function(Pe){let we=He.get(Pe).currentProgram;(we===void 0||we.isReady())&&H.delete(Pe)}),H.size===0){V(w);return}setTimeout(xe,10)}at.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ql=null;function rp(w){Ql&&Ql(w)}function id(){Ki.stop()}function sd(){Ki.start()}let Ki=new cf;Ki.setAnimationLoop(rp),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(w){Ql=w,oe.setAnimationLoop(w),w===null?Ki.stop():Ki.start()},oe.addEventListener("sessionstart",id),oe.addEventListener("sessionend",sd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(w,O);let X=oe.enabled===!0&&oe.isPresenting===!0,H=D!==null&&(se===null||X)&&D.begin(R,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,O,se),b=$.get(w,S.length),b.init(O),b.state.textureUnits=Ze.getTextureUnits(),S.push(b),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ue.setFromArrayCamera(O):te.setFromProjectionMatrix(ye,In,O.reversedDepth),Ae=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ae),A=_e.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&ec(Pe,O,-1/0,R.sortObjects)}ec(w,O,0,R.sortObjects),A.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(ke,Rt),ct=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ct&&N.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ce===!0&&K.beginShadows();let V=b.state.shadowsArray;if(fe.render(V,w,O),ce===!0&&K.endShadows(),(H&&D.hasRenderPass())===!1){let Pe=A.opaque,me=A.transmissive;if(b.setupLights(),O.isArrayCamera){let we=O.cameras;if(me.length>0)for(let De=0,Ke=we.length;De<Ke;De++){let ht=we[De];ad(Pe,me,w,ht)}ct&&N.render(w);for(let De=0,Ke=we.length;De<Ke;De++){let ht=we[De];rd(A,w,ht,ht.viewport)}}else me.length>0&&ad(Pe,me,w,O),ct&&N.render(w),rd(A,w,O)}se!==null&&z===0&&(Ze.updateMultisampleRenderTarget(se),Ze.updateRenderTargetMipmap(se)),H&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,O),de.resetDefaultState(),q=-1,J=null,S.pop(),S.length>0?(b=S[S.length-1],Ze.setTextureUnits(b.state.textureUnits),ce===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function ec(w,O,X,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Pe=O.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){H&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ye);let me=ae.update(w),we=w.material;we.visible&&A.push(w,me,we,X,Ne.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Pe=O.isArrayCamera?ue:te;if(!w.frustumCulled||w.intersectsFrustum(Pe)){let me=ae.update(w),we=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ne.copy(me.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(ye)),Array.isArray(we)){let De=me.groups;for(let Ke=0,ht=De.length;Ke<ht;Ke++){let Ie=De[Ke],dt=we[Ie.materialIndex];dt&&dt.visible&&A.push(w,me,dt,X,Ne.z,Ie,O)}}else we.visible&&A.push(w,me,we,X,Ne.z,null,O)}}}let xe=w.children;for(let Pe=0,me=xe.length;Pe<me;Pe++)ec(xe[Pe],O,X,H)}function rd(w,O,X,H){let{opaque:V,transmissive:xe,transparent:Pe}=w;b.setupLightsView(X),ce===!0&&K.setGlobalState(R.clippingPlanes,X),H&&ge.viewport(ne.copy(H)),V.length>0&&ba(V,O,X),xe.length>0&&ba(xe,O,X),Pe.length>0&&ba(Pe,O,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ad(w,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ie=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Tn(1,1,{generateMipmaps:!0,type:Ie?Wn:vn,minFilter:xi,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let xe=b.state.transmissionRenderTarget[H.id],Pe=H.viewport||ne;xe.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),we=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Z),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),ct&&N.render(X);let Ke=R.toneMapping;R.toneMapping=ei;let ht=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ce===!0&&K.setGlobalState(R.clippingPlanes,H),ba(w,X,H),Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Ht=O.length;dt<Ht;dt++){let At=O[dt],{object:Et,geometry:sn,material:Le,group:dn}=At;if(Le.side===cn&&Et.layers.test(H.layers)){let _t=Le.side;Le.side=mn,Le.needsUpdate=!0,od(Et,X,H,sn,Le,dn),Le.side=_t,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ze.updateMultisampleRenderTarget(xe),Ze.updateRenderTargetMipmap(xe))}R.setRenderTarget(me,we,De),R.setClearColor(Z,ve),ht!==void 0&&(H.viewport=ht),R.toneMapping=Ke}function ba(w,O,X){let H=O.isScene===!0?O.overrideMaterial:null;for(let V=0,xe=w.length;V<xe;V++){let Pe=w[V],{object:me,geometry:we,group:De}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&H!==null&&(Ke=H),me.layers.test(X.layers)&&od(me,O,X,we,Ke,De)}}function od(w,O,X,H,V,xe){L!==null&&V.isNodeMaterial&&L.setObject(w,V),w.onBeforeRender(R,O,X,H,V,xe),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,O,X,H,w,xe),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,R.renderBufferDirect(X,O,H,V,w,xe),V.side=Vi,V.needsUpdate=!0,R.renderBufferDirect(X,O,H,V,w,xe),V.side=cn):R.renderBufferDirect(X,O,H,V,w,xe),w.onAfterRender(R,O,X,H,V,xe)}function ld(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function hr(w,O,X){O.isScene!==!0&&(O=lt);let H=He.get(w),V=b.state.lights,xe=b.state.shadowsArray,Pe=V.state.version,me=Q.getParameters(w,V.state,xe,O,X,b.state.lightProbeGridArray),we=Q.getProgramCacheKey(me),De=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=P.get(w.envMap||H.environment,Ke),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Mt),De=new Map,H.programs=De,H.programVariants=new Map);let ht=De.get(we);if(ht!==void 0){if(H.currentProgram===ht&&H.lightsStateVersion===Pe)return hd(w,me),ht}else me.uniforms=Q.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,X,me),w.onBeforeCompile(me,R),ht=Q.acquireProgram(me,we),De.set(we,ht),H.uniforms=me.uniforms;let Ie=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=K.uniform),hd(w,me),H.needsLights=cp(w),H.lightsStateVersion=Pe,H.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ld(b.state.lightProbeGridArray),H.currentProgram=ht,H.uniformsList=null,ht}function ap(w,O,X,H,V){let xe=He.get(w),Pe=xe.currentProgram.id+","+H+","+V,me=xe.programVariants.get(Pe);return me===void 0?(me=hr(w,O,X),xe.programVariants.set(Pe,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=H,xe.toneMapping=V),me}function cd(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=sr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function hd(w,O){let X=He.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function op(w,O,X,H,V){O.isScene!==!0&&(O=lt),Ze.resetTextureUnits();let xe=O.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,me=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ut.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,De=P.get(H.envMap||Pe,we),Ke=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ht=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Ht=!!X.morphAttributes.color,At=ei;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(At=R.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,sn=Et!==void 0?Et.length:0,Le=He.get(H),dn=b.state.lights;if(ce===!0&&(Ae===!0||w!==J)){let Lt=w===J&&H.id===q;K.setState(H,w,Lt)}let _t=!1,Ji=!1;H.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==dn.state.version||V.isBatchedMesh&&Le.batching===!1||!V.isBatchedMesh&&Le.batching===!0||V.isBatchedMesh&&Le.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Le.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Le.instancing===!1||!V.isInstancedMesh&&Le.instancing===!0||V.isSkinnedMesh&&Le.skinning===!1||!V.isSkinnedMesh&&Le.skinning===!0||V.isInstancedMesh&&Le.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Le.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Le.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Le.instancingMorph===!1&&V.morphTexture!==null||Le.envMap!==De||H.fog===!0&&Le.fog!==xe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==K.numPlanes||Le.numIntersection!==K.numIntersection)||Le.vertexAlphas!==Ke||Le.vertexTangents!==ht||Le.morphTargets!==Ie||Le.morphNormals!==dt||Le.morphColors!==Ht||Le.morphTargetsCount!==sn||Le.numLightProbeGrids!==ld(b.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==me||Le.toneMapping!==At)&&(Ji=!0):(_t=!0,Le.__version=H.version);let rn=Le.currentProgram;(_t===!0||Ji===!0)&&(rn=Ji===!0?ap(H,O,V,me,At):hr(H,O,V),L&&H.isNodeMaterial&&L.onUpdateProgram(H,rn,Le));let Ea=!1,Ti=!1,ji=!1,mt=rn.getUniforms(),en=Le.uniforms;if(ge.useProgram(rn.program)&&(Ea=!0,Ti=!0,ji=!0),H.id!==q&&(q=H.id,Ti=!0),Ea||J!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",w.projectionMatrix),mt.setValue(B,"viewMatrix",w.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(B,et.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,Ti=!0,ji=!0)}if(Le.needsLights&&(dn.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",dn.state.sunShadowMap,Ze),dn.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",dn.state.directionalShadowMap,Ze),dn.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",dn.state.spotShadowMap,Ze),dn.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",dn.state.pointShadowMap,Ze)),V.isSkinnedMesh){mt.setOptional(B,V,"bindMatrix"),mt.setOptional(B,V,"bindMatrixInverse");let Lt=V.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),mt.setValue(B,"boneTexture",Lt.boneTexture,Ze))}V.isBatchedMesh&&(mt.setOptional(B,V,"batchingTexture"),mt.setValue(B,"batchingTexture",V._matricesTexture,Ze),mt.setOptional(B,V,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",V._indirectTexture,Ze),mt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",V._colorsTexture,Ze));let On=X.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&j.update(V,X,rn),(Ti||Le.receiveShadow!==V.receiveShadow)&&(Le.receiveShadow=V.receiveShadow,mt.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(en.envMapIntensity.value=O.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=xy()),Ti){if(mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&lp(en,ji),xe&&H.fog===!0&&he.refreshFogUniforms(en,xe),he.refreshMaterialUniforms(en,H,Me,Be,b.state.transmissionRenderTarget[w.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Lt=y,$t=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(Lt.textures[$t]=ai.texture,Lt.min[$t]=ai.boundingBox.min,Lt.max[$t]=ai.boundingBox.max,Lt.resolution[$t]=ai.resolution,$t++);for(let ai in Lt)Lt[ai].length=$t;en.probesSH.value=Lt.textures,en.probesMin.value=Lt.min,en.probesMax.value=Lt.max,en.probesResolution.value=Lt.resolution}sr.upload(B,cd(Le),en,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(sr.upload(B,cd(Le),en,Ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(B,"center",V.center),mt.setValue(B,"modelViewMatrix",V.modelViewMatrix),mt.setValue(B,"normalMatrix",V.normalMatrix),mt.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Lt=H.uniformsGroups;for(let $t=0,ai=Lt.length;$t<ai;$t++){let ud=Lt[$t];Fe.update(ud,rn),Fe.bind(ud,rn)}}return rn}function lp(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function cp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,O,X){let H=He.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),He.get(w.texture).__webglTexture=O,He.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=He.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){se=w,W=O,z=X;let H=null,V=!1,xe=!1;if(w){let me=He.get(w);if(me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(w.viewport),Ee.copy(w.scissor),Ve=w.scissorTest,ge.viewport(ne),ge.scissor(Ee),ge.setScissorTest(Ve),q=-1;return}else if(me.__webglFramebuffer===void 0)Ze.setupRenderTarget(w);else if(me.__hasExternalTextures)Ze.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ke=w.depthTexture;if(me.__boundDepthTexture!==Ke){if(Ke!==null&&He.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(w)}}let we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(xe=!0);let De=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(De[O])?H=De[O][X]:H=De[O],V=!0):w.samples>0&&Ze.useMultisampledRTT(w)===!1?H=He.get(w).__webglMultisampledFramebuffer:Array.isArray(De)?H=De[X]:H=De,ne.copy(w.viewport),Ee.copy(w.scissor),Ve=w.scissorTest}else ne.copy(We).multiplyScalar(Me).floor(),Ee.copy(rt).multiplyScalar(Me).floor(),Ve=ot;if(X!==0&&(H=U),ge.bindFramebuffer(B.FRAMEBUFFER,H)&&ge.drawBuffers(w,H),ge.viewport(ne),ge.scissor(Ee),ge.setScissorTest(Ve),V){let me=He.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,X)}else if(xe){let me=O;for(let we=0;we<w.textures.length;we++){let De=He.get(w.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,De.__webglTexture,X,me)}}else if(w!==null&&X!==0){let me=He.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,X)}q=-1};function dd(w){let O=He.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=bt.textureFormatReadable(w.format),O.__typeReadable=bt.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,H,V,xe,Pe,me=0){if(!(w&&w.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we){ge.bindFramebuffer(B.FRAMEBUFFER,we);try{let De=w.textures[me],Ke=De.format,ht=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Ie=dd(De);if(Ie.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&X>=0&&X<=w.height-V&&B.readPixels(O,X,H,V,le.convert(Ke),le.convert(ht),xe)}finally{let De=se!==null?He.get(se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,H,V,xe,Pe,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we)if(O>=0&&O<=w.width-H&&X>=0&&X<=w.height-V){ge.bindFramebuffer(B.FRAMEBUFFER,we);let De=w.textures[me],Ke=De.format,ht=De.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);let Ie=dd(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(O,X,H,V,le.convert(Ke),le.convert(ht),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ht=se!==null?He.get(se).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Ht);let At=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cu(B,At,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(At),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let H=Math.pow(2,-X),V=Math.floor(w.image.width*H),xe=Math.floor(w.image.height*H),Pe=O!==null?O.x:0,me=O!==null?O.y:0;Ze.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Pe,me,V,xe),ge.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,H=null,V=0,xe=0){let Pe,me,we,De,Ke,ht,Ie,dt,Ht,At=w.isCompressedTexture?w.mipmaps[xe]:w.image;if(X!==null)Pe=X.max.x-X.min.x,me=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Ke=X.min.y,ht=X.isBox3?X.min.z:0;else{let mt=Math.pow(2,-V);Pe=Math.floor(At.width*mt),me=Math.floor(At.height*mt),w.isDataArrayTexture?we=At.depth:w.isData3DTexture?we=Math.floor(At.depth*mt):we=1,De=0,Ke=0,ht=0}H!==null?(Ie=H.x,dt=H.y,Ht=H.z):(Ie=0,dt=0,Ht=0);let Et=le.convert(O.format),sn=le.convert(O.type),Le;O.isData3DTexture?(Ze.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Le=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let dn=ge.getParameter(B.UNPACK_ROW_LENGTH),_t=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Ji=ge.getParameter(B.UNPACK_SKIP_PIXELS),rn=ge.getParameter(B.UNPACK_SKIP_ROWS),Ea=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,At.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,De),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let Ti=w.isDataArrayTexture||w.isData3DTexture,ji=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let mt=He.get(w),en=He.get(O),On=He.get(mt.__renderTarget),Lt=He.get(en.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let $t=0;$t<we;$t++)Ti&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(w).__webglTexture,V,ht+$t),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(O).__webglTexture,xe,Ht+$t)),B.blitFramebuffer(De,Ke,De+Pe,Ke+me,Ie,dt,Ie+Pe,dt+me,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||He.has(w)){let mt=He.get(w),en=He.get(O);ge.bindFramebuffer(B.READ_FRAMEBUFFER,I),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let On=0;On<we;On++)Ti?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,V,ht+On):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,V),ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,en.__webglTexture,xe,Ht+On):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,en.__webglTexture,xe),V!==0?B.blitFramebuffer(De,Ke,De+Pe,Ke+me,Ie,dt,Ie+Pe,dt+me,B.COLOR_BUFFER_BIT,B.NEAREST):ji?B.copyTexSubImage3D(Le,xe,Ie,dt,Ht+On,De,Ke,Pe,me):B.copyTexSubImage2D(Le,xe,Ie,dt,De,Ke,Pe,me);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ji?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Le,xe,Ie,dt,Ht,Pe,me,we,Et,sn,At.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,xe,Ie,dt,Ht,Pe,me,we,Et,At.data):B.texSubImage3D(Le,xe,Ie,dt,Ht,Pe,me,we,Et,sn,At):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Ie,dt,Pe,me,Et,sn,At.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Ie,dt,At.width,At.height,Et,At.data):B.texSubImage2D(B.TEXTURE_2D,xe,Ie,dt,Pe,me,Et,sn,At);ge.pixelStorei(B.UNPACK_ROW_LENGTH,dn),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_t),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Ji),ge.pixelStorei(B.UNPACK_SKIP_ROWS,rn),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Ea),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),ge.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&Ze.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ze.setTextureCube(w,0):w.isData3DTexture?Ze.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ze.setTexture2DArray(w,0):Ze.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){W=0,z=0,se=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});function My(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function by(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sf),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ey(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Ph)}function wy(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ty(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(Ph),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sf))}function Ay(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ry(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Ph)}function Cy(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function Py(i){this.enabled!==!1&&i.preventDefault()}function Iy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ly(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vf,Ph,Sf,Cl,Mf,vy,qt,Mn,xt,Ch,Pl,bf=Qi(()=>{Rh();vf={type:"change"},Ph={type:"start"},Sf={type:"end"},Cl=new Ni,Mf=new un,vy=Math.cos(70*ir.DEG2RAD),qt=new F,Mn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ch=1e-6,Pl=class extends Qr{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zi.ROTATE,MIDDLE:zi.DOLLY,RIGHT:zi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new wn,this._lastTargetPosition=new F,this._quat=new wn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new F,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new F,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sy.bind(this),this._onPointerDown=My.bind(this),this._onPointerUp=by.bind(this),this._onContextMenu=Py.bind(this),this._onMouseWheel=Ty.bind(this),this._onKeyDown=Ay.bind(this),this._onTouchStart=Ry.bind(this),this._onTouchMove=Cy.bind(this),this._onMouseDown=Ey.bind(this),this._onMouseMove=wy.bind(this),this._interceptControlDown=Iy.bind(this),this._interceptControlUp=Ly.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vf),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=qt.length();a=this._clampDistance(o*this._scale);let h=o-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new F(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),a=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Cl.origin.copy(this.object.position),Cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cl.direction))<vy?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cl.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ch||this._lastTargetPosition.distanceToSquared(this.target)>Ch?(this.dispatchEvent(vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Ef(i){return i.x1-i.x0>=i.y1-i.y0}function Il(i=[],e,t=.254){return i.map(n=>{let s={...n};if(n.curtain||Number.isFinite(n.height)&&n.height<3)return s.modelledThicknessM=0,s;if(Ef(n))if(n.exterior&&n.y0<=1e-4)s.y1=s.y0+t;else if(n.exterior&&Number.isFinite(e)&&n.y1>=e-1e-4)s.y0=s.y1-t;else{let r=(n.y0+n.y1)/2;s.y0=r-t/2,s.y1=r+t/2}else if(n.exterior&&n.x0<0)s.x1=s.x0+t;else if(n.exterior&&n.x1>0)s.x0=s.x1-t;else{let r=(n.x0+n.x1)/2;s.x0=r-t/2,s.x1=r+t/2}return s.modelledThicknessM=t,s})}function ar(i=[],e=[],t=.254){let n=new Map(e.map(s=>[s.id,s]));return i.map(s=>{let r=n.get(s.wallId);if(!r)return{...s};let a=s.orientation==="H"?r.y1-r.y0:r.x1-r.x0,o={...s,thickness:r.modelledThicknessM||a||t};return s.orientation==="H"&&Number.isFinite(s.y)&&(o.y=(r.y0+r.y1)/2),s.orientation==="V"&&Number.isFinite(s.x)&&(o.x=(r.x0+r.x1)/2),o})}function Ll(i=[],e=[],t=[]){let n=(s,r,a,o,h,u)=>{let l=s[r];for(let c=0;c<e.length;c+=1){let p=e[c],f=t[c];if(Ef(p)!==(a==="y"))continue;let g=a==="x"?p.y0:p.x0,v=a==="x"?p.y1:p.x1;if(Math.min(u,v)-Math.max(h,g)<=1e-4)continue;let d=o==="low"?a==="x"?p.x1:p.y1:a==="x"?p.x0:p.y0;if(Math.abs(d-s[r])>.015)continue;let m=o==="low"?a==="x"?f.x1:f.y1:a==="x"?f.x0:f.y0;l=o==="low"?Math.max(l,m):Math.min(l,m)}return l};return i.map(s=>{let r=n(s,"x0","x","low",s.y0,s.y1),a=n(s,"x1","x","high",s.y0,s.y1),o=n(s,"y0","y","low",s.x0,s.x1),h=n(s,"y1","y","high",s.x0,s.x1);(a-r<.35||h-o<.35)&&({x0:r,x1:a,y0:o,y1:h}=s);let u=(s.x1-s.x0)*(s.y1-s.y0),l=(a-r)*(h-o),c=u>1e-4?l/u:1,p={...s,x0:r,x1:a,y0:o,y1:h};return Number.isFinite(s.areaOverrideSqM)&&(p.areaOverrideSqM=+(s.areaOverrideSqM*c).toFixed(2)),Number.isFinite(s.areaM2)&&(p.areaM2=+l.toFixed(2)),p})}function wf(i,e){let t={x0:Math.max(i.x0,e.x0),y0:Math.max(i.y0,e.y0),x1:Math.min(i.x1,e.x1),y1:Math.min(i.y1,e.y1)};return t.x1-t.x0>1e-4&&t.y1-t.y0>1e-4?t:null}function Dy(i,e){let t=wf(i,e);return t?[{x0:i.x0,x1:i.x1,y0:i.y0,y1:t.y0},{x0:i.x0,x1:i.x1,y0:t.y1,y1:i.y1},{x0:i.x0,x1:t.x0,y0:t.y0,y1:t.y1},{x0:t.x1,x1:i.x1,y0:t.y0,y1:t.y1}].filter(n=>n.x1-n.x0>1e-4&&n.y1-n.y0>1e-4):[i]}function Ny(i){let e=i.filter(s=>s&&s.x1-s.x0>1e-4&&s.y1-s.y0>1e-4),t=[...new Set(e.flatMap(s=>[s.x0,s.x1]))].sort((s,r)=>s-r),n=0;for(let s=0;s<t.length-1;s+=1){let r=t[s],a=t[s+1],o=e.filter(c=>c.x0<a-1e-4&&c.x1>r+1e-4).map(c=>[c.y0,c.y1]).sort((c,p)=>c[0]-p[0]),h=0,u=null,l=null;o.forEach(([c,p])=>{u===null?(u=c,l=p):c<=l+1e-4?l=Math.max(l,p):(h+=l-u,u=c,l=p)}),u!==null&&(h+=l-u),n+=(a-r)*h}return n}function Dl(i=[],{bounds:e,exclusions:t=[]}={}){let n=i.filter(s=>s.modelledThicknessM>0).map(({x0:s,y0:r,x1:a,y1:o})=>({x0:s,y0:r,x1:a,y1:o}));return e&&(n=n.map(s=>wf(s,e)).filter(Boolean)),t.forEach(s=>{n=n.flatMap(r=>Dy(r,s))}),+Ny(n).toFixed(3)}function Nl(i=[],e=.254){return i.map(t=>{let n=Number.isFinite(t.thickness)?t.thickness:e;return t.orientation==="H"?{x0:t.x0,x1:t.x1,y0:t.y-n/2,y1:t.y+n/2}:{x0:t.x-n/2,x1:t.x+n/2,y0:t.y0,y1:t.y1}})}var Ih=Qi(()=>{});function Ul(i="plan1"){let e=_s(i),t=e.rooms.map(S=>{let D=+(S.x1-S.x0).toFixed(2),R=+(S.y1-S.y0).toFixed(2),C=+(S.areaOverrideSqM!==void 0?S.areaOverrideSqM:D*R).toFixed(2),L=+(C*10.76391).toFixed(1);return{...S,widthM:D,lengthM:R,areaSqM:C,areaSqFt:L}}),n=+t.reduce((S,D)=>S+D.areaSqM,0).toFixed(2),s=+(n*10.76391).toFixed(1),r=e.houseLengthM||Ue.lengthM,a=+(Ue.widthM*r).toFixed(2),o=+(a*10.76391).toFixed(1),h=+(Ue.porchWidthM*Ue.porchDepthM).toFixed(2),u=+(h*10.76391).toFixed(1),l=+(a+h).toFixed(2),c=+(l*10.76391).toFixed(1),p=+e.wallAreaSqM.toFixed(2),f=+(p*10.76391).toFixed(1),g=+(a-p).toFixed(2),v=+(g*10.76391).toFixed(1),d=+(g+h).toFixed(2),m=+(d*10.76391).toFixed(1),x=+(l/40.46856).toFixed(3),M=+(l/Tt.areaSqM*100).toFixed(1),y=+(Tt.areaSqM-l).toFixed(2),A=+(y*10.76391).toFixed(1),b=+(Tt.areaCents-x).toFixed(3),_=+(100-M).toFixed(1);return{roomStats:t,houseLengthM:r,carpetSqM:n,carpetSqFt:s,mainFootprintSqM:a,mainFootprintSqFt:o,porchSqM:h,porchSqFt:u,totalBuiltSqM:l,totalBuiltSqFt:c,wallThicknessIn:10,wallThicknessM:.254,wallSqM:p,wallSqFt:f,netIndoorSqM:g,netIndoorSqFt:v,netUsableSqM:d,netUsableSqFt:m,usedCents:x,usedPct:M,openSqM:y,openSqFt:A,openCents:b,openPct:_}}function Oh(i){let e=Math.round(i*39.3700787),t=Math.floor(e/12),n=e%12;return`${t}' ${n}"`}function Uy(i,e){if(e>=9)return i.map(s=>({...s}));let t={f_mbath_wc:{hy:-1,name:"Bath 1 WC"},f_mbath_sink:{hx:-.22,hy:-.98,name:"Bath 1 Vanity Sink"},f_bath2_wc:{hx:.07,hy:-.87,name:"Bath 2 WC"},f_bath2_sink:{hx:-.05,hy:-.84,name:"Bath 2 Vanity Sink"},f_bed2_bed:{hy:-.3},f_bed2_wardrobe:{hy:-.3},f_bed2_desk:{hy:-.4},f_bath3_wc:{hy:.21},f_bath3_sink:{hy:.21},f_laundry_set:{hy:-.17},f_master_bed:{name:'Bedroom 1 Queen Bed (75"\xD760")'},f_master_desk:{name:"Bedroom 1 Study Desk"},f_master_wardrobe:{name:"Bedroom 1 Wardrobe"},f_kids_bunk1:{name:'Bedroom 3 Queen Bed (75"\xD760")'},f_kids_desk1:{name:"Bedroom 3 Study Desk 1"},f_kids_desk2:{name:"Bedroom 3 Study Desk 2"}},n={f_mbath_wc:s=>s.hy>5,f_mbath_sink:s=>s.hy>5,f_bath2_wc:s=>s.hy>5,f_bath2_sink:s=>s.hy>5,f_bed2_bed:s=>s.hy>7.4,f_bed2_wardrobe:s=>s.hy>8.7,f_bed2_desk:s=>s.hy>7.5,f_bath3_wc:s=>s.hy<9.85,f_bath3_sink:s=>s.hy<9.85,f_laundry_set:s=>s.hy>10};return i.map(s=>{let r=t[s.id];if(!r)return{...s};let a=n[s.id]?.(s)??!0;return{...s,...a&&Number.isFinite(r.hx)?{hx:+(s.hx+r.hx).toFixed(2)}:{},...a&&Number.isFinite(r.hy)?{hy:+(s.hy+r.hy).toFixed(2)}:{},...r.name?{name:r.name}:{}}})}function Bh(i){let e=Math.max(0,Math.min(1,i/Tt.depthM));return(Tt.frontSouthM+(Tt.backNorthM-Tt.frontSouthM)*e)/2}function _s(i="plan1"){let e=fa[i]||fa.plan1;if(!e._wallAdjusted){let t=e.houseLengthM||Ue.lengthM,n=e.walls,s=Il(n,t);e.rooms=Ll(e.rooms,n,s),e.doors=ar(e.doors,s),e.windows=ar(e.windows,s),e.walls=s,e.wallThicknessM=.254,e.wallAreaSqM=Dl(s,{bounds:{x0:-Ue.widthM/2,x1:Ue.widthM/2,y0:0,y1:t},exclusions:Nl(e.doors)}),e._wallAdjusted=!0}return e}function If(){try{let i=new URLSearchParams(window.location.search).get("plan");if(i&&fa[i])return localStorage.setItem(Lh,i),i;let e=localStorage.getItem(Lh);if(e&&fa[e])return e}catch{}return"plan1"}function zh(i){let e=fa[i]?i:"plan1";try{localStorage.setItem(Lh,e);let t=new URL(window.location.href);t.searchParams.set("plan",e),window.history.replaceState({},"",t.toString())}catch{}return e}function Gh(i="plan1"){let e=_s(i),t=e.defaultFurniture;try{let n=localStorage.getItem(e.storageKey);if(!n&&e.id==="plan1"&&(n=localStorage.getItem(Cf)),n){let s=JSON.parse(n),r=Number.isFinite(s?.layoutVersion)?s.layoutVersion:0,a=Number.isFinite(s?.architecture?.stair?.hx)?s.architecture.stair.hx:Dn.stair.hx,o=Number.isFinite(s?.architecture?.commonBath?.hx)?s.architecture.commonBath.hx:Dn.commonBath.hx,h=Number.isFinite(s?.architecture?.commonBath?.hy)?s.architecture.commonBath.hy:Dn.commonBath.hy,u=r<10,l=r<11,c=r<12,p=r<14,f=r<15,g=e.id==="plan1"&&r<16,v=r<17,d=e.id==="plan1"&&r<18||e.id==="plan2"&&r<19,m=Array.isArray(s?.furniture),x=m?s.furniture.find(L=>L.id==="f_kitchen_l"):null,M=e.id==="plan2"?{hx:1.875,hy:12.775,w:3.15,d:3.05,rotDeg:0}:{hx:-1.65,hy:10.72,w:3.55,d:3.32,rotDeg:0},y=u?o-.125:o,A=p?Dn.commonBath.hx:c?Math.max(1.775,Math.min(2.3,y-.05)):y,b=p?Dn.commonBath.hy:c?Math.max(5.5,Math.min(6.4,h-.3)):h,_=s?.openings&&typeof s.openings=="object"?Object.fromEntries(Object.entries(s.openings).filter(([,L])=>Number.isFinite(L?.offsetM)).map(([L,U])=>[L,{offsetM:U.offsetM}])):{},S=s?.electricalPoints&&typeof s.electricalPoints=="object"?Object.fromEntries(Object.entries(s.electricalPoints).filter(([,L])=>Number.isFinite(L?.hx)&&Number.isFinite(L?.hy)).map(([L,U])=>[L,{hx:U.hx,hy:U.hy}])):{};l&&(delete _.D6,delete _.D8),p&&(delete _.D7,delete _.W9,delete _.W16),g&&["D4","D5","D6","D8","D_KITCH","W3","W4","W7","W8","W11","W13","W15","V2"].forEach(L=>delete _[L]);let D=m?Uy(s.furniture,r):t.map(L=>({...L})),R=["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep","f_fridge","f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"],C=D.filter(L=>L.id!=="f_cbath_sink"&&L.id!=="f_kitchen_l"&&!(g&&L.id==="f_kids_desk2")).map(L=>{let U=u&&L.id==="f_cbath_wc"?{...L,hx:+(L.hx-.125).toFixed(2)}:{...L};if(p&&m&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].includes(L.id)){let I=t.find(k=>k.id===L.id);I&&(U={...I})}if((f||g)&&m&&R.includes(L.id)){let I=t.find(k=>k.id===L.id);I&&(U={...I})}if(l){let I=["f_bath3_wc","f_bath3_sink","f_laundry_set"].includes(L.id)?3.4666:["f_kids_bunk1","f_kids_desk1","f_kids_desk2","f_kids_ward1"].includes(L.id)?-1.9:0;I&&(U={...U,hy:+(U.hy+I).toFixed(2)})}return U});if(v){let L=x&&!f&&!g?x:M,U=Number.isFinite(L.w)&&L.w>0?L.w/M.w:1,I=Number.isFinite(L.d)&&L.d>0?L.d/M.d:1,k=(Number.isFinite(L.rotDeg)?L.rotDeg:0)*Math.PI/180;t.filter(z=>["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep"].includes(z.id)).forEach(z=>{let se=(z.hx-M.hx)*U*(L.flipX?-1:1),q=(z.hy-M.hy)*I,J={...z,hx:+(L.hx+se*Math.cos(k)-q*Math.sin(k)).toFixed(3),hy:+(L.hy+se*Math.sin(k)+q*Math.cos(k)).toFixed(3),w:+(z.w*U).toFixed(3),d:+(z.d*I).toFixed(3),rotDeg:(Number.isFinite(L.rotDeg)?L.rotDeg:0)+(z.rotDeg||0),flipX:!!L.flipX};["hobOffsetX","sinkOffsetX","boardOffsetX"].forEach(Ee=>{Number.isFinite(J[Ee])&&(J[Ee]*=U)}),["hobOffsetY","sinkOffsetY","boardOffsetY"].forEach(Ee=>{Number.isFinite(J[Ee])&&(J[Ee]*=I)});let ne=C.findIndex(Ee=>Ee.id===J.id);ne>=0?C[ne]=J:C.push(J)})}return p&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].forEach(L=>{if(C.some(I=>I.id===L))return;let U=t.find(I=>I.id===L);U&&C.push({...U})}),(f||g)&&R.forEach(L=>{if(C.some(I=>I.id===L))return;let U=t.find(I=>I.id===L);U&&C.push({...U})}),{layoutVersion:Fl,housePlacement:{xOffsetM:Number.isFinite(s?.housePlacement?.xOffsetM)?s.housePlacement.xOffsetM:0,yOffsetM:Number.isFinite(s?.housePlacement?.yOffsetM)?s.housePlacement.yOffsetM:Ue.yOffsetM},architecture:{stair:{hx:p||d?Dn.stair.hx:u?Math.max(2.3,Math.min(2.4,a-.1)):a,hy:p||d?Dn.stair.hy:Number.isFinite(s?.architecture?.stair?.hy)?s.architecture.stair.hy:Dn.stair.hy},commonBath:{hx:A,hy:b}},openings:_,electricalPoints:S,furniture:C}}}catch{}return{layoutVersion:Fl,housePlacement:{...Pf},architecture:structuredClone(Dn),openings:{},electricalPoints:{},furniture:t.map(n=>({...n}))}}function Sn(i,e="plan1"){let t=_s(e);try{i.layoutVersion=Fl,localStorage.setItem(t.storageKey,JSON.stringify(i))}catch{}}function Lf(i="plan1"){let e=_s(i);try{localStorage.removeItem(e.storageKey),e.id==="plan1"&&localStorage.removeItem(Cf)}catch{}return{layoutVersion:Fl,housePlacement:{...Pf},architecture:structuredClone(Dn),openings:{},electricalPoints:{},furniture:e.defaultFurniture.map(t=>({...t}))}}var Tt,Ue,Dh,vt,Rf,Nh,Fh,Uh,Cf,Fl,Pf,Dn,kh,Hh,Tf,Oy,By,ky,Hy,zy,Gy,Vy,Wy,Xy,Af,qy,Yy,Zy,$y,Ky,Jy,jy,Qy,ev,tv,nv,iv,sv,Lh,fa,Df=Qi(()=>{Ih();Tt={areaCents:5.735,areaSqM:232.09,areaSqFt:2498.2,frontSouthM:9.08,backNorthM:9.94,westRoadM:24.56,eastM:24.55,depthM:24.55,corners:[{x:-4.54,y:0,label:"SW"},{x:4.54,y:0,label:"SE"},{x:4.97,y:24.55,label:"NE"},{x:-4.97,y:24.55,label:"NW"}]},Ue={widthM:7.3,lengthM:14.5,yOffsetM:6.6,porchDepthM:1.6,porchWidthM:3.5,porchX0:.15,porchX1:3.65,wallHeightM:3.1,plinthHeightM:.45,extWallT:.254,spineWallT:.254,partWallT:.254,spineX0:.225-.254/2,spineX1:.225+.254/2},Dh=[{id:"living",name:"Living Room & Foyer",shortName:"Living Room",wing:"public",x0:.3,x1:3.45,y0:.2,y1:4.8,color:"#d9e8dc",floorType:"tile_warm",notes:"Open 14.49 m\xB2 living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},{id:"staircase",name:"Staircase Hall (To Terrace)",shortName:"Stairs (To Terrace)",wing:"public",x0:.3,x1:3.45,y0:4.8,y1:8.05,areaOverrideSqM:8.86,color:"#ebe4d6",floorType:"tile_warm",notes:"Plan 1 uses a compact 1.56 m diameter spiral stair at the east side of the hall, rising directly to the terrace and leaving the west 0.95 m walkway clear."},{id:"common_bath",name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",wing:"public",x0:2.35,x1:3.45,y0:4.8,y1:6.05,color:"#cfe9f0",floorType:"tile_bath",notes:"Compact 1.10 \xD7 1.25 m guest WC at the east living-room corner, with floor sunken 0.32 m below plinth level and a step-down inside D7."},{id:"dining",name:"Dining Area (Open Plan)",shortName:"Dining",wing:"public",x0:.3,x1:3.45,y0:8.05,y1:11.25,color:"#e5ead8",floorType:"tile_warm",notes:"Bright dining zone with compact extendable six-seat table and wide east window W2; opens directly west into the Kitchen via D_KITCH and north into Bedroom 3 via D5."},{id:"kitchen",name:"U-\u0D30\u0D42\u0D2A\u0D24\u0D4D\u0D24\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",shortName:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",wing:"public",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#f2e1d5",floorType:"tile_slate",notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D8 \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."},{id:"bedroom_1",name:"Bedroom 1",shortName:"Bedroom 1",wing:"private",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#dde5f0",floorType:"wood",notes:"Bedroom 1; same planned floor area as Bedroom 2."},{id:"bath_1",name:"Bedroom 1 Ensuite (Bath 1)",shortName:"Bath 1 (Bed 1)",wing:"private",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 1; clear dimensions and net area are listed in the schedule after the 10-inch walls."},{id:"bath_2",name:"Bedroom 2 Ensuite (Bath 2)",shortName:"Bath 2 (Bed 2)",wing:"private",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 2. Provide a mechanical exhaust duct to roof level; clear dimensions include the 10-inch wall allowance."},{id:"bedroom_2",name:"Bedroom 2",shortName:"Bedroom 2",wing:"private",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",floorType:"wood_light",notes:"Bedroom 2; same planned floor area as Bedroom 1."},{id:"kids_room",name:"Bedroom 3",shortName:"Bedroom 3",wing:"private",x0:.3,x1:3.45,y0:11.25,y1:14.3,color:"#eae0f0",floorType:"wood_light",notes:"North-east Bedroom 3 entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall. Clear dimensions are listed in the schedule."},{id:"bath_3",name:"Bedroom 3 Ensuite (Bath 3)",shortName:"Bath 3 (Bed 3)",wing:"private",x0:-1.6,x1:.15,y0:12.5,y1:14.3,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 3, positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8. Clear dimensions are listed in the schedule."},{id:"laundry_storage",name:"Laundry & Storage Room",shortName:"Laundry / Store",wing:"private",x0:-3.45,x1:-1.7,y0:12.5,y1:14.3,color:"#efe7d6",floorType:"tile_slate",notes:"North-west Laundry & Storage directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard. Clear dimensions are listed in the schedule."}],vt={id:"porch",name:"Front Sit-Out Porch",shortName:"Sit-Out Porch",x0:.15,x1:3.65,y0:-1.6,y1:0,color:"#e8dfd1"},Rf={hx:2.35,hy:7.03,radiusM:.78,openingHalfM:.88,treadCount:17},Nh=[{id:"ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"ext_north",x0:-3.65,y0:14.3,x1:3.65,y1:14.5,exterior:!0},{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:14.3,exterior:!0},{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:14.3,exterior:!0},{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:14.3,exterior:!1},{id:"part_mb_bath1",x0:-3.45,y0:3.559,x1:.15,y1:3.659,exterior:!1},{id:"part_bath1_bed2",x0:-3.45,y0:5.459,x1:.15,y1:5.559,exterior:!1},{id:"part_bed2_bed3",x0:-3.45,y0:8.941,x1:.15,y1:9.041,exterior:!1},{id:"part_bed3_service",x0:-3.45,y0:12.423,x1:.15,y1:12.523,exterior:!1},{id:"part_bath1_bath2",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667,exterior:!1},{id:"part_bath3_laundry",x0:-1.699,y0:12.5,x1:-1.599,y1:14.3,exterior:!1},{id:"screen_liv_din",x0:1.25,y0:4.68,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"screen_return",x0:1.25,y0:4.46,x1:1.33,y1:4.78,exterior:!1,height:2.55},{id:"screen_wc_return",x0:2.27,y0:4.46,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"part_din_bed3",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1},{id:"cbath_west",x0:2.25,y0:4.8,x1:2.35,y1:6.05,exterior:!1,height:2.2},{id:"cbath_south",x0:2.35,y0:4.68,x1:3.45,y1:4.8,exterior:!1,height:2.55},{id:"cbath_north",x0:2.35,y0:6.05,x1:3.45,y1:6.15,exterior:!1,height:2.05}],Fh=[{id:"D1",label:"D1 (Main Double)",wallId:"ext_south",orientation:"H",x0:.6,x1:2.1,y:.1,thickness:.2,height:2.2,swingDir:"+y",doubleDoor:!0,hingeEnd:"start"},{id:"D2",label:"D2 (Bedroom 1)",wallId:"spine_south",orientation:"V",x:.225,y0:2.45,y1:3.33,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"end"},{id:"D3",label:"D3 (Bath 1)",wallId:"part_mb_bath1",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D9",label:"D9 (Bedroom 2)",wallId:"spine_south",orientation:"V",x:.225,y0:6.15,y1:7.03,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},{id:"D10",label:"D10 (Bath 2)",wallId:"part_bath1_bed2",orientation:"H",x0:-1.2,x1:-.45,y:5.5167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D4",label:"D4 (Bath 3 from Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:12.8,y1:13.55,thickness:.15,height:2.05,swingDir:"-x",hingeEnd:"end"},{id:"D5",label:"D5 (Bedroom 3 from Dining)",wallId:"part_din_bed3",orientation:"H",x0:.45,x1:1.33,y:11.25,thickness:.1,height:2.1,swingDir:"+y",hingeEnd:"start"},{id:"D_KITCH",label:"D_KITCH (Dining \u2192 Kitchen Entrance)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.65,thickness:.15,height:2.35,openArch:!0,swingDir:"-x",hingeEnd:"start"},{id:"D8",label:"D8 (Kitchen \u2192 Laundry / Store)",wallId:"part_bed3_service",orientation:"H",x0:-2.65,x1:-1.8,y:12.45,thickness:.1,height:2.1,openArch:!0,swingDir:"+y",hingeEnd:"start"},{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-2.65,x1:-1.8,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"},{id:"D7",label:"D7 (Sunken Guest Common WC)",wallId:"cbath_south",orientation:"H",x0:2.55,x1:3.2,y:4.74,thickness:.12,height:2,swingDir:"+y",hingeEnd:"end"}],Uh=[{id:"W1",label:"W1",wallId:"ext_east",orientation:"V",x:3.55,y0:1.65,y1:3.55,sill:.85,height:1.35},{id:"W9",label:"W9 (Stair Mid-Landing)",wallId:"ext_east",orientation:"V",x:3.55,y0:6.75,y1:7.8,sill:1.85,height:1},{id:"W2",label:"W2",wallId:"ext_east",orientation:"V",x:3.55,y0:8.65,y1:10.65,sill:.85,height:1.35},{id:"W3",label:"W3 (Bedroom 3 East)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.95,y1:13.55,sill:.85,height:1.35},{id:"W4",label:"W4 (Bedroom 3 North)",wallId:"ext_north",orientation:"H",x0:1.55,x1:2.85,y:14.4,sill:.85,height:1.35},{id:"W12",label:"W12 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:7.12,y1:7.92,sill:2.12,height:.58},{id:"W14",label:"W14 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:1,y1:1.8,sill:2.12,height:.58},{id:"W5",label:"W5",wallId:"ext_south",orientation:"H",x0:-2.4,x1:-.9,y:.1,sill:.85,height:1.35},{id:"W6",label:"W6",wallId:"ext_west",orientation:"V",x:-3.55,y0:1.25,y1:2.95,sill:.85,height:1.35},{id:"W10",label:"W10",wallId:"ext_west",orientation:"V",x:-3.55,y0:6.95,y1:8.35,sill:.85,height:1.35},{id:"W7",label:"W7 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_west",orientation:"V",x:-3.55,y0:10.05,y1:11.45,sill:1,height:1.2},{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-1.25,x1:-.35,y:14.4,sill:1.4,height:.7},{id:"V1",label:"V1",wallId:"ext_west",orientation:"V",x:-3.55,y0:4.7,y1:5.3,sill:1.75,height:.48},{id:"V2",label:"V2 (Laundry Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.05,y1:13.85,sill:1.45,height:.65},{id:"W16",label:"W16 (Sunken Common WC High Window)",wallId:"ext_east",orientation:"V",x:3.55,y0:5.05,y1:5.65,sill:1.32,height:.48}];Cf="homeplan_edits_v8",Fl=19;Pf={xOffsetM:0,yOffsetM:Ue.yOffsetM},Dn={stair:{hx:2.35,hy:6.45},commonBath:{hx:2.9,hy:5.425}};kh=[{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:-2.075,hy:9.36,w:2.7,d:.6,rotDeg:0,hobOffsetX:.075,hobOffsetY:0,hoodSide:"south"},{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:-3.125,hy:10.595,w:.6,d:1.87,rotDeg:0,sinkOffsetX:0,sinkOffsetY:.225,wallSide:"west"},{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:-1.55,hy:12.08,w:1.65,d:.6,rotDeg:0,boardOffsetX:0,boardOffsetY:0,wallSide:"north"},{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:-.26,hy:11.88,w:.72,d:.74,rotDeg:0},{id:"f_dining_6",type:"dining_set_6",name:"Extendable 4-to-6-Seater Table",hx:2,hy:9.55,w:.9,d:1.4,rotDeg:0},{id:"f_living_rug",type:"rug",name:"Living Area Rug",hx:2.28,hy:2.75,w:1.68,d:2.15,rotDeg:0},{id:"f_sectional",type:"sofa3",name:"Living Three-Seater Sofa",hx:3,hy:2.6,w:1.96,d:.84,rotDeg:90},{id:"f_single_seat",type:"lounge_chair",name:"Living Accent Lounge Chair",hx:1.85,hy:3.76,w:.58,d:.62,rotDeg:0},{id:"f_coffee_tbl",type:"coffee_table",name:"Living Coffee Table",hx:1.98,hy:2.6,w:.56,d:.78,rotDeg:0},{id:"f_library",type:"bookcase",name:"Timber Partition Book Library",hx:1.8,hy:4.57,w:.92,d:.22,rotDeg:180},{id:"f_desktop",type:"desktop_desk",name:"Living Desktop Workstation",hx:3.17,hy:.72,w:.9,d:.52,rotDeg:90},{id:"f_cbath_wc",type:"indian_wc",name:"Common Indian Squat WC",hx:2.74,hy:5.6,w:.58,d:.78,rotDeg:0},{id:"f_cbath_tap",type:"tap",name:"Common WC Tap",hx:2.74,hy:6,w:.12,d:.12,rotDeg:0},{id:"f_porch_ch1",type:"lounge_chair",name:"Porch Lounge Chair 1",hx:2.5,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_porch_ch2",type:"lounge_chair",name:"Porch Lounge Chair 2",hx:3.2,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_master_bed",type:"queen_bed",name:'Bedroom 1 Queen Bed (75"\xD760")',hx:-2.4,hy:2.05,w:2.05,d:1.62,rotDeg:0},{id:"f_master_desk",type:"desk",name:"Bedroom 1 Study Desk",hx:-.2,hy:2.15,w:.6,d:.84,rotDeg:0},{id:"f_master_wardrobe",type:"wardrobe",name:"Bedroom 1 Wardrobe",hx:-.45,hy:.58,w:1.07,d:.64,rotDeg:0},{id:"f_mbath_wc",type:"wc",name:"Bath 1 WC",hx:-3.02,hy:4.58,w:.78,d:.6,rotDeg:0},{id:"f_mbath_sink",type:"sink",name:"Bath 1 Vanity Sink",hx:-2.12,hy:4.58,w:.58,d:.62,rotDeg:0},{id:"f_bath2_wc",type:"wc",name:"Bath 2 WC",hx:-.45,hy:4.58,w:.76,d:.58,rotDeg:0},{id:"f_bath2_sink",type:"sink",name:"Bath 2 Vanity Sink",hx:-1.21,hy:4.58,w:.54,d:.6,rotDeg:0},{id:"f_bed2_bed",type:"queen_bed",name:'Bedroom 2 Queen Bed (75"\xD760")',hx:-2.4,hy:7.25,w:2.05,d:1.62,rotDeg:0},{id:"f_bed2_wardrobe",type:"wardrobe",name:"Bedroom 2 Wardrobe",hx:-.45,hy:8.55,w:1.05,d:.62,rotDeg:180},{id:"f_bed2_desk",type:"desk",name:"Bedroom 2 Study Desk",hx:-.2,hy:7.25,w:.6,d:.84,rotDeg:0},{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:2.4,hy:12.25,w:2.05,d:1.62,rotDeg:180,colorKey:"kidsBlanket1"},{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk",hx:2.45,hy:13.98,w:.6,d:.84,rotDeg:-90},{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:.9,hy:13.98,w:1.05,d:.6,rotDeg:0},{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-1.18,hy:13.85,w:.76,d:.58,rotDeg:0},{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-1.28,hy:13.05,w:.54,d:.6,rotDeg:180},{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-3.09,hy:13.4,w:1.44,d:.68,rotDeg:90}],Hh=[{type:"sectional_sofa",name:"Sectional Sofa (L-Shape)",w:2.28,d:3.34},{type:"sofa3",name:"3-Seater Sofa",w:2,d:.84},{type:"lounge_chair",name:"Lounge Chair",w:.58,d:.62},{type:"coffee_table",name:"Coffee Table",w:.8,d:1},{type:"queen_bed",name:'Queen Bed (75"\xD760")',w:2.05,d:1.62},{type:"desk",name:"Study Desk + Chair",w:.6,d:.84},{type:"wardrobe",name:"Wardrobe",w:.95,d:.6},{type:"kitchen_bar",name:"\u0D2A\u0D4D\u0D30\u0D3E\u0D24\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D07\u0D30\u0D3F\u0D2A\u0D4D\u0D2A\u0D3F\u0D1F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02",w:1.32,d:.58},{type:"dining_set_6",name:"Compact Extendable Dining Table (6 Seats)",w:.9,d:1.7},{type:"fridge",name:"\u0D07\u0D30\u0D1F\u0D4D\u0D1F\u0D35\u0D3E\u0D24\u0D3F\u0D7D \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",w:.72,d:.74},{type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",w:.6,d:2.3,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},{type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:.6,d:1.5,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},{type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",w:2.25,d:.6,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},{type:"kitchen_l",name:"L-\u0D06\u0D15\u0D43\u0D24\u0D3F\u0D2F\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:1.92,d:2.66},{type:"laundry_set",name:"Washing Machine + Rack",w:1.44,d:.68},{type:"plant",name:"Potted Plant",w:.48,d:.48},{type:"bookcase",name:"Timber Book Library",w:1.25,d:.22},{type:"desktop_desk",name:"Desktop Computer Workstation",w:.8,d:.52}],Tf={living:{notes:"Open living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},common_bath:{name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",notes:"Compact 1.10 \xD7 1.25 m guest WC in the living-room corner, with floor sunken 0.32 m below plinth level (step down inside D7)."},staircase:{notes:"Plan 2 uses the compact 1.56 m diameter spiral stair to the terrace. It stays north of the sunken corner WC and leaves the west 0.95 m walking route clear."},dining:{x0:.3,x1:3.45,y0:8.05,y1:11.25,notes:"Bright dining zone with extendable six-seat table and wide east window W2; open to the NE Kitchen with a full-width ceiling curtain track."},kitchen:{x0:.3,x1:3.45,y0:11.25,y1:14.3,notes:"\u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D15\u0D3F\u0D34\u0D15\u0D4D\u0D15\u0D7B U-\u0D30\u0D42\u0D2A \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D07\u0D1F\u0D24\u0D4D \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D32\u0D24\u0D4D \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D7B \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D30\u0D3F\u0D15\u0D3F\u0D32\u0D46 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D \u0D0E\u0D28\u0D4D\u0D28\u0D3F\u0D35 \u0D2A\u0D4D\u0D30\u0D24\u0D4D\u0D2F\u0D47\u0D15\u0D02 \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D35\u0D41\u0D28\u0D4D\u0D28\u0D24\u0D3E\u0D23\u0D4D. \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D24\u0D41\u0D31\u0D2A\u0D4D\u0D2A\u0D3F\u0D32\u0D42\u0D1F\u0D46 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D33\u0D4D\u0D33 \u0D35\u0D34\u0D3F \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28\u0D3F\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02. \u0D2D\u0D3F\u0D24\u0D4D\u0D24\u0D3F \u0D15\u0D28\u0D02 \u0D15\u0D41\u0D31\u0D1A\u0D4D\u0D1A\u0D41\u0D33\u0D4D\u0D33 \u0D09\u0D33\u0D4D\u0D33\u0D33\u0D35\u0D41\u0D15\u0D7E \u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D2F\u0D3F\u0D7D \u0D15\u0D3E\u0D23\u0D3E\u0D02."},kids_room:{x0:-3.45,x1:.15,y0:9.0334,y1:12.423,notes:"Bedroom 3 in the west private wing, sized to match Bedrooms 1 and 2; directly followed by Bath 3 and Laundry/Storage."},bath_3:{x0:-3.45,x1:-1.7,y0:12.523,y1:14.3,notes:"Ensuite Bath 3 at the NW corner, matching Baths 1 and 2 in clear internal size, with rear window W8 and west ventilator V2."},laundry_storage:{x0:-1.6,x1:.15,y0:12.523,y1:14.3,notes:"Laundry & Storage beside Bath 3; opens directly into the NE Kitchen and exits to the rear yard via D6."}},Oy=Dh.map(i=>Tf[i.id]?{...i,...Tf[i.id]}:i),By=Nh.filter(i=>i.id!=="part_din_bed3").map(i=>i.id==="spine_south"?{...i,y1:12.4}:i).concat([{id:"curtain_dining_kitchen",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1,height:2.55,curtain:!0}]),ky={D4:{id:"D4",label:"D4 (Bath 3)",wallId:"part_bed3_service",orientation:"H",x0:-3.1,x1:-2.35,y:12.45,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"start"},D5:{id:"D5",label:"D5 (Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.13,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},D6:{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-1.5,x1:-.6,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"start"}},Hy=Fh.filter(i=>!["D_KITCH","D8"].includes(i.id)).map(i=>ky[i.id]||i),zy={W3:{id:"W3",label:"W3 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D3E\u0D32\u0D15\u0D02)",wallId:"ext_east",orientation:"V",x:3.55,y0:12.25,y1:13.65,sill:1.05,height:1.15},W4:{id:"W4",label:"W4 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_north",orientation:"H",x0:1.85,x1:3.05,y:14.4,sill:1.05,height:1.15},W7:{id:"W7",label:"W7 (Bedroom 3)",wallId:"ext_west",orientation:"V",x:-3.55,y0:9.85,y1:11.45,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-3.2,x1:-1.9,y:14.4,sill:1.35,height:.85},V2:{id:"V2",label:"V2 (Bath 3 Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.3167,y1:13.9167,sill:1.75,height:.48}},Gy=Uh.map(i=>zy[i.id]||i).concat([{id:"W11",label:"W11 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.15,y1:12.2,sill:.9,height:1.35},{id:"W13",label:"W13 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:10.22,y1:11.02,sill:2.12,height:.58},{id:"W15",label:"W15 (Laundry)",wallId:"ext_north",orientation:"H",x0:-.35,x1:.1,y:14.4,sill:1.05,height:1.15}]),Vy={f_kitchen_hob:{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:.6,hy:12.55,w:.6,d:2.3,rotDeg:0,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},f_kitchen_sink:{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:3.15,hy:12.95,w:.6,d:1.5,rotDeg:0,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},f_kitchen_prep:{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:2.325,hy:14,w:2.25,d:.6,rotDeg:0,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},f_fridge:{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:1.7,hy:11.7,w:.72,d:.74,rotDeg:0},f_kids_bunk1:{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:-2.4,hy:10.92,w:2.05,d:1.62,rotDeg:0,colorKey:"kidsBlanket1"},f_kids_desk1:{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk 1",hx:-.2,hy:11.8,w:.6,d:.84,rotDeg:0},f_kids_ward1:{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:-2.8,hy:9.5,w:1.05,d:.6,rotDeg:180},f_bath3_wc:{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-3.04,hy:13.4,w:.76,d:.58,rotDeg:0},f_bath3_sink:{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-2.04,hy:13.4,w:.54,d:.6,rotDeg:0},f_laundry_set:{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-.72,hy:12.9,w:1.44,d:.68,rotDeg:0}},Wy=kh.map(i=>Vy[i.id]||{...i}).concat([{id:"f_kids_desk2",type:"desk",name:"Bedroom 3 Study Desk 2",hx:-.2,hy:10.75,w:.6,d:.84,rotDeg:0}]),Xy=new Set(["kids_room","bath_3","laundry_storage"]),Af={staircase:{name:"Stair Hall (To First Floor / Terrace)",shortName:"Stairs / Landing",notes:"Compact 1.80 m diameter spiral stair sits directly beside the living-room guest WC. Its 2.10 m square opening aligns through the first floor to the terrace, leaving the west hall route clear."},dining:{x0:.3,x1:3.45,y0:8.05,y1:12.4,notes:"Expanded bright dining zone (3.15 \xD7 4.35 m) extending north to align flush with the West Kitchen for a complete rectangular footprint; opens west into the Kitchen via D_KITCH with east window W2 and north window W4."},kitchen:{notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D6 \u0D35\u0D34\u0D3F \u0D2A\u0D3F\u0D7B\u0D35\u0D36\u0D24\u0D4D\u0D24\u0D46 \u0D2E\u0D41\u0D31\u0D4D\u0D31\u0D24\u0D4D\u0D24\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D02 \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."}},qy=Dh.filter(i=>!Xy.has(i.id)).map(i=>Af[i.id]?{...i,...Af[i.id]}:i),Yy=new Set(["part_bed3_service","part_bath3_laundry","part_din_bed3"]),Zy={ext_north:{id:"ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},ext_west:{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},ext_east:{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},spine_south:{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:12.4,exterior:!1}},$y=Nh.filter(i=>!Yy.has(i.id)).map(i=>Zy[i.id]||i),Ky=new Set(["D4","D5","D8"]),Jy={D6:{id:"D6",label:"D6 (Kitchen to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-3.28,x1:-2.43,y:12.5,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"}},jy=Fh.filter(i=>!Ky.has(i.id)).map(i=>Jy[i.id]||i),Qy=new Set(["W3","V2"]),ev={W2:{id:"W2",label:"W2 (Dining East)",wallId:"ext_east",orientation:"V",x:3.55,y0:9.1,y1:11.35,sill:.85,height:1.35},W4:{id:"W4",label:"W4 (Dining North)",wallId:"ext_north",orientation:"H",x0:1.15,x1:2.65,y:12.5,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D4D)",wallId:"ext_north",orientation:"H",x0:-2.15,x1:-.95,y:12.5,sill:1.05,height:1.15}},tv=Uh.filter(i=>!Qy.has(i.id)).map(i=>ev[i.id]||i),nv=new Set(["f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"]),iv={f_dining_6:{id:"f_dining_6",type:"dining_set_6",name:"Extendable 6-Seater Dining Table",hx:1.92,hy:10.25,w:.95,d:1.7,rotDeg:0}},sv=kh.filter(i=>!nv.has(i.id)).map(i=>iv[i.id]||{...i}),Lh="homeplan_active_plan",fa={plan1:{id:"plan1",title:"Plan 1",badge:"Plan 1 \u2022 West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)",storageKey:"homeplan_edits_v8_plan1",houseLengthM:14.5,rooms:Dh,walls:Nh,doors:Fh,windows:Uh,defaultFurniture:kh},plan2:{id:"plan2",title:"Plan 2",badge:"Plan 2 \u2022 Equal Bedrooms (130.6 sf) + NE Kitchen (103.4 sf)",storageKey:"homeplan_edits_v8_plan2",houseLengthM:14.5,rooms:Oy,walls:By,doors:Hy,windows:Gy,defaultFurniture:Wy},plan3:{id:"plan3",title:"Plan 3",badge:"Plan 3 \u2022 Ground: 2 Bed / First: 3 Ensuite Beds (7.30 \xD7 12.60 m)",storageKey:"homeplan_edits_v8_plan3",houseLengthM:12.6,rooms:qy,walls:$y,doors:jy,windows:tv,defaultFurniture:sv}}});function pa(i=0,e=0){let t=qi.openingHalfM,n=qi.hx+i,s=qi.hy+e;return{x0:n-t,x1:n+t,y0:s-t,y1:s+t,label:"Spiral stair opening \xB7 trim beams"}}function ma(i=0,e=0){let t=pa(i,e),n={x0:.3,x1:3.45,y0:4.8,y1:Math.max(8.1,t.y1)},s={x0:.3,x1:3.45,y0:n.y1,y1:10.5},r=[{x0:n.x0,x1:t.x0,y0:n.y0,y1:n.y1},{x0:t.x0,x1:n.x1,y0:n.y0,y1:t.y0},{x0:t.x0,x1:n.x1,y0:t.y1,y1:n.y1},{x0:t.x1,x1:n.x1,y0:t.y0,y1:t.y1}].filter(o=>o.x1-o.x0>.01&&o.y1-o.y0>.01),a=r.reduce((o,h)=>o+(h.x1-h.x0)*(h.y1-h.y0),0);return{opening:t,landing:n,northLanding:s,landingRects:r,landingAreaM2:a}}function Nf(i=0,e=0){return ma(i,e).landingRects}function Uf(i,e,t={x:0,y:0}){let n=[{label:"A",x:-3.65+.254/2},{label:"B",x:.225},{label:"C",x:3.65-.254/2}],s=3.609,r=5.509,a=8.991,h=(e<=13?[.254/2,s,r,a,e-.254/2]:[.254/2,s,r,a,11.2,e-.254/2]).map((u,l)=>({label:String(l+1),y:u}));return{xAxes:n,yAxes:h,stairOpening:i==="plan3"?pa(t.x,t.y):{x0:1.47,x1:3.23,y0:6.15,y1:7.91,label:"Spiral opening \xB7 trim beams"}}}var qi,rv,Xi,ft,Ff,Of=Qi(()=>{Ih();qi={hx:2.25,hy:7.05,radiusM:.9,innerRadiusM:.11,openingHalfM:1.05,treadCount:17};rv=pa(),Xi=ma(),ft={id:"plan3-upper",title:"Plan 3 \xB7 First Floor over Kitchen Wing",lengthM:12.6,stairOpening:rv,rooms:[{id:"upper_bed1",name:"Bedroom 1",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#e2ecdf",areaM2:12.12},{id:"upper_bath1",name:"Ensuite 1",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bath2",name:"Ensuite 2",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bed2",name:"Bedroom 2",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",areaM2:12.12},{id:"upper_bed3",name:"Bedroom 3",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#eae0f0",areaM2:12.12},{id:"upper_bath3",name:"Ensuite 3",x0:.3,x1:2.05,y0:10.623,y1:12.4,color:"#d4ebf2",areaM2:3.15},{id:"upper_lounge",name:"Open Hall / Lounge",x0:.3,x1:3.45,y0:.2,y1:4.68,color:"#e5ead8",areaM2:14.11},{id:"upper_landing",name:"Stair Hall / Landing",...Xi.landing,floorRects:Xi.landingRects,labelHx:.7,labelHy:6.43,color:"#ebe4d6",areaM2:+Xi.landingAreaM2.toFixed(2)},{id:"upper_north_landing",name:"Open Hall \xB7 Bedroom Access",...Xi.northLanding,color:"#e5ead8",areaM2:+(Xi.northLanding.x1-Xi.northLanding.x0)*(Xi.northLanding.y1-Xi.northLanding.y0)},{id:"upper_linen",name:"Open Hall / Reading Nook",x0:2.15,x1:3.45,y0:10.6,y1:12.4,color:"#efe7d6",areaM2:2.34}],walls:[{id:"u_ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"u_ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},{id:"u_ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},{id:"u_ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},{id:"u_spine",x0:.15,y0:.2,x1:.3,y1:12.4},{id:"u_bath_row_south",x0:-3.45,y0:3.559,x1:.15,y1:3.659},{id:"u_bath_row_north",x0:-3.45,y0:5.459,x1:.15,y1:5.559},{id:"u_bath_split",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667},{id:"u_bed2_north",x0:-3.45,y0:8.941,x1:.15,y1:9.041},{id:"u_bed3_bath_south",x0:.3,y0:10.523,x1:2.05,y1:10.623},{id:"u_bed3_bath_east",x0:2.05,y0:10.6,x1:2.15,y1:12.4}],doors:[{id:"U-D1",label:"Bedroom 1",wallId:"u_spine",orientation:"V",x:.225,y0:2.42,y1:3.3},{id:"U-D2",label:"Ensuite 1",wallId:"u_bath_row_south",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167},{id:"U-D3",label:"Ensuite 2",wallId:"u_bath_row_north",orientation:"H",x0:-1.15,x1:-.4,y:5.5167},{id:"U-D4",label:"Bedroom 2",wallId:"u_spine",orientation:"V",x:.225,y0:6.12,y1:7},{id:"U-D5",label:"Bedroom 3",wallId:"u_spine",orientation:"V",x:.225,y0:9.15,y1:10.03},{id:"U-D6",label:"Ensuite 3",wallId:"u_spine",orientation:"V",x:.225,y0:10.76,y1:11.52}],windows:[{id:"U-W0",label:"Family Lounge",wallId:"u_ext_south",orientation:"H",x0:.72,x1:2.78,y:.1,sill:.85,height:1.5},{id:"U-W1",label:"Bed 1",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:.95,y1:2.55,sill:.9,height:1.35},{id:"U-W2",label:"Bath 1 high vent",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:4,y1:4.75,sill:1.45,height:.45},{id:"U-W3",label:"Bed 2",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:6.25,y1:7.85,sill:.9,height:1.35},{id:"U-W4",label:"Bed 3",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:9.65,y1:11.25,sill:.9,height:1.35},{id:"U-W5",label:"Bath 3 high vent",wallId:"u_ext_north",orientation:"H",x0:.72,x1:1.42,y:12.5,sill:1.55,height:.45},{id:"U-W6",label:"Landing",wallId:"u_ext_east",orientation:"V",x:3.55,y0:8.55,y1:9.85,sill:1,height:1.25}],wetStack:{x0:1.72,x1:2.02,y0:11.95,y1:12.25,label:"Soil / vent stack"},bath2Vent:{x0:-.15,x1:.15,y0:4.2,y1:4.5,label:"Exhaust duct to roof"},beds:[{id:"bed1",x0:-2.95,x1:-.9,y0:.95,y1:2.57},{id:"bed2",x0:-2.95,x1:-.9,y0:6.15,y1:7.77},{id:"bed3",x0:-2.95,x1:-.9,y0:9.6,y1:11.22}],fixtures:[{type:"wc",x0:-3.34,x1:-2.58,y0:4.38,y1:4.96},{type:"sink",x0:-2.34,x1:-1.8,y0:3.92,y1:4.52},{type:"wc",x0:-1.49,x1:-.73,y0:4.38,y1:4.96},{type:"sink",x0:-.55,x1:-.01,y0:3.92,y1:4.52},{type:"wc",x0:.4,x1:1.16,y0:11.32,y1:11.9},{type:"sink",x0:1.4,x1:1.94,y0:11.54,y1:12.14}]},Ff=ft.walls;ft.walls=Il(Ff,ft.lengthM);ft.rooms=Ll(ft.rooms,Ff,ft.walls);ft.doors=ar(ft.doors,ft.walls);ft.windows=ar(ft.windows,ft.walls);ft.wallThicknessM=.254;ft.wallAreaSqM=Dl(ft.walls,{bounds:{x0:-3.65,x1:3.65,y0:0,y1:ft.lengthM},exclusions:[ft.stairOpening,...Nl(ft.doors)]})});function Bf(i){if("serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")){let n=!!navigator.serviceWorker.controller,s=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{!n||s||(s=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update().catch(()=>{})).catch(()=>{})})}let e=document.getElementById(i);if(!e)return;let t=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),t=n,e.classList.remove("hidden")}),e.addEventListener("click",async()=>{if(t){t.prompt();let{outcome:n}=await t.userChoice;n==="accepted"&&e.classList.add("hidden"),t=null}}),window.addEventListener("appinstalled",()=>{e.classList.add("hidden"),t=null})}var kf=Qi(()=>{});var bv=hp(()=>{Rh();bf();Df();Of();kf();Bf("btn-install-app");var Yl=Tt.depthM/2,Ye=If();zh(Ye);var It=_s(Ye),Qe=Gh(Ye),Un=[],Vf="homeplan_unit_mode";function av(){let i=localStorage.getItem(Vf);return["both","ft","m"].includes(i)?i:"both"}function Yt(i){return ie.unitMode==="m"?`${i.toFixed(2)} m`:ie.unitMode==="ft"?Oh(i):`${i.toFixed(2)} m (${Oh(i)})`}function ri(i,e){let t=Number(e).toLocaleString(void 0,{maximumFractionDigits:1});return ie.unitMode==="m"?`${i.toFixed(2)} m\xB2`:ie.unitMode==="ft"?`${t} sq.ft`:`${t} sq.ft (${i.toFixed(2)} m\xB2)`}function qh(i){return`${i<0?"\u2212":"+"}${Yt(Math.abs(i))}`}function yn(i){let e=Dn[i],t=Qe.architecture?.[i]||e;return{x:t.hx-e.hx,y:t.hy-e.hy}}function Zl(){let i=yn("stair"),e=Ye==="plan3"?qi:Rf;return{...e,hx:e.hx+i.x,hy:e.hy+i.y}}function Wf(i,e,t,n,s,r){let a=r.radiusM,o=r.innerRadiusM||.13,h=r.treadCount,u=(s-.02)/h,l=Math.PI,c=St(e,t),p=Math.PI*2/h;for(let d=0;d<h;d++){let m=l+d*p,x=l+(d+1)*p,M=new Oi;M.moveTo(o*Math.cos(m),o*Math.sin(m)),M.lineTo(a*Math.cos(m),a*Math.sin(m)),M.absarc(0,0,a,m,x,!1),M.lineTo(o*Math.cos(x),o*Math.sin(x)),M.absarc(0,0,o,x,m,!0),M.closePath();let y=new Gr(M,{depth:.085,bevelEnabled:!1,curveSegments:8});y.rotateX(-Math.PI/2);let A=new ee(y,d%2?T.woodMed:T.woodLight);A.position.set(c.x,n+(d+1)*u-.085,c.z),A.scale.x=ie.mirrorX?-1:1,A.castShadow=!0,A.receiveShadow=!0,i.add(A)}let f=s-.02,g=new ee(new Ge(o*.85,o*.85,f,24),T.frame);g.position.set(c.x,n+f/2,c.z),g.castShadow=!0,g.receiveShadow=!0,i.add(g);function v(d){let m=[],x=h*5,M=.12,y=.88;for(let _=0;_<=x;_++){let S=M+_/x*(y-M),D=l+S*Math.PI*2,R=St(e+d*Math.cos(D),t+d*Math.sin(D));m.push(new F(R.x,n+S*f+.94,R.z))}let A=new Xs(m),b=new ee(new Wr(A,x,.022,8,!1),T.frame);b.castShadow=!0,i.add(b)}v(a-.08),v(o+.07);for(let d=2;d<h-2;d+=2){let m=(d+1)/h,x=l+m*Math.PI*2,M=St(e+(a-.08)*Math.cos(x),t+(a-.08)*Math.sin(x)),y=new ee(new je(.025,.9,.025),T.frame);y.position.set(M.x,n+m*f+.45,M.z),y.castShadow=!0,i.add(y)}}function Xf(i){if(!i.id.startsWith("cbath_"))return i;let e=yn("commonBath");return{...i,x0:i.x0+e.x,x1:i.x1+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function qf(i){if(i.id==="W16"){let t=yn("commonBath");return{...i,y0:i.y0+t.y,y1:i.y1+t.y}}if(i.id!=="D7")return{...i};let e=yn("commonBath");return i.orientation==="H"?{...i,x0:i.x0+e.x,x1:i.x1+e.x,y:i.y+e.y}:{...i,x:i.x+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function jh(i){let e=qf(i),t=Qe.openings?.[i.id]?.offsetM||0;return e.orientation==="H"?(e.x0+=t,e.x1+=t):(e.y0+=t,e.y1+=t),e}function Vh(i){return jh(i)}function Wh(i){return jh(i)}function ov(i,e){let t=[...It.doors,...It.windows].find(x=>x.id===i);if(!t)return;let n=qf(t),s=Xf(It.walls.find(x=>x.id===t.wallId)),r=t.orientation==="H",a=r?"x0":"y0",o=r?"x1":"y1",h=r?s.x0:s.y0,u=r?s.x1:s.y1,l=n[o]-n[a],c=[...It.doors,...It.windows].filter(x=>x.wallId===t.wallId&&x.id!==i).map(jh).sort((x,M)=>x[a]-M[a]),p=.1,f=[],g=h+.05;c.forEach(x=>{let M=x[a]-l-p;M>=g&&f.push([g,M]),g=Math.max(g,x[o]+p)});let v=u-l-.05;if(v>=g&&f.push([g,v]),!f.length)return;let d=n[a]+e,m=f.map(([x,M])=>Math.max(x,Math.min(M,d))).sort((x,M)=>Math.abs(x-d)-Math.abs(M-d))[0];Qe.openings||={},Qe.openings[i]={offsetM:+(m-n[a]).toFixed(2)}}function Zn(){Un.push(JSON.stringify(Qe)),Un.length>30&&Un.shift()}var ie={mirrorX:!1,buildingView:"all",showStructure:!1,roofMode:"full",showYard:!0,showFurniture:!0,showLabels:!0,unitMode:av(),lighting:"day",selectedRoomId:null,editMode:!1,snapGrid:!0,selectedFurnitureId:null};function St(i,e,t=ie.mirrorX){let n=(t?-i:i)+Qe.housePlacement.xOffsetM,s=Qe.housePlacement.yOffsetM+e;return{x:n,z:Yl-s}}function kl(i,e,t=ie.mirrorX){let n=i-Qe.housePlacement.xOffsetM,s=t?-n:n,r=Yl-e-Qe.housePlacement.yOffsetM;return{hx:s,hy:r}}function Mi(i,e){return{x:i,z:Yl-e}}var Yn=document.getElementById("viewport"),ga=document.getElementById("labels-layer"),qn=document.getElementById("room-card"),Hf=document.getElementById("compass-needle"),_n=new Ar;_n.background=new Je(14412020);_n.fog=new Tr(14412020,.0085);var xn=new ln(45,Yn.clientWidth/Yn.clientHeight,.1,200);xn.position.set(17.5,16.5,22.5);var Bt=new Tl({antialias:!0,powerPreference:"high-performance"});Bt.setSize(Yn.clientWidth,Yn.clientHeight);Bt.setPixelRatio(Math.min(window.devicePixelRatio,2));Bt.shadowMap.enabled=!0;Bt.shadowMap.type=Uo;Bt.toneMapping=ta;Bt.toneMappingExposure=1.08;Yn.appendChild(Bt.domElement);var Ut=new Pl(xn,Bt.domElement);Ut.enableDamping=!0;Ut.dampingFactor=.06;Ut.maxPolarAngle=Math.PI/2-.03;Ut.minDistance=4;Ut.maxDistance=55;Ut.target.set(-2.2,1,-.5);var Hl=new qr(16186367,8162159,.78);_n.add(Hl);var Ot=new Ks(16774885,1.45);Ot.position.set(16,26,14);Ot.castShadow=!0;Ot.shadow.mapSize.width=2048;Ot.shadow.mapSize.height=2048;Ot.shadow.camera.near=2;Ot.shadow.camera.far=70;var $l=18;Ot.shadow.camera.left=-$l;Ot.shadow.camera.right=$l;Ot.shadow.camera.top=$l;Ot.shadow.camera.bottom=-$l;Ot.shadow.bias=-5e-4;_n.add(Ot);var Yf=new Ks(13230079,.35);Yf.position.set(-14,12,-14);_n.add(Yf);var ya=[];function lr(i,e,t=.45){let n=new $r(16768944,t,9.5,1.6),s=St(i,e,!1);n.position.set(s.x,Ue.plinthHeightM+2.65,s.z),n.userData={hx:i,hy:e,baseIntensity:t},_n.add(n),ya.push(n)}lr(1.85,2.6,.4);lr(1.85,7.5,.4);lr(1.85,12.8,.35);lr(-1.65,2.7,.35);lr(-1.65,11.6,.35);lr(1.9,-.8,.3);function xa(i,e,t=6,n=6){let s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,256,256);let a=256/t;for(let h=0;h<t;h++)for(let u=0;u<t;u++){let l=Math.floor((Math.random()-.5)*n);r.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`,r.fillRect(h*a,u*a,a,a)}r.strokeStyle=e,r.lineWidth=2;for(let h=0;h<=t;h++)r.beginPath(),r.moveTo(h*a,0),r.lineTo(h*a,256),r.stroke(),r.beginPath(),r.moveTo(0,h*a),r.lineTo(256,h*a),r.stroke();let o=new os(s);return o.wrapS=o.wrapT=Di,o.colorSpace=tn,o}function zf(i="#b88656",e="#946338"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=32){n.strokeStyle=e,n.lineWidth=2,n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke(),n.fillStyle="rgba(0,0,0,0.03)";for(let a=0;a<14;a++)n.fillRect(Math.random()*256,r+Math.random()*28,30+Math.random()*60,1.5)}let s=new os(t);return s.wrapS=s.wrapT=Di,s.colorSpace=tn,s}function lv(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4f5a65",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"#444e58":"#586470",e.fillRect(0,n,256,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,n+14,256,2);for(let n=0;n<256;n+=32)e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(n,0,2,256);let t=new os(i);return t.wrapS=t.wrapT=Di,t.repeat.set(4,4),t.colorSpace=tn,t}var T={extWall:new Ce({color:16052714,roughness:.85}),intWall:new Ce({color:16447472,roughness:.88}),plinth:new Ce({color:7370106,roughness:.92}),woodDark:new Ce({color:6044708,roughness:.65}),woodMed:new Ce({color:10185539,roughness:.62}),woodLight:new Ce({color:13808780,roughness:.7}),screenWood:new Ce({color:8213299,roughness:.58}),curtain:new Ce({color:14207152,roughness:.9,side:cn}),walkway:new Ce({color:12178675,transparent:!0,opacity:.24,roughness:.85,depthWrite:!1}),glass:new Zs({color:10212074,transparent:!0,opacity:.42,roughness:.08,metalness:.1,reflectivity:.9}),frame:new Ce({color:2896440,roughness:.45,metalness:.35}),granite:new Ce({color:2435116,roughness:.25,metalness:.15}),cabinet:new Ce({color:15130579,roughness:.55}),steel:new Ce({color:13620956,roughness:.28,metalness:.82}),ceramic:new Ce({color:16777215,roughness:.18}),sofaFabric:new Ce({color:6058624,roughness:.9}),sofaCushion:new Ce({color:14261094,roughness:.85}),bedLinen:new Ce({color:15660023,roughness:.92}),bedBlanket:new Ce({color:4746114,roughness:.88}),kidsBlanket1:new Ce({color:6458228,roughness:.88}),kidsBlanket2:new Ce({color:12745576,roughness:.88}),rug:new Ce({color:14208962,roughness:.96}),roofMain:new Ce({map:lv(),roughness:.72,metalness:.08,side:cn}),roofCutaway:new Ce({color:5398894,transparent:!0,opacity:.24,roughness:.5,depthWrite:!1,side:cn}),roofWire:new Fi({color:3886430,wireframe:!0,transparent:!0,opacity:.45}),fascia:new Ce({color:15262940,roughness:.6}),grass:new Ce({color:8233826,roughness:.95}),paver:new Ce({map:xa("#b8afa4","#948b80",4,14),roughness:.9}),asphalt:new Ce({color:3817285,roughness:.94}),compound:new Ce({color:14209992,roughness:.88}),brass:new Ce({color:13938487,roughness:.25,metalness:.85}),chrome:new Ce({color:15265266,roughness:.14,metalness:.92}),tvScreen:new Ce({color:724759,roughness:.12,metalness:.4}),lampShade:new Ce({color:16511968,emissive:16765578,emissiveIntensity:.45,roughness:.7}),mirror:new Ce({color:14282231,roughness:.06,metalness:.92}),pillowAccent:new Ce({color:13139285,roughness:.85}),bookBlue:new Ce({color:3497085,roughness:.7}),bookGreen:new Ce({color:6062964,roughness:.7}),carBody:new Zs({color:2902635,roughness:.22,metalness:.55,clearcoat:.8}),tire:new Ce({color:1777186,roughness:.88}),ridgeCap:new Ce({color:3686730,roughness:.55})},ii={tile_warm:new Ce({map:xa("#ebe3d5","#cfc5b4",5,10),roughness:.45}),tile_slate:new Ce({map:xa("#cfd4d8","#adb4ba",6,8),roughness:.45}),tile_bath:new Ce({map:xa("#dce8ee","#b6cad4",8,8),roughness:.35}),wood:new Ce({map:zf("#a9784c","#855832"),roughness:.52}),wood_light:new Ce({map:zf("#cba173","#a67d52"),roughness:.55}),porch:new Ce({map:xa("#cbbba6","#a89782",4,12),roughness:.7})},Qt=new Ft,Xe=new Ft,nn=new Ft,jt=new Ft,Si=new Ft,Vl=new Ft;_n.add(Qt,Xe,nn,jt,Si,Vl);var va=[],Yh=[],Zh=[],or=[];function Te(i,e,t,n,s,r,a,o,h=!0,u=!0){let l=St(e,n),c=St(t,s),p=Math.min(l.x,c.x),f=Math.max(l.x,c.x),g=Math.min(l.z,c.z),v=Math.max(l.z,c.z),d=Math.max(.01,f-p),m=Math.max(.01,v-g),x=Math.max(.01,a-r),M=new ee(new je(d,x,m),o);return M.position.set((p+f)/2,(r+a)/2,(g+v)/2),M.castShadow=h,M.receiveShadow=u,i.add(M),M}function cv(){if(nn.clear(),Ye!=="plan3")return;let i=Ue.plinthHeightM+Ue.wallHeightM,e=.18,t=Ue.wallHeightM,n=yn("stair"),s=ma(n.x,n.y),r=s.opening;[[-3.65,3.65,0,r.y0],[-3.65,3.65,r.y1,ft.lengthM],[-3.65,r.x0,r.y0,r.y1],[r.x1,3.65,r.y0,r.y1]].forEach(([b,_,S,D])=>{_-b>.01&&D-S>.01&&Te(nn,b,_,S,D,i-e,i,T.plinth,!0,!0)});let a={"#e2ecdf":ii.wood_light,"#eae0f0":ii.wood_light,"#d4ebf2":ii.tile_bath,"#ebe4d6":ii.tile_warm,"#e5ead8":ii.tile_warm,"#efe7d6":ii.tile_slate};ft.rooms.forEach(b=>{(b.id==="upper_landing"?Nf(n.x,n.y):b.id==="upper_north_landing"?[s.northLanding]:b.floorRects||[{x0:b.x0,x1:b.x1,y0:b.y0,y1:b.y1}]).forEach(S=>{Te(nn,S.x0,S.x1,S.y0,S.y1,i+.002,i+.025,a[b.color]||ii.tile_warm,!1,!0)})});let o=[...ft.doors,...ft.windows];ft.walls.forEach(b=>{let _=b.x1-b.x0>=b.y1-b.y0,S=_?b.x0:b.y0,D=_?b.x1:b.y1,R=o.filter(U=>U.wallId===b.id).map(U=>({opening:U,start:_?U.x0:U.y0,end:_?U.x1:U.y1})).sort((U,I)=>U.start-I.start),C=(U,I,k=i,W=i+t)=>{I-U<.01||W-k<.01||(_?Te(nn,U,I,b.y0,b.y1,k,W,b.exterior?T.extWall:T.intWall):Te(nn,b.x0,b.x1,U,I,k,W,b.exterior?T.extWall:T.intWall))},L=S;R.forEach(({opening:U,start:I,end:k})=>{C(L,I),U.sill!==void 0?(C(I,k,i,i+U.sill),C(I,k,i+U.sill+U.height,i+t),_?Te(nn,I,k,b.y0+.035,b.y1-.035,i+U.sill+.08,i+U.sill+U.height-.08,T.glass,!1,!1):Te(nn,b.x0+.035,b.x1-.035,I,k,i+U.sill+.08,i+U.sill+U.height-.08,T.glass,!1,!1)):C(I,k,i+2.1,i+t),L=Math.max(L,k)}),C(L,D)}),ft.beds.forEach(b=>{Te(nn,b.x0-.04,b.x1+.04,b.y0-.04,b.y1+.04,i+.03,i+.14,T.woodMed,!0,!1),Te(nn,b.x0,b.x1,b.y0,b.y1,i+.14,i+.3,new Ce({color:16317180,roughness:.8}),!1,!0),Te(nn,b.x0+.12,b.x1-.12,b.y0+.12,b.y0+.5,i+.3,i+.36,new Ce({color:14870768,roughness:.9}),!1,!1)}),ft.fixtures.forEach(b=>{let _=new Ce({color:16317180,roughness:.28});Te(nn,b.x0,b.x1,b.y0,b.y1,i+.03,i+.27,_,!1,!0)});let h=ft.wetStack,u=St((h.x0+h.x1)/2,(h.y0+h.y1)/2),l=t*2+Ue.plinthHeightM,c=new ee(new Ge(.045,.045,l,12),new Ce({color:11817737,roughness:.65}));c.position.set(u.x,l/2+.05,u.z),nn.add(c);let p=ft.bath2Vent,f=St((p.x0+p.x1)/2,(p.y0+p.y1)/2),g=t+.55,v=new ee(new Ge(.035,.035,g,10),new Ce({color:947344,roughness:.7}));v.position.set(f.x,i+g/2,f.z),nn.add(v);let d=i+.025,m=i+1.02,x=.48,M=qi.hy+n.y-x,y=qi.hy+n.y+x;[[r.x0,r.x1,r.y0-.04,r.y0+.035],[r.x0,r.x1,r.y1-.035,r.y1+.04],[r.x1-.035,r.x1+.04,r.y0,r.y1],[r.x0-.04,r.x0+.035,r.y0,M],[r.x0-.04,r.x0+.035,y,r.y1]].forEach(([b,_,S,D])=>Te(nn,b,_,S,D,d,m,T.frame,!1,!1));let A=Zl();Wf(nn,A.hx,A.hy,i+.02,t-.02,A)}function hv(){Si.clear();let i=It.houseLengthM||Ue.lengthM,e=Uf(Ye,i,yn("stair")),t=new Ce({color:561586,metalness:.25,roughness:.52}),n=new Ce({color:3359061,metalness:.18,roughness:.58}),s=Ue.plinthHeightM,r=Ue.plinthHeightM+Ue.wallHeightM,a=r+Ue.wallHeightM,o=Ye==="plan3"?a:r,h=Ye==="plan3"?[r,a]:[r],u=.2;e.xAxes.forEach(l=>e.yAxes.forEach(c=>{Te(Si,l.x-u/2,l.x+u/2,c.y-u/2,c.y+u/2,s,o,t,!1,!1)})),h.forEach(l=>{let c=l-.12,p=l+.06;e.yAxes.forEach(g=>{for(let v=0;v<e.xAxes.length-1;v++){let d=e.xAxes[v].x,m=e.xAxes[v+1].x;g.y>e.stairOpening.y0&&g.y<e.stairOpening.y1&&d<e.stairOpening.x1&&m>e.stairOpening.x0?(e.stairOpening.x0>d&&Te(Si,d,Math.min(m,e.stairOpening.x0),g.y-.09,g.y+.09,c,p,n,!1,!1),e.stairOpening.x1<m&&Te(Si,Math.max(d,e.stairOpening.x1),m,g.y-.09,g.y+.09,c,p,n,!1,!1)):Te(Si,d,m,g.y-.09,g.y+.09,c,p,n,!1,!1)}}),e.xAxes.forEach(g=>{for(let v=0;v<e.yAxes.length-1;v++)Te(Si,g.x-.09,g.x+.09,e.yAxes[v].y,e.yAxes[v+1].y,c,p,n,!1,!1)});let f=e.stairOpening;[[f.x0-.09,f.x1+.09,f.y0-.09,f.y0+.09],[f.x0-.09,f.x1+.09,f.y1-.09,f.y1+.09],[f.x0-.09,f.x0+.09,f.y0,f.y1],[f.x1-.09,f.x1+.09,f.y0,f.y1]].forEach(([g,v,d,m])=>Te(Si,g,v,d,m,c,p,new Ce({color:15357964,roughness:.6}),!1,!1))})}function dv(){Qt.clear();let i=new ee(new hs(140,140),new Ce({color:12963256,roughness:.98}));i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,Qt.add(i);let e=new Oi,t=Mi(Tt.corners[0].x,Tt.corners[0].y),n=Mi(Tt.corners[1].x,Tt.corners[1].y),s=Mi(Tt.corners[2].x,Tt.corners[2].y),r=Mi(Tt.corners[3].x,Tt.corners[3].y);e.moveTo(t.x,-t.z),e.lineTo(n.x,-n.z),e.lineTo(s.x,-s.z),e.lineTo(r.x,-r.z),e.closePath();let a=new Vr(e),o=new ee(a,T.grass);o.rotation.x=-Math.PI/2,o.position.y=0,o.receiveShadow=!0,Qt.add(o);let h=[t,n,s,r,t].map(S=>new F(S.x,.03,S.z)),u=new Vs(new Vt().setFromPoints(h),new as({color:16044894,linewidth:2}));Qt.add(u);let l=new ee(new je(4.4,.06,32),T.asphalt);l.position.set(-7.15,-.01,0),l.rotation.y=-.0175,l.receiveShadow=!0,Qt.add(l);for(let S=-13;S<=13;S+=3){let D=new ee(new je(.14,.015,1.5),new Ce({color:15787702}));D.position.set(-7.15+S*.0175,.025,S),Qt.add(D)}let c=new ee(new je(22,.06,4.2),T.asphalt);c.position.set(-1.5,-.01,Yl+2.3),c.receiveShadow=!0,Qt.add(c);let p=Math.min(-1.6,-(Qe.housePlacement.yOffsetM-.15)),f=St(Ue.porchX0-.4,p),g=St(Ue.porchX1+.2,0),v=Math.abs(g.x-f.x),d=Math.abs(g.z-f.z),m=new ee(new je(v,.04,d),T.paver);m.position.set((f.x+g.x)/2,.02,(f.z+g.z)/2),m.receiveShadow=!0,Qt.add(m);function x(S,D,R=1.25,C=.16){let L=D.x-S.x,U=D.z-S.z,I=Math.hypot(L,U),k=new ee(new je(I,R,C),T.compound);k.position.set((S.x+D.x)/2,R/2,(S.z+D.z)/2),k.rotation.y=-Math.atan2(U,L),k.castShadow=!0,k.receiveShadow=!0,Qt.add(k)}x(n,s),x(s,r),x(r,t);let M=Mi(-1.2,0),y=Mi(2.8,0);if(x(t,M),x(y,n),[M,y].forEach((S,D)=>{let R=new ee(new je(.35,1.75,.35),T.plinth);R.position.set(S.x,.875,S.z),R.castShadow=!0,Qt.add(R);let C=new ee(new je(.24,.14,.24),T.lampShade);C.position.set(S.x,1.82,S.z),Qt.add(C);let L=new Ft,U=new ee(new je(1.65,1.35,.05),T.frame);U.position.set(D===0?.82:-.82,.72,0),U.castShadow=!0,L.add(U),L.position.set(S.x,0,S.z),L.rotation.y=D===0?-1.35:1.35,Qt.add(L)}),Math.max(0,Qe.housePlacement.yOffsetM-Ue.porchDepthM)>=3.8){let S=new Ft,D=new ee(new je(1.74,.52,4.15),T.carBody);D.position.y=.44,D.castShadow=!0,S.add(D);let R=new ee(new je(1.48,.48,2.15),T.carBody);R.position.set(0,.9,-.15),R.castShadow=!0,S.add(R);let C=new ee(new je(1.42,.42,2.22),T.glass);C.position.set(0,.9,-.15),S.add(C),[[-.86,1.25],[.86,1.25],[-.86,-1.25],[.86,-1.25]].forEach(([U,I])=>{let k=new ee(new Ge(.3,.3,.22,18),T.tire);k.rotation.z=Math.PI/2,k.position.set(U,.3,I),k.castShadow=!0,S.add(k);let W=new ee(new Ge(.18,.18,.23,12),T.chrome);W.rotation.z=Math.PI/2,W.position.set(U,.3,I),S.add(W)}),[-.6,.6].forEach(U=>{let I=new ee(new je(.28,.1,.04),T.lampShade);I.position.set(U,.5,-2.08),S.add(I);let k=new ee(new je(.28,.1,.04),new Ce({color:13378082,emissive:5570560}));k.position.set(U,.52,2.08),S.add(k)});let L=St((Ue.porchX0+Ue.porchX1)/2-.15,-Ue.porchDepthM-2.35);S.position.set(L.x,.04,L.z),Qt.add(S)}let b=new Ce({color:4947262,roughness:.9});[[-3.6,.9],[-2.9,.9],[-2.2,.9],[3.6,.9]].forEach(([S,D])=>{let R=Mi(S,D),C=new ee(new cs(.36,1),b);C.scale.set(1.2,.75,1),C.position.set(R.x,.24,R.z),C.castShadow=!0,Qt.add(C)});function _(S,D,R=1){let C=Mi(S,D),L=new Ft,U=new ee(new Ge(.11*R,.16*R,1.8*R,8),T.woodDark);U.position.y=.9*R,U.castShadow=!0,L.add(U);let I=new Ce({color:5209922,roughness:.85}),k=new Ce({color:6461009,roughness:.85}),W=new ee(new cs(1.05*R,1),I);W.position.y=2.4*R,W.castShadow=!0,L.add(W);let z=new ee(new cs(.78*R,1),k);z.position.set(.45*R,2.05*R,.25*R),z.castShadow=!0,L.add(z),L.position.set(C.x,0,C.z),Qt.add(L)}_(-3.5,2.2,1.05),_(3.5,23,1.15),_(-3.8,22.8,.95),_(3.95,1.25,.65)}function uv(){Xe.clear(),va.length=0,Yh.length=0,Zh.length=0;let i=Ue.plinthHeightM,e=Ue.wallHeightM,t=It.houseLengthM||Ue.lengthM,n=yn("commonBath"),s=.32,r=2.35+n.x,a=3.45+n.x,o=4.8+n.y,h=6.05+n.y;[[-3.65,3.65,0,o],[-3.65,3.65,h,t],[-3.65,r,o,h],[a,3.65,o,h]].forEach(([d,m,x,M])=>{Te(Xe,d,m,x,M,0,i,T.plinth)}),Te(Xe,r,a,o,h,0,i-s,T.plinth),Te(Xe,vt.x0,vt.x1,vt.y0,vt.y1,0,i-.04,T.plinth);for(let d=0;d<3;d++){let m=vt.y0-(d+1)*.3,x=vt.y0-d*.3,M=(i-.04)*((3-d)/3.4);Te(Xe,vt.x0+.5,vt.x1-.5,m,x,0,M,T.paver)}let u=Te(Xe,vt.x0+.05,vt.x1-.05,vt.y0+.05,vt.y1,i-.04,i-.01,ii.porch,!1,!0);u.userData={roomId:"porch"},va.push(u);let l=.24;Te(Xe,vt.x0+.05,vt.x0+.05+l,vt.y0+.05,vt.y0+.05+l,i-.02,i+2.75,T.extWall),Te(Xe,vt.x1-.05-l,vt.x1-.05,vt.y0+.05,vt.y0+.05+l,i-.02,i+2.75,T.extWall),It.rooms.forEach(d=>{let m=d.id==="common_bath"?yn("commonBath"):{x:0,y:0},x={...d,x0:d.x0+m.x,x1:d.x1+m.x,y0:d.y0+m.y,y1:d.y1+m.y},M=ii[x.floorType].clone();M.map&&(M.map=M.map.clone(),M.map.needsUpdate=!0,M.map.repeat.set((x.x1-x.x0)/1.8,(x.y1-x.y0)/1.8));let y=x.id==="common_bath",A=y?i-s:i,b=Te(Xe,x.x0,x.x1,x.y0,x.y1,A,A+.02,M,!1,!0);b.userData={roomId:x.id,baseColor:M.color.getHex()},va.push(b),y&&(Te(Xe,x.x0+.14,x.x1-.12,x.y0,x.y0+.2,A+.02,i-s/2,T.woodMed,!1,!0),Te(Xe,x.x1-.015,x.x1,x.y0,x.y1,A+.02,i,T.intWall,!1,!0))}),Te(Xe,.3,1.25,4.8,8.05,i+.021,i+.025,T.walkway,!1,!1),It.walls.forEach(d=>{let m=Xf(d);if(m.id==="screen_return"||m.id==="screen_wc_return"){let C=m.height||2.55;Te(Xe,m.x0,m.x1,m.y0,m.y1,i,i+C-.06,T.woodLight),Te(Xe,m.x0,m.x1,m.y0,m.y1,i+C-.06,i+C,T.woodDark);return}if(m.id==="screen_liv_din"){let C=m.height||2.55,L=2.08;Te(Xe,m.x0,m.x1,m.y0,m.y1,i,i+L,T.woodLight),Te(Xe,m.x0,m.x0+.06,m.y0,m.y1,i+L,i+C-.06,T.woodDark),Te(Xe,m.x1-.06,m.x1,m.y0,m.y1,i+L,i+C-.06,T.woodDark),Te(Xe,m.x0,m.x1,m.y0,m.y1,i+C-.06,i+C,T.woodDark);let U=11,I=(m.x1-m.x0-.16)/(U-1);for(let k=0;k<U;k++){let W=m.x0+.08+k*I;Te(Xe,W-.018,W+.018,m.y0+.02,m.y1-.02,i+L,i+C-.06,T.screenWood)}return}if(m.curtain){let C=(m.y0+m.y1)/2;Te(Xe,m.x0,m.x1,C-.025,C+.025,i+m.height-.08,i+m.height-.03,T.brass);for(let[L,U]of[[m.x0+.08,m.x0+.48],[m.x1-.48,m.x1-.08]])for(let I=0;I<5;I++){let k=L+I/4*(U-L);Te(Xe,k-.035,k+.035,C-.018,C+.018,i+.05,i+m.height-.12,T.curtain,!1,!1)}return}let x=m.height||(m.exterior?e:e-.015),M=m.exterior?T.extWall:T.intWall,y=m.x1-m.x0>=m.y1-m.y0,A=[];It.doors.map(Vh).filter(C=>C.wallId===m.id).forEach(C=>{A.push({start:y?C.x0:C.y0,end:y?C.x1:C.y1,sill:0,top:C.height})}),It.windows.map(Wh).filter(C=>C.wallId===m.id).forEach(C=>{A.push({start:y?C.x0:C.y0,end:y?C.x1:C.y1,sill:C.sill,top:C.sill+C.height})}),A.sort((C,L)=>C.start-L.start);let b=y?m.x0:m.y0,_=y?m.x1:m.y1,S=b;function D(C,L,U,I){L-C<.01||I-U<.01||(y?Te(Xe,C,L,m.y0,m.y1,i+U,i+I,M):Te(Xe,m.x0,m.x1,C,L,i+U,i+I,M))}let R=m.id.startsWith("cbath_")?-s:0;A.forEach(C=>{D(S,C.start,R,x),C.sill>R+.01&&D(C.start,C.end,R,C.sill),C.top<x-.01&&D(C.start,C.end,C.top,x),S=C.end}),D(S,_,R,x)}),It.doors.map(Vh).forEach(d=>{if(d.orientation==="H"){let x=d.x1-d.x0,M=d.y-d.thickness/2,y=d.y+d.thickness/2;if(Te(Xe,d.x0,d.x0+.05,M,y,i,i+d.height,T.woodDark),Te(Xe,d.x1-.05,d.x1,M,y,i,i+d.height,T.woodDark),Te(Xe,d.x0,d.x1,M,y,i+d.height-.05,i+d.height,T.woodDark),d.doubleDoor){let A=(x-.1)/2-.01,b=St(d.x0+.05,d.y),_=new Ft,S=new ee(new je(A,d.height-.05,.045),T.woodDark);S.position.set((ie.mirrorX?-1:1)*A/2,(d.height-.05)/2,0),S.castShadow=!0,_.add(S);let D=new ee(new je(.14,d.height-.55,.052),T.glass);D.position.set((ie.mirrorX?-1:1)*(A-.16),(d.height-.05)/2+.05,0),_.add(D);let R=new ee(new je(.03,.24,.08),T.brass);R.position.set((ie.mirrorX?-1:1)*(A-.07),1.02,0),_.add(R),_.position.set(b.x,i,b.z),_.rotation.y=(ie.mirrorX?-1:1)*.45,Xe.add(_);let C=St(d.x1-.05,d.y),L=new Ft,U=new ee(new je(A,d.height-.05,.045),T.woodDark);U.position.set((ie.mirrorX?1:-1)*A/2,(d.height-.05)/2,0),U.castShadow=!0,L.add(U);let I=new ee(new je(.14,d.height-.55,.052),T.glass);I.position.set((ie.mirrorX?1:-1)*(A-.16),(d.height-.05)/2+.05,0),L.add(I);let k=new ee(new je(.03,.24,.08),T.brass);k.position.set((ie.mirrorX?1:-1)*(A-.07),1.02,0),L.add(k),L.position.set(C.x,i,C.z),L.rotation.y=(ie.mirrorX?1:-1)*-.12,Xe.add(L)}else if(!d.openArch){let A=x-.1,b=d.hingeEnd==="start"?d.x0+.05:d.x1-.05,_=d.hingeEnd==="start"?1:-1,S=d.swingDir==="+y"?1:-1,D=St(b,d.y),R=new ee(new je(A,d.height-.05,.04),T.woodMed);R.geometry.translate((ie.mirrorX?-1:1)*_*A/2,(d.height-.05)/2,0),R.position.set(D.x,i,D.z),R.rotation.y=(ie.mirrorX?-1:1)*_*S*.48,R.castShadow=!0,Xe.add(R)}}else{let x=d.y1-d.y0,M=d.x-d.thickness/2,y=d.x+d.thickness/2;if(Te(Xe,M,y,d.y0,d.y0+.05,i,i+d.height,T.woodDark),Te(Xe,M,y,d.y1-.05,d.y1,i,i+d.height,T.woodDark),Te(Xe,M,y,d.y0,d.y1,i+d.height-.05,i+d.height,T.woodDark),d.pocket){Te(Xe,M+.015,y-.015,d.y0+.05,d.y1-.05,i+.03,i+d.height-.05,T.woodMed);return}if(d.openArch)return;let A=x-.05*2,b=d.hingeEnd==="start"?d.y0+.05:d.y1-.05,_=d.hingeEnd==="start"?1:-1,S=d.swingDir==="-x"?-1:1,D=St(d.x,b),R=new ee(new je(.04,d.height-.05,A),T.woodMed);R.geometry.translate(0,(d.height-.05)/2,-_*A/2),R.position.set(D.x,i,D.z),R.rotation.y=(ie.mirrorX?-1:1)*_*S*-.5,R.castShadow=!0,Xe.add(R)}}),It.windows.map(Wh).forEach(d=>{if(d.orientation==="H"){let x=d.y-.04,M=d.y+.04;Te(Xe,d.x0,d.x1,d.y-.12,d.y+.12,i+d.sill-.03,i+d.sill,T.plinth),Te(Xe,d.x0,d.x0+.045,x,M,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,d.x1-.045,d.x1,x,M,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,d.x0,d.x1,x,M,i+d.sill+d.height-.045,i+d.sill+d.height,T.frame);let y=(d.x0+d.x1)/2;Te(Xe,y-.02,y+.02,x,M,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,d.x0+.045,d.x1-.045,d.y-.01,d.y+.01,i+d.sill+.02,i+d.sill+d.height-.045,T.glass,!1,!1)}else{let x=d.x-.04,M=d.x+.04;Te(Xe,d.x-.12,d.x+.12,d.y0,d.y1,i+d.sill-.03,i+d.sill,T.plinth),Te(Xe,x,M,d.y0,d.y0+.045,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,x,M,d.y1-.045,d.y1,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,x,M,d.y0,d.y1,i+d.sill+d.height-.045,i+d.sill+d.height,T.frame);let y=(d.y0+d.y1)/2;Te(Xe,x,M,y-.02,y+.02,i+d.sill,i+d.sill+d.height,T.frame),Te(Xe,d.x-.01,d.x+.01,d.y0+.045,d.y1-.045,i+d.sill+.02,i+d.sill+d.height-.045,T.glass,!1,!1)}});let c=new Fi({transparent:!0,opacity:0,depthWrite:!1,side:cn});[...It.doors.map(Vh),...It.windows.map(Wh)].forEach(d=>{let m=d.orientation==="H",x=m?St(d.x0,d.y):St(d.x,d.y0),M=m?St(d.x1,d.y):St(d.x,d.y1),y=new ee(new je(m?Math.abs(M.x-x.x)+.16:.34,.04,m?.34:Math.abs(M.z-x.z)+.16),c);y.position.set((x.x+M.x)/2,i+.1,(x.z+M.z)/2),y.userData.openingId=d.id,Xe.add(y),Zh.push(y)});let p=i+.02,f=Zl();Wf(Xe,f.hx,f.hy,p,e-.02,f);let g=new Fi({transparent:!0,opacity:0,depthWrite:!1,side:cn}),v=yn("commonBath");[{id:"stair",x0:f.hx-f.radiusM,x1:f.hx+f.radiusM,y0:f.hy-f.radiusM,y1:f.hy+f.radiusM},{id:"commonBath",x0:2.25+v.x,x1:3.45+v.x,y0:4.68+v.y,y1:6.15+v.y}].forEach(d=>{let m=St(d.x0,d.y0),x=St(d.x1,d.y1),M=new ee(new je(Math.abs(x.x-m.x),.025,Math.abs(x.z-m.z)),g);M.position.set((m.x+x.x)/2,i+(d.id==="commonBath"?.12:.08),(m.z+x.z)/2),M.userData.architectureId=d.id,Xe.add(M),Yh.push(M)}),cv()}function Zf(){if(jt.clear(),ie.roofMode==="off")return;let i=Ye==="plan3"&&ie.buildingView!=="ground",e=Ue.plinthHeightM+Ue.wallHeightM*(i?2:1),t=.16,n=.03,s=.88,r=ie.roofMode==="full"?T.extWall:ie.roofMode==="cutaway"?T.roofCutaway:T.roofWire,a=ie.roofMode==="full"?ii.porch:ie.roofMode==="cutaway"?T.roofCutaway:T.roofWire,o=ie.roofMode==="full"?T.extWall:ie.roofMode==="cutaway"?T.roofCutaway:T.roofWire,h=It.houseLengthM||Ue.lengthM,u=yn("stair"),l=Zl(),c=Ye==="plan3"?pa(u.x,u.y):{x0:l.hx-l.openingHalfM,x1:l.hx+l.openingHalfM,y0:l.hy-l.openingHalfM,y1:l.hy+l.openingHalfM};[[-3.65,3.65,0,c.y0],[-3.65,3.65,c.y1,h],[-3.65,c.x0,c.y0,c.y1],[c.x1,3.65,c.y0,c.y1]].forEach(([x,M,y,A])=>{if(!(M-x<.01||A-y<.01)&&(Te(jt,x,M,y,A,e,e+t,r,ie.roofMode==="full",!0),ie.roofMode==="full")){let b=Math.max(x,-3.49),_=Math.min(M,3.49),S=Math.max(y,.16),D=Math.min(A,h-.16);if(_>b&&D>S){let R=a.clone();R.map&&(R.map=R.map.clone(),R.map.needsUpdate=!0,R.map.repeat.set((_-b)/1.8,(D-S)/1.8)),Te(jt,b,_,S,D,e+t,e+t+n,R,!1,!0)}}});let f=e+t+s,g=e+t,v=.16;[[-3.65,3.65,0,v],[-3.65,3.65,h-v,h],[-3.65,-3.65+v,v,h-v],[3.65-v,3.65,v,h-v]].forEach(([x,M,y,A])=>{Te(jt,x,M,y,A,g,f,o,ie.roofMode==="full",!0),ie.roofMode==="full"&&Te(jt,x-.02,M+.02,y-.02,A+.02,f,f+.05,T.plinth,!0,!0)});let d=g+.92;if(Ye==="plan1"||Ye==="plan2"||Ye==="plan3"){let x=l.hy-.48,M=l.hy+.48;[[c.x0,c.x1,c.y1-.02,c.y1+.04],[c.x0-.04,c.x0+.02,c.y0,x],[c.x0-.04,c.x0+.02,M,c.y1],[c.x1-.02,c.x1+.04,c.y0,c.y1],[c.x0,c.x1,c.y0-.04,c.y0+.02]].forEach(([y,A,b,_])=>{Te(jt,y,A,b,_,g+.06,d-.06,T.glass,!1,!1),Te(jt,y,A,b-.01,_+.01,d-.05,d,T.frame)}),[[c.x0,c.y0],[c.x1,c.y0],[c.x0,c.y1],[c.x1,c.y1],[c.x0,x],[c.x0,M]].forEach(([y,A])=>{Te(jt,y-.04,y+.04,A-.04,A+.04,g,d+.02,T.frame)})}else{let x=2.35+u.x;Te(jt,c.x0,c.x1,c.y1-.02,c.y1+.04,g+.06,d-.06,T.glass,!1,!1),Te(jt,c.x0,c.x1,c.y1-.03,c.y1+.05,d-.05,d,T.frame),Te(jt,c.x0,x,c.y0-.04,c.y0+.02,g+.06,d-.06,T.glass,!1,!1),Te(jt,c.x0,x,c.y0-.05,c.y0+.03,d-.05,d,T.frame),Te(jt,c.x0-.04,c.x0+.02,c.y0,c.y1,g+.06,d-.06,T.glass,!1,!1),Te(jt,c.x0-.05,c.x0+.03,c.y0,c.y1,d-.05,d,T.frame),[[c.x0,c.y0],[x,c.y0],[c.x0,c.y1],[c.x1,c.y1]].forEach(([M,y])=>{Te(jt,M-.04,M+.04,y-.04,y+.04,g,d+.02,T.frame)})}let m=Ue.plinthHeightM+2.76;Te(jt,vt.x0-.15,vt.x1+.15,vt.y0-.2,vt.y1+.05,m,m+.18,r,ie.roofMode==="full",!0)}var Kl=[],Ma=new Map,Yi=new jr(new Gt,16096779);Yi.visible=!1;_n.add(Yi);function fv(i){let e=new Ft,t=(ie.mirrorX?-1:1)*(i.flipX?-1:1);function n(l,c,p,f,g,v,d){let m=l*t,x=c*t,M=Math.min(m,x),y=Math.max(m,x),A=Math.max(.01,y-M),b=Math.max(.01,f-p),_=Math.max(.01,v-g),S=new ee(new je(A,b,_),d);return S.position.set((M+y)/2,(p+f)/2,(g+v)/2),S.castShadow=!0,S.receiveShadow=!0,e.add(S),S}function s(l,c,p,f=!1){let g=new Ft;if(f){let v=new ee(new Ge(.025,.03,.34,8),T.chrome);v.position.y=.23,g.add(v);for(let x=0;x<5;x++){let M=x*Math.PI*2/5,y=new ee(new je(.03,.025,.25),T.frame);y.position.set(Math.sin(M)*.12,.06,Math.cos(M)*.12),y.rotation.y=M,g.add(y);let A=new ee(new Rn(.024,6,6),T.tire);A.position.set(Math.sin(M)*.23,.024,Math.cos(M)*.23),g.add(A)}let d=new ee(new je(.45,.06,.44),T.frame);d.position.y=.44,d.castShadow=!0,g.add(d);let m=new ee(new je(.42,.48,.05),T.frame);m.position.set(0,.7,-.2),m.rotation.x=-.1,m.castShadow=!0,g.add(m),[-.22,.22].forEach(x=>{let M=new ee(new je(.035,.03,.26),T.frame);M.position.set(x,.6,-.04),g.add(M);let y=new ee(new je(.03,.16,.03),T.chrome);y.position.set(x,.52,-.08),g.add(y)})}else{let v=new ee(new je(.42,.055,.42),T.sofaFabric);v.position.y=.45,v.castShadow=!0,g.add(v);let d=new ee(new je(.44,.03,.44),T.woodDark);d.position.y=.42,g.add(d);let m=new ee(new je(.41,.42,.045),T.sofaFabric);m.position.set(0,.68,-.2),m.rotation.x=-.09,m.castShadow=!0,g.add(m),[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([x,M])=>{let y=new ee(new Ge(.02,.013,.43,8),T.woodDark);y.position.set(x,.215,M),y.castShadow=!0,g.add(y)})}g.position.set(l*t,0,c),g.rotation.y=p*t,e.add(g)}function r(l,c,p,f=1){let g=new ee(new Ge(.06*f,.08*f,.04*f,12),T.brass);g.position.set(l*t,c+.02*f,p),e.add(g);let v=new ee(new Ge(.012*f,.015*f,.22*f,8),T.brass);v.position.set(l*t,c+.14*f,p),e.add(v);let d=new ee(new Ge(.08*f,.13*f,.16*f,14),T.lampShade);d.position.set(l*t,c+.28*f,p),d.castShadow=!0,e.add(d)}function a(l,c,p,f=0){let g=new Ft,v=new ee(new je(.32,.015,.22),T.steel);v.position.y=.008,g.add(v);let d=new ee(new je(.32,.21,.012),T.frame);d.position.set(0,.11,-.105),d.rotation.x=-.22,g.add(d);let m=new ee(new je(.29,.18,.004),T.mirror);m.position.set(0,.11,-.098),m.rotation.x=-.22,g.add(m),g.position.set(l*t,c,p),g.rotation.y=f*t,e.add(g)}switch(i.type){case"kitchen_hob":{let l=i.w/2,c=i.d/2;n(-l,l,0,.84,-c,c,T.cabinet),n(-l-.015,l+.015,.84,.9,-c-.015,c+.015,T.granite);let p=Math.max(-l+.25,Math.min(l-.25,i.hobOffsetX||0)),f=-Math.max(-c+.23,Math.min(c-.23,i.hobOffsetY||0));n(p-.23,p+.23,.9,.93,f-.22,f+.22,T.frame),[-.11,.11].forEach(g=>[-.1,.1].forEach(v=>{let d=new ee(new Ge(.065,.065,.018,16),T.steel);d.position.set((p+g)*t,.945,f+v),e.add(d)})),i.hoodSide==="west"?n(-l-.01,-l+.025,.93,1.55,f-.28,f+.28,T.granite):n(p-.28,p+.28,.93,1.55,c-.025,c+.01,T.granite),n(p-.28,p+.28,1.86,2.04,f-.29,f+.29,T.steel),n(p-.12,p+.12,2.04,2.62,f-.13,f+.13,T.steel),i.hoodSide==="west"?n(l-.025,l+.01,.18,.48,-c+.12,c-.12,T.woodLight):n(-l+.12,l-.12,.18,.48,-c-.01,-c+.025,T.woodLight);break}case"kitchen_sink":{let l=i.w/2,c=i.d/2;n(-l,l,0,.84,-c,c,T.cabinet),n(-l-.015,l+.015,.84,.9,-c-.015,c+.015,T.granite);let p=Math.max(-l+.23,Math.min(l-.23,i.sinkOffsetX||0)),f=-Math.max(-c+.2,Math.min(c-.2,i.sinkOffsetY||0));n(p-.22,p+.22,.9,.93,f-.19,f+.19,T.steel),n(p-.17,p+.17,.91,.925,f-.14,f+.14,T.frame);let g=new ee(new Ge(.018,.018,.22,10),T.chrome);g.position.set((p+.16)*t,1.02,f+.11),e.add(g),n(p+.1,p+.23,1.11,1.14,f+.06,f+.1,T.chrome),i.w>i.d?n(-l+.12,l-.12,.18,.48,-c-.01,-c+.025,T.woodLight):i.wallSide==="east"?n(-l-.01,-l+.025,.18,.48,-c+.12,c-.12,T.woodLight):n(l-.025,l+.01,.18,.48,-c+.12,c-.12,T.woodLight);break}case"kitchen_prep":{let l=i.w/2,c=i.d/2;n(-l,l,0,.84,-c,c,T.cabinet),n(-l-.015,l+.015,.84,.9,-c-.015,c+.015,T.granite);let p=Math.min(.9,Math.max(.25,i.w-.1)),f=Math.min(.44,Math.max(.2,i.d-.1)),g=Math.max(-l+p/2+.04,Math.min(l-p/2-.04,i.boardOffsetX||0)),v=-Math.max(-c+f/2+.04,Math.min(c-f/2-.04,i.boardOffsetY||0));n(g-p/2,g+p/2,.905,.93,v-f/2,v+f/2,T.woodLight),[[-.28,-.05,T.kidsBlanket1],[-.08,.05,T.pillowAccent],[.16,.09,T.sofaCushion]].forEach(([d,m,x])=>{let M=new ee(new Rn(.045,10,8),x);M.scale.set(1.2,.38,.8),M.position.set((g+d)*t,.965,v-m),e.add(M)}),i.wallSide==="north"?n(-l+.12,l-.12,.18,.48,c-.025,c+.01,T.woodLight):n(-l+.12,l-.12,.18,.48,-c-.01,-c+.025,T.woodLight);break}case"kitchen_u_ne":{let l=i.w/2,c=i.d/2;[[-l,-l+.6,-c+.15,c-.6],[l-.6,l,-c+.95,c-.6],[-l+.9,l,c-.6,c]].forEach(([y,A,b,_])=>{n(y,A,0,.84,b,_,T.cabinet),n(y-.015,A+.015,.84,.9,b-.015,_+.015,T.granite)}),[-1,0,1].forEach(y=>n(-l+.57,-l+.6,.18,.48,y*.52-.2,y*.52+.2,T.woodLight)),[-1,0,1].forEach(y=>n(l-.6,l-.57,.18,.48,y*.48-.16,y*.48+.16,T.woodLight)),[-.45,.15,.75,1.35].forEach(y=>n(y-.22,y+.22,.18,.48,c-.6,c-.57,T.woodLight));let f=-l+.3,g=-.175;n(f-.23,f+.23,.9,.93,g-.22,g+.22,T.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(A=>{let b=new ee(new Ge(.065,.065,.018,16),T.steel);b.position.set((f+y)*t,.945,g+A),e.add(b)})),n(-l+.02,-l+.045,.93,1.55,g-.28,g+.28,T.granite),n(-l+.02,-l+.58,1.86,2.04,g-.25,g+.25,T.steel),n(-l+.18,-l+.43,2.04,2.62,g-.11,g+.11,T.steel);let v=l-.3,d=.075;n(v-.23,v+.23,.9,.93,d-.19,d+.19,T.steel),n(v-.18,v+.18,.91,.925,d-.14,d+.14,T.frame);let m=new ee(new Ge(.018,.018,.22,10),T.chrome);m.position.set((v+.16)*t,1.02,d-.08),e.add(m),n(v+.1,v+.23,1.11,1.14,d-.1,d-.06,T.chrome);let x=-.075,M=c-.3;n(x-.47,x+.43,.905,.93,M-.22,M+.22,T.woodLight),[[-.28,-.05,T.kidsBlanket1],[-.08,.05,T.pillowAccent],[.16,.09,T.sofaCushion]].forEach(([y,A,b])=>{let _=new ee(new Rn(.045,10,8),b);_.scale.set(1.2,.38,.8),_.position.set((x+y)*t,.965,M+A),e.add(_)});break}case"kitchen_u":{let l=i.w/2,c=i.d/2;[[-l,-l+.6,-c+.85,c-.6],[-l,l-.85,c-.6,c],[-l+1.05,l-.85,-c,-c+.6]].forEach(([y,A,b,_])=>{n(y,A,0,.84,b,_,T.cabinet),n(y-.015,A+.015,.84,.9,b-.015,_+.015,T.granite)}),[-.45,.05,.55].forEach(y=>n(-l+.57,-l+.6,.18,.48,y-.2,y+.2,T.woodLight)),[-1.15,-.55,.05,.55].forEach(y=>n(y-.22,y+.22,.18,.48,c-.6,c-.57,T.woodLight)),[-.4,.15,.65].forEach(y=>n(y-.2,y+.2,.18,.48,-c+.57,-c+.6,T.woodLight));let f=-.35,g=c-.3;n(f-.23,f+.23,.9,.93,g-.22,g+.22,T.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(A=>{let b=new ee(new Ge(.065,.065,.018,16),T.steel);b.position.set((f+y)*t,.945,g+A),e.add(b)})),n(f-.28,f+.28,.93,1.55,c-.045,c-.02,T.granite),n(f-.25,f+.25,1.86,2.04,c-.58,c-.02,T.steel),n(f-.11,f+.11,2.04,2.62,c-.43,c-.18,T.steel);let v=-l+.3,d=-.1;n(v-.2,v+.2,.9,.93,d-.23,d+.23,T.steel),n(v-.15,v+.15,.91,.925,d-.18,d+.18,T.frame);let m=new ee(new Ge(.018,.018,.22,10),T.chrome);m.position.set((v-.16)*t,1.02,d),e.add(m),n(v-.22,v-.08,1.11,1.14,d-.02,d+.02,T.chrome);let x=.1,M=-c+.3;n(x-.45,x+.45,.905,.93,M-.2,M+.2,T.woodLight),[[-.25,-.05,T.kidsBlanket1],[-.05,.05,T.pillowAccent],[.18,.08,T.sofaCushion]].forEach(([y,A,b])=>{let _=new ee(new Rn(.045,10,8),b);_.scale.set(1.2,.38,.8),_.position.set((x+y)*t,.965,M+A),e.add(_)});break}case"kitchen_l":{n(.34,.94,0,.85,-1.31,1.32,T.cabinet),n(.3,.95,.85,.9,-1.32,1.34,T.granite),n(-.95,.34,0,.85,-1.31,-.71,T.cabinet),n(-.97,.32,.85,.9,-1.32,-.69,T.granite),[-.9,-.35,.2,.8].forEach(f=>{n(.325,.34,.65,.78,f,f+.02,T.chrome)}),[-.75,-.25,.15].forEach(f=>{n(f,f+.02,.65,.78,-.71,-.695,T.chrome)}),n(-.62,.12,.9,.935,-1.24,-.77,T.tvScreen),[[-.44,-1.11],[-.06,-1.11],[-.44,-.9],[-.06,-.9]].forEach(([f,g])=>{let v=new ee(new Ge(.075,.08,.025,16),T.frame);v.position.set(f*t,.945,g),e.add(v)}),n(-.65,.15,1.68,1.78,-1.3,-.82,T.steel),n(-.38,-.12,1.78,2.55,-1.3,-1.04,T.steel),n(.42,.82,.88,.91,-.28,.52,T.chrome),n(.46,.78,.89,.915,-.24,.48,T.frame);let l=new ee(new Ge(.016,.018,.24,10),T.chrome);l.position.set(.84*t,1.02,.12),e.add(l);let c=new ee(new Ys(.07,.014,8,14,Math.PI),T.chrome);c.position.set(.77*t,1.14,.12),e.add(c);let p=new ee(new Ge(.07,.09,.2,12),T.steel);p.position.set(.62*t,1,-.85),p.castShadow=!0,e.add(p),n(.58,.94,1.55,2.25,.85,1.42,T.cabinet),n(.57,.585,1.62,1.85,.9,.92,T.chrome);break}case"kitchen_bar":{let l=i.w/2,c=i.d/2;n(-l,l,0,.88,-c+.08,c-.04,T.woodDark),n(-l-.04,l+.04,.88,.93,-c,c,T.granite),[-.36,.36].forEach(f=>{let g=new ee(new Ge(.025,.03,.64,10),T.chrome);g.position.set(f*t,.32,c+.22),e.add(g);let v=new ee(new Ge(.16,.16,.02,14),T.chrome);v.position.set(f*t,.01,c+.22),e.add(v);let d=new ee(new Ge(.18,.17,.06,16),T.sofaCushion);d.position.set(f*t,.66,c+.22),d.castShadow=!0,e.add(d)});let p=new ee(new Ge(.14,.11,.04,14),T.woodMed);p.position.set(0,.95,0),e.add(p);break}case"fridge":{n(-.36,.36,.02,1.9,-.37,.37,T.steel),n(-.365,-.355,.06,1.88,-.015,.015,T.frame),n(-.365,-.355,.72,.74,-.36,.36,T.frame),n(-.38,-.355,1.15,1.48,-.22,-.1,T.tvScreen),n(-.39,-.365,.95,1.65,-.07,-.04,T.chrome),n(-.39,-.365,.95,1.65,.04,.07,T.chrome);break}case"dining_set_8":{n(-.48,.48,.72,.78,-1.02,1.02,T.woodDark),n(-.44,.44,.68,.72,-.96,.96,T.woodMed),[[-.38,-.92],[.38,-.92],[-.38,.92],[.38,.92]].forEach(([f,g])=>{let v=new ee(new Ge(.04,.025,.69,10),T.woodDark);v.position.set(f*t,.345,g),v.castShadow=!0,e.add(v)}),n(-.13,.13,.78,.788,-.88,.88,T.pillowAccent);let l=new ee(new Ge(.15,.08,.08,16),T.ceramic);l.position.set(0,.82,0),e.add(l);let c=new ee(new Rn(.042,10,10),T.kidsBlanket1);c.position.set(-.04,.87,.02),e.add(c);let p=new ee(new Rn(.042,10,10),T.sofaCushion);p.position.set(.04,.87,-.02),e.add(p),[-.64,0,.64].forEach(f=>{[-.28,.28].forEach(g=>{let v=new ee(new Ge(.1,.08,.015,16),T.ceramic);v.position.set(g*t,.788,f),e.add(v)}),s(-.76,f,Math.PI/2),s(.76,f,-Math.PI/2)}),s(0,-1.3,0),s(0,1.3,Math.PI);break}case"dining_set_6":{n(-.4,.4,.72,.78,-.7,.7,T.woodDark),n(-.36,.36,.68,.72,-.66,.66,T.woodMed),[[-.3,-.48],[.3,-.48],[-.3,.48],[.3,.48]].forEach(([l,c])=>{let p=new ee(new Ge(.035,.025,.68,10),T.woodDark);p.position.set(l*t,.34,c),p.castShadow=!0,e.add(p)}),[-.36,.36].forEach(l=>{let c=new ee(new Ge(.095,.08,.015,16),T.ceramic);c.position.set(0,.79,l),e.add(c),s(-.58,l,Math.PI/2),s(.58,l,-Math.PI/2)});break}case"laundry_set":{n(-.68,-.06,.02,.86,-.32,.32,T.ceramic),n(-.66,-.08,.72,.84,-.33,-.31,T.steel);let l=new ee(new Ys(.17,.025,10,20),T.chrome);l.position.set(-.37*t,.43,-.325),e.add(l);let c=new ee(new Ge(.15,.15,.02,18),T.glass);c.rotation.x=Math.PI/2,c.position.set(-.37*t,.43,-.32),e.add(c),[[.06,-.28],[.68,-.28],[.06,.28],[.68,.28]].forEach(([p,f])=>{n(p-.02,p+.02,0,1.75,f-.02,f+.02,T.frame)}),[.12,.65,1.18,1.7].forEach(p=>{n(.04,.7,p,p+.03,-.3,.3,T.woodMed)}),n(.12,.62,.15,.45,-.22,.22,T.sofaFabric),n(.14,.38,.68,.94,-.2,.2,T.pillowAccent),n(.42,.64,.68,.9,-.2,.2,T.bookBlue),n(.14,.58,1.21,1.48,-.2,.2,T.cabinet);break}case"dining_set_10":{n(-.52,.52,.72,.78,-1.26,1.26,T.woodDark),n(-.48,.48,.68,.72,-1.2,1.2,T.woodMed),[[-.42,-1.16],[.42,-1.16],[-.42,1.16],[.42,1.16]].forEach(([f,g])=>{let v=new ee(new Ge(.04,.025,.69,10),T.woodDark);v.position.set(f*t,.345,g),v.castShadow=!0,e.add(v)}),n(-.14,.14,.78,.788,-1.1,1.1,T.pillowAccent);let l=new ee(new Ge(.16,.09,.08,16),T.ceramic);l.position.set(0,.82,0),e.add(l);let c=new ee(new Rn(.045,10,10),T.kidsBlanket1);c.position.set(-.04,.87,.02),e.add(c);let p=new ee(new Rn(.045,10,10),T.sofaCushion);p.position.set(.04,.87,-.02),e.add(p),[-.95,-.32,.32,.95].forEach(f=>{[-.32,.32].forEach(g=>{let v=new ee(new Ge(.11,.09,.015,16),T.ceramic);v.position.set(g*t,.788,f),e.add(v)}),s(-.82,f,Math.PI/2),s(.82,f,-Math.PI/2)}),s(0,-1.55,0),s(0,1.55,Math.PI);break}case"rug":{n(-i.w/2,i.w/2,0,.015,-i.d/2,i.d/2,T.rug);break}case"sofa3":{let l=i.w/2,c=i.d/2;n(-l,l,.08,.28,-c,c,T.woodDark),[-l+.18,0,l-.18].forEach((p,f)=>{let g=(i.w-.36)/3-.02;n(p-g/2+.17*(f===0?1:0)-.17*(f===2?1:0),p+g/2,.28,.43,-c+.18,c-.02,T.sofaFabric)}),n(-l,l,.43,.82,-c,-c+.2,T.sofaFabric),n(-l,-l+.17,.28,.62,-c,c,T.sofaFabric),n(l-.17,l,.28,.62,-c,c,T.sofaFabric),n(-l+.23,-l+.5,.43,.69,-c+.21,-c+.44,T.sofaCushion),n(l-.5,l-.23,.43,.69,-c+.21,-c+.44,T.pillowAccent);break}case"sectional_sofa":{let l=i.w/2,c=i.d/2,p=.17,f=.86;n(-l,l,.08,.16,-c,-c+f,T.woodDark),n(l-f,l,.08,.16,-c+f,c,T.woodDark),n(-l,l,.16,.3,-c,-c+f,T.sofaFabric),n(l-f,l,.16,.3,-c+f,c,T.sofaFabric),[[-.95,-.32],[-.3,.3],[.32,.94]].forEach(([g,v])=>{n(g,v,.3,.44,-c+.2,-c+f-.01,T.sofaFabric),n(g+.02,v-.02,.44,.78,-c+.16,-c+.32,T.sofaFabric)}),[[-.78,-.02],[0,.76],[.78,1.48]].forEach(([g,v])=>{n(l-f+.01,l-.2,.3,.44,g,v,T.sofaFabric),n(l-.32,l-.16,.44,.78,g+.02,v-.02,T.sofaFabric)}),n(-l,l,.3,.85,-c,-c+.16,T.sofaFabric),n(l-.16,l,.3,.85,-c,c,T.sofaFabric),n(-l,-l+p,.3,.64,-c,-c+f,T.sofaFabric),n(l-f,l,.3,.64,c-p,c,T.sofaFabric),n(-l+p+.05,-l+p+.34,.44,.72,-c+.24,-c+.46,T.sofaCushion),n(l-.48,l-.24,.44,.72,-c+.24,-c+.52,T.pillowAccent),n(l-.48,l-.24,.44,.72,c-p-.38,c-p-.08,T.sofaCushion),[[-l+.06,-c+.06],[l-.06,-c+.06],[-l+.06,-c+f-.06],[l-.06,c-.06],[l-f+.06,c-.06]].forEach(([g,v])=>{let d=new ee(new Ge(.025,.015,.08,8),T.woodDark);d.position.set(g*t,.04,v),e.add(d)});break}case"coffee_table":{let l=i.w/2,c=i.d/2;n(-l,l,.34,.39,-c,c,T.woodDark),n(-l+.05,l-.05,.14,.17,-c+.06,c-.06,T.woodMed),[[-l+.06,-c+.06],[l-.06,-c+.06],[-l+.06,c-.06],[l-.06,c-.06]].forEach(([f,g])=>{let v=new ee(new Ge(.022,.018,.34,8),T.frame);v.position.set(f*t,.17,g),v.castShadow=!0,e.add(v)}),n(-.14,.08,.39,.42,-.18,.04,T.bookBlue),n(-.12,.06,.42,.445,-.16,.02,T.bookGreen);let p=new ee(new Ge(.038,.03,.07,10),T.ceramic);p.position.set(.14*t,.425,.16),e.add(p);break}case"lounge_chair":{n(-.28,.28,.28,.36,-.3,.3,T.woodMed),n(-.28,-.23,.28,.56,-.3,.3,T.woodDark),n(.23,.28,.28,.56,-.3,.3,T.woodDark),n(-.26,.26,.36,.8,-.3,-.2,T.woodDark),n(-.22,.22,.36,.45,-.19,.28,T.bedLinen),n(-.22,.22,.45,.78,-.2,-.1,T.bedLinen),[[-.24,-.26],[.24,-.26],[-.24,.26],[.24,.26]].forEach(([l,c])=>{let p=new ee(new Ge(.02,.015,.28,8),T.woodDark);p.position.set(l*t,.14,c),e.add(p)});break}case"queen_bed":{let l=i.w/2,c=i.d/2,p=Math.min(1.905,i.w-.14),f=Math.min(1.524,i.d-.09),g=-l+.12,v=g+p,d=f/2;n(-l,l,.1,.4,-c,c,T.woodDark),n(-l,-l+.12,.1,1.08,-c-.02,c+.02,T.woodDark),n(-l+.12,-l+.16,.42,1.02,-d,d,T.sofaFabric),n(g,v,.4,.59,-d,d,T.bedLinen),n(g+p*.42,v,.59,.65,-d,d,T.bedBlanket);let m=.45,x=Math.min(.62,d*.78);[-1,1].forEach(M=>{let y=M*(d/2);n(g+.06,g+.06+m,.6,.72,y-x/2,y+x/2,T.bedLinen)});break}case"l_desk":{n(-.64,.63,.72,.76,-.62,-.12,T.woodLight),n(-.64,-.14,.72,.76,-.12,.63,T.woodLight),n(-.62,.58,0,.72,-.6,-.16,T.woodMed),a(-.1,.76,-.38,Math.PI),r(-.48,.76,-.45,.85),s(.24,.24,-.75,!0);break}case"desk":{n(-.3,.3,.72,.76,-.42,.42,T.woodLight),n(-.26,.28,0,.72,-.4,.4,T.woodMed),a(.05,.76,0,Math.PI/2),n(-.18,.12,.76,.82,.22,.38,T.bookBlue),s(-.58,0,-Math.PI/2,!0);break}case"desktop_desk":{let l=i.w/2,c=i.d/2;n(-l,l,.7,.74,-c,c,T.woodLight),n(-l+.04,-l+.08,0,.7,-c+.04,c-.04,T.woodMed),n(l-.08,l-.04,0,.7,-c+.04,c-.04,T.woodMed),n(-.035,.035,.74,.82,-.16,-.08,T.frame),n(-.18,.18,.82,1.12,-.22,-.18,T.frame),n(-.15,.15,.85,1.09,-.175,-.17,T.bookBlue),n(-.2,.2,.75,.78,.01,.17,T.frame),n(.28,.4,.02,.46,-.16,.16,T.frame),n(.31,.37,.47,.5,-.08,.04,T.brass),s(0,.5,Math.PI,!0);break}case"bookcase":{let l=i.w/2,c=i.d/2,p=[.04,.42,.8,1.18,1.56,1.94],f=2.08;n(-l,-l+.035,0,f,-c,c,T.woodDark),n(l-.035,l,0,f,-c,c,T.woodDark),n(-l+.035,l-.035,0,.04,-c,c,T.woodMed),n(-l+.035,l-.035,f-.04,f,-c,c,T.woodMed),n(-l+.035,l-.035,.04,f-.04,c-.025,c,T.woodLight),p.forEach(x=>n(-l+.035,l-.035,x,x+.032,-c,c,T.woodLight));let g=[T.bookBlue,T.sofaCushion,T.pillowAccent,T.bedBlanket,T.woodDark,T.sofaFabric],v=Math.max(.4,i.w-.12),d=Math.max(3,Math.floor(v/.145)),m=v/d;p.slice(0,5).forEach((x,M)=>{for(let y=0;y<d;y++){let A=-v/2+y*m+.015,b=Math.min(.11,m-.025),_=.24+(y+M)%3*.032,S=g[(y+M)%g.length];n(A,A+b,x+.034,x+.034+_,-c+.02,c-.03,S)}});break}case"wardrobe":{let l=i.w/2,c=i.d/2;n(-l,l,0,2.15,-c,c,T.woodMed),n(-l+.02,-.01,.05,1.72,c-.01,c+.015,T.woodLight),n(.01,l-.02,.05,1.72,c-.01,c+.015,T.woodLight),n(-l+.02,l-.02,1.75,2.12,c-.01,c+.015,T.woodDark),n(-.07,-.04,.85,1.15,c+.015,c+.04,T.brass),n(.04,.07,.85,1.15,c+.015,c+.04,T.brass);break}case"indian_wc":{n(-.31,.31,.025,.075,-.41,.41,T.ceramic);let l=new ee(new Ge(.22,.2,.055,24),T.ceramic);l.scale.set(1,1,1.65),l.position.set(0,.085,0),l.castShadow=!0,e.add(l);let c=new Ce({color:4609115,roughness:.42,metalness:.05}),p=new ee(new Ge(.145,.13,.012,22),c);p.scale.set(1,1,1.55),p.position.set(0,.115,0),e.add(p),n(-.31,-.18,.045,.065,-.3,.3,T.ceramic),n(.18,.31,.045,.065,-.3,.3,T.ceramic);break}case"wc":{n(-.38,-.14,.34,.78,-.22,.22,T.ceramic);let l=new ee(new Ge(.025,.025,.02,10),T.chrome);l.position.set(-.26*t,.79,0),e.add(l);let c=new ee(new Ge(.14,.12,.34,16),T.ceramic);c.position.set(.08*t,.17,0),c.castShadow=!0,e.add(c);let p=new ee(new Ge(.2,.15,.16,18),T.ceramic);p.scale.set(1.25,1,.92),p.position.set(.12*t,.34,0),p.castShadow=!0,e.add(p);let f=new ee(new Ge(.19,.19,.025,18),T.ceramic);f.scale.set(1.22,1,.9),f.position.set(.12*t,.43,0),e.add(f);break}case"sink":{n(-.26,.28,.42,.76,-.32,.32,T.woodMed),n(-.28,.29,.76,.8,-.34,.34,T.ceramic);let l=new ee(new Ge(.19,.15,.11,18),T.ceramic);l.position.set(-.04*t,.85,0),l.castShadow=!0,e.add(l);let c=new ee(new Ge(.015,.015,.14,10),T.chrome);c.position.set(.18*t,.87,0),e.add(c),n(.25,.29,1.05,1.85,-.28,.28,T.mirror),n(-.28,-.26,.6,.62,.34,.56,T.chrome),n(-.3,-.24,.32,.62,.38,.52,T.pillowAccent);break}case"tap":{n(-.045,.045,.4,.48,-.035,.035,T.chrome);let l=new ee(new Ge(.018,.018,.16,10),T.chrome);l.position.set(0,.55,0),e.add(l),n(-.018,.018,.61,.64,-.015,.16,T.chrome),n(-.055,.055,.46,.49,-.035,.035,T.chrome);break}case"bunk_bed":{let l=i.colorKey==="kidsBlanket2"?T.kidsBlanket2:T.kidsBlanket1;[[-.46,-.95],[.46,-.95],[-.46,.95],[.46,.95]].forEach(([c,p])=>{let f=new ee(new Ge(.038,.038,1.84,10),T.woodMed);f.position.set(c*t,.92,p),f.castShadow=!0,e.add(f)}),n(-.46,.46,.22,.28,-.95,.95,T.woodDark),n(-.44,.44,.28,.43,-.93,.93,T.bedLinen),n(-.43,.43,.43,.47,-.44,.92,l),n(-.3,.3,.43,.53,-.88,-.58,T.bedLinen),n(-.46,.46,1.22,1.28,-.95,.95,T.woodDark),n(-.44,.44,1.28,1.43,-.93,.93,T.bedLinen),n(-.43,.43,1.43,1.47,-.44,.92,l),n(-.3,.3,1.43,1.53,-.88,-.58,T.bedLinen),n(-.47,-.43,1.56,1.61,-.95,.95,T.woodMed),n(.43,.47,1.56,1.61,-.95,.2,T.woodMed),n(.5,.54,0,1.48,.3,.34,T.woodDark),n(.5,.54,0,1.48,.68,.72,T.woodDark);for(let c=1;c<=4;c++)n(.5,.54,c*.3,c*.3+.03,.32,.7,T.woodDark);break}case"plant":{let l=new ee(new Ge(.19,.13,.36,16),T.pillowAccent);l.position.y=.18,l.castShadow=!0,e.add(l);let c=new ee(new Ge(.17,.17,.03,14),T.woodDark);c.position.y=.35,e.add(c);let p=new Ce({color:3897922,roughness:.8});for(let f=0;f<6;f++){let g=f*Math.PI*2/6,v=new ee(new Rn(.14,10,8),p);v.scale.set(.7,1.6,.45),v.position.set(Math.cos(g)*.12,.55+f%2*.1,Math.sin(g)*.12),v.rotation.z=-Math.cos(g)*.45,v.rotation.x=Math.sin(g)*.45,v.castShadow=!0,e.add(v)}break}}let o=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?yn("commonBath"):{x:0,y:0},h=St(i.hx+o.x,i.hy+o.y),u=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Ue.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Ue.plinthHeightM-.02:Ue.plinthHeightM+.02;return e.position.set(h.x,u,h.z),e.rotation.y=ir.degToRad((ie.mirrorX?1:-1)*(i.rotDeg||0)),e.userData.furnitureId=i.id,e.traverse(l=>{l.isMesh&&(l.userData.furnitureId=i.id,Kl.push(l))}),e}function cr(){if(Vl.clear(),Kl.length=0,Ma.clear(),Yi.visible=!1,!!ie.showFurniture&&(Qe.furniture.forEach(i=>{let e=fv(i);Vl.add(e),Ma.set(i.id,e)}),ie.editMode&&ie.selectedFurnitureId)){let i=Ma.get(ie.selectedFurnitureId);i&&(Yi.setFromObject(i),Yi.visible=!0)}}function Qh(){if(ga.innerHTML="",or.length=0,!ie.showLabels||ie.showStructure)return;let i=Ul(Ye);if(Ye==="plan3"&&ie.buildingView==="upper"||i.roomStats.forEach(s=>{let r=s.id==="common_bath"?yn("commonBath"):{x:0,y:0},a=s.id==="staircase"?Zl():null,o=a?a.hx:(s.x0+s.x1)/2+r.x,h=a?a.hy:(s.y0+s.y1)/2+r.y,u=St(o,h),l=document.createElement("div");l.className="label-pill room-label",l.innerHTML=`<strong>${s.shortName}</strong><span>${Yt(s.widthM)} \xD7 ${Yt(s.lengthM)}</span><span>${ri(s.areaSqM,s.areaSqFt)}</span>`,ga.appendChild(l);let c=s.id==="staircase"?2.45:s.id==="common_bath"?2.05:s.id==="bath_2"?2.25:1.55;or.push({el:l,pos:new F(u.x,Ue.plinthHeightM+c,u.z)})}),Ye==="plan3"&&ie.buildingView!=="ground"){let s=Ue.plinthHeightM+Ue.wallHeightM,r=ma(yn("stair").x,yn("stair").y);ft.rooms.filter(a=>["upper_bed1","upper_bed2","upper_bed3","upper_bath1","upper_bath2","upper_bath3","upper_landing","upper_north_landing"].includes(a.id)).forEach(a=>{let o=a.labelHx??(a.x0+a.x1)/2,h=a.id==="upper_north_landing"?(r.northLanding.y0+r.northLanding.y1)/2:a.labelHy??(a.y0+a.y1)/2,u=St(o,h),l=document.createElement("div");l.className="label-pill room-label";let c=a.id==="upper_landing"?r.landing:a.id==="upper_north_landing"?r.northLanding:a,p=a.id==="upper_landing"?r.landingAreaM2:a.id==="upper_north_landing"?(c.x1-c.x0)*(c.y1-c.y0):a.areaM2;l.innerHTML=`<strong>${a.name}</strong><span>${a.id==="upper_landing"?`Hall around \xD8 ${(qi.radiusM*2).toFixed(2)} m stair`:`${Yt(c.x1-c.x0)} \xD7 ${Yt(c.y1-c.y0)}`}</span><span>${ri(p,p*10.7639)}</span>`,ga.appendChild(l),or.push({el:l,pos:new F(u.x,s+1.55,u.z)})})}let e=St((vt.x0+vt.x1)/2,(vt.y0+vt.y1)/2),t=document.createElement("div");t.className="label-pill room-label",t.innerHTML=`<strong>Sit-Out Porch</strong><span>${Yt(Ue.porchWidthM)} \xD7 ${Yt(Ue.porchDepthM)}</span><span>${ri(i.porchSqM,i.porchSqFt)}</span>`,ga.appendChild(t),or.push({el:t,pos:new F(e.x,Ue.plinthHeightM+1.4,e.z)}),[{px:0,py:.35,y:.7,text:`FRONT (SOUTH) \u2022 ${Yt(Tt.frontSouthM)}`},{px:0,py:24.8,y:1.8,text:`BACK (NORTH) \u2022 ${Yt(Tt.backNorthM)}`},{px:-5.4,py:12.275,y:.9,text:`ROAD SIDE (WEST) \u2022 ${Yt(Tt.westRoadM)}`},{px:5.5,py:12.275,y:.9,text:`EAST \u2022 ${Yt(Tt.eastM)}`}].forEach(s=>{let r=Mi(s.px,s.py),a=document.createElement("div");a.className="label-pill plot-label",a.textContent=s.text,ga.appendChild(a),or.push({el:a,pos:new F(r.x,s.y,r.z)})})}function pv(){if(!ie.showLabels)return;let i=Yn.clientWidth,e=Yn.clientHeight,t=new F,n=document.querySelector(".hud-controls"),s=n&&!n.classList.contains("collapsed")?266:16,r=!qn.classList.contains("hidden"),a=[];or.forEach(({el:o,pos:h})=>{if(t.copy(h).project(xn),t.z>1||t.z<-1){o.style.opacity="0";return}let u=Math.max(76,Math.min(i-76,(t.x*.5+.5)*i)),l=Math.max(78,Math.min(e-48,(-t.y*.5+.5)*e));if(u<s&&l<e-110&&l>78){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}if(r&&u>i-300&&l>e-180){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}let c=o.offsetWidth||110,p=o.offsetHeight||32;for(let f=0;f<4;f++){let g=a.find(v=>Math.abs(v.x-u)<(v.w+c)*.46&&Math.abs(v.y-l)<(v.h+p)*.52);if(!g)break;l=g.y-(g.h+p)*.54}a.push({x:u,y:l,w:c,h:p}),o.style.opacity="1",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`})}function $n(){Qt.visible=ie.showYard&&!ie.showStructure,dv(),uv(),Zf(),hv(),cr(),Qh();let i=Ye==="plan3",e=!i||ie.buildingView!=="upper",t=i&&ie.buildingView!=="ground";Xe.visible=e&&!ie.showStructure,nn.visible=t&&!ie.showStructure,jt.visible=!ie.showStructure&&!(i&&ie.buildingView==="upper"),Si.visible=ie.showStructure,Vl.visible=e&&!ie.showStructure&&ie.showFurniture,ya.forEach(n=>{let s=St(n.userData.hx,n.userData.hy);n.position.x=s.x,n.position.z=s.z})}function $f(i){ie.lighting=i,i==="day"?(_n.background.set(14412020),_n.fog.color.set(14412020),Ot.color.set(16774885),Ot.intensity=1.45,Ot.position.set(16,26,14),Hl.intensity=.78,ya.forEach(e=>e.intensity=e.userData.baseIntensity)):i==="sunset"?(_n.background.set(15780264),_n.fog.color.set(15780264),Ot.color.set(16755302),Ot.intensity=1.3,Ot.position.set(-22,9,10),Hl.intensity=.55,ya.forEach(e=>e.intensity=e.userData.baseIntensity*1.8)):(_n.background.set(1252393),_n.fog.color.set(1252393),Ot.color.set(7047349),Ot.intensity=.35,Ot.position.set(12,20,-14),Hl.intensity=.25,ya.forEach(e=>e.intensity=e.userData.baseIntensity*3.8))}function mv(i){if(i==="overview")xn.position.set(17.5,16.5,22.5),Ut.target.set(-2.2,1,-.5);else if(i==="top")xn.position.set(-2.2,28,.01),Ut.target.set(-2.2,.5,-.8);else if(i==="front")xn.position.set(-2,7.2,22),Ut.target.set(-2,1.5,1.5);else if(i==="road")xn.position.set(-22,9,4.5),Ut.target.set(0,1.5,-1.5);else if(i==="interior"){let e=St(1.25,.65),t=St(2.05,4.1);xn.position.set(e.x,Ue.plinthHeightM+1.85,e.z),Ut.target.set(t.x,Ue.plinthHeightM+.95,t.z)}Ut.update()}var Fn=new Jr,Sa=new re,zl=new un(new F(0,1,0),-(Ue.plinthHeightM+.02)),Nn=new F,$h={x:0,y:0},bi=null,si=null,xs=null,Wl=0,Xl=0,Kf=0,Jf=0,ys=!1,Gf=document.getElementById("item-inspector"),gv=document.getElementById("ii-title"),_v=document.getElementById("ii-coords"),ql=document.getElementById("ii-flip"),xv=document.getElementById("edit-panel"),Kh=document.getElementById("btn-edit-mode"),Jh=document.getElementById("hud-hint");function Ol(i){return ie.snapGrid?Math.round(i*10)/10:+i.toFixed(2)}function Ms(){return Qe.furniture.find(i=>i.id===ie.selectedFurnitureId)||null}function Zi(){let i=Ms();if(!ie.editMode||!i){Gf.classList.add("hidden"),Yi.visible=!1;return}qn.classList.add("hidden"),gv.textContent=i.name,_v.textContent=`X: ${qh(i.hx)}, Y: ${qh(i.hy)} \u2022 Rot: ${i.rotDeg||0}\xB0${i.flipX?" \u2022 Flipped":""}`,ql&&ql.classList.toggle("active",!!i.flipX),Gf.classList.remove("hidden");let e=Ma.get(i.id);e&&(Yi.setFromObject(e),Yi.visible=!0)}function vs(i){ie.selectedFurnitureId=i,Zi()}function Jl(i){let e=Ma.get(i.id);if(e){let t=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?yn("commonBath"):{x:0,y:0},n=St(i.hx+t.x,i.hy+t.y),s=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Ue.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Ue.plinthHeightM-.02:Ue.plinthHeightM+.02;e.position.set(n.x,s,n.z),e.rotation.y=ir.degToRad((ie.mirrorX?1:-1)*(i.rotDeg||0))}Zi()}function ed(i){let e=Bt.domElement.getBoundingClientRect();Sa.x=(i.clientX-e.left)/e.width*2-1,Sa.y=-((i.clientY-e.top)/e.height)*2+1}Bt.domElement.addEventListener("pointerdown",i=>{if($h={x:i.clientX,y:i.clientY},ys=!1,!ie.editMode||i.button!==0)return;ed(i),Fn.setFromCamera(Sa,xn);let e=Fn.intersectObjects(Zh,!1);if(e.length>0){let n=e[0].object.userData.openingId,s=[...It.doors,...It.windows].find(r=>r.id===n);if(s&&Fn.ray.intersectPlane(zl,Nn)){let r=kl(Nn.x,Nn.z);Zn(),xs=n,Jf=Qe.openings?.[n]?.offsetM||0,Kf=s.orientation==="H"?r.hx:r.hy,Ut.enabled=!1,Bt.domElement.style.cursor="grabbing"}return}let t=Fn.intersectObjects(Kl,!1);if(t.length>0){let n=t[0].object.userData.furnitureId,s=Qe.furniture.find(r=>r.id===n);if(s&&(Zn(),vs(n),bi=s,Ut.enabled=!1,Bt.domElement.style.cursor="grabbing",Fn.ray.intersectPlane(zl,Nn))){let r=kl(Nn.x,Nn.z);Wl=s.hx-r.hx,Xl=s.hy-r.hy}}else{let n=Fn.intersectObjects(Yh,!1);if(n.length>0){let s=n[0].object.userData.architectureId,r=Qe.architecture?.[s];if(r&&(Zn(),si=s,ie.selectedFurnitureId=null,Ut.enabled=!1,Bt.domElement.style.cursor="grabbing",Fn.ray.intersectPlane(zl,Nn))){let a=kl(Nn.x,Nn.z);Wl=r.hx-a.hx,Xl=r.hy-a.hy}}}});Bt.domElement.addEventListener("pointermove",i=>{if(!(!ie.editMode||!bi&&!si&&!xs)&&(ed(i),Fn.setFromCamera(Sa,xn),Fn.ray.intersectPlane(zl,Nn))){let e=kl(Nn.x,Nn.z);if(xs){let r=[...It.doors,...It.windows].find(a=>a.id===xs)?.orientation==="H"?e.hx:e.hy;ov(xs,Jf+r-Kf),ys=!0,$n();return}if(si){let s=Qe.architecture[si],r=si==="stair"?2.35:2.9,a=si==="stair"?2.35:2.9,o=si==="stair"?Ye==="plan1"||Ye==="plan2"?6.35:6.45:5.425,h=si==="stair"?Ye==="plan1"||Ye==="plan2"?6.5:6.65:5.6;s.hx=Ol(Math.max(r,Math.min(a,e.hx+Wl))),s.hy=Ol(Math.max(o,Math.min(h,e.hy+Xl))),ys=!0,$n();return}let t=Ol(Math.max(-4.2,Math.min(4.2,e.hx+Wl))),n=Ol(Math.max(-2.2,Math.min(15.2,e.hy+Xl)));(t!==bi.hx||n!==bi.hy)&&(ys=!0),bi.hx=t,bi.hy=n,Jl(bi)}});Bt.domElement.addEventListener("pointerup",i=>{if(xs){!ys&&Un.length>0?Un.pop():Sn(Qe,Ye),xs=null,Ut.enabled=!0,Bt.domElement.style.cursor=ie.editMode?"crosshair":"grab";return}if(si){!ys&&Un.length>0?Un.pop():Sn(Qe,Ye),si=null,Ut.enabled=!0,Bt.domElement.style.cursor=ie.editMode?"crosshair":"grab";return}if(bi){!ys&&Un.length>0?Un.pop():Sn(Qe,Ye),bi=null,Ut.enabled=!0,Bt.domElement.style.cursor=ie.editMode?"crosshair":"grab";return}if(Math.hypot(i.clientX-$h.x,i.clientY-$h.y)>6)return;if(ed(i),Fn.setFromCamera(Sa,xn),ie.editMode){let t=Fn.intersectObjects(Kl,!1);t.length>0?vs(t[0].object.userData.furnitureId):vs(null);return}let e=Fn.intersectObjects(va,!1);if(va.forEach(t=>{t.material&&t.userData.baseColor!==void 0&&(t.material.color.setHex(t.userData.baseColor),t.material.emissive?.setHex(0))}),e.length>0){let t=e[0].object,n=t.userData.roomId;t.material&&t.material.emissive&&t.material.emissive.setHex(2637650),jf(n)}else ie.selectedRoomId=null,qn.classList.add("hidden")});function jf(i){ie.selectedRoomId=i;let e=Ul(Ye);if(i==="porch"){qn.innerHTML=`
      <div class="rc-title">${vt.name}</div>
      <div class="rc-dim">${Yt(Ue.porchWidthM)} \xD7 ${Yt(Ue.porchDepthM)}</div>
      <div class="rc-area">${ri(e.porchSqM,e.porchSqFt)}</div>
      <p class="rc-note">Raised entry sit-out with 2 lounge chairs, dual columns, and front steps to driveway.</p>
    `,qn.classList.remove("hidden");return}let t=e.roomStats.find(n=>n.id===i);if(!t){ie.selectedRoomId=null,qn.classList.add("hidden");return}qn.innerHTML=`
    <div class="rc-title">${t.name}</div>
    <div class="rc-dim">${Yt(t.widthM)} \xD7 ${Yt(t.lengthM)}</div>
    <div class="rc-area">${ri(t.areaSqM,t.areaSqFt)}</div>
    <p class="rc-note">${t.notes}</p>
  `,qn.classList.remove("hidden")}var Qf=document.getElementById("slider-house-y"),Gl=document.getElementById("slider-house-x"),yv=document.getElementById("lbl-front-setback"),vv=document.getElementById("lbl-side-shift");function $i(){let i=It.houseLengthM||Ue.lengthM,e=Qe.housePlacement.yOffsetM,t=Qe.housePlacement.xOffsetM,n=Math.max(0,e-Ue.porchDepthM),s=Math.max(0,Tt.depthM-(e+i)),r=Bh(e),a=Math.max(.1,+(r-Ue.widthM/2-.25).toFixed(2));Gl.min=-a,Gl.max=a,Qf.value=e.toFixed(1),Gl.value=Math.max(-a,Math.min(a,t)).toFixed(2),yv.textContent=`${Yt(n)} front / ${Yt(s)} rear`,vv.textContent=qh(t)}Qf.addEventListener("input",i=>{Qe.housePlacement.yOffsetM=parseFloat(i.target.value);let e=Bh(Qe.housePlacement.yOffsetM),t=Math.max(.1,e-Ue.widthM/2-.25);Qe.housePlacement.xOffsetM=Math.max(-t,Math.min(t,Qe.housePlacement.xOffsetM)),$i(),$n(),Sn(Qe,Ye)});Gl.addEventListener("input",i=>{Qe.housePlacement.xOffsetM=parseFloat(i.target.value),$i(),$n(),Sn(Qe,Ye)});var ep=document.getElementById("add-furniture-select");Hh.forEach(i=>{let e=document.createElement("option");e.value=i.type,e.textContent=i.name,ep.appendChild(e)});document.getElementById("btn-add-furniture").addEventListener("click",()=>{let i=Hh.find(t=>t.type===ep.value);if(!i)return;Zn();let e={...i,id:`f_custom_${Date.now()}`,hx:1.85,hy:3,rotDeg:0};Qe.furniture.push(e),Sn(Qe,Ye),cr(),vs(e.id)});document.getElementById("toggle-snap").addEventListener("change",i=>{ie.snapGrid=i.target.checked});document.getElementById("btn-undo").addEventListener("click",()=>{Un.length!==0&&(Qe=JSON.parse(Un.pop()),Sn(Qe,Ye),$i(),$n(),Zi())});document.getElementById("btn-reset").addEventListener("click",()=>{Zn(),Qe=Lf(Ye),ie.selectedFurnitureId=null,$i(),$n(),Zi()});function Mv(i){ie.editMode=i,Kh.classList.toggle("edit-on",i),Kh.textContent=i?"\u2713 Editing ON (Drag Layout & Openings)":"Edit & Move Items",xv.classList.toggle("hidden",!i),Bt.domElement.style.cursor=i?"crosshair":"grab",i?(qn.classList.add("hidden"),Jh.textContent="Edit Mode: Drag furniture, staircase, common bathroom, doors or windows \u2022 R rotates \u2022 F flips",$i()):(ie.selectedFurnitureId=null,Zi(),Jh.textContent="Drag to orbit \u2022 Right-drag to pan \u2022 Scroll to zoom \u2022 Click any room floor for exact dimensions")}Kh.addEventListener("click",()=>Mv(!ie.editMode));document.getElementById("ii-close").addEventListener("click",()=>vs(null));function jl(i){let e=Ms();e&&(Zn(),e.rotDeg=(((e.rotDeg||0)+i)%360+360)%360,Jl(e),Sn(Qe,Ye))}function tp(){let i=Ms();i&&(Zn(),i.flipX=!i.flipX,Sn(Qe,Ye),cr(),vs(i.id))}document.getElementById("ii-rot-l").addEventListener("click",()=>jl(-45));document.getElementById("ii-rot-r").addEventListener("click",()=>jl(45));document.getElementById("ii-rot-90").addEventListener("click",()=>jl(90));ql&&ql.addEventListener("click",tp);document.querySelectorAll("[data-nudge]").forEach(i=>{i.addEventListener("click",()=>{let e=Ms();if(!e)return;Zn();let[t,n]=i.dataset.nudge.split(",").map(Number);e.hx=+(e.hx+(ie.mirrorX?-t:t)).toFixed(2),e.hy=+(e.hy+n).toFixed(2),Jl(e),Sn(Qe,Ye)})});document.getElementById("ii-dup").addEventListener("click",()=>{let i=Ms();if(!i)return;Zn();let e={...i,id:`f_copy_${Date.now()}`,hx:+(i.hx+.4).toFixed(2),hy:+(i.hy-.4).toFixed(2)};Qe.furniture.push(e),Sn(Qe,Ye),cr(),vs(e.id)});document.getElementById("ii-del").addEventListener("click",()=>{let i=Ms();i&&(Zn(),Qe.furniture=Qe.furniture.filter(e=>e.id!==i.id),ie.selectedFurnitureId=null,Sn(Qe,Ye),cr(),Zi())});window.addEventListener("keydown",i=>{if(!(!ie.editMode||!ie.selectedFurnitureId)&&!["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)){if(i.key==="r"||i.key==="R")i.preventDefault(),jl(90);else if(i.key==="f"||i.key==="F")i.preventDefault(),tp();else if(i.key==="Delete"||i.key==="Backspace")i.preventDefault(),document.getElementById("ii-del").click();else if(i.key.startsWith("Arrow")){i.preventDefault();let e=Ms();if(!e)return;Zn();let t=i.shiftKey?.25:.1,n=ie.mirrorX?-1:1;i.key==="ArrowLeft"&&(e.hx=+(e.hx-t*n).toFixed(2)),i.key==="ArrowRight"&&(e.hx=+(e.hx+t*n).toFixed(2)),i.key==="ArrowUp"&&(e.hy=+(e.hy+t).toFixed(2)),i.key==="ArrowDown"&&(e.hy=+(e.hy-t).toFixed(2)),Jl(e),Sn(Qe,Ye)}}});var Xh=document.querySelector(".hud-controls"),Bl=document.getElementById("btn-toggle-hud");Bl&&Xh&&(window.innerWidth<=768&&(Xh.classList.add("collapsed"),Bl.textContent="Controls",Ut.target.set(0,1,-.5),xn.position.set(18,16,22),Ut.update(),Jh.textContent="Drag to orbit \u2022 Pinch to zoom \u2022 Tap room for size"),Bl.addEventListener("click",()=>{let i=Xh.classList.toggle("collapsed");Bl.textContent=i?window.innerWidth<=768?"Controls":"Show Controls":"Hide Controls"}));var _a=document.getElementById("btn-share");_a&&_a.addEventListener("click",async()=>{let i=window.location.href;if(navigator.share)try{await navigator.share({title:"Our Dream Home 3D Plan (5.735 Cents)",url:i});return}catch{}try{await navigator.clipboard.writeText(i);let e=_a.textContent;_a.textContent="\u2713 Link Copied",setTimeout(()=>_a.textContent=e,1800)}catch{window.prompt("Copy this link to share:",i)}});document.querySelectorAll("[data-cam]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-cam]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),mv(i.dataset.cam)})});document.querySelectorAll("[data-roof]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-roof]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),ie.roofMode=i.dataset.roof,Zf()})});document.querySelectorAll("[data-building-view]").forEach(i=>{i.addEventListener("click",()=>{Ye==="plan3"&&(ie.buildingView=i.dataset.buildingView,document.querySelectorAll("[data-building-view]").forEach(e=>e.classList.toggle("active",e===i)),$n())})});var Ei=document.getElementById("toggle-structure-view");Ei&&Ei.addEventListener("click",()=>{ie.showStructure=!ie.showStructure,Ei.classList.toggle("active",ie.showStructure),Ei.setAttribute("aria-pressed",String(ie.showStructure)),Ei.textContent=ie.showStructure?"\u2713 Structure only shown":"Show structure only",$n()});document.querySelectorAll("[data-light]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-light]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),$f(i.dataset.light)})});document.getElementById("toggle-yard").addEventListener("change",i=>{ie.showYard=i.target.checked,Qt.visible=ie.showYard&&!ie.showStructure});document.getElementById("toggle-furniture").addEventListener("change",i=>{ie.showFurniture=i.target.checked,cr()});document.getElementById("toggle-labels").addEventListener("change",i=>{ie.showLabels=i.target.checked,Qh()});var np=document.getElementById("unit-select-3d");np.value=ie.unitMode;np.addEventListener("change",i=>{ie.unitMode=i.target.value,localStorage.setItem(Vf,ie.unitMode),Qh(),td(),$i(),ie.selectedRoomId&&!qn.classList.contains("hidden")&&jf(ie.selectedRoomId),ie.selectedFurnitureId&&Zi()});document.getElementById("toggle-mirror").addEventListener("change",i=>{ie.mirrorX=i.target.checked,localStorage.setItem("homeplan_mirrorX",ie.mirrorX?"1":"0"),$n()});function ip(){document.querySelectorAll(".plan-pill[data-plan]").forEach(t=>{t.classList.toggle("active",t.dataset.plan===Ye)});let i=document.getElementById("plan-badge-3d");i&&(i.textContent=It.title);let e=document.getElementById("building-floor-controls");e&&e.classList.toggle("hidden",Ye!=="plan3"),document.querySelectorAll("[data-building-view]").forEach(t=>t.classList.toggle("active",t.dataset.buildingView===ie.buildingView)),Ei&&(Ei.classList.toggle("active",ie.showStructure),Ei.setAttribute("aria-pressed",String(ie.showStructure)),Ei.textContent=ie.showStructure?"\u2713 Structure only shown":"Show structure only"),document.querySelectorAll('a[href^="2d-plan.html"]').forEach(t=>{t.setAttribute("href",`2d-plan.html?plan=${Ye}`)})}function Sv(i){!i||i===Ye||(Ye=zh(i),It=_s(Ye),Qe=Gh(Ye),ie.buildingView=Ye==="plan3"?"all":"ground",Un.length=0,ie.selectedRoomId=null,ie.selectedFurnitureId=null,qn.classList.add("hidden"),ip(),$i(),$n(),td(),Zi())}document.querySelectorAll(".plan-pill[data-plan]").forEach(i=>{i.addEventListener("click",()=>Sv(i.dataset.plan))});function td(){let i=Ul(Ye),e=Ye==="plan3"?Ue.widthM*ft.lengthM-(ft.stairOpening.x1-ft.stairOpening.x0)*(ft.stairOpening.y1-ft.stairOpening.y0):0,t=i.totalBuiltSqM+e,n=+(t*10.76391).toFixed(1),s=Ye==="plan3"?ft.wallAreaSqM:0,r=i.wallSqM+s,a=+(r*10.76391).toFixed(1),o=i.netIndoorSqM+Math.max(0,e-s),h=+(o*10.76391).toFixed(1);document.getElementById("plot-dimensions").textContent=`${It.badge} \xB7 Front ${Yt(Tt.frontSouthM)} \xB7 Road ${Yt(Tt.westRoadM)}`,document.getElementById("stat-plot").textContent=`${Tt.areaCents} Cents (${ri(Tt.areaSqM,Tt.areaSqFt)})`,document.getElementById("stat-built").textContent=`${ri(t,n)}${Ye==="plan3"?"":` (${i.usedPct}%)`}`,document.getElementById("stat-wall").textContent=ri(r,a),document.getElementById("stat-usable").textContent=ri(o,h),document.getElementById("stat-open").textContent=`${ri(i.openSqM,i.openSqFt)} (${i.openPct}%)`}ip();td();localStorage.getItem("homeplan_mirrorX")==="1"&&(ie.mirrorX=!0,document.getElementById("toggle-mirror").checked=!0);$i();$n();$f("day");window.addEventListener("resize",()=>{xn.aspect=Yn.clientWidth/Yn.clientHeight,xn.updateProjectionMatrix(),Bt.setSize(Yn.clientWidth,Yn.clientHeight)});function sp(){if(requestAnimationFrame(sp),Ut.update(),pv(),Hf){let i=Ut.getAzimuthalAngle();Hf.style.transform=`rotate(${-i*180/Math.PI}deg)`}Bt.render(_n,xn)}sp()});bv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
