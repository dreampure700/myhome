(()=>{var ns=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Tp=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Ap(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=Nr("canvas");return i.style.display="block",i}function bh(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function Vu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Vu(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Vu(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function os(...i){let e=i.join(" ");e in Rd||(Rd[e]=!0,ze(...i))}function Wu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function Cp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Rr(i,e,t){return(1-t)*i+t*e}function Ip(i,e,t,n){return Rr(i,e,1-Math.exp(-t*n))}function Lp(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function Dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Up(i,e){return i+Math.random()*(e-i)}function Op(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(Cd=i);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kp(i){return i*Ar}function Hp(i){return i*Ys}function zp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),d=r((e+n)/2),l=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*h,c*u,o*d);break;case"YZY":i.set(c*u,o*l,c*h,o*d);break;case"ZXZ":i.set(c*h,c*u,o*l,o*d);break;case"XZX":i.set(o*l,c*m,c*f,o*d);break;case"YXY":i.set(c*f,o*l,c*m,o*d);break;case"ZYZ":i.set(c*m,c*f,o*l,o*d);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yu(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Wp(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Cc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=e.dot(ss),d=t.dot(ss),l=n.dot(ss);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>o)return!1}return!0}function am(i,e,t,n,s,r,a,o){let c;if(e.side===_n?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===qi,o),c===null)return null;ja.copy(o),ja.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(ja);return d<t.near||d>t.far?null:{distance:d,point:ja.clone(),object:i}}function Qa(i,e,t,n,s,r,a,o,c,d){i.getVertexPosition(o,Za),i.getVertexPosition(c,$a),i.getVertexPosition(d,Ka);let l=am(i,e,t,n,Za,$a,Ka,Vd);if(l){let h=new U;Fi.getBarycoord(Vd,Za,$a,Ka,h),s&&(l.uv=Fi.getInterpolatedAttribute(s,o,c,d,h,new re)),r&&(l.uv1=Fi.getInterpolatedAttribute(r,o,c,d,h,new re)),a&&(l.normal=Fi.getInterpolatedAttribute(a,o,c,d,h,new U),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a:o,b:c,c:d,normal:new U,materialIndex:0};Fi.getNormal(Za,$a,Ka,u.normal),l.face=u,l.barycoord=h}return l}function no(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(To.fromBufferAttribute(o,s),Ao.fromBufferAttribute(o,r),t.distanceSqToSegment(To,Ao,Fc,qd)>n)return;Fc.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(Fc);if(!(d<e.near||d>e.far))return{distance:d,point:qd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Ah(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,d){s(a,o,d*(o-r),d*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,d,l,h){let u=(a-r)/d-(o-r)/(d+l)+(o-a)/l,f=(o-a)/l-(c-a)/(l+h)+(c-o)/h;u*=l,f*=l,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Jd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function lm(i,e){let t=1-i;return t*t*e}function cm(i,e){return 2*(1-i)*i*e}function hm(i,e){return i*i*e}function Cr(i,e,t,n){return lm(i,e)+cm(i,t)+hm(i,n)}function dm(i,e){let t=1-i;return t*t*t*e}function um(i,e){let t=1-i;return 3*t*t*i*e}function fm(i,e){return 3*(1-i)*i*i*e}function pm(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return dm(i,e)+um(i,t)+fm(i,n)+pm(i,s)}function mm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$u(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,d;if(n&&(r=Mm(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let l=o,h=c;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<o&&(o=f),m<c&&(c=m),f>l&&(l=f),m>h&&(h=m)}d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return $r(r,a,t,o,c,d,0),a}function $u(i,e,t,n,s){let r;if(s===Im(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jd(a/n|0,i[a],i[a+1],r);return r&&er(r,r.next)&&(Jr(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(er(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&wm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,d=i.next;if(r?_m(i,n,s,r):gm(i)){e.push(c.i,i.i,d.i),Jr(i),i=d.next,o=d.next;continue}if(i=d,i===o){a?a===1?(i=xm(ds(i),e),$r(i,e,t,n,s,r,2)):a===2&&ym(i,e,t,n,s,r):$r(ds(i),e,t,n,s,r,1);break}}}function gm(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,d=n.y,l=Math.min(s,r,a),h=Math.min(o,c,d),u=Math.max(s,r,a),f=Math.max(o,c,d),m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=u&&m.y>=h&&m.y<=f&&Tr(s,o,r,c,a,d,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _m(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,d=a.x,l=s.y,h=r.y,u=a.y,f=Math.min(o,c,d),m=Math.min(l,h,u),v=Math.max(o,c,d),g=Math.max(l,h,u),_=Wc(f,m,e,t,n),p=Wc(v,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=_&&y&&y.z<=p;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Tr(o,l,c,h,d,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Tr(o,l,c,h,d,u,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Tr(o,l,c,h,d,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&Tr(o,l,c,h,d,u,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!er(n,s)&&Ju(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function ym(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rm(a,o)){let c=ju(a,o);a=ds(a,a.next),c=ds(c,c.next),$r(a,e,t,n,s,r,0),$r(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,d=$u(i,o,c,n,!1);d===d.next&&(d.steiner=!0),s.push(Am(d))}s.sort(vm);for(let r=0;r<s.length;r++)t=Sm(s[r],t);return t}function vm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sm(i,e){let t=bm(i,e);if(!t)return e;let n=ju(t,i);return ds(n,n.next),ds(t,t.next)}function bm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(er(i,t))return t;do{if(er(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,d=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ku(s<d?n:r,s,c,d,s<d?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(h<l||h===l&&(t.x>a.x||t.x===a.x&&Em(a,t)))&&(a=t,l=h)}t=t.next}while(t!==o);return a}function Em(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function wm(i,e,t,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tm(s)}function Tm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let d=0;d<t&&(o++,a=a.nextZ,!!a);d++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Am(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ku(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ku(i,e,t,n,s,r,a,o)}function Rm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cm(i,e)&&(Kr(i,e)&&Kr(e,i)&&Pm(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||er(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function er(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){let s=so(Ut(i,e,t)),r=so(Ut(i,e,n)),a=so(Ut(t,n,i)),o=so(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&io(i,t,e)||r===0&&io(i,n,e)||a===0&&io(t,i,n)||o===0&&io(t,e,n))}function io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function so(i){return i>0?1:i<0?-1:0}function Cm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Pm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ju(i,e){let t=Xc(i.i,i.x,i.y),n=Xc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jd(i,e,t,n){let s=Xc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Nm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tu(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function Hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ef(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function km(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ef(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Bm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function cu(i,e){return i.distance-e.distance}function Kc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Kc(r[a],e,t,!0)}}function Ih(i,e,t,n){let s=Zm(n);switch(t){case gh:return i*e;case xh:return i*e/s.components*s.byteLength;case nl:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case xa:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zm(i){switch(i){case Mn:case uh:return{byteLength:1,components:1};case hr:case fh:case Xn:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case Vn:case Qo:case Wn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Wi,Xi,hu,jc,du,da,$o,or,qi,_n,hn,ps,lr,Qc,eh,th,uu,ms,fu,pu,mu,gu,_u,xu,yu,Mu,nh,ih,vu,Su,bu,Eu,wu,Tu,Au,Ru,Cu,uo,fo,po,Ws,mo,go,_o,xo,sh,Pu,Iu,ei,rh,ah,oh,ua,lh,ch,hh,dh,gs,cr,Ko,Jo,Ui,Jn,yo,jt,Lu,fa,mn,jo,yi,Mn,uh,fh,hr,Qo,Vn,Wn,Xn,el,tl,_s,ph,mh,gh,_h,qn,pi,Mi,xh,nl,Yi,il,sl,pa,ma,ga,_a,rl,al,ol,ll,cl,hl,dl,ul,fl,xa,pl,ml,gl,_l,xl,yl,Ml,vl,Sl,bl,El,wl,Tl,Al,Rl,Cl,Pl,Il,Ll,Dl,ya,Nl,Ir,Mo,co,Hc,zc,Gc,Vc,Du,Fl,Nu,vi,nn,Lr,Dr,vt,ho,Fu,Uu,Ou,Bu,yh,ku,Hu,Mh,vh,zu,Sh,Dn,Xs,Rd,qs,Xu,Gn,on,Cd,Ar,Ys,ys,re,Tn,U,gc,Pd,$e,_c,Id,Ld,ft,Ps,vo,Xp,Zs,qp,yc,gn,Nt,So,An,Fr,bo,Tt,Is,kn,Yp,Zp,Pi,Ba,En,Dd,Nd,mi,$s,$p,Fd,Ls,li,ka,vr,Kp,Jp,Ud,Od,Bd,kd,jp,Ds,Mc,Vt,Bt,Qp,Ks,Zu,Ii,Ha,Je,ln,Ur,Or,Hn,ci,Sc,hi,Ns,Fs,Hd,bc,Ec,wc,Tc,Ac,Rc,Fi,gi,di,zn,za,Us,Os,Bs,Li,Di,is,Sr,Ga,Va,ss,Gt,Wa,em,Nn,Br,kr,pt,tm,br,Pc,ls,nm,Ln,Ic,ks,wn,Er,Jt,Wt,Lc,im,sm,pn,rm,_i,ui,Dc,Xa,qa,Oi,Bi,zd,rs,Ya,Gd,Za,$a,Ka,Nc,Ja,Vd,ja,ie,Eo,as,om,eo,ki,Wd,wo,cs,To,Ao,Xd,wr,to,Fc,qd,Js,Yd,Zd,Ro,Hr,hs,xi,zr,Gr,je,We,Co,Rn,js,Po,$d,Kd,Uc,Oc,Bc,Qs,Vr,Io,Wr,Lo,Xr,qr,Yr,Do,No,Zr,Hi,qc,jn,jr,Lm,us,fs,Qr,Cn,tr,ea,Qu,Um,Om,Qn,Fo,Ce,nr,Uo,Oo,zi,Bo,ko,Ho,zo,Pn,Gi,Go,Vo,Wo,ta,Vi,Xo,qo,tf,Yo,ir,na,kc,su,ru,ia,ao,oo,Kn,sa,Ni,au,ou,cn,Yc,ra,aa,Zc,sr,zs,Gs,rr,Zo,Ch,Hm,Ph,zm,Gm,Vm,Wm,Xm,qm,Ym,$c,Lt,qM,lu,oa,la,ar,Jc,lo,ca,ha,Lh=ns(()=>{Wi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hu=0,jc=1,du=2,da=1,$o=2,or=3,qi=0,_n=1,hn=2,ps=0,lr=1,Qc=2,eh=3,th=4,uu=5,ms=100,fu=101,pu=102,mu=103,gu=104,_u=200,xu=201,yu=202,Mu=203,nh=204,ih=205,vu=206,Su=207,bu=208,Eu=209,wu=210,Tu=211,Au=212,Ru=213,Cu=214,uo=0,fo=1,po=2,Ws=3,mo=4,go=5,_o=6,xo=7,sh=0,Pu=1,Iu=2,ei=0,rh=1,ah=2,oh=3,ua=4,lh=5,ch=6,hh=7,dh=300,gs=301,cr=302,Ko=303,Jo=304,Ui=1e3,Jn=1001,yo=1002,jt=1003,Lu=1004,fa=1005,mn=1006,jo=1007,yi=1008,Mn=1009,uh=1010,fh=1011,hr=1012,Qo=1013,Vn=1014,Wn=1015,Xn=1016,el=1017,tl=1018,_s=1020,ph=35902,mh=35899,gh=1021,_h=1022,qn=1023,pi=1026,Mi=1027,xh=1028,nl=1029,Yi=1030,il=1031,sl=1033,pa=33776,ma=33777,ga=33778,_a=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,dl=37496,ul=37488,fl=37489,xa=37490,pl=37491,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,Ml=37813,vl=37814,Sl=37815,bl=37816,El=37817,wl=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Il=36495,Ll=36283,Dl=36284,ya=36285,Nl=36286,Ir=2300,Mo=2301,co=2302,Hc=2303,zc=2400,Gc=2401,Vc=2402,Du=3200,Fl=0,Nu=1,vi="",nn="srgb",Lr="srgb-linear",Dr="linear",vt="srgb",ho=7680,Fu=519,Uu=512,Ou=513,Bu=514,yh=515,ku=516,Hu=517,Mh=518,vh=519,zu=35044,Sh="300 es",Dn=2e3,Xs=2001;Rd={},qs=null;Xu={[uo]:uo,[po]:_o,[mo]:mo,[Ws]:go,[fo]:fo,[_o]:po,[xo]:xo,[go]:Ws},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,Ar=Math.PI/180,Ys=180/Math.PI;ys={DEG2RAD:Ar,RAD2DEG:Ys,generateUUID:xs,clamp:nt,euclideanModulo:Eh,mapLinear:Cp,inverseLerp:Pp,lerp:Rr,damp:Ip,pingpong:Lp,smoothstep:Dp,smootherstep:Np,randInt:Fp,randFloat:Up,randFloatSpread:Op,seededRandom:Bp,degToRad:kp,radToDeg:Hp,isPowerOfTwo:zp,ceilPowerOfTwo:Gp,floorPowerOfTwo:wh,setQuaternionFromProperEuler:Vp,normalize:Yu,denormalize:qu},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],d=n[s+1],l=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(h!==v||c!==u||d!==f||l!==m){let g=c*u+d*f+l*m+h*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let _=1-o;if(g<.9995){let p=Math.acos(g),M=Math.sin(p);_=Math.sin(_*p)/M,o=Math.sin(o*p)/M,c=c*_+u*o,d=d*_+f*o,l=l*_+m*o,h=h*_+v*o}else{c=c*_+u*o,d=d*_+f*o,l=l*_+m*o,h=h*_+v*o;let p=1/Math.sqrt(c*c+d*d+l*l+h*h);c*=p,d*=p,l*=p,h*=p}}e[t]=c,e[t+1]=d,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],d=n[s+2],l=n[s+3],h=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+l*h+c*f-d*u,e[t+1]=c*m+l*u+d*h-o*f,e[t+2]=d*m+l*f+o*u-c*h,e[t+3]=l*m-o*h-c*u-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,d=o(n/2),l=o(s/2),h=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*l*h+d*f*m,this._y=d*f*h-u*l*m,this._z=d*l*m+u*f*h,this._w=d*l*h-u*f*m;break;case"YXZ":this._x=u*l*h+d*f*m,this._y=d*f*h-u*l*m,this._z=d*l*m-u*f*h,this._w=d*l*h+u*f*m;break;case"ZXY":this._x=u*l*h-d*f*m,this._y=d*f*h+u*l*m,this._z=d*l*m+u*f*h,this._w=d*l*h-u*f*m;break;case"ZYX":this._x=u*l*h-d*f*m,this._y=d*f*h+u*l*m,this._z=d*l*m-u*f*h,this._w=d*l*h+u*f*m;break;case"YZX":this._x=u*l*h+d*f*m,this._y=d*f*h+u*l*m,this._z=d*l*m-u*f*h,this._w=d*l*h-u*f*m;break;case"XZY":this._x=u*l*h-d*f*m,this._y=d*f*h-u*l*m,this._z=d*l*m+u*f*h,this._w=d*l*h+u*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],d=t[2],l=t[6],h=t[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-d)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(l-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+d)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-d)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+d)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,d=t._z,l=t._w;return this._x=n*l+a*o+s*d-r*c,this._y=s*l+a*c+r*o-n*d,this._z=r*l+a*d+n*c-s*o,this._w=a*l-n*o-s*c-r*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let d=Math.acos(o),l=Math.sin(d);c=Math.sin(c*d)/l,t=Math.sin(t*d)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,d=2*(a*s-o*n),l=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*d+a*h-o*l,this.y=n+c*l+o*d-r*h,this.z=s+c*h+r*l-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new U,Pd=new Tn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d)}set(e,t,n,s,r,a,o,c,d){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],d=n[1],l=n[4],h=n[7],u=n[2],f=n[5],m=n[8],v=s[0],g=s[3],_=s[6],p=s[1],M=s[4],y=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*v+o*p+c*b,r[3]=a*g+o*M+c*w,r[6]=a*_+o*y+c*x,r[1]=d*v+l*p+h*b,r[4]=d*g+l*M+h*w,r[7]=d*_+l*y+h*x,r[2]=u*v+f*p+m*b,r[5]=u*g+f*M+m*w,r[8]=u*_+f*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8];return t*a*l-t*o*d-n*r*l+n*o*c+s*r*d-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8],h=l*a-o*d,u=o*c-l*r,f=d*r-a*c,m=t*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*d-l*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(l*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-d*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*a+d*o)+a+e,-s*d,s*c,-s*(-d*a+c*o)+o+t,0,0,1),this}scale(e,t){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new $e,Id=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=Wp();vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=Nr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xp=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};qp=0,yc=new U,gn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=mn,a=yi,o=qn,c=Mn,d=i.DEFAULT_ANISOTROPY,l=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=xs(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=dh;gn.DEFAULT_ANISOTROPY=1;Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,d=c[0],l=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],_=c[10];if(Math.abs(l-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(d+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(d+1)/2,y=(f+1)/2,b=(_+1)/2,w=(l+u)/4,x=(h+v)/4,S=(m+g)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let p=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-l)*(u-l));return Math.abs(p)<.001&&(p=1),this.x=(g-m)/p,this.y=(h-v)/p,this.z=(u-l)/p,this.w=Math.acos((d+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,d,l,h,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,d,l,h,u,f,m,v,g)}set(e,t,n,s,r,a,o,c,d,l,h,u,f,m,v,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=d,_[6]=l,_[10]=h,_[14]=u,_[3]=f,_[7]=m,_[11]=v,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),d=Math.sin(s),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*l,f=a*h,m=o*l,v=o*h;t[0]=c*l,t[4]=-c*h,t[8]=d,t[1]=f+m*d,t[5]=u-v*d,t[9]=-o*c,t[2]=v-u*d,t[6]=m+f*d,t[10]=a*c}else if(e.order==="YXZ"){let u=c*l,f=c*h,m=d*l,v=d*h;t[0]=u+v*o,t[4]=m*o-f,t[8]=a*d,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*l,f=c*h,m=d*l,v=d*h;t[0]=u-v*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*l,t[9]=v-u*o,t[2]=-a*d,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*l,f=a*h,m=o*l,v=o*h;t[0]=c*l,t[4]=m*d-f,t[8]=u*d+v,t[1]=c*h,t[5]=v*d+u,t[9]=f*d-m,t[2]=-d,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*d,m=o*c,v=o*d;t[0]=c*l,t[4]=v-u*h,t[8]=m*h+f,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-d*l,t[6]=f*h+m,t[10]=u-v*h}else if(e.order==="XZY"){let u=a*c,f=a*d,m=o*c,v=o*d;t[0]=c*l,t[4]=-h,t[8]=d*l,t[1]=u*h+v,t[5]=a*l,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*l,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Zp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Pi.crossVectors(n,En),Pi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Pi.crossVectors(n,En)),Pi.normalize(),Ba.crossVectors(En,Pi),s[0]=Pi.x,s[4]=Ba.x,s[8]=En.x,s[1]=Pi.y,s[5]=Ba.y,s[9]=En.y,s[2]=Pi.z,s[6]=Ba.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],d=n[12],l=n[1],h=n[5],u=n[9],f=n[13],m=n[2],v=n[6],g=n[10],_=n[14],p=n[3],M=n[7],y=n[11],b=n[15],w=s[0],x=s[4],S=s[8],I=s[12],R=s[1],L=s[5],D=s[9],N=s[13],P=s[2],k=s[6],X=s[10],H=s[14],q=s[3],z=s[7],Z=s[11],te=s[15];return r[0]=a*w+o*R+c*P+d*q,r[4]=a*x+o*L+c*k+d*z,r[8]=a*S+o*D+c*X+d*Z,r[12]=a*I+o*N+c*H+d*te,r[1]=l*w+h*R+u*P+f*q,r[5]=l*x+h*L+u*k+f*z,r[9]=l*S+h*D+u*X+f*Z,r[13]=l*I+h*N+u*H+f*te,r[2]=m*w+v*R+g*P+_*q,r[6]=m*x+v*L+g*k+_*z,r[10]=m*S+v*D+g*X+_*Z,r[14]=m*I+v*N+g*H+_*te,r[3]=p*w+M*R+y*P+b*q,r[7]=p*x+M*L+y*k+b*z,r[11]=p*S+M*D+y*X+b*Z,r[15]=p*I+M*N+y*H+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],d=e[13],l=e[2],h=e[6],u=e[10],f=e[14],m=e[3],v=e[7],g=e[11],_=e[15],p=c*f-d*u,M=o*f-d*h,y=o*u-c*h,b=a*f-d*l,w=a*u-c*l,x=a*h-o*l;return t*(v*p-g*M+_*y)-n*(m*p-g*b+_*w)+s*(m*M-v*b+_*x)-r*(m*y-v*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],d=e[6],l=e[10];return t*(a*l-o*d)-n*(r*l-o*c)+s*(r*d-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],d=e[7],l=e[8],h=e[9],u=e[10],f=e[11],m=e[12],v=e[13],g=e[14],_=e[15],p=t*o-n*a,M=t*c-s*a,y=t*d-r*a,b=n*c-s*o,w=n*d-r*o,x=s*d-r*c,S=l*v-h*m,I=l*g-u*m,R=l*_-f*m,L=h*g-u*v,D=h*_-f*v,N=u*_-f*g,P=p*N-M*D+y*L+b*R-w*I+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*N-c*D+d*L)*k,e[1]=(s*D-n*N-r*L)*k,e[2]=(v*x-g*w+_*b)*k,e[3]=(u*w-h*x-f*b)*k,e[4]=(c*R-a*N-d*I)*k,e[5]=(t*N-s*R+r*I)*k,e[6]=(g*y-m*x-_*M)*k,e[7]=(l*x-u*y+f*M)*k,e[8]=(a*D-o*R+d*S)*k,e[9]=(n*R-t*D-r*S)*k,e[10]=(m*w-v*y+_*p)*k,e[11]=(h*y-l*w-f*p)*k,e[12]=(o*I-a*L-c*S)*k,e[13]=(t*L-n*I+s*S)*k,e[14]=(v*M-m*b-g*p)*k,e[15]=(l*b-h*M+u*p)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,d=r*a,l=r*o;return this.set(d*a+n,d*o-s*c,d*c+s*o,0,d*o+s*c,l*o+n,l*c-s*a,0,d*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,d=r+r,l=a+a,h=o+o,u=r*d,f=r*l,m=r*h,v=a*l,g=a*h,_=o*h,p=c*d,M=c*l,y=c*h,b=n.x,w=n.y,x=n.z;return s[0]=(1-(v+_))*b,s[1]=(f+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+_))*w,s[6]=(g+p)*w,s[7]=0,s[8]=(m+M)*x,s[9]=(g-p)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),c=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let d=1/a,l=1/o,h=1/c;return kn.elements[0]*=d,kn.elements[1]*=d,kn.elements[2]*=d,kn.elements[4]*=l,kn.elements[5]*=l,kn.elements[6]*=l,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Dn,c=!1){let d=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Dn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Xs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return d[0]=l,d[4]=0,d[8]=u,d[12]=0,d[1]=0,d[5]=h,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=m,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,c=!1){let d=this.elements,l=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Dn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Xs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return d[0]=l,d[4]=0,d[8]=0,d[12]=u,d[1]=0,d[5]=h,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=m,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new U,kn=new Tt,Yp=new U(0,0,0),Zp=new U(1,1,1),Pi=new U,Ba=new U,En=new U,Dd=new Tt,Nd=new Tn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],d=s[5],l=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";$s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$p=0,Fd=new U,Ls=new Tn,li=new Tt,ka=new U,vr=new U,Kp=new U,Jp=new Tn,Ud=new U(1,0,0),Od=new U(0,1,0),Bd=new U(0,0,1),kd={type:"added"},jp={type:"removed"},Ds={type:"childadded",child:null},Mc={type:"childremoved",child:null},Vt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new mi,n=new Tn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new $e}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vr,ka,this.up):li.lookAt(ka,vr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(li),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){let h=c[d];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,d=this.material.length;c<d;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),d=a(e.textures),l=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let d in o){let l=o[d];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),_=this._getHandJoint(d,v);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let l=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=l.position.distanceTo(h.position),f=.02,m=.005;d.inputState.pinching&&u>f+m?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&u<=f-m&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ha={h:0,s:0,l:0};Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Eh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vc(a,r,e+1/3),this.g=vc(a,r,e),this.b=vc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ft.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,d,l=(o+a)/2;if(o===a)c=0,d=0;else{let h=a-o;switch(d=l<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=l,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=nn){ft.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ha);let n=Rr(Ii.h,Ha.h,t),s=Rr(Ii.s,Ha.s,t),r=Rr(Ii.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Je;Je.NAMES=Zu;Ur=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Or=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new U,ci=new U,Sc=new U,hi=new U,Ns=new U,Fs=new U,Hd=new U,bc=new U,Ec=new U,wc=new U,Tc=new Nt,Ac=new Nt,Rc=new Nt,Fi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ci.subVectors(n,t),Sc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(ci),c=Hn.dot(Sc),d=ci.dot(ci),l=ci.dot(Sc),h=a*d-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(d*c-o*l)*u,m=(a*l-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Tc.setScalar(0),Ac.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Rc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ci.subVectors(e,t),Hn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Fs.subVectors(r,n),bc.subVectors(e,n);let c=Ns.dot(bc),d=Fs.dot(bc);if(c<=0&&d<=0)return t.copy(n);Ec.subVectors(e,s);let l=Ns.dot(Ec),h=Fs.dot(Ec);if(l>=0&&h<=l)return t.copy(s);let u=c*h-l*d;if(u<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(n).addScaledVector(Ns,a);wc.subVectors(e,r);let f=Ns.dot(wc),m=Fs.dot(wc);if(m>=0&&f<=m)return t.copy(r);let v=f*d-c*m;if(v<=0&&d>=0&&m<=0)return o=d/(d-m),t.copy(n).addScaledVector(Fs,o);let g=l*m-f*h;if(g<=0&&h-l>=0&&f-m>=0)return Hd.subVectors(r,s),o=(h-l)/(h-l+(f-m)),t.copy(s).addScaledVector(Hd,o);let _=1/(g+v+u);return a=v*_,o=u*_,t.copy(n).addScaledVector(Ns,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Ga.subVectors(this.max,Sr),Us.subVectors(e.a,Sr),Os.subVectors(e.b,Sr),Bs.subVectors(e.c,Sr),Li.subVectors(Os,Us),Di.subVectors(Bs,Os),is.subVectors(Us,Bs);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-is.z,is.y,Li.z,0,-Li.x,Di.z,0,-Di.x,is.z,0,-is.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-is.y,is.x,0];return!Cc(t,Us,Os,Bs,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,Us,Os,Bs,Ga))?!1:(Va.crossVectors(Li,Di),t=[Va.x,Va.y,Va.z],Cc(t,Us,Os,Bs,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,za=new gi,Us=new U,Os=new U,Bs=new U,Li=new U,Di=new U,is=new U,Sr=new U,Ga=new U,Va=new U,ss=new U;Gt=new U,Wa=new re,em=0,Nn=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}},Br=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},kr=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pt=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},tm=new gi,br=new U,Pc=new U,ls=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Pc)),this.expandByPoint(br.copy(e.center).sub(Pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nm=0,Ln=new Tt,Ic=new Vt,ks=new U,wn=new gi,Er=new gi,Jt=new U,Wt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ap(e)?kr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(wn.min,Er.min),wn.expandByPoint(Jt),Jt.addVectors(wn.max,Er.max),wn.expandByPoint(Jt)):(wn.expandByPoint(Er.min),wn.expandByPoint(Er.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let d=0,l=o.count;d<l;d++)Jt.fromBufferAttribute(o,d),c&&(ks.fromBufferAttribute(e,d),Jt.add(ks)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],d=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let l=new U,h=new U,u=new U,f=new re,m=new re,v=new re,g=new U,_=new U;function p(I,R,L){d[I]=d[R]=d[L]=1,l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),h.sub(l),u.sub(l),m.sub(f),v.sub(f);let D=1/(m.x*v.y-v.x*m.y);isFinite(D)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(D),_.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(D),o[I].add(g),o[R].add(g),o[L].add(g),c[I].add(_),c[R].add(_),c[L].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,R=M.length;I<R;++I){let L=M[I],D=L.start,N=L.count;for(let P=D,k=D+N;P<k;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new U,b=new U,w=new U,x=new U;function S(I){w.fromBufferAttribute(s,I),x.copy(w);let R=o[I];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),b.crossVectors(x,R);let D=b.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,R=n.count;I<R;++I)d[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,d=new U,l=new U,h=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,g),o.add(l),c.add(l),d.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,d.x,d.y,d.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),l.subVectors(a,r),h.subVectors(s,r),l.cross(h),n.setXYZ(u+0,l.x,l.y,l.z),n.setXYZ(u+1,l.x,l.y,l.z),n.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){let d=o.array,l=o.itemSize,h=o.normalized,u=new d.constructor(c.length*l),f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*l;for(let _=0;_<l;_++)u[m++]=d[f++]}return new Nn(u,l,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],d=e(c,n);t.setAttribute(o,d)}let r=this.morphAttributes;for(let o in r){let c=[],d=r[o];for(let l=0,h=d.length;l<h;l++){let u=d[l],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let d=n[c];e.data.attributes[c]=d.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let d=this.morphAttributes[c],l=[];for(let h=0,u=d.length;h<u;h++){let f=d[h];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let d in s){let l=s[d];this.setAttribute(d,l.clone(t))}let r=e.morphAttributes;for(let d in r){let l=[],h=r[d];for(let u=0,f=h.length;u<f;u++)l.push(h[u].clone(t));this.morphAttributes[d]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let d=0,l=a.length;d<l;d++){let h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new U,im=new U,sm=new $e,pn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lc.subVectors(n,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sm.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,_i=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=lr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=new U,Dc=new U,Xa=new U,qa=new U,Oi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dc.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),qa.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=qa.dot(this.direction),c=-qa.dot(Xa),d=qa.lengthSq(),l=Math.abs(1-a*a),h,u,f,m;if(l>0)if(h=a*c-o,u=a*o-c,m=r*l,h>=0)if(u>=-m)if(u<=m){let v=1/l;h*=v,u*=v,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+d}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+d;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+d;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+d):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+d):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+d);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Dc).addScaledVector(Xa,u),f}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,d=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(n=(e.min.x-u.x)*d,s=(e.max.x-u.x)*d):(n=(e.max.x-u.x)*d,s=(e.min.x-u.x)*d),l>=0?(r=(e.min.y-u.y)*l,a=(e.max.y-u.y)*l):(r=(e.max.y-u.y)*l,a=(e.min.y-u.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,d=o.y,l=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,_=n.x-a.x,p=n.y-a.y,M=n.z-a.z,y=Math.abs(c),b=Math.abs(d),w=Math.abs(l),x,S,I,R,L,D,N,P,k,X,H,q;if(y>=b&&y>=w?(I=c,D=h,k=m,q=_,c>=0?(x=d,S=l,R=u,L=f,N=v,P=g,X=p,H=M):(x=l,S=d,R=f,L=u,N=g,P=v,X=M,H=p)):b>=w?(I=d,D=u,k=v,q=p,d>=0?(x=l,S=c,R=f,L=h,N=g,P=m,X=M,H=_):(x=c,S=l,R=h,L=f,N=m,P=g,X=_,H=M)):(I=l,D=f,k=g,q=M,l>=0?(x=c,S=d,R=h,L=u,N=m,P=v,X=_,H=p):(x=d,S=c,R=u,L=h,N=v,P=m,X=p,H=_)),I===0)return null;let z=x/I,Z=S/I,te=1/I,Re=R-z*D,De=L-Z*D,J=N-z*k,Me=P-Z*k,Ee=X-z*q,ke=H-Z*q,ce=Ee*Me-ke*J,Ge=Re*ke-De*Ee,It=J*De-Me*Re;if(s){if(ce<0||Ge<0||It<0)return null}else if((ce<0||Ge<0||It<0)&&(ce>0||Ge>0||It>0))return null;let Xe=ce+Ge+It;if(Xe===0)return null;let rt=te*(ce*D+Ge*k+It*q);return(Xe>0?rt<0:rt>0)?null:this.at(rt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zd=new Tt,rs=new Oi,Ya=new ls,Gd=new U,Za=new U,$a=new U,Ka=new U,Nc=new U,Ja=new U,Vd=new U,ja=new U,ie=class extends Vt{constructor(e=new Wt,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ja.set(0,0,0);for(let c=0,d=r.length;c<d;c++){let l=o[c],h=r[c];l!==0&&(Nc.fromBufferAttribute(h,e),a?Ja.addScaledVector(Nc,l):Ja.addScaledVector(Nc.sub(t),l))}t.add(Ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Ya.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ya,Gd)===null||rs.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(zd.copy(r).invert(),rs.copy(e.ray).applyMatrix4(zd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,d=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],_=a[g.materialIndex],p=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=p,b=M;y<b;y+=3){let w=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Qa(this,_,e,n,d,l,h,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,_=v;g<_;g+=3){let p=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=Qa(this,a,e,n,d,l,h,p,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let g=u[m],_=a[g.materialIndex],p=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=p,b=M;y<b;y+=3){let w=y,x=y+1,S=y+2;s=Qa(this,_,e,n,d,l,h,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,_=v;g<_;g+=3){let p=g,M=g+1,y=g+2;s=Qa(this,a,e,n,d,l,h,p,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Eo=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,c,d=jt,l=jt,h,u){super(null,a,o,c,d,l,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=new ls,om=new re(.5,.5),eo=new U,ki=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],d=r[3],l=r[4],h=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],_=r[11],p=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(d-a,f-l,_-m,b-p).normalize(),s[1].setComponents(d+a,f+l,_+m,b+p).normalize(),s[2].setComponents(d+o,f+h,_+v,b+M).normalize(),s[3].setComponents(d-o,f-h,_-v,b-M).normalize(),n)s[4].setComponents(c,u,g,y).normalize(),s[5].setComponents(d-c,f-u,_-g,b-y).normalize();else if(s[4].setComponents(d-c,f-u,_-g,b-y).normalize(),t===Dn)s[5].setComponents(d+c,f+u,_+g,b+y).normalize();else if(t===Xs)s[5].setComponents(c,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=om.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new Tt,wo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},cs=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},To=new U,Ao=new U,Xd=new Tt,wr=new Oi,to=new ls,Fc=new U,qd=new U,Js=class extends Vt{constructor(e=new Wt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)To.fromBufferAttribute(t,s-1),Ao.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=To.distanceTo(Ao);e.setAttribute("lineDistance",new pt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Xd.copy(s).invert(),wr.copy(e.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,d=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=d){let _=l.getX(v),p=l.getX(v+1),M=no(this,e,wr,c,_,p,v);M&&t.push(M)}if(this.isLineLoop){let v=l.getX(m-1),g=l.getX(f),_=no(this,e,wr,c,v,g,m-1);_&&t.push(_)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=d){let _=no(this,e,wr,c,v,v+1,v);_&&t.push(_)}if(this.isLineLoop){let v=no(this,e,wr,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Yd=new U,Zd=new U,Ro=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yd.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo(Zd);e.setAttribute("lineDistance",new pt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hr=class extends gn{constructor(e=[],t=gs,n,s,r,a,o,c,d,l){super(e,t,n,s,r,a,o,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends gn{constructor(e,t,n,s,r,a,o,c,d){super(e,t,n,s,r,a,o,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class extends gn{constructor(e,t,n=Vn,s,r,a,o=jt,c=jt,d,l=pi,h=1){if(l!==pi&&l!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,l,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zr=class extends xi{constructor(e,t=Vn,n=gs,s,r,a=jt,o=jt,c,d=pi){let l={width:e,height:e,depth:1},h=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,c,d),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Gr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},je=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],d=[],l=[],h=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2));function m(v,g,_,p,M,y,b,w,x,S,I){let R=y/x,L=b/S,D=y/2,N=b/2,P=w/2,k=x+1,X=S+1,H=0,q=0,z=new U;for(let Z=0;Z<X;Z++){let te=Z*L-N;for(let Re=0;Re<k;Re++){let De=Re*R-D;z[v]=De*p,z[g]=te*M,z[_]=P,d.push(z.x,z.y,z.z),z[v]=0,z[g]=0,z[_]=w>0?1:-1,l.push(z.x,z.y,z.z),h.push(Re/x),h.push(1-Z/S),H+=1}}for(let Z=0;Z<S;Z++)for(let te=0;te<x;te++){let Re=u+te+k*Z,De=u+te+k*(Z+1),J=u+(te+1)+k*(Z+1),Me=u+(te+1)+k*Z;c.push(Re,De,Me),c.push(De,J,Me),q+=6}o.addGroup(f,q,I),f+=q,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},We=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let d=this;s=Math.floor(s),r=Math.floor(r);let l=[],h=[],u=[],f=[],m=0,v=[],g=n/2,_=0;p(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function p(){let y=new U,b=new U,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let I=[],R=S/r,L=R*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,P=N*c+o,k=Math.sin(P),X=Math.cos(P);b.x=L*k,b.y=-R*n+g,b.z=L*X,h.push(b.x,b.y,b.z),y.set(k,x,X).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-R),I.push(m++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let R=v[I][S],L=v[I+1][S],D=v[I+1][S+1],N=v[I][S+1];(e>0||I!==0)&&(l.push(R,L,N),w+=3),(t>0||I!==r-1)&&(l.push(L,D,N),w+=3)}d.addGroup(_,w,0),_+=w}function M(y){let b=m,w=new re,x=new U,S=0,I=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let D=0;D<=s;D++){let P=D/s*c+o,k=Math.cos(P),X=Math.sin(P);x.x=I*X,x.y=g*R,x.z=I*k,h.push(x.x,x.y,x.z),u.push(0,R,0),w.x=k*.5+.5,w.y=X*.5*R+.5,f.push(w.x,w.y),m++}for(let D=0;D<s;D++){let N=b+D,P=L+D;y===!0?l.push(P,P+1,N):l.push(P+1,P,N),S+=3}d.addGroup(_,S,y===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Co=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),d(n),l(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(p){let M=new U,y=new U,b=new U;for(let w=0;w<t.length;w+=3)f(t[w+0],M),f(t[w+1],y),f(t[w+2],b),c(M,y,b,p)}function c(p,M,y,b){let w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let I=p.clone().lerp(y,S/w),R=M.clone().lerp(y,S/w),L=w-S;for(let D=0;D<=L;D++)D===0&&S===w?x[S][D]=I:x[S][D]=I.clone().lerp(R,D/L)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let R=Math.floor(I/2);I%2===0?(u(x[S][R+1]),u(x[S+1][R]),u(x[S][R])):(u(x[S][R+1]),u(x[S+1][R+1]),u(x[S+1][R]))}}function d(p){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(p),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function l(){let p=new U;for(let M=0;M<r.length;M+=3){p.x=r[M+0],p.y=r[M+1],p.z=r[M+2];let y=g(p)/2/Math.PI+.5,b=_(p)/Math.PI+.5;a.push(y,1-b)}m(),h()}function h(){for(let p=0;p<a.length;p+=6){let M=a[p+0],y=a[p+2],b=a[p+4],w=Math.max(M,y,b),x=Math.min(M,y,b);w>.9&&x<.1&&(M<.2&&(a[p+0]+=1),y<.2&&(a[p+2]+=1),b<.2&&(a[p+4]+=1))}}function u(p){r.push(p.x,p.y,p.z)}function f(p,M){let y=p*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let p=new U,M=new U,y=new U,b=new U,w=new re,x=new re,S=new re;for(let I=0,R=0;I<r.length;I+=9,R+=6){p.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),w.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),b.copy(p).add(M).add(y).divideScalar(3);let L=g(b);v(w,R+0,p,L),v(x,R+2,M,L),v(S,R+4,y,L)}}function v(p,M,y,b){b<0&&p.x===1&&(a[M]=p.x-1),y.x===0&&y.z===0&&(a[M]=b/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function _(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,d;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let l=n[s],u=n[s+1]-l,f=(a-l)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new Tt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let d=Number.MAX_VALUE,l=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);l<=d&&(d=l,n.set(1,0,0)),h<=d&&(d=h,n.set(0,1,0)),u<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},js=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),d=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=d-this.aY;c=u*l-f*h+this.aX,d=u*h+f*l+this.aY}return n.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends js{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};$d=new U,Kd=new U,Uc=new Ah,Oc=new Ah,Bc=new Ah,Qs=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let d,l;this.closed||o>0?d=s[(o-1)%r]:(Kd.subVectors(s[0],s[1]).add(s[0]),d=Kd);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:($d.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=$d),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(d.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Uc.initNonuniformCatmullRom(d.x,h.x,u.x,l.x,m,v,g),Oc.initNonuniformCatmullRom(d.y,h.y,u.y,l.y,m,v,g),Bc.initNonuniformCatmullRom(d.z,h.z,u.z,l.z,m,v,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(d.x,h.x,u.x,l.x,this.tension),Oc.initCatmullRom(d.y,h.y,u.y,l.y,this.tension),Bc.initCatmullRom(d.z,h.z,u.z,l.z,this.tension));return n.set(Uc.calc(c),Oc.calc(c),Bc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Vr=class extends Rn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends Rn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pr(e,s.x,r.x,a.x,o.x),Pr(e,s.y,r.y,a.y,o.y),Pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends Rn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Rn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends Rn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends Rn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y),Cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],d=s[a],l=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Jd(o,c.x,d.x,l.x,h.x),Jd(o,c.y,d.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Qs,CubicBezierCurve:Vr,CubicBezierCurve3:Io,EllipseCurve:js,LineCurve:Wr,LineCurve3:Lo,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),No=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),d=c===0?0:1-a/c;return o.getPointAt(d,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let d=0;d<c.length;d++){let l=c[d];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Do[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zr=class extends No{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Vr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Yr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let d=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+d,t+l,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let d=new js(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=d.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(d);let l=d.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hi=class extends Zr{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Zr().fromJSON(s))}return this}};qc=class{static triangulate(e,t,n=2){return mm(e,t,n)}},jn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qd(e),eu(n,e);let a=e.length;t.forEach(Qd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,eu(n,t[c]);let o=qc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};jr=class i extends Wt{constructor(e=new Hi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let d=e[o];a(d)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let c=[],d=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Lm,M,y=!1,b,w,x,S;if(_){M=_.getSpacedPoints(l),y=!0,u=!1;let se=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(l,se),w=new U,x=new U,S=new U}u||(g=0,f=0,m=0,v=0);let I=o.extractPoints(d),R=I.shape,L=I.holes;if(!jn.isClockWise(R)){R=R.reverse();for(let se=0,fe=L.length;se<fe;se++){let he=L[se];jn.isClockWise(he)&&(L[se]=he.reverse())}}function N(se){let he=10000000000000001e-36,Ae=se[0];for(let ve=1;ve<=se.length;ve++){let et=ve%se.length,Ue=se[et],lt=Ue.x-Ae.x,ht=Ue.y-Ae.y,_t=lt*lt+ht*ht,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ht=he*B*B;if(_t<=Ht){se.splice(et,1),ve--;continue}Ae=Ue}}N(R),L.forEach(N);let P=L.length,k=R;for(let se=0;se<P;se++){let fe=L[se];R=R.concat(fe)}function X(se,fe,he){return fe||Ye("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(fe,he)}let H=R.length;function q(se,fe,he){let Ae,ve,et,Ue=se.x-fe.x,lt=se.y-fe.y,ht=he.x-se.x,_t=he.y-se.y,B=Ue*Ue+lt*lt,Ht=Ue*_t-lt*ht;if(Math.abs(Ht)>Number.EPSILON){let at=Math.sqrt(B),Et=Math.sqrt(ht*ht+_t*_t),_e=fe.x-lt/at,Ot=fe.y+Ue/at,Ve=he.x-_t/Et,Ze=he.y+ht/Et,C=((Ve-_e)*_t-(Ze-Ot)*ht)/(Ue*_t-lt*ht);Ae=_e+Ue*C-se.x,ve=Ot+lt*C-se.y;let E=Ae*Ae+ve*ve;if(E<=2)return new re(Ae,ve);et=Math.sqrt(E/2)}else{let at=!1;Ue>Number.EPSILON?ht>Number.EPSILON&&(at=!0):Ue<-Number.EPSILON?ht<-Number.EPSILON&&(at=!0):Math.sign(lt)===Math.sign(_t)&&(at=!0),at?(Ae=-lt,ve=Ue,et=Math.sqrt(B)):(Ae=Ue,ve=lt,et=Math.sqrt(B/2))}return new re(Ae/et,ve/et)}let z=[];for(let se=0,fe=k.length,he=fe-1,Ae=se+1;se<fe;se++,he++,Ae++)he===fe&&(he=0),Ae===fe&&(Ae=0),z[se]=q(k[se],k[he],k[Ae]);let Z=[],te,Re=z.concat();for(let se=0,fe=P;se<fe;se++){let he=L[se];te=[];for(let Ae=0,ve=he.length,et=ve-1,Ue=Ae+1;Ae<ve;Ae++,et++,Ue++)et===ve&&(et=0),Ue===ve&&(Ue=0),te[Ae]=q(he[Ae],he[et],he[Ue]);Z.push(te),Re=Re.concat(te)}let De;if(g===0)De=jn.triangulateShape(k,L);else{let se=[],fe=[];for(let he=0;he<g;he++){let Ae=he/g,ve=f*Math.cos(Ae*Math.PI/2),et=m*Math.sin(Ae*Math.PI/2)+v;for(let Ue=0,lt=k.length;Ue<lt;Ue++){let ht=X(k[Ue],z[Ue],et);Ge(ht.x,ht.y,-ve),Ae===0&&se.push(ht)}for(let Ue=0,lt=P;Ue<lt;Ue++){let ht=L[Ue];te=Z[Ue];let _t=[];for(let B=0,Ht=ht.length;B<Ht;B++){let at=X(ht[B],te[B],et);Ge(at.x,at.y,-ve),Ae===0&&_t.push(at)}Ae===0&&fe.push(_t)}}De=jn.triangulateShape(se,fe)}let J=De.length,Me=m+v;for(let se=0;se<H;se++){let fe=u?X(R[se],Re[se],Me):R[se];y?(x.copy(b.normals[0]).multiplyScalar(fe.x),w.copy(b.binormals[0]).multiplyScalar(fe.y),S.copy(M[0]).add(x).add(w),Ge(S.x,S.y,S.z)):Ge(fe.x,fe.y,0)}for(let se=1;se<=l;se++)for(let fe=0;fe<H;fe++){let he=u?X(R[fe],Re[fe],Me):R[fe];y?(x.copy(b.normals[se]).multiplyScalar(he.x),w.copy(b.binormals[se]).multiplyScalar(he.y),S.copy(M[se]).add(x).add(w),Ge(S.x,S.y,S.z)):Ge(he.x,he.y,h/l*se)}for(let se=g-1;se>=0;se--){let fe=se/g,he=f*Math.cos(fe*Math.PI/2),Ae=m*Math.sin(fe*Math.PI/2)+v;for(let ve=0,et=k.length;ve<et;ve++){let Ue=X(k[ve],z[ve],Ae);Ge(Ue.x,Ue.y,h+he)}for(let ve=0,et=L.length;ve<et;ve++){let Ue=L[ve];te=Z[ve];for(let lt=0,ht=Ue.length;lt<ht;lt++){let _t=X(Ue[lt],te[lt],Ae);y?Ge(_t.x,_t.y+M[l-1].y,M[l-1].x+he):Ge(_t.x,_t.y,h+he)}}}Ee(),ke();function Ee(){let se=s.length/3;if(u){let fe=0,he=H*fe;for(let Ae=0;Ae<J;Ae++){let ve=De[Ae];It(ve[2]+he,ve[1]+he,ve[0]+he)}fe=l+g*2,he=H*fe;for(let Ae=0;Ae<J;Ae++){let ve=De[Ae];It(ve[0]+he,ve[1]+he,ve[2]+he)}}else{for(let fe=0;fe<J;fe++){let he=De[fe];It(he[2],he[1],he[0])}for(let fe=0;fe<J;fe++){let he=De[fe];It(he[0]+H*l,he[1]+H*l,he[2]+H*l)}}n.addGroup(se,s.length/3-se,0)}function ke(){let se=s.length/3,fe=0;ce(k,fe),fe+=k.length;for(let he=0,Ae=L.length;he<Ae;he++){let ve=L[he];ce(ve,fe),fe+=ve.length}n.addGroup(se,s.length/3-se,1)}function ce(se,fe){let he=se.length;for(;--he>=0;){let Ae=he,ve=he-1;ve<0&&(ve=se.length-1);for(let et=0,Ue=l+g*2;et<Ue;et++){let lt=H*et,ht=H*(et+1),_t=fe+Ae+lt,B=fe+ve+lt,Ht=fe+ve+ht,at=fe+Ae+ht;Xe(_t,B,Ht,at)}}}function Ge(se,fe,he){c.push(se),c.push(fe),c.push(he)}function It(se,fe,he){rt(se),rt(fe),rt(he);let Ae=s.length/3,ve=p.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);ot(ve[0]),ot(ve[1]),ot(ve[2])}function Xe(se,fe,he,Ae){rt(se),rt(fe),rt(Ae),rt(fe),rt(he),rt(Ae);let ve=s.length/3,et=p.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);ot(et[0]),ot(et[1]),ot(et[3]),ot(et[1]),ot(et[2]),ot(et[3])}function rt(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function ot(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Do[s.type]().fromJSON(s)),new i(n,e.options)}},Lm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],d=e[s*3],l=e[s*3+1];return[new re(r,a),new re(o,c),new re(d,l)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],d=e[n*3],l=e[n*3+1],h=e[n*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(o-l)<Math.abs(a-d)?[new re(a,1-c),new re(d,1-h),new re(u,1-m),new re(v,1-_)]:[new re(o,1-c),new re(l,1-h),new re(f,1-m),new re(g,1-_)]}};us=class i extends Co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},fs=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),d=o+1,l=c+1,h=e/o,u=t/c,f=[],m=[],v=[],g=[];for(let _=0;_<l;_++){let p=_*u-a;for(let M=0;M<d;M++){let y=M*h-r;m.push(y,-p,0),v.push(0,0,1),g.push(M/o),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let p=0;p<o;p++){let M=p+d*_,y=p+d*(_+1),b=p+1+d*(_+1),w=p+1+d*_;f.push(M,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qr=class i extends Wt{constructor(e=new Hi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)d(e);else for(let l=0;l<e.length;l++)d(e[l]),this.addGroup(o,c,l),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(a,2));function d(l){let h=s.length/3,u=l.extractPoints(t),f=u.shape,m=u.holes;jn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,_=m.length;g<_;g++){let p=m[g];jn.isClockWise(p)===!0&&(m[g]=p.reverse())}let v=jn.triangulateShape(f,m);for(let g=0,_=m.length;g<_;g++){let p=m[g];f=f.concat(p)}for(let g=0,_=f.length;g<_;g++){let p=f[g];s.push(p.x,p.y,0),r.push(0,0,1),a.push(p.x,p.y)}for(let g=0,_=v.length;g<_;g++){let p=v[g],M=p[0]+h,y=p[1]+h,b=p[2]+h;n.push(M,y,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Nm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};Cn=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),d=0,l=[],h=new U,u=new U,f=[],m=[],v=[],g=[];for(let _=0;_<=n;_++){let p=[],M=_/n,y=a+M*o,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b),x=0;_===0&&a===0?x=.5/t:_===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,R=s+I*r;h.x=-w*Math.cos(R),h.y=b,h.z=w*Math.sin(R),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(I+x,1-M),p.push(d++)}l.push(p)}for(let _=0;_<n;_++)for(let p=0;p<t;p++){let M=l[_][p+1],y=l[_][p],b=l[_+1][p],w=l[_+1][p+1];(_!==0||a>0)&&f.push(M,y,w),(_!==n-1||c<Math.PI)&&f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},tr=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],d=[],l=[],h=[],u=new U,f=new U,m=new U;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let _=0;_<=s;_++){let p=_/s*r;f.x=(e+t*Math.cos(g))*Math.cos(p),f.y=(e+t*Math.cos(g))*Math.sin(p),f.z=t*Math.sin(g),d.push(f.x,f.y,f.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),h.push(_/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let _=(s+1)*v+g-1,p=(s+1)*(v-1)+g-1,M=(s+1)*(v-1)+g,y=(s+1)*v+g;c.push(_,p,y),c.push(p,M,y)}this.setIndex(c),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ea=class i extends Wt{constructor(e=new qr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,d=new re,l=new U,h=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function v(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),p(),_()}function g(M){l=e.getPointAt(M/t,l);let y=a.normals[M],b=a.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);c.x=I*y.x+S*b.x,c.y=I*y.y+S*b.y,c.z=I*y.z+S*b.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=l.x+n*c.x,o.y=l.y+n*c.y,o.z=l.z+n*c.z,h.push(o.x,o.y,o.z)}}function _(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),x=(s+1)*M+y,S=(s+1)*(M-1)+y;m.push(b,w,S),m.push(w,x,S)}}function p(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)d.x=M/t,d.y=y/s,f.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Qu={clone:Ms,merge:dn},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends Ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Uo=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oo=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=e,o=2*t-n;break;case Vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gc:a=e,c=2*n-t;break;case Vc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let d=(n-t)*.5,l=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,l=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,_=-u*g+2*u*v-u*m,p=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let b=0;b!==o;++b)r[b]=_*a[l+b]+p*a[d+b]+M*a[c+b]+y*a[h+b];return r}},ko=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,l=(n-t)/(s-t),h=1-l;for(let u=0;u!==o;++u)r[u]=a[d+u]*h+a[c+u]*l;return r}},Ho=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,d=c-o,l=this.inTangents,h=this.outTangents;if(!l||!h){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==o;++g)r[g]=a[d+g]*v+a[c+g]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[d+m],g=a[c+m],_=f*u+m*2,p=h[_],M=h[_+1],y=e*u+m*2,b=l[y],w=l[y+1],x=km(n,t,p,b,s);r[m]=ef(x,v,M,w,g)}return r}};Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ro(e.settings)&&(n.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ro(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ro(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ye("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Rp(s))for(let o=0,c=s.length;o!==c;++o){let d=s[o];if(isNaN(d)){Ye("KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,d=e[o],l=e[o+1];if(d!==l&&(o!==1||d!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[u+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,d=0;d!==n;++d)t[c+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Mo;Gi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Go=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="color";Vo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Vo.prototype.ValueTypeName="number";Wo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),d=e*o;for(let l=d+o;d!==l;d+=4)Tn.slerpFlat(r,0,a,d-o,a,d,c);return r}},ta=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;Vi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ir;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Xo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="vector";qo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return d.push(l,h),this},this.removeHandler=function(l){let h=d.indexOf(l);return h!==-1&&d.splice(h,2),this},this.getHandler=function(l){for(let h=0,u=d.length;h<u;h+=2){let f=d[h],m=d[h+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tf=new qo,Yo=class{constructor(e){this.manager=e!==void 0?e:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";ir=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kc=new Tt,su=new U,ru=new U,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,d=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+d,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+d,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ao=new U,oo=new Tn,Kn=new U,sa=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,oo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ao,oo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new U,au=new re,ou=new re,cn=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,au,ou),t.subVectors(ou,au)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/d,s*=a.width/c,n*=a.height/d}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yc=class extends ia{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},aa=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends ia{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zs=-90,Gs=1,rr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(zs,Gs,e,t);s.layers=this.layers,this.add(s);let r=new cn(zs,Gs,e,t);r.layers=this.layers,this.add(r);let a=new cn(zs,Gs,e,t);a.layers=this.layers,this.add(a);let o=new cn(zs,Gs,e,t);o.layers=this.layers,this.add(o);let c=new cn(zs,Gs,e,t);c.layers=this.layers,this.add(c);let d=new cn(zs,Gs,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let d of t)this.remove(d);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,d,l]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(h,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zo=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ch="\\[\\]\\.:\\/",Hm=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",zm="[^"+Ch.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),Vm=/(WCOD+)?/.source.replace("WCOD",zm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),qm=new RegExp("^"+Gm+Vm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],$c=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===d){d=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let a=e[s];if(a===void 0){let d=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=$c;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qM=new Float32Array(1),lu=new Tt,oa=class{constructor(e,t,n=0,s=1/0){this.ray=new Oi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(e,t=!0,n=[]){return Kc(e,this,n,t),n.sort(cu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Kc(e[s],this,n,t);return n.sort(cu),n}};la=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ar=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Jc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},lo=new gi,ca=class extends Ro{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Wt;r.setIndex(new Nn(n,1)),r.setAttribute("position",new Nn(s,3)),super(r,new cs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&lo.setFromObject(this.object),lo.isEmpty())return;let e=lo.min,t=lo.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ha=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Ef(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Km(i){let e=new WeakMap;function t(o,c){let d=o.array,l=o.usage,h=d.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,d,l),o.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,d){let l=c.array,h=c.updateRanges;if(i.bindBuffer(d,o),h.length===0)i.bufferSubData(d,0,l);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];i.bufferSubData(d,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let d=e.get(o);if(d===void 0)e.set(o,t(o,c));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,c),d.version=o.version}}return{get:s,remove:r,update:a}}function I_(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,c,d,l=null,h=0,u=null;function f(p){let M=p.isScene===!0?p.background:null;if(M&&M.isTexture){let y=p.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(p){let M=!1,y=f(p);y===null?g(a,o):y&&y.isColor&&(g(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(p,M){let y=f(M);y&&y.isCubeTexture?(d===void 0&&(d=new ie(new je(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ms(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(wf),d.material.toneMapped=ft.getTransfer(y.colorSpace)!==vt,(l!==y||h!==y.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,l=y,h=y.version,u=i.toneMapping),d.layers.enableAll(),p.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new fs(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ms(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||h!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,l=y,h=y.version,u=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function g(p,M){p.getRGB(Ul,Rh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,M,r)}function _(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,M=1){a.set(p),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,g(a,o)},render:m,addToRenderList:v,dispose:_}}function L_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,D,N,P,k){let X=!1,H=h(L,P,N,D);r!==H&&(r=H,d(r.object)),X=f(L,P,N,k),X&&m(L,P,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(L,D,N,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function d(L){return i.bindVertexArray(L)}function l(L){return i.deleteVertexArray(L)}function h(L,D,N,P){let k=P.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let H=L.isInstancedMesh===!0?L.id:0,q=X[H];q===void 0&&(q={},X[H]=q);let z=q[N.id];z===void 0&&(z={},q[N.id]=z);let Z=z[k];return Z===void 0&&(Z=u(c()),z[k]=Z),Z}function u(L){let D=[],N=[],P=[];for(let k=0;k<t;k++)D[k]=0,N[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,D,N,P){let k=r.attributes,X=D.attributes,H=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let te=k[z],Re=X[z];if(Re===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(Re=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(Re=L.instanceColor)),te===void 0||te.attribute!==Re||Re&&te.data!==Re.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function m(L,D,N,P){let k={},X=D.attributes,H=0,q=N.getAttributes();for(let z in q)if(q[z].location>=0){let te=X[z];te===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let Re={};Re.attribute=te,te&&te.data&&(Re.data=te.data),k[z]=Re,H++}r.attributes=k,r.attributesNum=H,r.index=P}function v(){let L=r.newAttributes;for(let D=0,N=L.length;D<N;D++)L[D]=0}function g(L){_(L,0)}function _(L,D){let N=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;N[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),k[L]!==D&&(i.vertexAttribDivisor(L,D),k[L]=D)}function p(){let L=r.newAttributes,D=r.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==L[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function M(L,D,N,P,k,X,H){H===!0?i.vertexAttribIPointer(L,D,N,k,X):i.vertexAttribPointer(L,D,N,P,k,X)}function y(L,D,N,P){v();let k=P.attributes,X=N.getAttributes(),H=D.defaultAttributeValues;for(let q in X){let z=X[q];if(z.location>=0){let Z=k[q];if(Z===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let te=Z.normalized,Re=Z.itemSize,De=e.get(Z);if(De===void 0)continue;let J=De.buffer,Me=De.type,Ee=De.bytesPerElement,ke=Me===i.INT||Me===i.UNSIGNED_INT||Z.gpuType===Qo;if(Z.isInterleavedBufferAttribute){let ce=Z.data,Ge=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,It=Z.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Xe=0;Xe<z.locationSize;Xe++)_(z.location+Xe,ce.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Xe=0;Xe<z.locationSize;Xe++)g(z.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Xe=0;Xe<z.locationSize;Xe++)M(z.location+Xe,Re/z.locationSize,Me,te,Ge*Ee,(It+Re/z.locationSize*Xe)*Ee,ke)}else{if(Z.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)_(z.location+ce,Z.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ce=0;ce<z.locationSize;ce++)g(z.location+ce);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ce=0;ce<z.locationSize;ce++)M(z.location+ce,Re/z.locationSize,Me,te,Re*Ee,Re/z.locationSize*ce*Ee,ke)}}else if(H!==void 0){let te=H[q];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(z.location,te);break;case 3:i.vertexAttrib3fv(z.location,te);break;case 4:i.vertexAttrib4fv(z.location,te);break;default:i.vertexAttrib1fv(z.location,te)}}}}p()}function b(){I();for(let L in n){let D=n[L];for(let N in D){let P=D[N];for(let k in P){let X=P[k];for(let H in X)l(X[H].object),delete X[H];delete P[k]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let N in D){let P=D[N];for(let k in P){let X=P[k];for(let H in X)l(X[H].object),delete X[H];delete P[k]}}delete n[L.id]}function x(L){for(let D in n){let N=n[D];for(let P in N){let k=N[P];if(k[L.id]===void 0)continue;let X=k[L.id];for(let H in X)l(X[H].object),delete X[H];delete k[L.id]}}}function S(L){for(let D in n){let N=n[D],P=L.isInstancedMesh===!0?L.id:0,k=N[P];if(k!==void 0){for(let X in k){let H=k[X];for(let q in H)l(H[q].object),delete H[q];delete k[X]}delete N[P],Object.keys(N).length===0&&delete n[D]}}}function I(){R(),a=!0,r!==s&&(r=s,d(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:p}}function D_(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,l){l!==0&&(i.drawArraysInstanced(n,c,d,l),t.update(d,n,l))}function o(c,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,l);let u=0;for(let f=0;f<l;f++)u+=d[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Wn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",l=c(d);l!==d&&(ze("WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function F_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,_=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?l(null):d();else{let p=r?0:n,M=p*4,y=_.clippingState||null;c.value=y,y=l(m,u,M,f);for(let b=0;b!==M;++b)y[b]=t[b];_.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=p}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(h,u,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let _=f+v*4,p=u.matrixWorldInverse;o.getNormalMatrix(p),(g===null||g.length<_)&&(g=new Float32Array(_));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(h[M]).applyMatrix4(p,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function sf(i,e,t){return new Sa(i,{minFilter:yi,generateMipmaps:e,type:Xn,colorSpace:Lr,depthBuffer:t})}function ba(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:_n,blending:ps,depthTest:!1,depthWrite:!1})}function z_(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function G_(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function V_(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O_}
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
	`)}function rf(){return ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(){return ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ko||f===Jo)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Sa(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",d),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ko||f===Jo,v=f===gs||f===cr;if(m||v){let g=t.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Bl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let p=u.image;return m&&p&&p.height>0||v&&p&&c(p)?(n===null&&(n=new Bl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",l),g.texture):null}}}return u}function o(u,f){return f===Ko?u.mapping=gs:f===Jo&&(u.mapping=cr),u}function c(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function X_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function d(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function l(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let p=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?kr:Br,y=new M(Math.ceil(p/3)*6,1),b=y.array;if(v!==null){let x=v.array;_=v.version;for(let S=0,I=0;S<p;S+=3){let R=x[S+0],L=x[S+1],D=x[S+2];b[I++]=R,b[I++]=L,b[I++]=L,b[I++]=D,b[I++]=D,b[I++]=R}}else{_=g.version;for(let x=0,S=0;x<p;x+=3){let I=x+0,R=x+1,L=x+2;b[S++]=I,b[S++]=R,b[S++]=R,b[S++]=L,b[S++]=L,b[S++]=I}}y.version=_;let w=r.get(m);w&&e.remove(w),r.set(m,y)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:d,update:l,getWireframeAttribute:u,dispose:f}}function Y_(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function d(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),t.update(u,n,f))}function l(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=l}function Z_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $_(i,e,t){let n=new WeakMap,s=new Nt;function r(a,o,c){let d=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(o);if(u===void 0||u.count!==h){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*h),x=new Fr(w,y,b,h);x.type=Wn,x.needsUpdate=!0;let S=M*4;for(let R=0;R<h;R++){let L=g[R],D=_[R],N=p[R],P=y*b*4*R;for(let k=0;k<L.count;k++){let X=k*S;f===!0&&(s.fromBufferAttribute(L,k),w[P+X+0]=s.x,w[P+X+1]=s.y,w[P+X+2]=s.z,w[P+X+3]=0),m===!0&&(s.fromBufferAttribute(D,k),w[P+X+4]=s.x,w[P+X+5]=s.y,w[P+X+6]=s.z,w[P+X+7]=0),v===!0&&(s.fromBufferAttribute(N,k),w[P+X+8]=s.x,w[P+X+9]=s.y,w[P+X+10]=s.z,w[P+X+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new re(y,b)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<d.length;v++)f+=d[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function K_(i,e,t,n,s){let r=new WeakMap;function a(d){let l=s.render.frame,h=d.geometry,u=e.get(d,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),r.get(d)!==l&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),r.set(d,l))),d.isSkinnedMesh){let f=d.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function c(d){let l=d.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}function j_(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,d=null,l=new Wt;l.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new pt([0,2,0,0,2,0],2));let h=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(l,h),f=new aa(-1,1,1,-1,0,1),m=null,v=null,g=!1,_,p=null,M=[],y=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),c!==null&&c.setSize(b,w);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let w=a.width,x=a.height;M.length>0&&o===null&&(o=new An(w,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new An(w,x,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&d===null&&(d=new xi(w,x),r===!0&&(d.format=Mi,d.type=_s)),a.dispose(),a.depthTexture=S?d:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){let R=M[I];R.setSize&&R.setSize(w,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(d)}},this.begin=function(b,w){if(g||b.toneMapping===ei&&M.length===0)return!1;if(p=w,w!==null){let x=w.width,S=w.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=ei,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=_,g=!0;let x=a,S=o;for(let I=0;I<M.length;I++){let R=M[I];R.enabled!==!1&&(R.render(b,S,x,w),R.needsSwap!==!1&&(x=S,S=S===o?c:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,h.defines={},ft.getTransfer(m)===vt&&(h.defines.SRGB_TRANSFER="");let I=J_[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(p),b.render(u,f),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}function ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),qt(t,n)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),qt(t,n)}}function rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),qt(t,n)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function zl(i){return i.version===0&&(i.compareFunction=vh,i.needsUpdate=!0),i}function px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(Cf):r=Rf,t.setTexture2D(e||r,s)}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lf,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(Pf):r=Df,t.setTextureCube(e||r,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||If,s)}function xx(i){switch(i){case 5126:return Q_;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return dx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return _x}}function yx(i,e){i.uniform1fv(this.addr,e)}function Mx(i,e){let t=ur(e,this.size,2);i.uniform2fv(this.addr,t)}function vx(i,e){let t=ur(e,this.size,3);i.uniform3fv(this.addr,t)}function Sx(i,e){let t=ur(e,this.size,4);i.uniform4fv(this.addr,t)}function bx(i,e){let t=ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ex(i,e){let t=ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tx(i,e){i.uniform1iv(this.addr,e)}function Ax(i,e){i.uniform2iv(this.addr,e)}function Rx(i,e){i.uniform3iv(this.addr,e)}function Cx(i,e){i.uniform4iv(this.addr,e)}function Px(i,e){i.uniform1uiv(this.addr,e)}function Ix(i,e){i.uniform2uiv(this.addr,e)}function Lx(i,e){i.uniform3uiv(this.addr,e)}function Dx(i,e){i.uniform4uiv(this.addr,e)}function Nx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl(Cf):a=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lf,r[a])}function Ux(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(Pf):a=Df;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ox(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||If,r[a])}function Bx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return vx;case 35666:return Sx;case 35674:return bx;case 35675:return Ex;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Ox}}function uf(i,e){i.seq.push(e),i.map[e.id]=e}function kx(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],c=r[2]==="]",d=r[3];if(c&&(o=o|0),d===void 0||d==="["&&a+2===s){uf(t,d===void 0?new Fh(o,i,e):new Uh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Oh(o),uf(t,h)),t=h}}}function ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Gx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Vx(i){ft._getMatrix(pf,ft.workingColorSpace,i);let e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gx(i.getShaderSource(e),o)}else return r}function Wx(i,e){let t=Vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function qx(i,e){let t=Xx[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Yx(){ft.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function $x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function va(i){return i!==""}function gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bh(i){return i.replace(Jx,jx)}function jx(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}function xf(i){return i.replace(Qx,ey)}function ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ny(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function sy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ay(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ry[i.combine]||"ENVMAP_BLENDING_NONE"}function oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ny(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=sy(t),h=ay(t),u=Zx(t),f=$x(r),m=s.createProgram(),v,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(va).join(`
`),g.length>0&&(g+=`
`)):(v=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),g=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?st.tonemapping_pars_fragment:"",t.toneMapping!==ei?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Wx("linearToOutputTexel",t.outputColorSpace),Yx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=Bh(a),a=gf(a,t),a=_f(a,t),o=Bh(o),o=gf(o,t),o=_f(o,t),a=xf(a),o=xf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=_+v+a,M=_+g+o,y=ff(s,s.VERTEX_SHADER,p),b=ff(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(b)||"",P=L.trim(),k=D.trim(),X=N.trim(),H=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let z=mf(s,y,"vertex"),Z=mf(s,b,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+z+`
`+Z)}else P!==""?ze("WebGLProgram: Program Info Log:",P):(k===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:H,programLog:P,vertexShader:{log:k,prefix:v},fragmentShader:{log:X,prefix:g}})}s.deleteShader(y),s.deleteShader(b),x=new dr(s,m),S=Kx(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Hx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}function cy(i){return i===Yi||i===xa||i===ya}function hy(i,e,t,n,s,r){let a=new $s,o=new kh,c=new Set,d=[],l=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,I,R,L,D){let N=R.fog,P=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||k,X),q=u[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=Z!==void 0?Z.length:0,Re=0;P.morphAttributes.position!==void 0&&(Re=1),P.morphAttributes.normal!==void 0&&(Re=2),P.morphAttributes.color!==void 0&&(Re=3);let De,J,Me,Ee;if(q){let Se=ni[q];De=Se.vertexShader,J=Se.fragmentShader}else{De=x.vertexShader,J=x.fragmentShader;let Se=o.getVertexShaderStage(x),bt=o.getFragmentShaderStage(x);o.update(x,Se,bt),Me=Se.id,Ee=bt.id}let ke=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Ge=L.isInstancedMesh===!0,It=L.isBatchedMesh===!0,Xe=!!x.map,rt=!!x.matcap,ot=!!H,se=ot&&H.isPMREMTexture===!0,fe=!!x.aoMap,he=!!x.lightMap,Ae=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,et=!!x.displacementMap,Ue=!!x.emissiveMap,lt=!!x.metalnessMap,ht=!!x.roughnessMap,_t=x.anisotropy>0,B=x.clearcoat>0,Ht=x.diffuseRoughness>0,at=x.dispersion>0,Et=x.retroreflectivity>0,_e=x.iridescence>0,Ot=x.sheen>0,Ve=x.transmission>0,Ze=_t&&!!x.anisotropyMap,C=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,V=B&&!!x.clearcoatRoughnessMap,ae=Ht&&!!x.diffuseRoughnessMap,ne=_e&&!!x.iridescenceMap,de=_e&&!!x.iridescenceThicknessMap,xe=Ot&&!!x.sheenColorMap,j=Ot&&!!x.sheenRoughnessMap,Q=!!x.specularMap,pe=!!x.specularColorMap,F=!!x.specularIntensityMap,ee=Ve&&!!x.transmissionMap,$=Ve&&!!x.thicknessMap,me=!!x.gradientMap,le=!!x.alphaMap,ue=x.alphaTest>0,Oe=!!x.alphaHash,it=!!x.extensions,oe=ei;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(oe=i.toneMapping);let He=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:J,defines:x.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:It,batchingColor:It&&L._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&L.instanceColor!==null,instancingMorph:Ge&&L.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:rt,envMap:ot,envMapMode:ot&&H.mapping,envMapPMREM:se,envMapMaxLod:se?He.length-1:null,envMapSize:se?He[0].width:null,aoMap:fe,lightMap:he,bumpMap:Ae,normalMap:ve,displacementMap:et,emissiveMap:Ue,normalMapObjectSpace:ve&&x.normalMapType===Nu,normalMapTangentSpace:ve&&x.normalMapType===Fl,packedNormalMap:ve&&x.normalMapType===Fl&&cy(x.normalMap.format),metalnessMap:lt,roughnessMap:ht,anisotropy:_t,anisotropyMap:Ze,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:Ht,diffuseRoughnessMap:ae,dispersion:at,retroreflection:Et,iridescence:_e,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:Ot,sheenColorMap:xe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:pe,specularIntensityMap:F,transmission:Ve,transmissionMap:ee,thicknessMap:$,gradientMap:me,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Oe,combine:x.combine,mapUv:Xe&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:he&&f(x.lightMap.channel),bumpMapUv:Ae&&f(x.bumpMap.channel),normalMapUv:ve&&f(x.normalMap.channel),displacementMapUv:et&&f(x.displacementMap.channel),emissiveMapUv:Ue&&f(x.emissiveMap.channel),metalnessMapUv:lt&&f(x.metalnessMap.channel),roughnessMapUv:ht&&f(x.roughnessMap.channel),anisotropyMapUv:Ze&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:pe&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||_t),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Xe||le),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(S,x),_(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function p(x){let S=u[x.type],I;if(S){let R=ni[S];I=Qu.clone(R.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=l.get(S);return I!==void 0?++I.usedTimes:(I=new oy(i,S,x,s),d.push(I),l.set(S,I)),I}function y(x){if(--x.usedTimes===0){let S=d.indexOf(x);d[S]=d[d.length-1],d.pop(),l.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:p,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:d,dispose:w}}function dy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,_){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:_},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.materialVariant=a(u),p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=_),e++,p}function c(u,f,m,v,g,_,p){p.reversedDepth===!0&&(g=-g);let M=o(u,f,m,v,g,_);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function d(u,f,m,v,g,_){let p=o(u,f,m,v,g,_);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||uy),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:d,finish:h,sort:l}}function fy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vf,i.set(n,[a])):s>=r.length?(a=new vf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function py(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function my(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function _y(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xy(i){let e=new py,t=my(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new U);let s=new U,r=new Tt,a=new Tt;function o(d){let l=0,h=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,m=0,v=0,g=0,_=0,p=0,M=0,y=0,b=0,w=0,x=0,S=0,I=0,R=0;d.sort(_y);for(let D=0,N=d.length;D<N;D++){let P=d[D],k=P.color,X=P.intensity,H=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Yi?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=k.r*X,h+=k.g*X,u+=k.b*X;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],X);R++}else if(P.isSunLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=q;let Re=Z.getViewportCount();for(let De=0;De<Re;De++)n.sunShadowMatrix[v+De]=Z.getMatrix(De),n.sunShadowCascade[v+De]=Z._cascadeData[De];v+=Re,m++}n.sun[f]=z,f++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=P.shadow.matrix,b++}n.directional[g]=z,g++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(X),z.distance=H,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[p]=z;let Z=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,Z.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[p]=Z.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,n.spotShadow[p]=te,n.spotShadowMap[p]=q,x++}p++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(k).multiplyScalar(X),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=z,M++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let Z=P.shadow,te=t.get(P);te.shadowIntensity=Z.intensity,te.shadowBias=Z.bias,te.shadowNormalBias=Z.normalBias,te.shadowRadius=Z.radius,te.shadowMapSize=Z.mapSize,te.shadowCameraNear=Z.camera.near,te.shadowCameraFar=Z.camera.far,n.pointShadow[_]=te,n.pointShadowMap[_]=q,n.pointShadowMatrix[_]=P.shadow.matrix,w++}n.point[_]=z,_++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(X),z.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[y]=z,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=h,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==_||L.spotLength!==p||L.rectAreaLength!==M||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=p,n.rectArea.length=M,n.point.length=_,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=_,L.spotLength=p,L.rectAreaLength=M,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=S,L.numLightProbes=R,n.version=gy++)}function c(d,l){let h=0,u=0,f=0,m=0,v=0,g=0,_=l.matrixWorldInverse;for(let p=0,M=d.length;p<M;p++){let y=d[p];if(y.isSunLight){let b=n.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),h++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),u++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),m++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),a.identity(),r.copy(y.matrixWorld),r.premultiply(_),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),f++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),g++}}}return{setup:o,setupView:c,state:n}}function Sf(i){let e=new xy(i),t=[],n=[],s=[];function r(h){l.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function d(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:o}}function yy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sf(i),e.set(s,[o])):r>=a.length?(o=new Sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ey(i,e,t){let n=new ki,s=new re,r=new re,a=new Nt,o=new Uo,c=new Oo,d={},l=t.maxTextureSize,h={[qi]:_n,[_n]:qi,[hn]:hn},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:My,fragmentShader:vy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Wt;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let _=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===$o&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ps),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=_!==this.type;N&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=w.length;P<k;P++){let X=w[P],H=X.shadow;if(H===void 0){ze("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let q=H.getFrameExtents();s.multiply(q),r.copy(H.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/q.x),s.x=r.x*q.x,H.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/q.y),s.y=r.y*q.y,H.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===or){if(X.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new An(s.x,s.y,{format:Yi,type:Xn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new xi(s.x,s.y,Wn),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=pi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt}else X.isPointLight?(H.map=new Sa(s.x),H.map.depthTexture=new zr(s.x,Vn)):(H.map=new An(s.x,s.y),H.map.depthTexture=new xi(s.x,s.y,Vn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=pi,this.type===da?(H.map.depthTexture.compareFunction=z?Mh:yh,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,S);let te=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Re=0;Re<Z;Re++){let De=H.getCamera(Re);if(X.isPointLight){let J=H.camera,Me=H.matrix,Ee=X.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),Ma.setFromMatrixPosition(X.matrixWorld),J.position.copy(Ma),Nh.copy(J.position),Nh.add(Sy[Re]),J.up.copy(by[Re]),J.lookAt(Nh),J.updateMatrixWorld(),Me.makeTranslation(-Ma.x,-Ma.y,-Ma.z),bf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(bf,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(H.map),i.clear());let J=H.getViewport(Re);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}n=H.getFrustum(Re),y(x,S,De,X,te,this.type)}H.isPointLightShadow!==!0&&this.type===or&&p(H,S),H.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,L)};function p(w,x){let S=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(s.x,s.y,{format:Yi,type:Xn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,f,v,null)}function M(w,x,S,I){let R=null,L=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,N=x.uuid,P=d[D];P===void 0&&(P={},d[D]=P);let k=P[N];k===void 0&&(k=R.clone(),P[N]=k,x.addEventListener("dispose",b)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,I===or?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=S}return R}function y(w,x,S,I,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===or)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),k=w.material;if(Array.isArray(k)){let X=P.groups;for(let H=0,q=X.length;H<q;H++){let z=X[H],Z=k[z.materialIndex];if(Z&&Z.visible){let te=M(w,Z,I,L);w.onBeforeShadow(i,w,x,S,P,te,z),i.renderBufferDirect(S,null,P,te,w,z),w.onAfterShadow(i,w,x,S,P,te,z)}}}else if(k.visible){let X=M(w,k,I,L);w.onBeforeShadow(i,w,x,S,P,X,null),i.renderBufferDirect(S,null,P,X,w,null),w.onAfterShadow(i,w,x,S,P,X,null)}}let N=w.children;for(let P=0,k=N.length;P<k;P++)y(N[P],x,S,I,R,L)}function b(w){w.target.removeEventListener("dispose",b);for(let S in d){let I=d[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function wy(i,e){function t(){let F=!1,ee=new Nt,$=null,me=new Nt(0,0,0,0);return{setMask:function(le){$!==le&&!F&&(i.colorMask(le,le,le,le),$=le)},setLocked:function(le){F=le},setClear:function(le,ue,Oe,it,oe){oe===!0&&(le*=it,ue*=it,Oe*=it),ee.set(le,ue,Oe,it),me.equals(ee)===!1&&(i.clearColor(le,ue,Oe,it),me.copy(ee))},reset:function(){F=!1,$=null,me.set(-1,0,0,0)}}}function n(){let F=!1,ee=!1,$=null,me=null,le=null;return{setReversed:function(ue){if(ee!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ee=ue;let it=le;le=null,this.setClear(it)}},getReversed:function(){return ee},setTest:function(ue){ue?ce(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(ue){$!==ue&&!F&&(i.depthMask(ue),$=ue)},setFunc:function(ue){if(ee&&(ue=Xu[ue]),me!==ue){switch(ue){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ue}},setLocked:function(ue){F=ue},setClear:function(ue){le!==ue&&(le=ue,ee&&(ue=1-ue),i.clearDepth(ue))},reset:function(){F=!1,$=null,me=null,le=null,ee=!1}}}function s(){let F=!1,ee=null,$=null,me=null,le=null,ue=null,Oe=null,it=null,oe=null;return{setTest:function(He){F||(He?ce(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(He){ee!==He&&!F&&(i.stencilMask(He),ee=He)},setFunc:function(He,tt,Se){($!==He||me!==tt||le!==Se)&&(i.stencilFunc(He,tt,Se),$=He,me=tt,le=Se)},setOp:function(He,tt,Se){(ue!==He||Oe!==tt||it!==Se)&&(i.stencilOp(He,tt,Se),ue=He,Oe=tt,it=Se)},setLocked:function(He){F=He},setClear:function(He){oe!==He&&(i.clearStencil(He),oe=He)},reset:function(){F=!1,ee=null,$=null,me=null,le=null,ue=null,Oe=null,it=null,oe=null}}}let r=new t,a=new n,o=new s,c={},d=new WeakMap,l={},h={},u={},f=new WeakMap,m=[],v=null,g=!1,_=null,p=null,M=null,y=null,b=null,w=null,x=null,S=new Je(0,0,0),I=0,R=!1,L=null,D=null,N=null,P=null,k=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=q>=2);let Z=null,te={},Re=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),J=new Nt().fromArray(Re),Me=new Nt().fromArray(De);function Ee(F,ee,$,me){let le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(F,ue),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<$;Oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ee+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ue}let ke={};ke[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Ws),Ae(!1),ve(jc),ce(i.CULL_FACE),fe(ps);function ce(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function Ge(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function It(F,ee){return u[F]!==ee?(i.bindFramebuffer(F,ee),u[F]=ee,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ee),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Xe(F,ee){let $=m,me=!1;if(F){$=f.get(ee),$===void 0&&($=[],f.set(ee,$));let le=F.textures;if($.length!==le.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Oe=le.length;ue<Oe;ue++)$[ue]=i.COLOR_ATTACHMENT0+ue;$.length=le.length,me=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,me=!0);me&&i.drawBuffers($)}function rt(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let ot={[ms]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[pu]:i.FUNC_REVERSE_SUBTRACT};ot[mu]=i.MIN,ot[gu]=i.MAX;let se={[_u]:i.ZERO,[xu]:i.ONE,[yu]:i.SRC_COLOR,[nh]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[vu]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[ih]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Su]:i.ONE_MINUS_DST_ALPHA,[Tu]:i.CONSTANT_COLOR,[Au]:i.ONE_MINUS_CONSTANT_COLOR,[Ru]:i.CONSTANT_ALPHA,[Cu]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(F,ee,$,me,le,ue,Oe,it,oe,He){if(F===ps){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(ce(i.BLEND),g=!0),F!==uu){if(F!==_||He!==R){if((p!==ms||b!==ms)&&(i.blendEquation(i.FUNC_ADD),p=ms,b=ms),He)switch(F){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}M=null,y=null,w=null,x=null,S.set(0,0,0),I=0,_=F,R=He}return}le=le||ee,ue=ue||$,Oe=Oe||me,(ee!==p||le!==b)&&(i.blendEquationSeparate(ot[ee],ot[le]),p=ee,b=le),($!==M||me!==y||ue!==w||Oe!==x)&&(i.blendFuncSeparate(se[$],se[me],se[ue],se[Oe]),M=$,y=me,w=ue,x=Oe),(it.equals(S)===!1||oe!==I)&&(i.blendColor(it.r,it.g,it.b,oe),S.copy(it),I=oe),_=F,R=!1}function he(F,ee){F.side===hn?Ge(i.CULL_FACE):ce(i.CULL_FACE);let $=F.side===_n;ee&&($=!$),Ae($),F.blending===lr&&F.transparent===!1?fe(ps):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let me=F.stencilWrite;o.setTest(me),me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){L!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),L=F)}function ve(F){F!==hu?(ce(i.CULL_FACE),F!==D&&(F===jc?i.cullFace(i.BACK):F===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),D=F}function et(F){F!==N&&(H&&i.lineWidth(F),N=F)}function Ue(F,ee,$){F?(ce(i.POLYGON_OFFSET_FILL),(P!==ee||k!==$)&&(P=ee,k=$,a.getReversed()&&(ee=-ee,$=-$),i.polygonOffset(ee,$))):Ge(i.POLYGON_OFFSET_FILL)}function lt(F){F?ce(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function ht(F){F===void 0&&(F=i.TEXTURE0+X-1),Z!==F&&(i.activeTexture(F),Z=F)}function _t(F,ee,$){$===void 0&&(Z===null?$=i.TEXTURE0+X-1:$=Z);let me=te[$];me===void 0&&(me={type:void 0,texture:void 0},te[$]=me),(me.type!==F||me.texture!==ee)&&(Z!==$&&(i.activeTexture($),Z=$),i.bindTexture(F,ee||ke[F]),me.type=F,me.texture=ee)}function B(){let F=te[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Et(){try{i.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function _e(){try{i.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ze(){try{i.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function E(){try{i.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function V(){try{i.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ae(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function ne(F,ee){h[F]!==ee&&(i.pixelStorei(F,ee),h[F]=ee)}function de(F){J.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function xe(F){Me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Me.copy(F))}function j(F,ee){let $=d.get(ee);$===void 0&&($=new WeakMap,d.set(ee,$));let me=$.get(F);me===void 0&&(me=i.getUniformBlockIndex(ee,F.name),i.uniformBlockBinding(ee,me,me),$.set(F,me))}function Q(F,ee,$){let le=d.get(ee).get(F);c[le]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,$),c[le]=$)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},h={},Z=null,te={},u={},c={},f=new WeakMap,m=[],v=null,g=!1,_=null,p=null,M=null,y=null,b=null,w=null,x=null,S=new Je(0,0,0),I=0,R=!1,L=null,D=null,N=null,P=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ge,bindFramebuffer:It,drawBuffers:Xe,useProgram:rt,setBlending:fe,setMaterial:he,setFlipSided:Ae,setCullFace:ve,setLineWidth:et,setPolygonOffset:Ue,setScissorTest:lt,activeTexture:ht,bindTexture:_t,unbindTexture:B,compressedTexImage2D:Ht,compressedTexImage3D:at,texImage2D:E,texImage3D:V,pixelStorei:ne,getParameter:ae,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Ze,texStorage3D:C,texSubImage2D:Et,texSubImage3D:_e,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ve,scissor:de,viewport:xe,reset:pe}}function Ty(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new re,l=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return g?new OffscreenCanvas(C,E):Nr("canvas")}function p(C,E,V){let ae=1,ne=Ze(C);if((ne.width>V||ne.height>V)&&(ae=V/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(ae*ne.width),xe=Math.floor(ae*ne.height);u===void 0&&(u=_(de,xe));let j=E?_(de,xe):u;return j.width=de,j.height=xe,j.getContext("2d").drawImage(C,0,0,de,xe),ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+xe+")."),j}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,E,V,ae,ne,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&xe&&(j=xe.R16_EXT),V===i.SHORT&&xe&&(j=xe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),E===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&xe&&(j=xe.RG16_EXT),V===i.SHORT&&xe&&(j=xe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&xe&&(j=xe.RGB16_EXT),V===i.SHORT&&xe&&(j=xe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=de?Dr:ft.getTransfer(ne);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&xe&&(j=xe.RGBA16_EXT),V===i.SHORT&&xe&&(j=xe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,E){let V;return C?E===null||E===Vn||E===_s?V=i.DEPTH24_STENCIL8:E===Wn?V=i.DEPTH32F_STENCIL8:E===hr&&(V=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vn||E===_s?V=i.DEPTH_COMPONENT24:E===Wn?V=i.DEPTH_COMPONENT32F:E===hr&&(V=i.DEPTH_COMPONENT16),V}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function I(C){let E=new WeakRef(C);n.get(C).__ref=E,m.add(E),v.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function L(C){N(C.target)}function D(C){P(C.target)}function N(C){C.removeEventListener("dispose",L),R(C),X(C),C.isVideoTexture&&l.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",D),R(C),q(C)}function k(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):N(E))}m.clear(),h.clear()}function X(C){let E=n.get(C);if(E.__webglInit===void 0)return;let V=C.source,ae=f.get(V);if(ae){let ne=ae[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&H(C),Object.keys(ae).length===0&&f.delete(V)}n.remove(C)}function H(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let V=C.source,ae=f.get(V);delete ae[E.__cacheKey],a.memory.textures--}function q(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&N(V),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let de=0;de<E.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(E.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ae=C.textures;for(let ne=0,de=ae.length;ne<de;ne++){let xe=n.get(ae[ne]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ae[ne])}n.remove(C)}let z=0;function Z(){z=0}function te(){return z}function Re(C){z=C}function De(){let C=z;return C>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function J(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Me(C,E){let V=n.get(C);if(C.isVideoTexture&&Ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let ae=C.image;if(ae===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{he(V,C,E);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function Ee(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){he(V,C,E);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function ke(C,E){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){he(V,C,E);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function ce(C,E){let V=n.get(C);if(C.version>0&&V.__version!==C.version){Ae(V,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Ge={[Ui]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},It={[jt]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[fa]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Xe={[Uu]:i.NEVER,[vh]:i.ALWAYS,[Ou]:i.LESS,[yh]:i.LEQUAL,[Bu]:i.EQUAL,[Mh]:i.GEQUAL,[ku]:i.GREATER,[Hu]:i.NOTEQUAL};function rt(C,E){if(E.type===Wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===jo||E.magFilter===fa||E.magFilter===yi||E.minFilter===mn||E.minFilter===jo||E.minFilter===fa||E.minFilter===yi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ge[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ge[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ge[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,It[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,It[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==fa&&E.minFilter!==yi||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ot(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),I(E));let ae=E.source,ne=f.get(ae);ne===void 0&&(ne={},f.set(ae,ne));let de=J(E);if(de!==C.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ne[de].usedTimes++;let xe=ne[C.__cacheKey];xe!==void 0&&(ne[C.__cacheKey].usedTimes--,xe.usedTimes===0&&H(E)),C.__cacheKey=de,C.__webglTexture=ne[de].texture}return V}function se(C,E,V){return Math.floor(Math.floor(C/V)/E)}function fe(C,E,V,ae){let de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,ae,E.data);else{de.sort((F,ee)=>F.start-ee.start);let xe=0;for(let F=1;F<de.length;F++){let ee=de[xe],$=de[F],me=ee.start+ee.count,le=se($.start,E.width,4),ue=se(ee.start,E.width,4);$.start<=me+1&&le===ue&&se($.start+$.count-1,E.width,4)===le?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++xe,de[xe]=$)}de.length=xe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,ee=de.length;F<ee;F++){let $=de[F],me=Math.floor($.start/4),le=Math.ceil($.count/4),ue=me%E.width,Oe=Math.floor(me/E.width),it=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,ue,Oe,it,oe,V,ae,E.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function he(C,E,V){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);let ne=ot(C,E),de=E.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+V);let xe=n.get(de);if(de.version!==xe.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),He=E.colorSpace===vi?null:ft.getPrimaries(E.colorSpace),tt=E.colorSpace===vi||oe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=p(E.image,!1,s.maxTextureSize);Q=Ve(E,Q);let pe=r.convert(E.format,E.colorSpace),F=r.convert(E.type),ee=w(E.internalFormat,pe,F,E.normalized,E.colorSpace,E.isVideoTexture);rt(ae,E);let $,me=E.mipmaps,le=E.isVideoTexture!==!0,ue=xe.__version===void 0||ne===!0,Oe=de.dataReady,it=S(E,Q);if(E.isDepthTexture)ee=x(E.format===Mi,E.type),ue&&(le?t.texStorage2D(i.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,pe,F,null));else if(E.isDataTexture)if(me.length>0){le&&ue&&t.texStorage2D(i.TEXTURE_2D,it,ee,me[0].width,me[0].height);for(let oe=0,He=me.length;oe<He;oe++)$=me[oe],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,F,$.data):t.texImage2D(i.TEXTURE_2D,oe,ee,$.width,$.height,0,pe,F,$.data);E.generateMipmaps=!1}else le?(ue&&t.texStorage2D(i.TEXTURE_2D,it,ee,Q.width,Q.height),Oe&&fe(E,Q,pe,F)):t.texImage2D(i.TEXTURE_2D,0,ee,Q.width,Q.height,0,pe,F,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ee,me[0].width,me[0].height,Q.depth);for(let oe=0,He=me.length;oe<He;oe++)if($=me[oe],E.format!==qn)if(pe!==null)if(le){if(Oe)if(E.layerUpdates.size>0){let tt=Ih($.width,$.height,E.format,E.type);for(let Se of E.layerUpdates){let bt=$.data.subarray(Se*tt/$.data.BYTES_PER_ELEMENT,(Se+1)*tt/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Se,$.width,$.height,1,pe,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,pe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,Q.depth,0,$.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Q.depth,pe,F,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,Q.depth,0,pe,F,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(i.TEXTURE_2D,it,ee,me[0].width,me[0].height);for(let oe=0,He=me.length;oe<He;oe++)$=me[oe],E.format!==qn?pe!==null?le?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ee,$.width,$.height,0,$.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,$.width,$.height,pe,F,$.data):t.texImage2D(i.TEXTURE_2D,oe,ee,$.width,$.height,0,pe,F,$.data)}else if(E.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ee,Q.width,Q.height,Q.depth),Oe)if(E.layerUpdates.size>0){let oe=Ih(Q.width,Q.height,E.format,E.type);for(let He of E.layerUpdates){let tt=Q.data.subarray(He*oe/Q.data.BYTES_PER_ELEMENT,(He+1)*oe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Q.width,Q.height,1,pe,F,tt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,F,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,pe,F,Q.data);else if(E.isData3DTexture)le?(ue&&t.texStorage3D(i.TEXTURE_3D,it,ee,Q.width,Q.height,Q.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,F,Q.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,pe,F,Q.data);else if(E.isFramebufferTexture){if(ue)if(le)t.texStorage2D(i.TEXTURE_2D,it,ee,Q.width,Q.height);else{let oe=Q.width,He=Q.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,ee,oe,He,0,pe,F,null),oe>>=1,He>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Q.parentNode!==oe){oe.appendChild(Q),h.add(E),oe.onpaint=He=>{let tt=He.changedElements;for(let Se of h)tt.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let tt=i.RGBA,Se=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Se,bt,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&ue){let oe=Ze(me[0]);t.texStorage2D(i.TEXTURE_2D,it,ee,oe.width,oe.height)}for(let oe=0,He=me.length;oe<He;oe++)$=me[oe],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,F,$):t.texImage2D(i.TEXTURE_2D,oe,ee,pe,F,$);E.generateMipmaps=!1}else if(le){if(ue){let oe=Ze(Q);t.texStorage2D(i.TEXTURE_2D,it,ee,oe.width,oe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,F,Q)}else t.texImage2D(i.TEXTURE_2D,0,ee,pe,F,Q);M(E)&&E.mipmapsAutoUpdate===!0&&y(ae),xe.__version=de.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ae(C,E,V){if(E.image.length!==6)return;let ae=ot(C,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let de=n.get(ne);if(ne.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);let xe=ft.getPrimaries(ft.workingColorSpace),j=E.colorSpace===vi?null:ft.getPrimaries(E.colorSpace),Q=E.colorSpace===vi||xe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!pe&&!F?ee[Se]=p(E.image[Se],!0,s.maxCubemapSize):ee[Se]=F?E.image[Se].image:E.image[Se],ee[Se]=Ve(E,ee[Se]);let $=ee[0],me=r.convert(E.format,E.colorSpace),le=r.convert(E.type),ue=w(E.internalFormat,me,le,E.normalized,E.colorSpace),Oe=E.isVideoTexture!==!0,it=de.__version===void 0||ae===!0,oe=ne.dataReady,He=S(E,$);rt(i.TEXTURE_CUBE_MAP,E);let tt;if(E.isDepthTexture){if(ue=x(E.format===Mi,E.type),it)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,$.width,$.height,0,me,le,null)}else if(pe){Oe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ue,$.width,$.height);for(let Se=0;Se<6;Se++){tt=ee[Se].mipmaps;for(let bt=0;bt<tt.length;bt++){let $t=tt[bt];E.format!==qn?me!==null?Oe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,$t.width,$t.height,me,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,ue,$t.width,$t.height,0,$t.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,$t.width,$t.height,me,le,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,ue,$t.width,$t.height,0,me,le,$t.data)}}}else{if(tt=E.mipmaps,Oe&&it){tt.length>0&&He++;let Se=Ze(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ue,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,me,le,ee[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,ee[Se].width,ee[Se].height,0,me,le,ee[Se].data);for(let bt=0;bt<tt.length;bt++){let Ri=tt[bt].image[Se].image;Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,Ri.width,Ri.height,me,le,Ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,ue,Ri.width,Ri.height,0,me,le,Ri.data)}}else{Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,le,ee[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,me,le,ee[Se]);for(let bt=0;bt<tt.length;bt++){let $t=tt[bt];Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,me,le,$t.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,ue,me,le,$t.image[Se])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),de.__version=ne.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ve(C,E,V,ae,ne,de){let xe=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=w(V.internalFormat,xe,j,V.normalized,V.colorSpace),pe=n.get(E),F=n.get(V);if(F.__renderTarget=E,!pe.__hasExternalTextures){let ee=Math.max(1,E.width>>de),$=Math.max(1,E.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,Q,ee,$,E.depth,0,xe,j,null):t.texImage2D(ne,de,Q,ee,$,0,xe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,F.__webglTexture,0,Et(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,F.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(C,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let ae=E.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,de=x(E.stencilBuffer,ne),xe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),de,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),de,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,de,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,C)}else{let ae=E.textures;for(let ne=0;ne<ae.length;ne++){let de=ae[ne],xe=r.convert(de.format,de.colorSpace),j=r.convert(de.type),Q=w(de.internalFormat,xe,j,de.normalized,de.colorSpace);_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),Q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,E,V){let ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(E.depthTexture);ne.__renderTarget=E;let de=ae?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||de.width!==E.width||de.height!==E.height)&&(de.width=E.width,de.height=E.height,E.depthTexture.needsUpdate=!0),ae?ce(E.depthTexture,0):Me(E.depthTexture,0);let xe=ne.__webglTexture,j=Et(E),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,pe=E.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===pi)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,xe,0);else if(E.depthTexture.format===Mi)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Q,xe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let E=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=ae}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)Ue(E.__webglFramebuffer[ae],C,ae);else C.texture.mipmaps.length>0?Ue(E.__webglFramebuffer[0],C,0):Ue(E.__webglFramebuffer,C,0);else if(V){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),et(E.__webglDepthbuffer[ae],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),et(E.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(C,E,V){let ae=n.get(C);E!==void 0&&ve(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&lt(C)}function _t(C){let E=C.texture,V=n.get(C),ae=n.get(E);C.addEventListener("dispose",D),I(C);let ne=C.textures,de=C.isWebGLCubeRenderTarget===!0,xe=ne.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xe)for(let j=0,Q=ne.length;j<Q;j++){let pe=n.get(ne[j]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&_e(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let Q=ne[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let pe=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),ee=w(Q.internalFormat,pe,F,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=Et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),et(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),rt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ve(V.__webglFramebuffer[j][Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ve(V.__webglFramebuffer[j],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let j=0,Q=ne.length;j<Q;j++){let pe=ne[j],F=n.get(pe),ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),rt(ee,pe),ve(V.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+j,ee,0),M(pe)&&y(ee)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),rt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ve(V.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,j,Q);else ve(V.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,j,0);M(E)?y(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function B(C){let E=C.textures;for(let V=0,ae=E.length;V<ae;V++){let ne=E[V];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let de=b(C),xe=n.get(ne).__webglTexture;t.bindTexture(de,xe),y(de),t.unbindTexture()}}}let Ht=[];function at(C){if(C.samples>0){if(_e(C)===!1){let E=C.textures,V=C.width,ae=C.height,ne=i.COLOR_BUFFER_BIT,de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(C),j=E.length>1;if(j)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let F=n.get(E[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,V,ae,0,0,V,ae,ne,i.NEAREST),c===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ht.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let F=n.get(E[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(C){return Math.min(s.maxSamples,C.samples)}function _e(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(C){let E=a.render.frame;l.get(C)!==E&&(l.set(C,E),C.update())}function Ve(C,E){let V=C.colorSpace,ae=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Lr&&V!==vi&&(ft.getTransfer(V)===vt?(ae!==qn||ne!==Mn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",V)),E}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(d.width=C.naturalWidth||C.width,d.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(d.width=C.displayWidth,d.height=C.displayHeight):(d.width=C.width,d.height=C.height),d}this.allocateTextureUnit=De,this.resetTextureUnits=Z,this.getTextureUnits=te,this.setTextureUnits=Re,this.setTexture2D=Me,this.setTexture2DArray=Ee,this.setTexture3D=ke,this.setTextureCube=ce,this.rebindTextures=ht,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=_e,this.dispose=k}function Ay(i,e){function t(n,s=vi){let r,a=ft.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===_h)return i.RGB;if(n===qn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===dl||n===ul||n===fl||n===xa||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===Ml||n===vl||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Pl||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===ya||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Iy(i,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Rh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,p,M,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),h(g,_)):_.isMeshPhongMaterial?(r(g,_),l(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,y)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),v(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?c(g,_,p,M):_.isSpriteMaterial?d(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===_n&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===_n&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let p=e.get(_),M=p.envMap,y=p.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nf),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,p,M){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*p,g.scale.value=M*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function d(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,p){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===_n&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function v(g,_){let p=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ly(i,e,t,n){let s={},r={};function a(p,M){let y=M.program;n.uniformBlockBinding(p,y,s[p.id])}function o(p,M){let y=s[p.id];y===void 0&&(m(p),y=c(p),s[p.id]=y,p.addEventListener("dispose",g));let b=M.program;n.updateUBOMapping(p,b);let w=e.render.frame;r[p.id]!==w&&(d(p),r[p.id]=w)}function c(p){let M=i.createBuffer(),y=p.__size,b=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function d(p){let M=s[p.id],y=p.uniforms,b=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)l(S[I],w,I,b);else l(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(p,M,y,b){if(u(p,M,y,b)===!0){let w=p.__offset,x=p.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let R=x[I],L=v(R,!0);h(R,p.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,p.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,p.__data)}}function h(p,M,y){typeof p=="number"||typeof p=="boolean"?M[y]=p:p.isMatrix3?(M[y]=p.elements[0],M[y+1]=p.elements[1],M[y+2]=p.elements[2],M[y+3]=0,M[y+4]=p.elements[3],M[y+5]=p.elements[4],M[y+6]=p.elements[5],M[y+7]=0,M[y+8]=p.elements[6],M[y+9]=p.elements[7],M[y+10]=p.elements[8],M[y+11]=0):ArrayBuffer.isView(p)?M.set(p.subarray(0,M.length-y),y):p.toArray(M,y)}function u(p,M,y,b){let w=p.value,x=M+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let S=b[x],I=!1;for(let R=0;R<w.length;R++)f(w[R],S,R)===!0&&(I=!0);return I}return f(w,b,x)}function f(p,M,y){if(M[y]===void 0)return typeof p=="number"||typeof p=="boolean"?M[y]=p:ArrayBuffer.isView(p)?M[y]=p.slice():M[y]=p.clone(),!0;{let b=M[y];if(typeof p=="number"||typeof p=="boolean"){if(b!==p)return M[y]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(b.equals(p)===!1)return b.copy(p),!0}}return!1}function m(p){let M=p.uniforms,y=0,b=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,L=I.length;R<L;R++){let D=I[R],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(M[x])||Array.isArray(D.value),k=y;for(let H=0,q=N.length;H<q;H++){let z=N[H],Z=v(z,P),te=y%b,Re=te%Z.boundary,De=te+Re;y+=Re,De!==0&&b-De<Z.storage&&(y+=b-De),H===0&&(k=y),y+=Z.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let w=y%b;return w>0&&(y+=b-w),p.__size=y,p.__cache={},this}function v(p,M){let y={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(y.boundary=4,y.storage=4):p.isVector2?(y.boundary=8,y.storage=8):p.isVector3||p.isColor?(y.boundary=16,y.storage=12):p.isVector4?(y.boundary=16,y.storage=16):p.isMatrix3?(y.boundary=16,y.storage=48):p.isMatrix4?(y.boundary=16,y.storage=64):p.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(y.boundary=16,y.storage=p.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",p),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(p){let M=p.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let p in s)i.deleteBuffer(s[p]);s={},r={}}return{bind:a,update:o,dispose:_}}function Ny(){return ti===null&&(ti=new Eo(Dy,16,16,Yi,Xn),ti.name="DFG_LUT",ti.minFilter=mn,ti.magFilter=mn,ti.wrapS=Jn,ti.wrapT=Jn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Jm,jm,Qm,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,h0,d0,u0,f0,p0,m0,g0,_0,x0,y0,M0,v0,S0,b0,E0,w0,T0,A0,R0,C0,P0,I0,L0,D0,N0,F0,U0,O0,B0,k0,H0,z0,G0,V0,W0,X0,q0,Y0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,ag,og,lg,cg,hg,dg,ug,fg,pg,mg,gg,_g,xg,yg,Mg,vg,Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Og,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,d_,u_,f_,p_,m_,g_,__,x_,y_,M_,v_,S_,b_,E_,w_,T_,A_,R_,C_,st,be,ni,Ul,P_,wf,Sa,nf,U_,O_,Tf,Af,B_,k_,H_,Bl,J_,Rf,Cf,Pf,If,Lf,Df,of,lf,cf,hf,df,Fh,Uh,Oh,Dh,dr,Hx,zx,pf,Xx,Ol,Jx,Qx,ty,iy,ry,ly,kh,Hh,gy,My,vy,Sy,by,bf,Ma,Nh,Ry,Cy,zh,Gh,Py,Nf,Dy,ti,kl,Vh=ns(()=>{Lh();Lh();Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",A0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform float backgroundBlurriness;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Jm,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:d0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:x0,color_vertex:y0,common:M0,defaultnormal_vertex:v0,displacementmap_pars_vertex:S0,displacementmap_vertex:b0,emissivemap_fragment:E0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:A0,envmap_fragment:R0,envmap_common_pars_fragment:C0,envmap_pars_fragment:P0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:G0,envmap_vertex:L0,fog_vertex:D0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:U0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:H0,lights_pars_begin:z0,lights_toon_fragment:V0,lights_toon_pars_fragment:W0,lights_phong_fragment:X0,lights_phong_pars_fragment:q0,lights_physical_fragment:Y0,lights_physical_pars_fragment:Z0,lights_fragment_begin:$0,lights_fragment_maps:K0,lights_fragment_end:J0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:hg,morphnormal_vertex:dg,morphtarget_pars_vertex:ug,morphtarget_vertex:fg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:_g,normal_vertex:xg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Fg,skinbase_vertex:Ug,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:Hg,specularmap_pars_fragment:zg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:Zg,worldpos_vertex:$g,background_vert:Kg,background_frag:Jg,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:a_,equirect_frag:o_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:d_,meshlambert_vert:u_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:__,meshphong_vert:x_,meshphong_frag:y_,meshphysical_vert:M_,meshphysical_frag:v_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:E_,points_frag:w_,shadow_vert:T_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ni={basic:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:dn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:dn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:dn([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:dn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:dn([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:dn([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:dn([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:dn([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ni.physical={uniforms:dn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};Ul={r:0,b:0,g:0},P_=new Tt,wf=new $e;wf.set(-1,0,0,0,1,0,0,0,1);Sa=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ps});r.uniforms.tEquirect.value=t;let a=new ie(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=mn),new rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},nf=256,U_=3,O_=20,Tf=256,Af=16,B_=3,k_=new U,H_=new Je,Bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new ie(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=k_}=r,c=this._renderer;this._setSize(a);let d=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(H_));let g=new rr(n,s,l);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,wh(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===cr?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sf(e,!1,!1),n=Math.log2(e)-U_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gs||e.mapping===cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z_(),this._integrationMaterial=G_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-B_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};J_={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[ch]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[lh]:"CUSTOM_TONE_MAPPING"};Rf=new gn,Cf=new xi(1,1),Pf=new zr(1),If=new Fr,Lf=new bo,Df=new Hr,of=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),df=new Float32Array(4);Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xx(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);kx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};Hx=37297,zx=0;pf=new $e;Xx={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[ua]:"ACESFilmic",[ch]:"AgX",[hh]:"Neutral",[lh]:"Custom"};Ol=new U;Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ty={[da]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};iy={[cr]:"ENVMAP_MODE_REFRACTION"};ry={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};ly=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=ly++,this.code=e,this.usedTimes=0}};gy=0;My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,Sy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],by=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bf=new Tt,Ma=new U,Nh=new U;Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,d=null,l=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new zh,_={},p=t.getContextAttributes(),M=null,y=null,b=[],w=[],x=new re,S=null,I=null,R=new cn;R.viewport=new Nt;let L=new cn;L.viewport=new Nt;let D=[R,L],N=new Zo,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Me=b[J];return Me===void 0&&(Me=new Ks,b[J]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(J){let Me=b[J];return Me===void 0&&(Me=new Ks,b[J]=Me),Me.getGripSpace()},this.getHand=function(J){let Me=b[J];return Me===void 0&&(Me=new Ks,b[J]=Me),Me.getHandSpace()};function X(J){let Me=w.indexOf(J.inputSource);if(Me===-1)return;let Ee=b[Me];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,d||a),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let J=0;J<b.length;J++){let Me=w[J];Me!==null&&(w[J]=null,b[J].disconnect(Me))}P=null,k=null,g.reset();for(let J in _)delete _[J];if(e.setRenderTarget(M),f=null,u=null,h=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(J){d=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ke=null,ce=null;p.depth&&(ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=p.stencil?Mi:pi,ke=p.stencil?_s:Vn);let Ge={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new An(u.textureWidth,u.textureHeight,{format:qn,type:Mn,depthTexture:new xi(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let Me=0;Me<J.removed.length;Me++){let Ee=J.removed[Me],ke=w.indexOf(Ee);ke>=0&&(w[ke]=null,b[ke].disconnect(Ee))}for(let Me=0;Me<J.added.length;Me++){let Ee=J.added[Me],ke=w.indexOf(Ee);if(ke===-1){for(let Ge=0;Ge<b.length;Ge++)if(Ge>=w.length){w.push(Ee),ke=Ge;break}else if(w[Ge]===null){w[Ge]=Ee,ke=Ge;break}if(ke===-1)break}let ce=b[ke];ce&&ce.connect(Ee)}}function z(J,Me){Me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Me=J.near,Ee=J.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),N.near=L.near=R.near=Me,N.far=L.far=R.far=Ee,(P!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,k=N.far),N.layers.mask=J.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ke=J.parent,ce=N.cameras;z(N,ke);for(let Ge=0;Ge<ce.length;Ge++)z(ce[Ge],ke);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,N,ke)};function Z(J,Me,Ee){Ee===null?J.matrix.copy(Me.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(Me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Me.projectionMatrix),J.projectionMatrixInverse.copy(Me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ys*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return _[J]};let te=null;function Re(J,Me){if(l=Me.getViewerPose(d||a),m=Me,l!==null){let Ee=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ke=!1;Ee.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let Xe=0;Xe<Ee.length;Xe++){let rt=Ee[Xe],ot=null;if(f!==null)ot=f.getViewport(rt);else{let fe=h.getViewSubImage(u,rt);ot=fe.viewport,Xe===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let se=D[Xe];se===void 0&&(se=new cn,se.layers.enable(Xe),se.viewport=new Nt,D[Xe]=se),se.matrix.fromArray(rt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(rt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ot.x,ot.y,ot.width,ot.height),Xe===0&&(N.matrix.copy(se.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push(se)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Xe=h.getDepthInformation(Ee[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<Ee.length;Xe++){let rt=Ee[Xe].camera;if(rt){let ot=_[rt];ot||(ot=new Gr,_[rt]=ot);let se=h.getCameraImage(rt);ot.sourceTexture=se}}}}for(let Ee=0;Ee<b.length;Ee++){let ke=w[Ee],ce=b[Ee];ke!==null&&ce!==void 0&&ce.update(ke,Me,d||a)}te&&te(J,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),m=null}let De=new Ef;De.setAnimationLoop(Re),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},Py=new Tt,Nf=new $e;Nf.set(-1,0,0,0,1,0,0,0,1);Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;kl=class{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,g=new Set([sl,il,nl]),_=new Set([Mn,Vn,hr,_s,el,tl]),p=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,N=null,P=null,k=null;this._outputColorSpace=nn;let X=0,H=0,q=null,z=-1,Z=null,te=new Nt,Re=new Nt,De=null,J=new Je(0),Me=0,Ee=t.width,ke=t.height,ce=1,Ge=null,It=null,Xe=new Nt(0,0,Ee,ke),rt=new Nt(0,0,Ee,ke),ot=!1,se=new ki,fe=new wo,he=!1,Ae=!1,ve=new Tt,et=new U,Ue=new Nt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function _t(){return q===null?ce:1}let B=n;function Ht(T,O){return t.getContext(T,O)}let at,Et,_e,Ot,Ve,Ze,C,E,V,ae,ne,de,xe,j,Q,pe,F,ee,$,me,le,ue,Oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let O="webgl2";if(B=Ht(O,T),B===null)throw Ht(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ye("WebGLRenderer: "+T.message),T}function it(){at=new X_(B),at.init(),le=new Ay(B,at),Et=new N_(B,at,e,le),_e=new wy(B,at),Et.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),k=B.createFramebuffer(),Ot=new Z_(B),Ve=new dy,Ze=new Ty(B,at,_e,Ve,Et,le,Ot),C=new W_(R),E=new Km(B),ue=new L_(B,E),V=new q_(B,E,Ot,ue),ae=new K_(B,V,E,ue,Ot),ee=new $_(B,Et,Ze),Q=new F_(Ve),ne=new hy(R,C,at,Et,ue,Q),de=new Iy(R,Ve),xe=new fy,j=new yy(at),F=new I_(R,C,_e,ae,m,c),pe=new Ey(R,ae,Et),Oe=new Ly(B,Ot,Et,_e),$=new D_(B,at,Ot),me=new Y_(B,at,Ot),Ot.programs=ne.programs,R.capabilities=Et,R.extensions=at,R.properties=Ve,R.renderLists=xe,R.shadowMap=pe,R.state=_e,R.info=Ot}v!==Mn&&(I=new j_(v,t.width,t.height,o,s,r));let oe=new Gh(R,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T!==void 0&&(ce=T,this.setSize(Ee,ke,!1))},this.getSize=function(T){return T.set(Ee,ke)},this.setSize=function(T,O,Y=!0){if(oe.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=T,ke=O,t.width=Math.floor(T*ce),t.height=Math.floor(O*ce),Y===!0&&(t.style.width=T+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Ee*ce,ke*ce).floor()},this.setDrawingBufferSize=function(T,O,Y){Ee=T,ke=O,ce=Y,t.width=Math.floor(T*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Mn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Xe)},this.setViewport=function(T,O,Y,G){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,O,Y,G),_e.viewport(te.copy(Xe).multiplyScalar(_t()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,O,Y,G){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,O,Y,G),_e.scissor(Re.copy(rt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){_e.setScissorTest(ot=T)},this.setOpaqueSort=function(T){Ge=T},this.setTransparentSort=function(T){It=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let G=0;if(T){let W=!1;if(q!==null){let ye=q.texture.format;W=g.has(ye)}if(W){let ye=q.texture.type,Pe=_.has(ye),ge=F.getClearColor(),we=F.getClearAlpha(),Ne=ge.r,Ke=ge.g,dt=ge.b;Pe?(p[0]=Ne,p[1]=Ke,p[2]=dt,p[3]=we,B.clearBufferuiv(B.COLOR,0,p)):(M[0]=Ne,M[1]=Ke,M[2]=dt,M[3]=we,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),xe.dispose(),j.dispose(),Ze.dispose(),Ve.dispose(),C.dispose(),ae.dispose(),V.dispose(),ue.dispose(),Oe.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",xd),oe.removeEventListener("sessionend",yd),Qi.stop()};function He(T){T.preventDefault(),bh("WebGLRenderer: Context Lost."),L=!0}function tt(){bh("WebGLRenderer: Context Restored."),L=!1;let T=Ot.autoReset,O=pe.enabled,Y=pe.autoUpdate,G=pe.needsUpdate,W=pe.type;it(),Ot.autoReset=T,pe.enabled=O,pe.autoUpdate=Y,pe.needsUpdate=G,pe.type=W}function Se(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){let O=T.target;O.removeEventListener("dispose",bt),$t(O)}function $t(T){Ri(T),Ve.remove(T)}function Ri(T){let O=Ve.get(T).programs;O!==void 0&&(O.forEach(function(Y){ne.releaseProgram(Y)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Y,G,W,ye){O===null&&(O=lt);let Pe=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=bp(T,O,Y,G,W);_e.setMaterial(G,Pe);let we=Y.index,Ne=1;if(G.wireframe===!0){if(we=V.getWireframeAttribute(Y),we===void 0)return;Ne=2}let Ke=Y.drawRange,dt=Y.attributes.position,Ie=Ke.start*Ne,ut=(Ke.start+Ke.count)*Ne;ye!==null&&(Ie=Math.max(Ie,ye.start*Ne),ut=Math.min(ut,(ye.start+ye.count)*Ne)),we!==null?(Ie=Math.max(Ie,0),ut=Math.min(ut,we.count)):dt!=null&&(Ie=Math.max(Ie,0),ut=Math.min(ut,dt.count));let zt=ut-Ie;if(zt<0||zt===1/0)return;ue.setup(W,G,ge,Y,we);let Ct,wt=$;if(we!==null&&(Ct=E.get(we),wt=me,wt.setIndex(Ct)),W.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*_t()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(W.isLine){let rn=G.linewidth;rn===void 0&&(rn=1),_e.setLineWidth(rn*_t()),W.isLineSegments?wt.setMode(B.LINES):W.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else W.isPoints?wt.setMode(B.POINTS):W.isSprite&&wt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let rn=W._multiDrawStarts,Le=W._multiDrawCounts,fn=W._multiDrawCount,yt=we?E.get(we).bytesPerElement:1,es=Ve.get(G).currentProgram.getUniforms();for(let an=0;an<fn;an++)es.setValue(B,"_gl_DrawID",an),wt.render(rn[an]/yt,Le[an])}else if(W.isInstancedMesh)wt.renderInstances(Ie,zt,W.count);else if(Y.isInstancedBufferGeometry){let rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,rn);wt.renderInstances(Ie,zt,Le)}else wt.render(Ie,zt)};function _d(T,O,Y,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),he===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Mr(T,O,G),T.side=qi,T.needsUpdate=!0,Mr(T,O,G),T.side=hn):Mr(T,O,G)}this.compile=function(T,O,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,O,Y),w=j.get(Y),w.init(O),S.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==Y&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ae),he===!0&&Q.setGlobalState(this.clippingPlanes,O),D!==null&&pe.render(w.state.shadowsArray,Y,O);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let ge=ye[Pe];_d(ge,Y,O,W),G.add(ge)}else _d(ye,Y,O,W),G.add(ye)}),w=S.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,O,Y=null){let G=this.compile(T,O,Y);return new Promise(W=>{function ye(){if(G.forEach(function(Pe){let we=Ve.get(Pe).currentProgram;(we===void 0||we.isReady())&&G.delete(Pe)}),G.size===0){W(T);return}setTimeout(ye,10)}at.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pc=null;function vp(T){pc&&pc(T)}function xd(){Qi.stop()}function yd(){Qi.start()}let Qi=new Ef;Qi.setAnimationLoop(vp),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(T){pc=T,oe.setAnimationLoop(T),T===null?Qi.stop():Qi.start()},oe.addEventListener("sessionstart",xd),oe.addEventListener("sessionend",yd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(T,O);let Y=oe.enabled===!0&&oe.isPresenting===!0,G=I!==null&&(q===null||Y)&&I.begin(R,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,q),w=j.get(T,S.length),w.init(O),w.state.textureUnits=Ze.getTextureUnits(),S.push(w),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):se.setFromProjectionMatrix(ve,Dn,O.reversedDepth),Ae=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ae),b=xe.get(T,x.length),b.init(),x.push(b),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Pe=R.xr.getDepthSensingMesh();Pe!==null&&mc(Pe,O,-1/0,R.sortObjects)}mc(T,O,0,R.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(Ge,It),ht=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ht&&F.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&Q.beginShadows();let W=w.state.shadowsArray;if(pe.render(W,T,O),he===!0&&Q.endShadows(),(G&&I.hasRenderPass())===!1){let Pe=b.opaque,ge=b.transmissive;if(w.setupLights(),O.isArrayCamera){let we=O.cameras;if(ge.length>0)for(let Ne=0,Ke=we.length;Ne<Ke;Ne++){let dt=we[Ne];vd(Pe,ge,T,dt)}ht&&F.render(T);for(let Ne=0,Ke=we.length;Ne<Ke;Ne++){let dt=we[Ne];Md(b,T,dt,dt.viewport)}}else ge.length>0&&vd(Pe,ge,T,O),ht&&F.render(T),Md(b,T,O)}q!==null&&H===0&&(Ze.updateMultisampleRenderTarget(q),Ze.updateRenderTargetMipmap(q)),G&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ue.resetDefaultState(),z=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Ze.setTextureUnits(w.state.textureUnits),he===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function mc(T,O,Y,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Pe=O.isArrayCamera?fe:se;if(!T.frustumCulled||T.intersectsFrustum(Pe)){G&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);let ge=ae.update(T),we=T.material;we.visible&&b.push(T,ge,we,Y,Ue.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Pe=O.isArrayCamera?fe:se;if(!T.frustumCulled||T.intersectsFrustum(Pe)){let ge=ae.update(T),we=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ue.copy(ge.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(we)){let Ne=ge.groups;for(let Ke=0,dt=Ne.length;Ke<dt;Ke++){let Ie=Ne[Ke],ut=we[Ie.materialIndex];ut&&ut.visible&&b.push(T,ge,ut,Y,Ue.z,Ie,O)}}else we.visible&&b.push(T,ge,we,Y,Ue.z,null,O)}}}let ye=T.children;for(let Pe=0,ge=ye.length;Pe<ge;Pe++)mc(ye[Pe],O,Y,G)}function Md(T,O,Y,G){let{opaque:W,transmissive:ye,transparent:Pe}=T;w.setupLightsView(Y),he===!0&&Q.setGlobalState(R.clippingPlanes,Y),G&&_e.viewport(te.copy(G)),W.length>0&&Ua(W,O,Y),ye.length>0&&Ua(ye,O,Y),Pe.length>0&&Ua(Pe,O,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function vd(T,O,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Ie=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new An(1,1,{generateMipmaps:!0,type:Ie?Xn:Mn,minFilter:yi,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let ye=w.state.transmissionRenderTarget[G.id],Pe=G.viewport||te;ye.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),we=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(J),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),ht&&F.render(Y);let Ke=R.toneMapping;R.toneMapping=ei;let dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),he===!0&&Q.setGlobalState(R.clippingPlanes,G),Ua(T,Y,G),Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ut=0,zt=O.length;ut<zt;ut++){let Ct=O[ut],{object:wt,geometry:rn,material:Le,group:fn}=Ct;if(Le.side===hn&&wt.layers.test(G.layers)){let yt=Le.side;Le.side=_n,Le.needsUpdate=!0,Sd(wt,Y,G,rn,Le,fn),Le.side=yt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye))}R.setRenderTarget(ge,we,Ne),R.setClearColor(J,Me),dt!==void 0&&(G.viewport=dt),R.toneMapping=Ke}function Ua(T,O,Y){let G=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){let Pe=T[W],{object:ge,geometry:we,group:Ne}=Pe,Ke=Pe.material;Ke.allowOverride===!0&&G!==null&&(Ke=G),ge.layers.test(Y.layers)&&Sd(ge,O,Y,we,Ke,Ne)}}function Sd(T,O,Y,G,W,ye){D!==null&&W.isNodeMaterial&&D.setObject(T,W),T.onBeforeRender(R,O,Y,G,W,ye),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,Y,G,T,ye),W.transparent===!0&&W.side===hn&&W.forceSinglePass===!1?(W.side=_n,W.needsUpdate=!0,R.renderBufferDirect(Y,O,G,W,T,ye),W.side=qi,W.needsUpdate=!0,R.renderBufferDirect(Y,O,G,W,T,ye),W.side=hn):R.renderBufferDirect(Y,O,G,W,T,ye),T.onAfterRender(R,O,Y,G,W,ye)}function bd(T){let O=0;for(let Y of T)Y.texture!==null&&O++;return O}function Mr(T,O,Y){O.isScene!==!0&&(O=lt);let G=Ve.get(T),W=w.state.lights,ye=w.state.shadowsArray,Pe=W.state.version,ge=ne.getParameters(T,W.state,ye,O,Y,w.state.lightProbeGridArray),we=ne.getProgramCacheKey(ge),Ne=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=C.get(T.envMap||G.environment,Ke),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",bt),Ne=new Map,G.programs=Ne,G.programVariants=new Map);let dt=Ne.get(we);if(dt!==void 0){if(G.currentProgram===dt&&G.lightsStateVersion===Pe)return wd(T,ge),dt}else ge.uniforms=ne.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,ge),T.onBeforeCompile(ge,R),dt=ne.acquireProgram(ge,we),Ne.set(we,dt),G.uniforms=ge.uniforms;let Ie=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),wd(T,ge),G.needsLights=wp(T),G.lightsStateVersion=Pe,G.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.lightProbe.value=W.state.probe,Ie.sunLights.value=W.state.sun,Ie.sunLightShadows.value=W.state.sunShadow,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.sunShadowMatrix.value=W.state.sunShadowMatrix,Ie.sunShadowCascade.value=W.state.sunShadowCascade,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=bd(w.state.lightProbeGridArray),G.currentProgram=dt,G.uniformsList=null,dt}function Sp(T,O,Y,G,W){let ye=Ve.get(T),Pe=ye.currentProgram.id+","+G+","+W,ge=ye.programVariants.get(Pe);return ge===void 0?(ge=Mr(T,O,Y),ye.programVariants.set(Pe,ge)):(ye.currentProgram=ge,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=W),ge}function Ed(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=dr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function wd(T,O){let Y=Ve.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function bp(T,O,Y,G,W){O.isScene!==!0&&(O=lt),Ze.resetTextureUnits();let ye=O.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,ge=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ft.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=C.get(G.envMap||Pe,we),Ke=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ie=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,zt=!!Y.morphAttributes.color,Ct=ei;G.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rn=wt!==void 0?wt.length:0,Le=Ve.get(G),fn=w.state.lights;if(he===!0&&(Ae===!0||T!==Z)){let Ft=T===Z&&G.id===z;Q.setState(G,T,Ft)}let yt=!1,es=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==fn.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Ne||G.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Q.numPlanes||Le.numIntersection!==Q.numIntersection)||Le.vertexAlphas!==Ke||Le.vertexTangents!==dt||Le.morphTargets!==Ie||Le.morphNormals!==ut||Le.morphColors!==zt||Le.morphTargetsCount!==rn||Le.numLightProbeGrids!==bd(w.state.lightProbeGridArray)?yt=!0:(Le.outputColorSpace!==ge||Le.toneMapping!==Ct)&&(es=!0):(yt=!0,Le.__version=G.version);let an=Le.currentProgram;(yt===!0||es===!0)&&(an=es===!0?Sp(G,O,W,ge,Ct):Mr(G,O,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,an,Le));let Oa=!1,Ci=!1,ts=!1,mt=an.getUniforms(),tn=Le.uniforms;if(_e.useProgram(an.program)&&(Oa=!0,Ci=!0,ts=!0),G.id!==z&&(z=G.id,Ci=!0),Oa||Z!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",T.projectionMatrix),mt.setValue(B,"viewMatrix",T.matrixWorldInverse);let Kt=mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(B,et.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ci=!0,ts=!0)}if(Le.needsLights&&(fn.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",fn.state.sunShadowMap,Ze),fn.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",fn.state.directionalShadowMap,Ze),fn.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",fn.state.spotShadowMap,Ze),fn.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",fn.state.pointShadowMap,Ze)),W.isSkinnedMesh){mt.setOptional(B,W,"bindMatrix"),mt.setOptional(B,W,"bindMatrixInverse");let Ft=W.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),mt.setValue(B,"boneTexture",Ft.boneTexture,Ze))}W.isBatchedMesh&&(mt.setOptional(B,W,"batchingTexture"),mt.setValue(B,"batchingTexture",W._matricesTexture,Ze),mt.setOptional(B,W,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",W._indirectTexture,Ze),mt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",W._colorsTexture,Ze));let Bn=Y.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ee.update(W,Y,an),(Ci||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,mt.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Ny()),Ci){if(mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&Ep(tn,ts),ye&&G.fog===!0&&de.refreshFogUniforms(tn,ye),de.refreshMaterialUniforms(tn,G,ce,ke,w.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ft=y,Kt=0;for(let oi of w.state.lightProbeGridArray)oi.texture!==null&&(Ft.textures[Kt]=oi.texture,Ft.min[Kt]=oi.boundingBox.min,Ft.max[Kt]=oi.boundingBox.max,Ft.resolution[Kt]=oi.resolution,Kt++);for(let oi in Ft)Ft[oi].length=Kt;tn.probesSH.value=Ft.textures,tn.probesMin.value=Ft.min,tn.probesMax.value=Ft.max,tn.probesResolution.value=Ft.resolution}dr.upload(B,Ed(Le),tn,Ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dr.upload(B,Ed(Le),tn,Ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(B,"center",W.center),mt.setValue(B,"modelViewMatrix",W.modelViewMatrix),mt.setValue(B,"normalMatrix",W.normalMatrix),mt.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ft=G.uniformsGroups;for(let Kt=0,oi=Ft.length;Kt<oi;Kt++){let Ad=Ft[Kt];Oe.update(Ad,an),Oe.bind(Ad,an)}}return an}function Ep(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function wp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,O,Y){let G=Ve.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=O,Ve.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=Ve.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Y=0){q=T,X=O,H=Y;let G=null,W=!1,ye=!1;if(T){let ge=Ve.get(T);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),te.copy(T.viewport),Re.copy(T.scissor),De=T.scissorTest,_e.viewport(te),_e.scissor(Re),_e.setScissorTest(De),z=-1;return}else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(ge.__hasExternalTextures)Ze.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ke=T.depthTexture;if(ge.__boundDepthTexture!==Ke){if(Ke!==null&&Ve.has(Ke)&&(T.width!==Ke.image.width||T.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Ne=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?G=Ne[O][Y]:G=Ne[O],W=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?G=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[Y]:G=Ne,te.copy(T.viewport),Re.copy(T.scissor),De=T.scissorTest}else te.copy(Xe).multiplyScalar(ce).floor(),Re.copy(rt).multiplyScalar(ce).floor(),De=ot;if(Y!==0&&(G=N),_e.bindFramebuffer(B.FRAMEBUFFER,G)&&_e.drawBuffers(T,G),_e.viewport(te),_e.scissor(Re),_e.setScissorTest(De),W){let ge=Ve.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,Y)}else if(ye){let ge=O;for(let we=0;we<T.textures.length;we++){let Ne=Ve.get(T.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Ne.__webglTexture,Y,ge)}}else if(T!==null&&Y!==0){let ge=Ve.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,Y)}z=-1};function Td(T){let O=Ve.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Et.textureFormatReadable(T.format),O.__typeReadable=Et.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Y,G,W,ye,Pe,ge=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we){_e.bindFramebuffer(B.FRAMEBUFFER,we);try{let Ne=T.textures[ge],Ke=Ne.format,dt=Ne.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Ie=Td(Ne);if(Ie.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&Y>=0&&Y<=T.height-W&&B.readPixels(O,Y,G,W,le.convert(Ke),le.convert(dt),ye)}finally{let Ne=q!==null?Ve.get(q).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,G,W,ye,Pe,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe],Array.isArray(we)&&(we=we[0])),we)if(O>=0&&O<=T.width-G&&Y>=0&&Y<=T.height-W){_e.bindFramebuffer(B.FRAMEBUFFER,we);let Ne=T.textures[ge],Ke=Ne.format,dt=Ne.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Ie=Td(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(O,Y,G,W,le.convert(Ke),le.convert(dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let zt=q!==null?Ve.get(q).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,zt);let Ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wu(B,Ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(T.image.width*G),ye=Math.floor(T.image.height*G),Pe=O!==null?O.x:0,ge=O!==null?O.y:0;Ze.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pe,ge,W,ye),_e.unbindTexture()},this.copyTextureToTexture=function(T,O,Y=null,G=null,W=0,ye=0){let Pe,ge,we,Ne,Ke,dt,Ie,ut,zt,Ct=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Y!==null)Pe=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ke=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let mt=Math.pow(2,-W);Pe=Math.floor(Ct.width*mt),ge=Math.floor(Ct.height*mt),T.isDataArrayTexture?we=Ct.depth:T.isData3DTexture?we=Math.floor(Ct.depth*mt):we=1,Ne=0,Ke=0,dt=0}G!==null?(Ie=G.x,ut=G.y,zt=G.z):(Ie=0,ut=0,zt=0);let wt=le.convert(O.format),rn=le.convert(O.type),Le;O.isData3DTexture?(Ze.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Le=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let fn=_e.getParameter(B.UNPACK_ROW_LENGTH),yt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),es=_e.getParameter(B.UNPACK_SKIP_PIXELS),an=_e.getParameter(B.UNPACK_SKIP_ROWS),Oa=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),_e.pixelStorei(B.UNPACK_SKIP_ROWS,Ke),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);let Ci=T.isDataArrayTexture||T.isData3DTexture,ts=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let mt=Ve.get(T),tn=Ve.get(O),Bn=Ve.get(mt.__renderTarget),Ft=Ve.get(tn.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Kt=0;Kt<we;Kt++)Ci&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,W,dt+Kt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(O).__webglTexture,ye,zt+Kt)),B.blitFramebuffer(Ne,Ke,Ne+Pe,Ke+ge,Ie,ut,Ie+Pe,ut+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ve.has(T)){let mt=Ve.get(T),tn=Ve.get(O);_e.bindFramebuffer(B.READ_FRAMEBUFFER,P),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Bn=0;Bn<we;Bn++)Ci?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,W,dt+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,W),ts?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,ye,zt+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,ye),W!==0?B.blitFramebuffer(Ne,Ke,Ne+Pe,Ke+ge,Ie,ut,Ie+Pe,ut+ge,B.COLOR_BUFFER_BIT,B.NEAREST):ts?B.copyTexSubImage3D(Le,ye,Ie,ut,zt+Bn,Ne,Ke,Pe,ge):B.copyTexSubImage2D(Le,ye,Ie,ut,Ne,Ke,Pe,ge);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ts?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Le,ye,Ie,ut,zt,Pe,ge,we,wt,rn,Ct.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,ye,Ie,ut,zt,Pe,ge,we,wt,Ct.data):B.texSubImage3D(Le,ye,Ie,ut,zt,Pe,ge,we,wt,rn,Ct):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,Ie,ut,Pe,ge,wt,rn,Ct.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,Ie,ut,Ct.width,Ct.height,wt,Ct.data):B.texSubImage2D(B.TEXTURE_2D,ye,Ie,ut,Pe,ge,wt,rn,Ct);_e.pixelStorei(B.UNPACK_ROW_LENGTH,fn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,es),_e.pixelStorei(B.UNPACK_SKIP_ROWS,an),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Oa),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),_e.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){X=0,H=0,q=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function Oy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function By(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ky(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Of),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Hy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Xh)}function zy(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Gy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(Xh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Of))}function Vy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Xh)}function Xy(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function qy(i){this.enabled!==!1&&i.preventDefault()}function Yy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ff,Xh,Of,Gl,Uf,Uy,Yt,vn,Mt,Wh,Vl,Bf=ns(()=>{Vh();Ff={type:"change"},Xh={type:"start"},Of={type:"end"},Gl=new Oi,Uf=new pn,Uy=Math.cos(70*ys.DEG2RAD),Yt=new U,vn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wh=1e-6,Vl=class extends ha{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Tn,this._lastTargetPosition=new U,this._quat=new Tn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ar,this._sphericalDelta=new ar,this._scale=1,this._panOffset=new U,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new U,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=By.bind(this),this._onPointerDown=Oy.bind(this),this._onPointerUp=ky.bind(this),this._onContextMenu=qy.bind(this),this._onMouseWheel=Gy.bind(this),this._onKeyDown=Vy.bind(this),this._onTouchStart=Wy.bind(this),this._onTouchMove=Xy.bind(this),this._onMouseDown=Hy.bind(this),this._onMouseMove=zy.bind(this),this._interceptControlDown=Yy.bind(this),this._interceptControlUp=Zy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ff),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),s<-Math.PI?s+=vn:s>Math.PI&&(s-=vn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Yt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let d=new U(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(o),this.object.updateMatrixWorld(),a=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Uy?this.object.lookAt(this.target):(Uf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(Uf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wh||this._lastTargetPosition.distanceToSquared(this.target)>Wh?(this.dispatchEvent(Ff),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?vn/60*this.autoRotateSpeed*e:vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function kf(i){return i.x1-i.x0>=i.y1-i.y0}function Wl(i=[],e,t=.254){return i.map(n=>{let s={...n};if(n.curtain||Number.isFinite(n.height)&&n.height<3)return s.modelledThicknessM=0,s;if(kf(n))if(n.exterior&&n.y0<=1e-4)s.y1=s.y0+t;else if(n.exterior&&Number.isFinite(e)&&n.y1>=e-1e-4)s.y0=s.y1-t;else{let r=(n.y0+n.y1)/2;s.y0=r-t/2,s.y1=r+t/2}else if(n.exterior&&n.x0<0)s.x1=s.x0+t;else if(n.exterior&&n.x1>0)s.x0=s.x1-t;else{let r=(n.x0+n.x1)/2;s.x0=r-t/2,s.x1=r+t/2}return s.modelledThicknessM=t,s})}function fr(i=[],e=[],t=.254){let n=new Map(e.map(s=>[s.id,s]));return i.map(s=>{let r=n.get(s.wallId);if(!r)return{...s};let a=s.orientation==="H"?r.y1-r.y0:r.x1-r.x0,o={...s,thickness:r.modelledThicknessM||a||t};return s.orientation==="H"&&Number.isFinite(s.y)&&(o.y=(r.y0+r.y1)/2),s.orientation==="V"&&Number.isFinite(s.x)&&(o.x=(r.x0+r.x1)/2),o})}function Xl(i=[],e=[],t=[]){let n=(s,r,a,o,c,d)=>{let l=s[r];for(let h=0;h<e.length;h+=1){let u=e[h],f=t[h];if(kf(u)!==(a==="y"))continue;let m=a==="x"?u.y0:u.x0,v=a==="x"?u.y1:u.x1;if(Math.min(d,v)-Math.max(c,m)<=1e-4)continue;let g=o==="low"?a==="x"?u.x1:u.y1:a==="x"?u.x0:u.y0;if(Math.abs(g-s[r])>.015)continue;let _=o==="low"?a==="x"?f.x1:f.y1:a==="x"?f.x0:f.y0;l=o==="low"?Math.max(l,_):Math.min(l,_)}return l};return i.map(s=>{let r=n(s,"x0","x","low",s.y0,s.y1),a=n(s,"x1","x","high",s.y0,s.y1),o=n(s,"y0","y","low",s.x0,s.x1),c=n(s,"y1","y","high",s.x0,s.x1);(a-r<.35||c-o<.35)&&({x0:r,x1:a,y0:o,y1:c}=s);let d=(s.x1-s.x0)*(s.y1-s.y0),l=(a-r)*(c-o),h=d>1e-4?l/d:1,u={...s,x0:r,x1:a,y0:o,y1:c};return Number.isFinite(s.areaOverrideSqM)&&(u.areaOverrideSqM=+(s.areaOverrideSqM*h).toFixed(2)),Number.isFinite(s.areaM2)&&(u.areaM2=+l.toFixed(2)),u})}function Hf(i,e){let t={x0:Math.max(i.x0,e.x0),y0:Math.max(i.y0,e.y0),x1:Math.min(i.x1,e.x1),y1:Math.min(i.y1,e.y1)};return t.x1-t.x0>1e-4&&t.y1-t.y0>1e-4?t:null}function $y(i,e){let t=Hf(i,e);return t?[{x0:i.x0,x1:i.x1,y0:i.y0,y1:t.y0},{x0:i.x0,x1:i.x1,y0:t.y1,y1:i.y1},{x0:i.x0,x1:t.x0,y0:t.y0,y1:t.y1},{x0:t.x1,x1:i.x1,y0:t.y0,y1:t.y1}].filter(n=>n.x1-n.x0>1e-4&&n.y1-n.y0>1e-4):[i]}function Ky(i){let e=i.filter(s=>s&&s.x1-s.x0>1e-4&&s.y1-s.y0>1e-4),t=[...new Set(e.flatMap(s=>[s.x0,s.x1]))].sort((s,r)=>s-r),n=0;for(let s=0;s<t.length-1;s+=1){let r=t[s],a=t[s+1],o=e.filter(h=>h.x0<a-1e-4&&h.x1>r+1e-4).map(h=>[h.y0,h.y1]).sort((h,u)=>h[0]-u[0]),c=0,d=null,l=null;o.forEach(([h,u])=>{d===null?(d=h,l=u):h<=l+1e-4?l=Math.max(l,u):(c+=l-d,d=h,l=u)}),d!==null&&(c+=l-d),n+=(a-r)*c}return n}function ql(i=[],{bounds:e,exclusions:t=[]}={}){let n=i.filter(s=>s.modelledThicknessM>0).map(({x0:s,y0:r,x1:a,y1:o})=>({x0:s,y0:r,x1:a,y1:o}));return e&&(n=n.map(s=>Hf(s,e)).filter(Boolean)),t.forEach(s=>{n=n.flatMap(r=>$y(r,s))}),+Ky(n).toFixed(3)}function Yl(i=[],e=.254){return i.map(t=>{let n=Number.isFinite(t.thickness)?t.thickness:e;return t.orientation==="H"?{x0:t.x0,x1:t.x1,y0:t.y-n/2,y1:t.y+n/2}:{x0:t.x-n/2,x1:t.x+n/2,y0:t.y0,y1:t.y1}})}var qh=ns(()=>{});function $l(i="plan1"){let e=vs(i),t=e.rooms.map(S=>{let I=+(S.x1-S.x0).toFixed(2),R=+(S.y1-S.y0).toFixed(2),L=+(S.areaOverrideSqM!==void 0?S.areaOverrideSqM:I*R).toFixed(2),D=+(L*10.76391).toFixed(1);return{...S,widthM:I,lengthM:R,areaSqM:L,areaSqFt:D}}),n=+t.reduce((S,I)=>S+I.areaSqM,0).toFixed(2),s=+(n*10.76391).toFixed(1),r=e.houseLengthM||Fe.lengthM,a=+(Fe.widthM*r).toFixed(2),o=+(a*10.76391).toFixed(1),c=+(Fe.porchWidthM*Fe.porchDepthM).toFixed(2),d=+(c*10.76391).toFixed(1),l=+(a+c).toFixed(2),h=+(l*10.76391).toFixed(1),u=+e.wallAreaSqM.toFixed(2),f=+(u*10.76391).toFixed(1),m=+(a-u).toFixed(2),v=+(m*10.76391).toFixed(1),g=+(m+c).toFixed(2),_=+(g*10.76391).toFixed(1),p=+(l/40.46856).toFixed(3),M=+(l/At.areaSqM*100).toFixed(1),y=+(At.areaSqM-l).toFixed(2),b=+(y*10.76391).toFixed(1),w=+(At.areaCents-p).toFixed(3),x=+(100-M).toFixed(1);return{roomStats:t,houseLengthM:r,carpetSqM:n,carpetSqFt:s,mainFootprintSqM:a,mainFootprintSqFt:o,porchSqM:c,porchSqFt:d,totalBuiltSqM:l,totalBuiltSqFt:h,wallThicknessIn:10,wallThicknessM:.254,wallSqM:u,wallSqFt:f,netIndoorSqM:m,netIndoorSqFt:v,netUsableSqM:g,netUsableSqFt:_,usedCents:p,usedPct:M,openSqM:y,openSqFt:b,openCents:w,openPct:x}}function jh(i){let e=Math.round(i*39.3700787),t=Math.floor(e/12),n=e%12;return`${t}' ${n}"`}function jy(i,e){if(e>=9)return i.map(s=>({...s}));let t={f_mbath_wc:{hy:-1,name:"Bath 1 WC"},f_mbath_sink:{hx:-.22,hy:-.98,name:"Bath 1 Vanity Sink"},f_bath2_wc:{hx:.07,hy:-.87,name:"Bath 2 WC"},f_bath2_sink:{hx:-.05,hy:-.84,name:"Bath 2 Vanity Sink"},f_bed2_bed:{hy:-.3},f_bed2_wardrobe:{hy:-.3},f_bed2_desk:{hy:-.4},f_bath3_wc:{hy:.21},f_bath3_sink:{hy:.21},f_laundry_set:{hy:-.17},f_master_bed:{name:'Bedroom 1 Queen Bed (75"\xD760")'},f_master_desk:{name:"Bedroom 1 Study Desk"},f_master_wardrobe:{name:"Bedroom 1 Wardrobe"},f_kids_bunk1:{name:'Bedroom 3 Queen Bed (75"\xD760")'},f_kids_desk1:{name:"Bedroom 3 Study Desk 1"},f_kids_desk2:{name:"Bedroom 3 Study Desk 2"}},n={f_mbath_wc:s=>s.hy>5,f_mbath_sink:s=>s.hy>5,f_bath2_wc:s=>s.hy>5,f_bath2_sink:s=>s.hy>5,f_bed2_bed:s=>s.hy>7.4,f_bed2_wardrobe:s=>s.hy>8.7,f_bed2_desk:s=>s.hy>7.5,f_bath3_wc:s=>s.hy<9.85,f_bath3_sink:s=>s.hy<9.85,f_laundry_set:s=>s.hy>10};return i.map(s=>{let r=t[s.id];if(!r)return{...s};let a=n[s.id]?.(s)??!0;return{...s,...a&&Number.isFinite(r.hx)?{hx:+(s.hx+r.hx).toFixed(2)}:{},...a&&Number.isFinite(r.hy)?{hy:+(s.hy+r.hy).toFixed(2)}:{},...r.name?{name:r.name}:{}}})}function Ea(i="plan1"){return{...structuredClone(Si),...i==="plan3"?structuredClone(Kl):{}}}function Qh(i){let e=Math.max(0,Math.min(1,i/At.depthM));return(At.frontSouthM+(At.backNorthM-At.frontSouthM)*e)/2}function vs(i="plan1"){let e=wa[i]||wa.plan1;if(!e._wallAdjusted){let t=e.houseLengthM||Fe.lengthM,n=e.walls,s=Wl(n,t);e.rooms=Xl(e.rooms,n,s),e.doors=fr(e.doors,s),e.windows=fr(e.windows,s),e.walls=s,e.wallThicknessM=.254,e.wallAreaSqM=ql(s,{bounds:{x0:-Fe.widthM/2,x1:Fe.widthM/2,y0:0,y1:t},exclusions:Yl(e.doors)}),e._wallAdjusted=!0}return e}function qf(){try{let i=new URLSearchParams(window.location.search).get("plan");if(i&&wa[i])return localStorage.setItem(Yh,i),i;let e=localStorage.getItem(Yh);if(e&&wa[e])return e}catch{}return"plan1"}function nd(i){let e=wa[i]?i:"plan1";try{localStorage.setItem(Yh,e);let t=new URL(window.location.href);t.searchParams.set("plan",e),window.history.replaceState({},"",t.toString())}catch{}return e}function id(i="plan1"){let e=vs(i),t=e.defaultFurniture;try{let n=localStorage.getItem(e.storageKey);if(!n&&e.id==="plan1"&&(n=localStorage.getItem(Wf)),n){let s=JSON.parse(n),r=Number.isFinite(s?.layoutVersion)?s.layoutVersion:0,a=e.id==="plan3"&&(s?.plan3DiningReorgVersion||0)<1,o=Number.isFinite(s?.architecture?.stair?.hx)?s.architecture.stair.hx:Si.stair.hx,c=Number.isFinite(s?.architecture?.commonBath?.hx)?s.architecture.commonBath.hx:Si.commonBath.hx,d=Number.isFinite(s?.architecture?.commonBath?.hy)?s.architecture.commonBath.hy:Si.commonBath.hy,l=r<10,h=r<11,u=r<12,f=r<14,m=r<15,v=e.id==="plan1"&&r<16,g=r<17,_=e.id==="plan1"&&r<18||e.id==="plan2"&&r<19,p=Array.isArray(s?.furniture),M=p?s.furniture.find(q=>q.id==="f_kitchen_l"):null,y=e.id==="plan2"?{hx:1.875,hy:12.775,w:3.15,d:3.05,rotDeg:0}:{hx:-1.65,hy:10.72,w:3.55,d:3.32,rotDeg:0},b=l?c-.125:c,w=f?Si.commonBath.hx:u?Math.max(1.775,Math.min(2.3,b-.05)):b,x=f?Si.commonBath.hy:u?Math.max(5.5,Math.min(6.4,d-.3)):d,S=s?.openings&&typeof s.openings=="object"?Object.fromEntries(Object.entries(s.openings).filter(([,q])=>Number.isFinite(q?.offsetM)).map(([q,z])=>[q,{offsetM:z.offsetM}])):{},I=s?.electricalPoints&&typeof s.electricalPoints=="object"?Object.fromEntries(Object.entries(s.electricalPoints).filter(([,q])=>Number.isFinite(q?.hx)&&Number.isFinite(q?.hy)).map(([q,z])=>[q,{hx:z.hx,hy:z.hy}])):{};h&&(delete S.D6,delete S.D8),f&&(delete S.D7,delete S.W9,delete S.W16),a&&(delete S.D7,delete S.W16),v&&["D4","D5","D6","D8","D_KITCH","W3","W4","W7","W8","W11","W13","W15","V2"].forEach(q=>delete S[q]);let R=p?jy(s.furniture,r):t.map(q=>({...q})),L=["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep","f_fridge","f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"],D=R.filter(q=>q.id!=="f_cbath_sink"&&q.id!=="f_kitchen_l"&&!(v&&q.id==="f_kids_desk2")).map(q=>{let z=l&&q.id==="f_cbath_wc"?{...q,hx:+(q.hx-.125).toFixed(2)}:{...q};if(f&&p&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].includes(q.id)){let Z=t.find(te=>te.id===q.id);Z&&(z={...Z})}if((m||v)&&p&&L.includes(q.id)){let Z=t.find(te=>te.id===q.id);Z&&(z={...Z})}if(h){let Z=["f_bath3_wc","f_bath3_sink","f_laundry_set"].includes(q.id)?3.4666:["f_kids_bunk1","f_kids_desk1","f_kids_desk2","f_kids_ward1"].includes(q.id)?-1.9:0;Z&&(z={...z,hy:+(z.hy+Z).toFixed(2)})}return z});if(g){let q=M&&!m&&!v?M:y,z=Number.isFinite(q.w)&&q.w>0?q.w/y.w:1,Z=Number.isFinite(q.d)&&q.d>0?q.d/y.d:1,te=(Number.isFinite(q.rotDeg)?q.rotDeg:0)*Math.PI/180;t.filter(De=>["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep"].includes(De.id)).forEach(De=>{let J=(De.hx-y.hx)*z*(q.flipX?-1:1),Me=(De.hy-y.hy)*Z,Ee={...De,hx:+(q.hx+J*Math.cos(te)-Me*Math.sin(te)).toFixed(3),hy:+(q.hy+J*Math.sin(te)+Me*Math.cos(te)).toFixed(3),w:+(De.w*z).toFixed(3),d:+(De.d*Z).toFixed(3),rotDeg:(Number.isFinite(q.rotDeg)?q.rotDeg:0)+(De.rotDeg||0),flipX:!!q.flipX};["hobOffsetX","sinkOffsetX","boardOffsetX"].forEach(ce=>{Number.isFinite(Ee[ce])&&(Ee[ce]*=z)}),["hobOffsetY","sinkOffsetY","boardOffsetY"].forEach(ce=>{Number.isFinite(Ee[ce])&&(Ee[ce]*=Z)});let ke=D.findIndex(ce=>ce.id===Ee.id);ke>=0?D[ke]=Ee:D.push(Ee)})}f&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].forEach(q=>{if(D.some(Z=>Z.id===q))return;let z=t.find(Z=>Z.id===q);z&&D.push({...z})}),(m||v)&&L.forEach(q=>{if(D.some(Z=>Z.id===q))return;let z=t.find(Z=>Z.id===q);z&&D.push({...z})}),a&&["f_dining_6","f_cbath_wc","f_cbath_tap"].forEach(q=>{let z=t.find(te=>te.id===q);if(!z)return;let Z=D.findIndex(te=>te.id===q);Z>=0?D[Z]={...z}:D.push({...z})});let N=Ea(e.id),P=f||_?Si.stair.hx:l?Math.max(2.3,Math.min(2.4,o-.1)):o,k=f||_?Si.stair.hy:Number.isFinite(s?.architecture?.stair?.hy)?s.architecture.stair.hy:Si.stair.hy,X=w,H=x;return a&&(P=N.stair.hx,k=N.stair.hy,X=N.commonBath.hx,H=N.commonBath.hy),{layoutVersion:Zl,...e.id==="plan3"?{plan3DiningReorgVersion:1}:{},housePlacement:{xOffsetM:Number.isFinite(s?.housePlacement?.xOffsetM)?s.housePlacement.xOffsetM:0,yOffsetM:Number.isFinite(s?.housePlacement?.yOffsetM)?s.housePlacement.yOffsetM:Fe.yOffsetM},architecture:{stair:{hx:P,hy:k},commonBath:{hx:X,hy:H}},openings:S,electricalPoints:I,furniture:D}}}catch{}return{layoutVersion:Zl,...e.id==="plan3"?{plan3DiningReorgVersion:1}:{},housePlacement:{...Xf},architecture:Ea(e.id),openings:{},electricalPoints:{},furniture:t.map(n=>({...n}))}}function Sn(i,e="plan1"){let t=vs(e);try{i.layoutVersion=Zl,localStorage.setItem(t.storageKey,JSON.stringify(i))}catch{}}function Yf(i="plan1"){let e=vs(i);try{localStorage.removeItem(e.storageKey),e.id==="plan1"&&localStorage.removeItem(Wf)}catch{}return{layoutVersion:Zl,...e.id==="plan3"?{plan3DiningReorgVersion:1}:{},housePlacement:{...Xf},architecture:Ea(e.id),openings:{},electricalPoints:{},furniture:e.defaultFurniture.map(t=>({...t}))}}var At,Fe,Zh,St,Vf,$h,Kh,Jh,Wf,Zl,Xf,Si,Kl,pr,ed,td,zf,Qy,eM,tM,nM,iM,sM,rM,aM,oM,Gf,lM,cM,hM,dM,uM,fM,pM,mM,gM,_M,xM,yM,MM,Yh,wa,sd=ns(()=>{qh();At={areaCents:5.735,areaSqM:232.09,areaSqFt:2498.2,frontSouthM:9.08,backNorthM:9.94,westRoadM:24.56,eastM:24.55,depthM:24.55,corners:[{x:-4.54,y:0,label:"SW"},{x:4.54,y:0,label:"SE"},{x:4.97,y:24.55,label:"NE"},{x:-4.97,y:24.55,label:"NW"}]},Fe={widthM:7.3,lengthM:14.5,yOffsetM:6.6,porchDepthM:1.6,porchWidthM:3.5,porchX0:.15,porchX1:3.65,wallHeightM:3.1,plinthHeightM:.45,extWallT:.254,spineWallT:.254,partWallT:.254,spineX0:.225-.254/2,spineX1:.225+.254/2},Zh=[{id:"living",name:"Living Room & Foyer",shortName:"Living Room",wing:"public",x0:.3,x1:3.45,y0:.2,y1:4.8,color:"#d9e8dc",floorType:"tile_warm",notes:"Open 14.49 m\xB2 living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},{id:"staircase",name:"Staircase Hall (To Terrace)",shortName:"Stairs (To Terrace)",wing:"public",x0:.3,x1:3.45,y0:4.8,y1:8.05,areaOverrideSqM:8.86,color:"#ebe4d6",floorType:"tile_warm",notes:"Plan 1 uses a compact 1.56 m diameter spiral stair at the east side of the hall, rising directly to the terrace and leaving the west 0.95 m walkway clear."},{id:"common_bath",name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",wing:"public",x0:2.35,x1:3.45,y0:4.8,y1:6.05,color:"#cfe9f0",floorType:"tile_bath",notes:"Compact 1.10 \xD7 1.25 m guest WC at the east living-room corner, with floor sunken 0.32 m below plinth level and a step-down inside D7."},{id:"dining",name:"Dining Area (Open Plan)",shortName:"Dining",wing:"public",x0:.3,x1:3.45,y0:8.05,y1:11.25,color:"#e5ead8",floorType:"tile_warm",notes:"Bright dining zone with compact extendable six-seat table and wide east window W2; opens directly west into the Kitchen via D_KITCH and north into Bedroom 3 via D5."},{id:"kitchen",name:"U-\u0D30\u0D42\u0D2A\u0D24\u0D4D\u0D24\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",shortName:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",wing:"public",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#f2e1d5",floorType:"tile_slate",notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D8 \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."},{id:"bedroom_1",name:"Bedroom 1",shortName:"Bedroom 1",wing:"private",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#dde5f0",floorType:"wood",notes:"Bedroom 1; same planned floor area as Bedroom 2."},{id:"bath_1",name:"Bedroom 1 Ensuite (Bath 1)",shortName:"Bath 1 (Bed 1)",wing:"private",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 1; clear dimensions and net area are listed in the schedule after the 10-inch walls."},{id:"bath_2",name:"Bedroom 2 Ensuite (Bath 2)",shortName:"Bath 2 (Bed 2)",wing:"private",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 2. Provide a mechanical exhaust duct to roof level; clear dimensions include the 10-inch wall allowance."},{id:"bedroom_2",name:"Bedroom 2",shortName:"Bedroom 2",wing:"private",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",floorType:"wood_light",notes:"Bedroom 2; same planned floor area as Bedroom 1."},{id:"kids_room",name:"Bedroom 3",shortName:"Bedroom 3",wing:"private",x0:.3,x1:3.45,y0:11.25,y1:14.3,color:"#eae0f0",floorType:"wood_light",notes:"North-east Bedroom 3 entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall. Clear dimensions are listed in the schedule."},{id:"bath_3",name:"Bedroom 3 Ensuite (Bath 3)",shortName:"Bath 3 (Bed 3)",wing:"private",x0:-1.6,x1:.15,y0:12.5,y1:14.3,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 3, positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8. Clear dimensions are listed in the schedule."},{id:"laundry_storage",name:"Laundry & Storage Room",shortName:"Laundry / Store",wing:"private",x0:-3.45,x1:-1.7,y0:12.5,y1:14.3,color:"#efe7d6",floorType:"tile_slate",notes:"North-west Laundry & Storage directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard. Clear dimensions are listed in the schedule."}],St={id:"porch",name:"Front Sit-Out Porch",shortName:"Sit-Out Porch",x0:.15,x1:3.65,y0:-1.6,y1:0,color:"#e8dfd1"},Vf={hx:2.35,hy:7.03,radiusM:.78,openingHalfM:.88,treadCount:17},$h=[{id:"ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"ext_north",x0:-3.65,y0:14.3,x1:3.65,y1:14.5,exterior:!0},{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:14.3,exterior:!0},{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:14.3,exterior:!0},{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:14.3,exterior:!1},{id:"part_mb_bath1",x0:-3.45,y0:3.559,x1:.15,y1:3.659,exterior:!1},{id:"part_bath1_bed2",x0:-3.45,y0:5.459,x1:.15,y1:5.559,exterior:!1},{id:"part_bed2_bed3",x0:-3.45,y0:8.941,x1:.15,y1:9.041,exterior:!1},{id:"part_bed3_service",x0:-3.45,y0:12.423,x1:.15,y1:12.523,exterior:!1},{id:"part_bath1_bath2",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667,exterior:!1},{id:"part_bath3_laundry",x0:-1.699,y0:12.5,x1:-1.599,y1:14.3,exterior:!1},{id:"screen_liv_din",x0:1.25,y0:4.68,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"screen_return",x0:1.25,y0:4.46,x1:1.33,y1:4.78,exterior:!1,height:2.55},{id:"screen_wc_return",x0:2.27,y0:4.46,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"part_din_bed3",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1},{id:"cbath_west",x0:2.25,y0:4.8,x1:2.35,y1:6.05,exterior:!1,height:2.2},{id:"cbath_south",x0:2.35,y0:4.68,x1:3.45,y1:4.8,exterior:!1,height:2.55},{id:"cbath_north",x0:2.35,y0:6.05,x1:3.45,y1:6.15,exterior:!1,height:2.05}],Kh=[{id:"D1",label:"D1 (Main Double)",wallId:"ext_south",orientation:"H",x0:.6,x1:2.1,y:.1,thickness:.2,height:2.2,swingDir:"+y",doubleDoor:!0,hingeEnd:"start"},{id:"D2",label:"D2 (Bedroom 1)",wallId:"spine_south",orientation:"V",x:.225,y0:2.45,y1:3.33,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"end"},{id:"D3",label:"D3 (Bath 1)",wallId:"part_mb_bath1",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D9",label:"D9 (Bedroom 2)",wallId:"spine_south",orientation:"V",x:.225,y0:6.15,y1:7.03,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},{id:"D10",label:"D10 (Bath 2)",wallId:"part_bath1_bed2",orientation:"H",x0:-1.2,x1:-.45,y:5.5167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D4",label:"D4 (Bath 3 from Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:12.8,y1:13.55,thickness:.15,height:2.05,swingDir:"-x",hingeEnd:"end"},{id:"D5",label:"D5 (Bedroom 3 from Dining)",wallId:"part_din_bed3",orientation:"H",x0:.45,x1:1.33,y:11.25,thickness:.1,height:2.1,swingDir:"+y",hingeEnd:"start"},{id:"D_KITCH",label:"D_KITCH (Dining \u2192 Kitchen Entrance)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.65,thickness:.15,height:2.35,openArch:!0,swingDir:"-x",hingeEnd:"start"},{id:"D8",label:"D8 (Kitchen \u2192 Laundry / Store)",wallId:"part_bed3_service",orientation:"H",x0:-2.65,x1:-1.8,y:12.45,thickness:.1,height:2.1,openArch:!0,swingDir:"+y",hingeEnd:"start"},{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-2.65,x1:-1.8,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"},{id:"D7",label:"D7 (Sunken Guest Common WC)",wallId:"cbath_south",orientation:"H",x0:2.55,x1:3.2,y:4.74,thickness:.12,height:2,swingDir:"+y",hingeEnd:"end"}],Jh=[{id:"W1",label:"W1",wallId:"ext_east",orientation:"V",x:3.55,y0:1.65,y1:3.55,sill:.85,height:1.35},{id:"W9",label:"W9 (Stair Mid-Landing)",wallId:"ext_east",orientation:"V",x:3.55,y0:6.75,y1:7.8,sill:1.85,height:1},{id:"W2",label:"W2",wallId:"ext_east",orientation:"V",x:3.55,y0:8.65,y1:10.65,sill:.85,height:1.35},{id:"W3",label:"W3 (Bedroom 3 East)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.95,y1:13.55,sill:.85,height:1.35},{id:"W4",label:"W4 (Bedroom 3 North)",wallId:"ext_north",orientation:"H",x0:1.55,x1:2.85,y:14.4,sill:.85,height:1.35},{id:"W12",label:"W12 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:7.12,y1:7.92,sill:2.12,height:.58},{id:"W14",label:"W14 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:1,y1:1.8,sill:2.12,height:.58},{id:"W5",label:"W5",wallId:"ext_south",orientation:"H",x0:-2.4,x1:-.9,y:.1,sill:.85,height:1.35},{id:"W6",label:"W6",wallId:"ext_west",orientation:"V",x:-3.55,y0:1.25,y1:2.95,sill:.85,height:1.35},{id:"W10",label:"W10",wallId:"ext_west",orientation:"V",x:-3.55,y0:6.95,y1:8.35,sill:.85,height:1.35},{id:"W7",label:"W7 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_west",orientation:"V",x:-3.55,y0:10.05,y1:11.45,sill:1,height:1.2},{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-1.25,x1:-.35,y:14.4,sill:1.4,height:.7},{id:"V1",label:"V1",wallId:"ext_west",orientation:"V",x:-3.55,y0:4.7,y1:5.3,sill:1.75,height:.48},{id:"V2",label:"V2 (Laundry Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.05,y1:13.85,sill:1.45,height:.65},{id:"W16",label:"W16 (Sunken Common WC High Window)",wallId:"ext_east",orientation:"V",x:3.55,y0:5.05,y1:5.65,sill:1.32,height:.48}];Wf="homeplan_edits_v8",Zl=19;Xf={xOffsetM:0,yOffsetM:Fe.yOffsetM},Si={stair:{hx:2.35,hy:6.45},commonBath:{hx:2.9,hy:5.425}},Kl={stair:{hx:2.25,hy:8.15},commonBath:{hx:2.9,hy:11.775}},pr={x0:2.35,x1:3.45,y0:11.15,y1:12.4};ed=[{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:-2.075,hy:9.36,w:2.7,d:.6,rotDeg:0,hobOffsetX:.075,hobOffsetY:0,hoodSide:"south"},{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:-3.125,hy:10.595,w:.6,d:1.87,rotDeg:0,sinkOffsetX:0,sinkOffsetY:.225,wallSide:"west"},{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:-1.55,hy:12.08,w:1.65,d:.6,rotDeg:0,boardOffsetX:0,boardOffsetY:0,wallSide:"north"},{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:-.26,hy:11.88,w:.72,d:.74,rotDeg:0},{id:"f_dining_6",type:"dining_set_6",name:"Extendable 4-to-6-Seater Table",hx:2,hy:9.55,w:.9,d:1.4,rotDeg:0},{id:"f_living_rug",type:"rug",name:"Living Area Rug",hx:2.28,hy:2.75,w:1.68,d:2.15,rotDeg:0},{id:"f_sectional",type:"sofa3",name:"Living Three-Seater Sofa",hx:3,hy:2.6,w:1.96,d:.84,rotDeg:90},{id:"f_single_seat",type:"lounge_chair",name:"Living Accent Lounge Chair",hx:1.85,hy:3.76,w:.58,d:.62,rotDeg:0},{id:"f_coffee_tbl",type:"coffee_table",name:"Living Coffee Table",hx:1.98,hy:2.6,w:.56,d:.78,rotDeg:0},{id:"f_library",type:"bookcase",name:"Timber Partition Book Library",hx:1.8,hy:4.57,w:.92,d:.22,rotDeg:180},{id:"f_desktop",type:"desktop_desk",name:"Living Desktop Workstation",hx:3.17,hy:.72,w:.9,d:.52,rotDeg:90},{id:"f_cbath_wc",type:"indian_wc",name:"Common Indian Squat WC",hx:2.74,hy:5.6,w:.58,d:.78,rotDeg:0},{id:"f_cbath_tap",type:"tap",name:"Common WC Tap",hx:2.74,hy:6,w:.12,d:.12,rotDeg:0},{id:"f_porch_ch1",type:"lounge_chair",name:"Porch Lounge Chair 1",hx:2.5,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_porch_ch2",type:"lounge_chair",name:"Porch Lounge Chair 2",hx:3.2,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_master_bed",type:"queen_bed",name:'Bedroom 1 Queen Bed (75"\xD760")',hx:-2.4,hy:2.05,w:2.05,d:1.62,rotDeg:0},{id:"f_master_desk",type:"desk",name:"Bedroom 1 Study Desk",hx:-.2,hy:2.15,w:.6,d:.84,rotDeg:0},{id:"f_master_wardrobe",type:"wardrobe",name:"Bedroom 1 Wardrobe",hx:-.45,hy:.58,w:1.07,d:.64,rotDeg:0},{id:"f_mbath_wc",type:"wc",name:"Bath 1 WC",hx:-3.02,hy:4.58,w:.78,d:.6,rotDeg:0},{id:"f_mbath_sink",type:"sink",name:"Bath 1 Vanity Sink",hx:-2.12,hy:4.58,w:.58,d:.62,rotDeg:0},{id:"f_bath2_wc",type:"wc",name:"Bath 2 WC",hx:-.45,hy:4.58,w:.76,d:.58,rotDeg:0},{id:"f_bath2_sink",type:"sink",name:"Bath 2 Vanity Sink",hx:-1.21,hy:4.58,w:.54,d:.6,rotDeg:0},{id:"f_bed2_bed",type:"queen_bed",name:'Bedroom 2 Queen Bed (75"\xD760")',hx:-2.4,hy:7.25,w:2.05,d:1.62,rotDeg:0},{id:"f_bed2_wardrobe",type:"wardrobe",name:"Bedroom 2 Wardrobe",hx:-.45,hy:8.55,w:1.05,d:.62,rotDeg:180},{id:"f_bed2_desk",type:"desk",name:"Bedroom 2 Study Desk",hx:-.2,hy:7.25,w:.6,d:.84,rotDeg:0},{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:2.4,hy:12.25,w:2.05,d:1.62,rotDeg:180,colorKey:"kidsBlanket1"},{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk",hx:2.45,hy:13.98,w:.6,d:.84,rotDeg:-90},{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:.9,hy:13.98,w:1.05,d:.6,rotDeg:0},{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-1.18,hy:13.85,w:.76,d:.58,rotDeg:0},{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-1.28,hy:13.05,w:.54,d:.6,rotDeg:180},{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-3.09,hy:13.4,w:1.44,d:.68,rotDeg:90}],td=[{type:"sectional_sofa",name:"Sectional Sofa (L-Shape)",w:2.28,d:3.34},{type:"sofa3",name:"3-Seater Sofa",w:2,d:.84},{type:"lounge_chair",name:"Lounge Chair",w:.58,d:.62},{type:"coffee_table",name:"Coffee Table",w:.8,d:1},{type:"queen_bed",name:'Queen Bed (75"\xD760")',w:2.05,d:1.62},{type:"desk",name:"Study Desk + Chair",w:.6,d:.84},{type:"wardrobe",name:"Wardrobe",w:.95,d:.6},{type:"kitchen_bar",name:"\u0D2A\u0D4D\u0D30\u0D3E\u0D24\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D07\u0D30\u0D3F\u0D2A\u0D4D\u0D2A\u0D3F\u0D1F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02",w:1.32,d:.58},{type:"dining_set_6",name:"Compact Extendable Dining Table (6 Seats)",w:.9,d:1.7},{type:"fridge",name:"\u0D07\u0D30\u0D1F\u0D4D\u0D1F\u0D35\u0D3E\u0D24\u0D3F\u0D7D \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",w:.72,d:.74},{type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",w:.6,d:2.3,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},{type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:.6,d:1.5,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},{type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",w:2.25,d:.6,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},{type:"kitchen_l",name:"L-\u0D06\u0D15\u0D43\u0D24\u0D3F\u0D2F\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:1.92,d:2.66},{type:"laundry_set",name:"Washing Machine + Rack",w:1.44,d:.68},{type:"plant",name:"Potted Plant",w:.48,d:.48},{type:"bookcase",name:"Timber Book Library",w:1.25,d:.22},{type:"desktop_desk",name:"Desktop Computer Workstation",w:.8,d:.52}],zf={living:{notes:"Open living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},common_bath:{name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",notes:"Compact 1.10 \xD7 1.25 m guest WC in the living-room corner, with floor sunken 0.32 m below plinth level (step down inside D7)."},staircase:{notes:"Plan 2 uses the compact 1.56 m diameter spiral stair to the terrace. It stays north of the sunken corner WC and leaves the west 0.95 m walking route clear."},dining:{x0:.3,x1:3.45,y0:8.05,y1:11.25,notes:"Bright dining zone with extendable six-seat table and wide east window W2; open to the NE Kitchen with a full-width ceiling curtain track."},kitchen:{x0:.3,x1:3.45,y0:11.25,y1:14.3,notes:"\u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D15\u0D3F\u0D34\u0D15\u0D4D\u0D15\u0D7B U-\u0D30\u0D42\u0D2A \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D07\u0D1F\u0D24\u0D4D \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D32\u0D24\u0D4D \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D7B \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D30\u0D3F\u0D15\u0D3F\u0D32\u0D46 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D \u0D0E\u0D28\u0D4D\u0D28\u0D3F\u0D35 \u0D2A\u0D4D\u0D30\u0D24\u0D4D\u0D2F\u0D47\u0D15\u0D02 \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D35\u0D41\u0D28\u0D4D\u0D28\u0D24\u0D3E\u0D23\u0D4D. \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D24\u0D41\u0D31\u0D2A\u0D4D\u0D2A\u0D3F\u0D32\u0D42\u0D1F\u0D46 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D33\u0D4D\u0D33 \u0D35\u0D34\u0D3F \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28\u0D3F\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02. \u0D2D\u0D3F\u0D24\u0D4D\u0D24\u0D3F \u0D15\u0D28\u0D02 \u0D15\u0D41\u0D31\u0D1A\u0D4D\u0D1A\u0D41\u0D33\u0D4D\u0D33 \u0D09\u0D33\u0D4D\u0D33\u0D33\u0D35\u0D41\u0D15\u0D7E \u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D2F\u0D3F\u0D7D \u0D15\u0D3E\u0D23\u0D3E\u0D02."},kids_room:{x0:-3.45,x1:.15,y0:9.0334,y1:12.423,notes:"Bedroom 3 in the west private wing, sized to match Bedrooms 1 and 2; directly followed by Bath 3 and Laundry/Storage."},bath_3:{x0:-3.45,x1:-1.7,y0:12.523,y1:14.3,notes:"Ensuite Bath 3 at the NW corner, matching Baths 1 and 2 in clear internal size, with rear window W8 and west ventilator V2."},laundry_storage:{x0:-1.6,x1:.15,y0:12.523,y1:14.3,notes:"Laundry & Storage beside Bath 3; opens directly into the NE Kitchen and exits to the rear yard via D6."}},Qy=Zh.map(i=>zf[i.id]?{...i,...zf[i.id]}:i),eM=$h.filter(i=>i.id!=="part_din_bed3").map(i=>i.id==="spine_south"?{...i,y1:12.4}:i).concat([{id:"curtain_dining_kitchen",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1,height:2.55,curtain:!0}]),tM={D4:{id:"D4",label:"D4 (Bath 3)",wallId:"part_bed3_service",orientation:"H",x0:-3.1,x1:-2.35,y:12.45,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"start"},D5:{id:"D5",label:"D5 (Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.13,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},D6:{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-1.5,x1:-.6,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"start"}},nM=Kh.filter(i=>!["D_KITCH","D8"].includes(i.id)).map(i=>tM[i.id]||i),iM={W3:{id:"W3",label:"W3 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D3E\u0D32\u0D15\u0D02)",wallId:"ext_east",orientation:"V",x:3.55,y0:12.25,y1:13.65,sill:1.05,height:1.15},W4:{id:"W4",label:"W4 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_north",orientation:"H",x0:1.85,x1:3.05,y:14.4,sill:1.05,height:1.15},W7:{id:"W7",label:"W7 (Bedroom 3)",wallId:"ext_west",orientation:"V",x:-3.55,y0:9.85,y1:11.45,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-3.2,x1:-1.9,y:14.4,sill:1.35,height:.85},V2:{id:"V2",label:"V2 (Bath 3 Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.3167,y1:13.9167,sill:1.75,height:.48}},sM=Jh.map(i=>iM[i.id]||i).concat([{id:"W11",label:"W11 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.15,y1:12.2,sill:.9,height:1.35},{id:"W13",label:"W13 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:10.22,y1:11.02,sill:2.12,height:.58},{id:"W15",label:"W15 (Laundry)",wallId:"ext_north",orientation:"H",x0:-.35,x1:.1,y:14.4,sill:1.05,height:1.15}]),rM={f_kitchen_hob:{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:.6,hy:12.55,w:.6,d:2.3,rotDeg:0,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},f_kitchen_sink:{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:3.15,hy:12.95,w:.6,d:1.5,rotDeg:0,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},f_kitchen_prep:{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:2.325,hy:14,w:2.25,d:.6,rotDeg:0,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},f_fridge:{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:1.7,hy:11.7,w:.72,d:.74,rotDeg:0},f_kids_bunk1:{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:-2.4,hy:10.92,w:2.05,d:1.62,rotDeg:0,colorKey:"kidsBlanket1"},f_kids_desk1:{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk 1",hx:-.2,hy:11.8,w:.6,d:.84,rotDeg:0},f_kids_ward1:{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:-2.8,hy:9.5,w:1.05,d:.6,rotDeg:180},f_bath3_wc:{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-3.04,hy:13.4,w:.76,d:.58,rotDeg:0},f_bath3_sink:{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-2.04,hy:13.4,w:.54,d:.6,rotDeg:0},f_laundry_set:{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-.72,hy:12.9,w:1.44,d:.68,rotDeg:0}},aM=ed.map(i=>rM[i.id]||{...i}).concat([{id:"f_kids_desk2",type:"desk",name:"Bedroom 3 Study Desk 2",hx:-.2,hy:10.75,w:.6,d:.84,rotDeg:0}]),oM=new Set(["kids_room","bath_3","laundry_storage"]),Gf={staircase:{name:"Stair Hall (To First Floor)",shortName:"Stair Hall",areaOverrideSqM:10.24,notes:"Open stair hall at the south-east dining entrance; the 1.80 m spiral stair rises only to the first-floor hall. Its 2.10 m square opening is through the first-floor slab only; the roof slab stays solid."},common_bath:{x0:pr.x0,x1:pr.x1,y0:pr.y0,y1:pr.y1,notes:"Compact sunken guest WC in the north-east dining corner, with a discreet entrance from the dining area and a high vent to the east. Floor drops 0.32 m inside D7."},dining:{x0:.3,x1:3.45,y0:8.05,y1:12.4,areaOverrideSqM:12.33,floorRects:[{x0:.3,x1:3.45,y0:8.05,y1:11.15},{x0:.3,x1:2.35,y0:11.15,y1:12.4}],notes:"Open dining area shares the south-east entrance corner with the spiral stair and retains a bright north window bay. A compact sunken guest WC occupies the north-east corner; there is no partition between dining and kitchen."},kitchen:{notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D6 \u0D35\u0D34\u0D3F \u0D2A\u0D3F\u0D7B\u0D35\u0D36\u0D24\u0D4D\u0D24\u0D46 \u0D2E\u0D41\u0D31\u0D4D\u0D31\u0D24\u0D4D\u0D24\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D02 \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."}},lM=Zh.filter(i=>!oM.has(i.id)).map(i=>Gf[i.id]?{...i,...Gf[i.id]}:i),cM=new Set(["part_bed3_service","part_bath3_laundry","part_din_bed3","cbath_north"]),hM={ext_north:{id:"ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},ext_west:{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},ext_east:{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},spine_south:{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:12.4,exterior:!1},cbath_west:{id:"cbath_west",x0:2.25,y0:11.15,x1:2.35,y1:12.4,exterior:!1,height:2.2},cbath_south:{id:"cbath_south",x0:2.35,y0:11.03,x1:3.45,y1:11.15,exterior:!1,height:2.55}},dM=$h.filter(i=>!cM.has(i.id)).map(i=>hM[i.id]||i),uM=new Set(["D4","D5","D8"]),fM={D6:{id:"D6",label:"D6 (Kitchen to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-3.28,x1:-2.43,y:12.5,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"},D7:{id:"D7",label:"D7 (Dining to Sunken Guest WC)",wallId:"cbath_west",orientation:"V",x:2.3,y0:11.48,y1:12.13,thickness:.12,height:2,swingDir:"-x",hingeEnd:"end"}},pM=Kh.filter(i=>!uM.has(i.id)).map(i=>fM[i.id]||i),mM=new Set(["W3","V2"]),gM={W2:{id:"W2",label:"W2 (Dining East)",wallId:"ext_east",orientation:"V",x:3.55,y0:9,y1:10.85,sill:.85,height:1.35},W4:{id:"W4",label:"W4 (Dining North)",wallId:"ext_north",orientation:"H",x0:.65,x1:2.05,y:12.5,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D4D)",wallId:"ext_north",orientation:"H",x0:-2.15,x1:-.95,y:12.5,sill:1.05,height:1.15},W16:{id:"W16",label:"W16 (Guest WC High Vent)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.55,y1:12.15,sill:1.32,height:.48}},_M=Jh.filter(i=>!mM.has(i.id)).map(i=>gM[i.id]||i),xM=new Set(["f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"]),yM={f_dining_6:{id:"f_dining_6",type:"dining_set_6",name:"Extendable 6-Seater Dining Table",hx:2.05,hy:10.1,w:1.7,d:.95,rotDeg:0},f_cbath_wc:{id:"f_cbath_wc",type:"indian_wc",name:"Common Indian Squat WC",hx:2.88,hy:11.92,w:.58,d:.78,rotDeg:0},f_cbath_tap:{id:"f_cbath_tap",type:"tap",name:"Common WC Tap",hx:2.49,hy:11.97,w:.12,d:.12,rotDeg:0}},MM=ed.filter(i=>!xM.has(i.id)).map(i=>yM[i.id]||{...i}),Yh="homeplan_active_plan",wa={plan1:{id:"plan1",title:"Plan 1",badge:"Plan 1 \u2022 West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)",storageKey:"homeplan_edits_v8_plan1",houseLengthM:14.5,rooms:Zh,walls:$h,doors:Kh,windows:Jh,defaultFurniture:ed},plan2:{id:"plan2",title:"Plan 2",badge:"Plan 2 \u2022 Equal Bedrooms (130.6 sf) + NE Kitchen (103.4 sf)",storageKey:"homeplan_edits_v8_plan2",houseLengthM:14.5,rooms:Qy,walls:eM,doors:nM,windows:sM,defaultFurniture:aM},plan3:{id:"plan3",title:"Plan 3",badge:"Plan 3 \u2022 Ground: 2 Bed / First: 3 Ensuite Beds (7.30 \xD7 12.60 m)",storageKey:"homeplan_edits_v8_plan3",houseLengthM:12.6,rooms:lM,walls:dM,doors:pM,windows:_M,defaultFurniture:MM}}});function mr(i=0,e=0){let t=$i.openingHalfM,n=$i.hx+i,s=$i.hy+e;return{x0:n-t,x1:n+t,y0:s-t,y1:s+t,label:"First-floor stair opening \xB7 trim beams"}}function Ta(i=0,e=0){let t=mr(i,e),n={x0:.3,x1:3.45,y0:4.8,y1:Math.max(8.1,t.y1)},s={x0:.3,x1:3.45,y0:n.y1,y1:10.5},r=[{x0:n.x0,x1:t.x0,y0:n.y0,y1:n.y1},{x0:t.x0,x1:n.x1,y0:n.y0,y1:t.y0},{x0:t.x0,x1:n.x1,y0:t.y1,y1:n.y1},{x0:t.x1,x1:n.x1,y0:t.y0,y1:t.y1}].filter(o=>o.x1-o.x0>.01&&o.y1-o.y0>.01),a=r.reduce((o,c)=>o+(c.x1-c.x0)*(c.y1-c.y0),0);return{opening:t,landing:n,northLanding:s,landingRects:r,landingAreaM2:a}}function Zf(i=0,e=0){return Ta(i,e).landingRects}function Kf(i,e,t={x:0,y:0}){let n=[{label:"A",x:-3.65+.254/2},{label:"B",x:.225},{label:"C",x:3.65-.254/2}],s=3.609,r=5.509,a=8.991,c=(e<=13?[.254/2,s,r,a,e-.254/2]:[.254/2,s,r,a,11.2,e-.254/2]).map((d,l)=>({label:String(l+1),y:d}));return{xAxes:n,yAxes:c,stairOpening:i==="plan3"?mr(t.x,t.y):{x0:1.47,x1:3.23,y0:6.15,y1:7.91,label:"Spiral opening \xB7 trim beams"}}}var $i,vM,Zi,ct,$f,Jf=ns(()=>{qh();sd();$i={hx:Kl.stair.hx,hy:Kl.stair.hy,radiusM:.9,innerRadiusM:.11,openingHalfM:1.05,treadCount:17};vM=mr(),Zi=Ta(),ct={id:"plan3-upper",title:"Plan 3 \xB7 First Floor over Kitchen Wing",lengthM:12.6,stairOpening:vM,rooms:[{id:"upper_bed1",name:"Bedroom 1",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#e2ecdf",areaM2:12.12},{id:"upper_bath1",name:"Ensuite 1",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bath2",name:"Ensuite 2",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bed2",name:"Bedroom 2",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",areaM2:12.12},{id:"upper_bed3",name:"Bedroom 3",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#eae0f0",areaM2:12.12},{id:"upper_bath3",name:"Ensuite 3",x0:.3,x1:2.05,y0:10.623,y1:12.4,color:"#d4ebf2",areaM2:3.15},{id:"upper_lounge",name:"Open Hall / Lounge",x0:.3,x1:3.45,y0:.2,y1:4.68,color:"#e5ead8",areaM2:14.11},{id:"upper_landing",name:"Stair Hall / Landing",...Zi.landing,floorRects:Zi.landingRects,labelHx:.7,labelHy:6.43,color:"#ebe4d6",areaM2:+Zi.landingAreaM2.toFixed(2)},{id:"upper_north_landing",name:"Open Hall \xB7 Bedroom Access",...Zi.northLanding,color:"#e5ead8",areaM2:+(Zi.northLanding.x1-Zi.northLanding.x0)*(Zi.northLanding.y1-Zi.northLanding.y0)},{id:"upper_linen",name:"Open Hall / Reading Nook",x0:2.15,x1:3.45,y0:10.6,y1:12.4,color:"#efe7d6",areaM2:2.34}],walls:[{id:"u_ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"u_ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},{id:"u_ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},{id:"u_ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},{id:"u_spine",x0:.15,y0:.2,x1:.3,y1:12.4},{id:"u_bath_row_south",x0:-3.45,y0:3.559,x1:.15,y1:3.659},{id:"u_bath_row_north",x0:-3.45,y0:5.459,x1:.15,y1:5.559},{id:"u_bath_split",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667},{id:"u_bed2_north",x0:-3.45,y0:8.941,x1:.15,y1:9.041},{id:"u_bed3_bath_south",x0:.3,y0:10.523,x1:2.05,y1:10.623},{id:"u_bed3_bath_east",x0:2.05,y0:10.6,x1:2.15,y1:12.4}],doors:[{id:"U-D1",label:"Bedroom 1",wallId:"u_spine",orientation:"V",x:.225,y0:2.42,y1:3.3},{id:"U-D2",label:"Ensuite 1",wallId:"u_bath_row_south",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167},{id:"U-D3",label:"Ensuite 2",wallId:"u_bath_row_north",orientation:"H",x0:-1.15,x1:-.4,y:5.5167},{id:"U-D4",label:"Bedroom 2",wallId:"u_spine",orientation:"V",x:.225,y0:6.12,y1:7},{id:"U-D5",label:"Bedroom 3",wallId:"u_spine",orientation:"V",x:.225,y0:9.15,y1:10.03},{id:"U-D6",label:"Ensuite 3",wallId:"u_spine",orientation:"V",x:.225,y0:10.76,y1:11.52}],windows:[{id:"U-W0",label:"Family Lounge",wallId:"u_ext_south",orientation:"H",x0:.72,x1:2.78,y:.1,sill:.85,height:1.5},{id:"U-W1",label:"Bed 1",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:.95,y1:2.55,sill:.9,height:1.35},{id:"U-W2",label:"Bath 1 high vent",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:4,y1:4.75,sill:1.45,height:.45},{id:"U-W3",label:"Bed 2",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:6.25,y1:7.85,sill:.9,height:1.35},{id:"U-W4",label:"Bed 3",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:9.65,y1:11.25,sill:.9,height:1.35},{id:"U-W5",label:"Bath 3 high vent",wallId:"u_ext_north",orientation:"H",x0:.72,x1:1.42,y:12.5,sill:1.55,height:.45},{id:"U-W6",label:"Landing",wallId:"u_ext_east",orientation:"V",x:3.55,y0:8.55,y1:9.85,sill:1,height:1.25}],wetStack:{x0:1.72,x1:2.02,y0:11.95,y1:12.25,label:"Soil / vent stack"},bath2Vent:{x0:-.15,x1:.15,y0:4.2,y1:4.5,label:"Exhaust duct to roof"},beds:[{id:"bed1",x0:-2.95,x1:-.9,y0:.95,y1:2.57},{id:"bed2",x0:-2.95,x1:-.9,y0:6.15,y1:7.77},{id:"bed3",x0:-2.95,x1:-.9,y0:9.6,y1:11.22}],fixtures:[{type:"wc",x0:-3.34,x1:-2.58,y0:4.38,y1:4.96},{type:"sink",x0:-2.34,x1:-1.8,y0:3.92,y1:4.52},{type:"wc",x0:-1.49,x1:-.73,y0:4.38,y1:4.96},{type:"sink",x0:-.55,x1:-.01,y0:3.92,y1:4.52},{type:"wc",x0:.4,x1:1.16,y0:11.32,y1:11.9},{type:"sink",x0:1.4,x1:1.94,y0:11.54,y1:12.14}]},$f=ct.walls;ct.walls=Wl($f,ct.lengthM);ct.rooms=Xl(ct.rooms,$f,ct.walls);ct.doors=fr(ct.doors,ct.walls);ct.windows=fr(ct.windows,ct.walls);ct.wallThicknessM=.254;ct.wallAreaSqM=ql(ct.walls,{bounds:{x0:-3.65,x1:3.65,y0:0,y1:ct.lengthM},exclusions:[ct.stairOpening,...Yl(ct.doors)]})});function jf(i){if("serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")){let n=!!navigator.serviceWorker.controller,s=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{!n||s||(s=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update().catch(()=>{})).catch(()=>{})})}let e=document.getElementById(i);if(!e)return;let t=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),t=n,e.classList.remove("hidden")}),e.addEventListener("click",async()=>{if(t){t.prompt();let{outcome:n}=await t.userChoice;n==="accepted"&&e.classList.add("hidden"),t=null}}),window.addEventListener("appinstalled",()=>{e.classList.add("hidden"),t=null})}var Qf=ns(()=>{});var WM=Tp(()=>{Vh();Bf();sd();Jf();Qf();jf("btn-install-app");var ac=At.depthM/2,Be=qf();nd(Be);var Pt=vs(Be),Qe=id(Be),On=[],ap="homeplan_unit_mode";function SM(){let i=localStorage.getItem(ap);return["both","ft","m"].includes(i)?i:"both"}function Zt(i){return K.unitMode==="m"?`${i.toFixed(2)} m`:K.unitMode==="ft"?jh(i):`${i.toFixed(2)} m (${jh(i)})`}function si(i,e){let t=Number(e).toLocaleString(void 0,{maximumFractionDigits:1});return K.unitMode==="m"?`${i.toFixed(2)} m\xB2`:K.unitMode==="ft"?`${t} sq.ft`:`${t} sq.ft (${i.toFixed(2)} m\xB2)`}function od(i){return`${i<0?"\u2212":"+"}${Zt(Math.abs(i))}`}function sn(i){let e=Ea(Be)[i],t=Qe.architecture?.[i]||e;return{x:t.hx-e.hx,y:t.hy-e.hy}}function bM(i){return Be==="plan3"?i==="stair"?{minX:1.55,maxX:2.35,minY:7.9,maxY:8.1}:{minX:2.85,maxX:2.9,minY:11.775,maxY:11.775}:i==="stair"?{minX:2.35,maxX:2.35,minY:Be==="plan1"||Be==="plan2"?6.35:6.45,maxY:Be==="plan1"||Be==="plan2"?6.5:6.65}:{minX:2.9,maxX:2.9,minY:5.425,maxY:5.6}}function ep(){return Be==="plan3"?pr:{x0:2.35,x1:3.45,y0:4.8,y1:6.05}}function oc(){let i=sn("stair"),e=Be==="plan3"?$i:Vf;return{...e,hx:e.hx+i.x,hy:e.hy+i.y}}function EM(i,e,t,n,s,r){let a=r.radiusM,o=r.innerRadiusM||.13,c=r.treadCount,d=(s-.02)/c,l=Math.PI,h=xt(e,t),u=Math.PI*2/c;for(let g=0;g<c;g++){let _=l+g*u,p=l+(g+1)*u,M=new Hi;M.moveTo(o*Math.cos(_),o*Math.sin(_)),M.lineTo(a*Math.cos(_),a*Math.sin(_)),M.absarc(0,0,a,_,p,!1),M.lineTo(o*Math.cos(p),o*Math.sin(p)),M.absarc(0,0,o,p,_,!0),M.closePath();let y=new jr(M,{depth:.085,bevelEnabled:!1,curveSegments:8});y.rotateX(-Math.PI/2);let b=new ie(y,g%2?A.woodMed:A.woodLight);b.position.set(h.x,n+(g+1)*d-.085,h.z),b.scale.x=K.mirrorX?-1:1,b.castShadow=!0,b.receiveShadow=!0,i.add(b)}let f=s-.02,m=new ie(new We(o*.85,o*.85,f,24),A.frame);m.position.set(h.x,n+f/2,h.z),m.castShadow=!0,m.receiveShadow=!0,i.add(m);function v(g){let _=[],p=c*5,M=.12,y=.88;for(let x=0;x<=p;x++){let S=M+x/p*(y-M),I=l+S*Math.PI*2,R=xt(e+g*Math.cos(I),t+g*Math.sin(I));_.push(new U(R.x,n+S*f+.94,R.z))}let b=new Qs(_),w=new ie(new ea(b,p,.022,8,!1),A.frame);w.castShadow=!0,i.add(w)}v(a-.08),v(o+.07);for(let g=2;g<c-2;g+=2){let _=(g+1)/c,p=l+_*Math.PI*2,M=xt(e+(a-.08)*Math.cos(p),t+(a-.08)*Math.sin(p)),y=new ie(new je(.025,.9,.025),A.frame);y.position.set(M.x,n+_*f+.45,M.z),y.castShadow=!0,i.add(y)}}function dd(i){if(!i.id.startsWith("cbath_"))return i;let e=sn("commonBath");return{...i,x0:i.x0+e.x,x1:i.x1+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function op(i){if(i.id==="W16"){let t=sn("commonBath");return{...i,y0:i.y0+t.y,y1:i.y1+t.y}}if(i.id!=="D7")return{...i};let e=sn("commonBath");return i.orientation==="H"?{...i,x0:i.x0+e.x,x1:i.x1+e.x,y:i.y+e.y}:{...i,x:i.x+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function ud(i){let e=op(i),t=Qe.openings?.[i.id]?.offsetM||0;return e.orientation==="H"?(e.x0+=t,e.x1+=t):(e.y0+=t,e.y1+=t),e}function jl(i){return ud(i)}function rd(i){return ud(i)}function wM(i,e){let t=[...Pt.doors,...Pt.windows].find(p=>p.id===i);if(!t)return;let n=op(t),s=dd(Pt.walls.find(p=>p.id===t.wallId)),r=t.orientation==="H",a=r?"x0":"y0",o=r?"x1":"y1",c=r?s.x0:s.y0,d=r?s.x1:s.y1,l=n[o]-n[a],h=[...Pt.doors,...Pt.windows].filter(p=>p.wallId===t.wallId&&p.id!==i).map(ud).sort((p,M)=>p[a]-M[a]),u=.1,f=[],m=c+.05;h.forEach(p=>{let M=p[a]-l-u;M>=m&&f.push([m,M]),m=Math.max(m,p[o]+u)});let v=d-l-.05;if(v>=m&&f.push([m,v]),!f.length)return;let g=n[a]+e,_=f.map(([p,M])=>Math.max(p,Math.min(M,g))).sort((p,M)=>Math.abs(p-g)-Math.abs(M-g))[0];Qe.openings||={},Qe.openings[i]={offsetM:+(_-n[a]).toFixed(2)}}function $n(){On.push(JSON.stringify(Qe)),On.length>30&&On.shift()}var K={mirrorX:!1,buildingView:"all",showStructure:!1,roofMode:"full",showYard:!0,showFurniture:!0,showLabels:!0,unitMode:SM(),lighting:"day",selectedRoomId:null,editMode:!1,walkMode:!1,snapGrid:!0,selectedFurnitureId:null};function xt(i,e,t=K.mirrorX){let n=(t?-i:i)+Qe.housePlacement.xOffsetM,s=Qe.housePlacement.yOffsetM+e;return{x:n,z:ac-s}}function Ai(i,e,t=K.mirrorX){let n=i-Qe.housePlacement.xOffsetM,s=t?-n:n,r=ac-e-Qe.housePlacement.yOffsetM;return{hx:s,hy:r}}function bi(i,e){return{x:i,z:ac-e}}var Zn=document.getElementById("viewport"),Ss=document.getElementById("labels-layer"),Yn=document.getElementById("room-card"),tp=document.getElementById("compass-needle"),yn=new Or;yn.background=new Je(14412020);yn.fog=new Ur(14412020,.0085);var gt=new cn(45,Zn.clientWidth/Zn.clientHeight,.1,200);gt.position.set(17.5,16.5,22.5);var Dt=new kl({antialias:!0,powerPreference:"high-performance"});Dt.setSize(Zn.clientWidth,Zn.clientHeight);Dt.setPixelRatio(Math.min(window.devicePixelRatio,2));Dt.shadowMap.enabled=!0;Dt.shadowMap.type=$o;Dt.toneMapping=ua;Dt.toneMappingExposure=1.08;Zn.appendChild(Dt.domElement);var Rt=new Vl(gt,Dt.domElement);Rt.enableDamping=!0;Rt.dampingFactor=.06;Rt.maxPolarAngle=Math.PI/2-.03;Rt.minDistance=4;Rt.maxDistance=55;Rt.target.set(-2.2,1,-.5);var Ql=new na(16186367,8162159,.78);yn.add(Ql);var kt=new sr(16774885,1.45);kt.position.set(16,26,14);kt.castShadow=!0;kt.shadow.mapSize.width=2048;kt.shadow.mapSize.height=2048;kt.shadow.camera.near=2;kt.shadow.camera.far=70;var lc=18;kt.shadow.camera.left=-lc;kt.shadow.camera.right=lc;kt.shadow.camera.top=lc;kt.shadow.camera.bottom=-lc;kt.shadow.bias=-5e-4;yn.add(kt);var lp=new sr(13230079,.35);lp.position.set(-14,12,-14);yn.add(lp);var Ca=[];function xr(i,e,t=.45){let n=new ra(16768944,t,9.5,1.6),s=xt(i,e,!1);n.position.set(s.x,Fe.plinthHeightM+2.65,s.z),n.userData={hx:i,hy:e,baseIntensity:t},yn.add(n),Ca.push(n)}xr(1.85,2.6,.4);xr(1.85,7.5,.4);xr(1.85,12.8,.35);xr(-1.65,2.7,.35);xr(-1.65,11.6,.35);xr(1.9,-.8,.3);function Ra(i,e,t=6,n=6){let s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,256,256);let a=256/t;for(let c=0;c<t;c++)for(let d=0;d<t;d++){let l=Math.floor((Math.random()-.5)*n);r.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`,r.fillRect(c*a,d*a,a,a)}r.strokeStyle=e,r.lineWidth=2;for(let c=0;c<=t;c++)r.beginPath(),r.moveTo(c*a,0),r.lineTo(c*a,256),r.stroke(),r.beginPath(),r.moveTo(0,c*a),r.lineTo(256,c*a),r.stroke();let o=new hs(s);return o.wrapS=o.wrapT=Ui,o.colorSpace=nn,o}function np(i="#b88656",e="#946338"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=32){n.strokeStyle=e,n.lineWidth=2,n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke(),n.fillStyle="rgba(0,0,0,0.03)";for(let a=0;a<14;a++)n.fillRect(Math.random()*256,r+Math.random()*28,30+Math.random()*60,1.5)}let s=new hs(t);return s.wrapS=s.wrapT=Ui,s.colorSpace=nn,s}function TM(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4f5a65",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"#444e58":"#586470",e.fillRect(0,n,256,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,n+14,256,2);for(let n=0;n<256;n+=32)e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(n,0,2,256);let t=new hs(i);return t.wrapS=t.wrapT=Ui,t.repeat.set(4,4),t.colorSpace=nn,t}var A={extWall:new Ce({color:16052714,roughness:.85}),intWall:new Ce({color:16447472,roughness:.88}),plinth:new Ce({color:7370106,roughness:.92}),woodDark:new Ce({color:6044708,roughness:.65}),woodMed:new Ce({color:10185539,roughness:.62}),woodLight:new Ce({color:13808780,roughness:.7}),screenWood:new Ce({color:8213299,roughness:.58}),curtain:new Ce({color:14207152,roughness:.9,side:hn}),walkway:new Ce({color:12178675,transparent:!0,opacity:.24,roughness:.85,depthWrite:!1}),glass:new nr({color:10212074,transparent:!0,opacity:.42,roughness:.08,metalness:.1,reflectivity:.9}),frame:new Ce({color:2896440,roughness:.45,metalness:.35}),granite:new Ce({color:2435116,roughness:.25,metalness:.15}),cabinet:new Ce({color:15130579,roughness:.55}),steel:new Ce({color:13620956,roughness:.28,metalness:.82}),ceramic:new Ce({color:16777215,roughness:.18}),sofaFabric:new Ce({color:6058624,roughness:.9}),sofaCushion:new Ce({color:14261094,roughness:.85}),bedLinen:new Ce({color:15660023,roughness:.92}),bedBlanket:new Ce({color:4746114,roughness:.88}),kidsBlanket1:new Ce({color:6458228,roughness:.88}),kidsBlanket2:new Ce({color:12745576,roughness:.88}),rug:new Ce({color:14208962,roughness:.96}),roofMain:new Ce({map:TM(),roughness:.72,metalness:.08,side:hn}),roofCutaway:new Ce({color:5398894,transparent:!0,opacity:.24,roughness:.5,depthWrite:!1,side:hn}),roofWire:new Bi({color:3886430,wireframe:!0,transparent:!0,opacity:.45}),fascia:new Ce({color:15262940,roughness:.6}),grass:new Ce({color:8233826,roughness:.95}),paver:new Ce({map:Ra("#b8afa4","#948b80",4,14),roughness:.9}),asphalt:new Ce({color:3817285,roughness:.94}),compound:new Ce({color:14209992,roughness:.88}),brass:new Ce({color:13938487,roughness:.25,metalness:.85}),chrome:new Ce({color:15265266,roughness:.14,metalness:.92}),tvScreen:new Ce({color:724759,roughness:.12,metalness:.4}),lampShade:new Ce({color:16511968,emissive:16765578,emissiveIntensity:.45,roughness:.7}),mirror:new Ce({color:14282231,roughness:.06,metalness:.92}),pillowAccent:new Ce({color:13139285,roughness:.85}),bookBlue:new Ce({color:3497085,roughness:.7}),bookGreen:new Ce({color:6062964,roughness:.7}),carBody:new nr({color:2902635,roughness:.22,metalness:.55,clearcoat:.8}),tire:new Ce({color:1777186,roughness:.88}),ridgeCap:new Ce({color:3686730,roughness:.55})},ii={tile_warm:new Ce({map:Ra("#ebe3d5","#cfc5b4",5,10),roughness:.45}),tile_slate:new Ce({map:Ra("#cfd4d8","#adb4ba",6,8),roughness:.45}),tile_bath:new Ce({map:Ra("#dce8ee","#b6cad4",8,8),roughness:.35}),wood:new Ce({map:np("#a9784c","#855832"),roughness:.52}),wood_light:new Ce({map:np("#cba173","#a67d52"),roughness:.55}),porch:new Ce({map:Ra("#cbbba6","#a89782",4,12),roughness:.7})},en=new Bt,qe=new Bt,un=new Bt,Qt=new Bt,Ei=new Bt,nc=new Bt;yn.add(en,qe,un,Qt,Ei,nc);var Pa=[],ld=[],cd=[],gr=[];function Te(i,e,t,n,s,r,a,o,c=!0,d=!0){let l=xt(e,n),h=xt(t,s),u=Math.min(l.x,h.x),f=Math.max(l.x,h.x),m=Math.min(l.z,h.z),v=Math.max(l.z,h.z),g=Math.max(.01,f-u),_=Math.max(.01,v-m),p=Math.max(.01,a-r),M=new ie(new je(g,p,_),o);return M.position.set((u+f)/2,(r+a)/2,(m+v)/2),M.castShadow=c,M.receiveShadow=d,i.add(M),M}function AM(){if(un.clear(),Be!=="plan3")return;let i=Fe.plinthHeightM+Fe.wallHeightM,e=.18,t=Fe.wallHeightM,n=sn("stair"),s=Ta(n.x,n.y),r=s.opening;[[-3.65,3.65,0,r.y0],[-3.65,3.65,r.y1,ct.lengthM],[-3.65,r.x0,r.y0,r.y1],[r.x1,3.65,r.y0,r.y1]].forEach(([b,w,x,S])=>{w-b>.01&&S-x>.01&&Te(un,b,w,x,S,i-e,i,A.plinth,!0,!0)});let a={"#e2ecdf":ii.wood_light,"#eae0f0":ii.wood_light,"#d4ebf2":ii.tile_bath,"#ebe4d6":ii.tile_warm,"#e5ead8":ii.tile_warm,"#efe7d6":ii.tile_slate};ct.rooms.forEach(b=>{(b.id==="upper_landing"?Zf(n.x,n.y):b.id==="upper_north_landing"?[s.northLanding]:b.floorRects||[{x0:b.x0,x1:b.x1,y0:b.y0,y1:b.y1}]).forEach(x=>{Te(un,x.x0,x.x1,x.y0,x.y1,i+.002,i+.025,a[b.color]||ii.tile_warm,!1,!0)})});let o=[...ct.doors,...ct.windows];ct.walls.forEach(b=>{let w=b.x1-b.x0>=b.y1-b.y0,x=w?b.x0:b.y0,S=w?b.x1:b.y1,I=o.filter(D=>D.wallId===b.id).map(D=>({opening:D,start:w?D.x0:D.y0,end:w?D.x1:D.y1})).sort((D,N)=>D.start-N.start),R=(D,N,P=i,k=i+t)=>{N-D<.01||k-P<.01||(w?Te(un,D,N,b.y0,b.y1,P,k,b.exterior?A.extWall:A.intWall):Te(un,b.x0,b.x1,D,N,P,k,b.exterior?A.extWall:A.intWall))},L=x;I.forEach(({opening:D,start:N,end:P})=>{R(L,N),D.sill!==void 0?(R(N,P,i,i+D.sill),R(N,P,i+D.sill+D.height,i+t),w?Te(un,N,P,b.y0+.035,b.y1-.035,i+D.sill+.08,i+D.sill+D.height-.08,A.glass,!1,!1):Te(un,b.x0+.035,b.x1-.035,N,P,i+D.sill+.08,i+D.sill+D.height-.08,A.glass,!1,!1)):R(N,P,i+2.1,i+t),L=Math.max(L,P)}),R(L,S)}),ct.beds.forEach(b=>{Te(un,b.x0-.04,b.x1+.04,b.y0-.04,b.y1+.04,i+.03,i+.14,A.woodMed,!0,!1),Te(un,b.x0,b.x1,b.y0,b.y1,i+.14,i+.3,new Ce({color:16317180,roughness:.8}),!1,!0),Te(un,b.x0+.12,b.x1-.12,b.y0+.12,b.y0+.5,i+.3,i+.36,new Ce({color:14870768,roughness:.9}),!1,!1)}),ct.fixtures.forEach(b=>{let w=new Ce({color:16317180,roughness:.28});Te(un,b.x0,b.x1,b.y0,b.y1,i+.03,i+.27,w,!1,!0)});let c=ct.wetStack,d=xt((c.x0+c.x1)/2,(c.y0+c.y1)/2),l=t*2+Fe.plinthHeightM,h=new ie(new We(.045,.045,l,12),new Ce({color:11817737,roughness:.65}));h.position.set(d.x,l/2+.05,d.z),un.add(h);let u=ct.bath2Vent,f=xt((u.x0+u.x1)/2,(u.y0+u.y1)/2),m=t+.55,v=new ie(new We(.035,.035,m,10),new Ce({color:947344,roughness:.7}));v.position.set(f.x,i+m/2,f.z),un.add(v);let g=i+.025,_=i+1.02,p=.48,M=$i.hy+n.y-p,y=$i.hy+n.y+p;[[r.x0,r.x1,r.y0-.04,r.y0+.035],[r.x0,r.x1,r.y1-.035,r.y1+.04],[r.x1-.035,r.x1+.04,r.y0,r.y1],[r.x0-.04,r.x0+.035,r.y0,M],[r.x0-.04,r.x0+.035,y,r.y1]].forEach(([b,w,x,S])=>Te(un,b,w,x,S,g,_,A.frame,!1,!1))}function RM(){Ei.clear();let i=Pt.houseLengthM||Fe.lengthM,e=Kf(Be,i,sn("stair")),t=new Ce({color:561586,metalness:.25,roughness:.52}),n=new Ce({color:3359061,metalness:.18,roughness:.58}),s=Fe.plinthHeightM,r=Fe.plinthHeightM+Fe.wallHeightM,a=r+Fe.wallHeightM,o=Be==="plan3"?a:r,c=Be==="plan3"?[r,a]:[r],d=.2;e.xAxes.forEach(l=>e.yAxes.forEach(h=>{Te(Ei,l.x-d/2,l.x+d/2,h.y-d/2,h.y+d/2,s,o,t,!1,!1)})),c.forEach(l=>{let h=Be==="plan3"&&l>r?null:e.stairOpening,u=l-.12,f=l+.06;if(e.yAxes.forEach(m=>{for(let v=0;v<e.xAxes.length-1;v++){let g=e.xAxes[v].x,_=e.xAxes[v+1].x;h&&m.y>h.y0&&m.y<h.y1&&g<h.x1&&_>h.x0?(h.x0>g&&Te(Ei,g,Math.min(_,h.x0),m.y-.09,m.y+.09,u,f,n,!1,!1),h.x1<_&&Te(Ei,Math.max(g,h.x1),_,m.y-.09,m.y+.09,u,f,n,!1,!1)):Te(Ei,g,_,m.y-.09,m.y+.09,u,f,n,!1,!1)}}),e.xAxes.forEach(m=>{for(let v=0;v<e.yAxes.length-1;v++)Te(Ei,m.x-.09,m.x+.09,e.yAxes[v].y,e.yAxes[v+1].y,u,f,n,!1,!1)}),h){let m=h;[[m.x0-.09,m.x1+.09,m.y0-.09,m.y0+.09],[m.x0-.09,m.x1+.09,m.y1-.09,m.y1+.09],[m.x0-.09,m.x0+.09,m.y0,m.y1],[m.x1-.09,m.x1+.09,m.y0,m.y1]].forEach(([v,g,_,p])=>Te(Ei,v,g,_,p,u,f,new Ce({color:15357964,roughness:.6}),!1,!1))}})}function CM(){en.clear();let i=new ie(new fs(140,140),new Ce({color:12963256,roughness:.98}));i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,en.add(i);let e=new Hi,t=bi(At.corners[0].x,At.corners[0].y),n=bi(At.corners[1].x,At.corners[1].y),s=bi(At.corners[2].x,At.corners[2].y),r=bi(At.corners[3].x,At.corners[3].y);e.moveTo(t.x,-t.z),e.lineTo(n.x,-n.z),e.lineTo(s.x,-s.z),e.lineTo(r.x,-r.z),e.closePath();let a=new Qr(e),o=new ie(a,A.grass);o.rotation.x=-Math.PI/2,o.position.y=0,o.receiveShadow=!0,en.add(o);let c=[t,n,s,r,t].map(S=>new U(S.x,.03,S.z)),d=new Js(new Wt().setFromPoints(c),new cs({color:16044894,linewidth:2}));en.add(d);let l=new ie(new je(4.4,.06,32),A.asphalt);l.position.set(-7.15,-.01,0),l.rotation.y=-.0175,l.receiveShadow=!0,en.add(l);for(let S=-13;S<=13;S+=3){let I=new ie(new je(.14,.015,1.5),new Ce({color:15787702}));I.position.set(-7.15+S*.0175,.025,S),en.add(I)}let h=new ie(new je(22,.06,4.2),A.asphalt);h.position.set(-1.5,-.01,ac+2.3),h.receiveShadow=!0,en.add(h);let u=Math.min(-1.6,-(Qe.housePlacement.yOffsetM-.15)),f=xt(Fe.porchX0-.4,u),m=xt(Fe.porchX1+.2,0),v=Math.abs(m.x-f.x),g=Math.abs(m.z-f.z),_=new ie(new je(v,.04,g),A.paver);_.position.set((f.x+m.x)/2,.02,(f.z+m.z)/2),_.receiveShadow=!0,en.add(_);function p(S,I,R=1.25,L=.16){let D=I.x-S.x,N=I.z-S.z,P=Math.hypot(D,N),k=new ie(new je(P,R,L),A.compound);k.position.set((S.x+I.x)/2,R/2,(S.z+I.z)/2),k.rotation.y=-Math.atan2(N,D),k.castShadow=!0,k.receiveShadow=!0,en.add(k)}p(n,s),p(s,r),p(r,t);let M=bi(-1.2,0),y=bi(2.8,0);if(p(t,M),p(y,n),[M,y].forEach((S,I)=>{let R=new ie(new je(.35,1.75,.35),A.plinth);R.position.set(S.x,.875,S.z),R.castShadow=!0,en.add(R);let L=new ie(new je(.24,.14,.24),A.lampShade);L.position.set(S.x,1.82,S.z),en.add(L);let D=new Bt,N=new ie(new je(1.65,1.35,.05),A.frame);N.position.set(I===0?.82:-.82,.72,0),N.castShadow=!0,D.add(N),D.position.set(S.x,0,S.z),D.rotation.y=I===0?-1.35:1.35,en.add(D)}),Math.max(0,Qe.housePlacement.yOffsetM-Fe.porchDepthM)>=3.8){let S=new Bt,I=new ie(new je(1.74,.52,4.15),A.carBody);I.position.y=.44,I.castShadow=!0,S.add(I);let R=new ie(new je(1.48,.48,2.15),A.carBody);R.position.set(0,.9,-.15),R.castShadow=!0,S.add(R);let L=new ie(new je(1.42,.42,2.22),A.glass);L.position.set(0,.9,-.15),S.add(L),[[-.86,1.25],[.86,1.25],[-.86,-1.25],[.86,-1.25]].forEach(([N,P])=>{let k=new ie(new We(.3,.3,.22,18),A.tire);k.rotation.z=Math.PI/2,k.position.set(N,.3,P),k.castShadow=!0,S.add(k);let X=new ie(new We(.18,.18,.23,12),A.chrome);X.rotation.z=Math.PI/2,X.position.set(N,.3,P),S.add(X)}),[-.6,.6].forEach(N=>{let P=new ie(new je(.28,.1,.04),A.lampShade);P.position.set(N,.5,-2.08),S.add(P);let k=new ie(new je(.28,.1,.04),new Ce({color:13378082,emissive:5570560}));k.position.set(N,.52,2.08),S.add(k)});let D=xt((Fe.porchX0+Fe.porchX1)/2-.15,-Fe.porchDepthM-2.35);S.position.set(D.x,.04,D.z),en.add(S)}let w=new Ce({color:4947262,roughness:.9});[[-3.6,.9],[-2.9,.9],[-2.2,.9],[3.6,.9]].forEach(([S,I])=>{let R=bi(S,I),L=new ie(new us(.36,1),w);L.scale.set(1.2,.75,1),L.position.set(R.x,.24,R.z),L.castShadow=!0,en.add(L)});function x(S,I,R=1){let L=bi(S,I),D=new Bt,N=new ie(new We(.11*R,.16*R,1.8*R,8),A.woodDark);N.position.y=.9*R,N.castShadow=!0,D.add(N);let P=new Ce({color:5209922,roughness:.85}),k=new Ce({color:6461009,roughness:.85}),X=new ie(new us(1.05*R,1),P);X.position.y=2.4*R,X.castShadow=!0,D.add(X);let H=new ie(new us(.78*R,1),k);H.position.set(.45*R,2.05*R,.25*R),H.castShadow=!0,D.add(H),D.position.set(L.x,0,L.z),en.add(D)}x(-3.5,2.2,1.05),x(3.5,23,1.15),x(-3.8,22.8,.95),x(3.95,1.25,.65)}function PM(){qe.clear(),Pa.length=0,ld.length=0,cd.length=0;let i=Fe.plinthHeightM,e=Fe.wallHeightM,t=Pt.houseLengthM||Fe.lengthM,n=sn("commonBath"),s=.32,r=ep(),a=r.x0+n.x,o=r.x1+n.x,c=r.y0+n.y,d=r.y1+n.y;[[-3.65,3.65,0,c],[-3.65,3.65,d,t],[-3.65,a,c,d],[o,3.65,c,d]].forEach(([p,M,y,b])=>{Te(qe,p,M,y,b,0,i,A.plinth)}),Te(qe,a,o,c,d,0,i-s,A.plinth),Te(qe,St.x0,St.x1,St.y0,St.y1,0,i-.04,A.plinth);for(let p=0;p<3;p++){let M=St.y0-(p+1)*.3,y=St.y0-p*.3,b=(i-.04)*((3-p)/3.4);Te(qe,St.x0+.5,St.x1-.5,M,y,0,b,A.paver)}let l=Te(qe,St.x0+.05,St.x1-.05,St.y0+.05,St.y1,i-.04,i-.01,ii.porch,!1,!0);l.userData={roomId:"porch"},Pa.push(l);let h=.24;Te(qe,St.x0+.05,St.x0+.05+h,St.y0+.05,St.y0+.05+h,i-.02,i+2.75,A.extWall),Te(qe,St.x1-.05-h,St.x1-.05,St.y0+.05,St.y0+.05+h,i-.02,i+2.75,A.extWall),Pt.rooms.forEach(p=>{let M=p.id==="common_bath"?sn("commonBath"):{x:0,y:0},y={...p,x0:p.x0+M.x,x1:p.x1+M.x,y0:p.y0+M.y,y1:p.y1+M.y},b=p.floorRects||[{x0:p.x0,x1:p.x1,y0:p.y0,y1:p.y1}],w=y.id==="common_bath",x=w?i-s:i;b.forEach(S=>{let I=S.x0+M.x,R=S.x1+M.x,L=S.y0+M.y,D=S.y1+M.y,N=ii[y.floorType].clone();N.map&&(N.map=N.map.clone(),N.map.needsUpdate=!0,N.map.repeat.set((R-I)/1.8,(D-L)/1.8));let P=Te(qe,I,R,L,D,x,x+.02,N,!1,!0);P.userData={roomId:y.id,baseColor:N.color.getHex()},Pa.push(P)}),w&&(Te(qe,y.x0,y.x0+.2,y.y0+.14,y.y1-.14,x+.02,i-s/2,A.woodMed,!1,!0),Te(qe,y.x1-.015,y.x1,y.y0,y.y1,x+.02,i,A.intWall,!1,!0))}),Te(qe,.3,1.25,4.8,8.05,i+.021,i+.025,A.walkway,!1,!1),Pt.walls.forEach(p=>{let M=dd(p);if(M.id==="screen_return"||M.id==="screen_wc_return"){let N=M.height||2.55;Te(qe,M.x0,M.x1,M.y0,M.y1,i,i+N-.06,A.woodLight),Te(qe,M.x0,M.x1,M.y0,M.y1,i+N-.06,i+N,A.woodDark);return}if(M.id==="screen_liv_din"){let N=M.height||2.55,P=2.08;Te(qe,M.x0,M.x1,M.y0,M.y1,i,i+P,A.woodLight),Te(qe,M.x0,M.x0+.06,M.y0,M.y1,i+P,i+N-.06,A.woodDark),Te(qe,M.x1-.06,M.x1,M.y0,M.y1,i+P,i+N-.06,A.woodDark),Te(qe,M.x0,M.x1,M.y0,M.y1,i+N-.06,i+N,A.woodDark);let k=11,X=(M.x1-M.x0-.16)/(k-1);for(let H=0;H<k;H++){let q=M.x0+.08+H*X;Te(qe,q-.018,q+.018,M.y0+.02,M.y1-.02,i+P,i+N-.06,A.screenWood)}return}if(M.curtain){let N=(M.y0+M.y1)/2;Te(qe,M.x0,M.x1,N-.025,N+.025,i+M.height-.08,i+M.height-.03,A.brass);for(let[P,k]of[[M.x0+.08,M.x0+.48],[M.x1-.48,M.x1-.08]])for(let X=0;X<5;X++){let H=P+X/4*(k-P);Te(qe,H-.035,H+.035,N-.018,N+.018,i+.05,i+M.height-.12,A.curtain,!1,!1)}return}let y=M.height||(M.exterior?e:e-.015),b=M.exterior?A.extWall:A.intWall,w=M.x1-M.x0>=M.y1-M.y0,x=[];Pt.doors.map(jl).filter(N=>N.wallId===M.id).forEach(N=>{x.push({start:w?N.x0:N.y0,end:w?N.x1:N.y1,sill:0,top:N.height})}),Pt.windows.map(rd).filter(N=>N.wallId===M.id).forEach(N=>{x.push({start:w?N.x0:N.y0,end:w?N.x1:N.y1,sill:N.sill,top:N.sill+N.height})}),x.sort((N,P)=>N.start-P.start);let S=w?M.x0:M.y0,I=w?M.x1:M.y1,R=S;function L(N,P,k,X){P-N<.01||X-k<.01||(w?Te(qe,N,P,M.y0,M.y1,i+k,i+X,b):Te(qe,M.x0,M.x1,N,P,i+k,i+X,b))}let D=M.id.startsWith("cbath_")?-s:0;x.forEach(N=>{L(R,N.start,D,y),N.sill>D+.01&&L(N.start,N.end,D,N.sill),N.top<y-.01&&L(N.start,N.end,N.top,y),R=N.end}),L(R,I,D,y)}),Pt.doors.map(jl).forEach(p=>{if(p.orientation==="H"){let y=p.x1-p.x0,b=p.y-p.thickness/2,w=p.y+p.thickness/2;if(Te(qe,p.x0,p.x0+.05,b,w,i,i+p.height,A.woodDark),Te(qe,p.x1-.05,p.x1,b,w,i,i+p.height,A.woodDark),Te(qe,p.x0,p.x1,b,w,i+p.height-.05,i+p.height,A.woodDark),p.doubleDoor){let x=(y-.1)/2-.01,S=xt(p.x0+.05,p.y),I=new Bt,R=new ie(new je(x,p.height-.05,.045),A.woodDark);R.position.set((K.mirrorX?-1:1)*x/2,(p.height-.05)/2,0),R.castShadow=!0,I.add(R);let L=new ie(new je(.14,p.height-.55,.052),A.glass);L.position.set((K.mirrorX?-1:1)*(x-.16),(p.height-.05)/2+.05,0),I.add(L);let D=new ie(new je(.03,.24,.08),A.brass);D.position.set((K.mirrorX?-1:1)*(x-.07),1.02,0),I.add(D),I.position.set(S.x,i,S.z),I.rotation.y=(K.mirrorX?-1:1)*.45,qe.add(I);let N=xt(p.x1-.05,p.y),P=new Bt,k=new ie(new je(x,p.height-.05,.045),A.woodDark);k.position.set((K.mirrorX?1:-1)*x/2,(p.height-.05)/2,0),k.castShadow=!0,P.add(k);let X=new ie(new je(.14,p.height-.55,.052),A.glass);X.position.set((K.mirrorX?1:-1)*(x-.16),(p.height-.05)/2+.05,0),P.add(X);let H=new ie(new je(.03,.24,.08),A.brass);H.position.set((K.mirrorX?1:-1)*(x-.07),1.02,0),P.add(H),P.position.set(N.x,i,N.z),P.rotation.y=(K.mirrorX?1:-1)*-.12,qe.add(P)}else if(!p.openArch){let x=y-.1,S=p.hingeEnd==="start"?p.x0+.05:p.x1-.05,I=p.hingeEnd==="start"?1:-1,R=p.swingDir==="+y"?1:-1,L=xt(S,p.y),D=new ie(new je(x,p.height-.05,.04),A.woodMed);D.geometry.translate((K.mirrorX?-1:1)*I*x/2,(p.height-.05)/2,0),D.position.set(L.x,i,L.z),D.rotation.y=(K.mirrorX?-1:1)*I*R*.48,D.castShadow=!0,qe.add(D)}}else{let y=p.y1-p.y0,b=p.x-p.thickness/2,w=p.x+p.thickness/2;if(Te(qe,b,w,p.y0,p.y0+.05,i,i+p.height,A.woodDark),Te(qe,b,w,p.y1-.05,p.y1,i,i+p.height,A.woodDark),Te(qe,b,w,p.y0,p.y1,i+p.height-.05,i+p.height,A.woodDark),p.pocket){Te(qe,b+.015,w-.015,p.y0+.05,p.y1-.05,i+.03,i+p.height-.05,A.woodMed);return}if(p.openArch)return;let x=y-.05*2,S=p.hingeEnd==="start"?p.y0+.05:p.y1-.05,I=p.hingeEnd==="start"?1:-1,R=p.swingDir==="-x"?-1:1,L=xt(p.x,S),D=new ie(new je(.04,p.height-.05,x),A.woodMed);D.geometry.translate(0,(p.height-.05)/2,-I*x/2),D.position.set(L.x,i,L.z),D.rotation.y=(K.mirrorX?-1:1)*I*R*-.5,D.castShadow=!0,qe.add(D)}}),Pt.windows.map(rd).forEach(p=>{if(p.orientation==="H"){let y=p.y-.04,b=p.y+.04;Te(qe,p.x0,p.x1,p.y-.12,p.y+.12,i+p.sill-.03,i+p.sill,A.plinth),Te(qe,p.x0,p.x0+.045,y,b,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,p.x1-.045,p.x1,y,b,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,p.x0,p.x1,y,b,i+p.sill+p.height-.045,i+p.sill+p.height,A.frame);let w=(p.x0+p.x1)/2;Te(qe,w-.02,w+.02,y,b,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,p.x0+.045,p.x1-.045,p.y-.01,p.y+.01,i+p.sill+.02,i+p.sill+p.height-.045,A.glass,!1,!1)}else{let y=p.x-.04,b=p.x+.04;Te(qe,p.x-.12,p.x+.12,p.y0,p.y1,i+p.sill-.03,i+p.sill,A.plinth),Te(qe,y,b,p.y0,p.y0+.045,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,y,b,p.y1-.045,p.y1,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,y,b,p.y0,p.y1,i+p.sill+p.height-.045,i+p.sill+p.height,A.frame);let w=(p.y0+p.y1)/2;Te(qe,y,b,w-.02,w+.02,i+p.sill,i+p.sill+p.height,A.frame),Te(qe,p.x-.01,p.x+.01,p.y0+.045,p.y1-.045,i+p.sill+.02,i+p.sill+p.height-.045,A.glass,!1,!1)}});let u=new Bi({transparent:!0,opacity:0,depthWrite:!1,side:hn});[...Pt.doors.map(jl),...Pt.windows.map(rd)].forEach(p=>{let M=p.orientation==="H",y=M?xt(p.x0,p.y):xt(p.x,p.y0),b=M?xt(p.x1,p.y):xt(p.x,p.y1),w=new ie(new je(M?Math.abs(b.x-y.x)+.16:.34,.04,M?.34:Math.abs(b.z-y.z)+.16),u);w.position.set((y.x+b.x)/2,i+.1,(y.z+b.z)/2),w.userData.openingId=p.id,qe.add(w),cd.push(w)});let f=i+.02,m=oc();EM(qe,m.hx,m.hy,f,e-.02,m);let v=new Bi({transparent:!0,opacity:0,depthWrite:!1,side:hn}),g=sn("commonBath"),_=ep();[{id:"stair",x0:m.hx-m.radiusM,x1:m.hx+m.radiusM,y0:m.hy-m.radiusM,y1:m.hy+m.radiusM},{id:"commonBath",x0:_.x0-.1+g.x,x1:_.x1+g.x,y0:_.y0-.12+g.y,y1:_.y1+.1+g.y}].forEach(p=>{let M=xt(p.x0,p.y0),y=xt(p.x1,p.y1),b=new ie(new je(Math.abs(y.x-M.x),.025,Math.abs(y.z-M.z)),v);b.position.set((M.x+y.x)/2,i+(p.id==="commonBath"?.12:.08),(M.z+y.z)/2),b.userData.architectureId=p.id,qe.add(b),ld.push(b)}),AM()}function cp(){if(Qt.clear(),K.roofMode==="off")return;let i=Be==="plan3"&&K.buildingView!=="ground",e=Fe.plinthHeightM+Fe.wallHeightM*(i?2:1),t=.16,n=.03,s=.88,r=K.roofMode==="full"?A.extWall:K.roofMode==="cutaway"?A.roofCutaway:A.roofWire,a=K.roofMode==="full"?ii.porch:K.roofMode==="cutaway"?A.roofCutaway:A.roofWire,o=K.roofMode==="full"?A.extWall:K.roofMode==="cutaway"?A.roofCutaway:A.roofWire,c=Pt.houseLengthM||Fe.lengthM,d=sn("stair"),l=oc(),u=Be!=="plan3"||K.buildingView==="ground"?Be==="plan3"?mr(d.x,d.y):{x0:l.hx-l.openingHalfM,x1:l.hx+l.openingHalfM,y0:l.hy-l.openingHalfM,y1:l.hy+l.openingHalfM}:null;(u?[[-3.65,3.65,0,u.y0],[-3.65,3.65,u.y1,c],[-3.65,u.x0,u.y0,u.y1],[u.x1,3.65,u.y0,u.y1]]:[[-3.65,3.65,0,c]]).forEach(([M,y,b,w])=>{if(!(y-M<.01||w-b<.01)&&(Te(Qt,M,y,b,w,e,e+t,r,K.roofMode==="full",!0),K.roofMode==="full")){let x=Math.max(M,-3.49),S=Math.min(y,3.49),I=Math.max(b,.16),R=Math.min(w,c-.16);if(S>x&&R>I){let L=a.clone();L.map&&(L.map=L.map.clone(),L.map.needsUpdate=!0,L.map.repeat.set((S-x)/1.8,(R-I)/1.8)),Te(Qt,x,S,I,R,e+t,e+t+n,L,!1,!0)}}});let m=e+t+s,v=e+t,g=.16;[[-3.65,3.65,0,g],[-3.65,3.65,c-g,c],[-3.65,-3.65+g,g,c-g],[3.65-g,3.65,g,c-g]].forEach(([M,y,b,w])=>{Te(Qt,M,y,b,w,v,m,o,K.roofMode==="full",!0),K.roofMode==="full"&&Te(Qt,M-.02,y+.02,b-.02,w+.02,m,m+.05,A.plinth,!0,!0)});let _=v+.92;if(u&&(Be==="plan1"||Be==="plan2"||Be==="plan3")){let M=l.hy-.48,y=l.hy+.48;[[u.x0,u.x1,u.y1-.02,u.y1+.04],[u.x0-.04,u.x0+.02,u.y0,M],[u.x0-.04,u.x0+.02,y,u.y1],[u.x1-.02,u.x1+.04,u.y0,u.y1],[u.x0,u.x1,u.y0-.04,u.y0+.02]].forEach(([b,w,x,S])=>{Te(Qt,b,w,x,S,v+.06,_-.06,A.glass,!1,!1),Te(Qt,b,w,x-.01,S+.01,_-.05,_,A.frame)}),[[u.x0,u.y0],[u.x1,u.y0],[u.x0,u.y1],[u.x1,u.y1],[u.x0,M],[u.x0,y]].forEach(([b,w])=>{Te(Qt,b-.04,b+.04,w-.04,w+.04,v,_+.02,A.frame)})}else if(u){let M=2.35+d.x;Te(Qt,u.x0,u.x1,u.y1-.02,u.y1+.04,v+.06,_-.06,A.glass,!1,!1),Te(Qt,u.x0,u.x1,u.y1-.03,u.y1+.05,_-.05,_,A.frame),Te(Qt,u.x0,M,u.y0-.04,u.y0+.02,v+.06,_-.06,A.glass,!1,!1),Te(Qt,u.x0,M,u.y0-.05,u.y0+.03,_-.05,_,A.frame),Te(Qt,u.x0-.04,u.x0+.02,u.y0,u.y1,v+.06,_-.06,A.glass,!1,!1),Te(Qt,u.x0-.05,u.x0+.03,u.y0,u.y1,_-.05,_,A.frame),[[u.x0,u.y0],[M,u.y0],[u.x0,u.y1],[u.x1,u.y1]].forEach(([y,b])=>{Te(Qt,y-.04,y+.04,b-.04,b+.04,v,_+.02,A.frame)})}let p=Fe.plinthHeightM+2.76;Te(Qt,St.x0-.15,St.x1+.15,St.y0-.2,St.y1+.05,p,p+.18,r,K.roofMode==="full",!0)}var cc=[],Ia=new Map,Ki=new ca(new Vt,16096779);Ki.visible=!1;yn.add(Ki);function IM(i){let e=new Bt,t=(K.mirrorX?-1:1)*(i.flipX?-1:1);function n(l,h,u,f,m,v,g){let _=l*t,p=h*t,M=Math.min(_,p),y=Math.max(_,p),b=Math.max(.01,y-M),w=Math.max(.01,f-u),x=Math.max(.01,v-m),S=new ie(new je(b,w,x),g);return S.position.set((M+y)/2,(u+f)/2,(m+v)/2),S.castShadow=!0,S.receiveShadow=!0,e.add(S),S}function s(l,h,u,f=!1){let m=new Bt;if(f){let v=new ie(new We(.025,.03,.34,8),A.chrome);v.position.y=.23,m.add(v);for(let p=0;p<5;p++){let M=p*Math.PI*2/5,y=new ie(new je(.03,.025,.25),A.frame);y.position.set(Math.sin(M)*.12,.06,Math.cos(M)*.12),y.rotation.y=M,m.add(y);let b=new ie(new Cn(.024,6,6),A.tire);b.position.set(Math.sin(M)*.23,.024,Math.cos(M)*.23),m.add(b)}let g=new ie(new je(.45,.06,.44),A.frame);g.position.y=.44,g.castShadow=!0,m.add(g);let _=new ie(new je(.42,.48,.05),A.frame);_.position.set(0,.7,-.2),_.rotation.x=-.1,_.castShadow=!0,m.add(_),[-.22,.22].forEach(p=>{let M=new ie(new je(.035,.03,.26),A.frame);M.position.set(p,.6,-.04),m.add(M);let y=new ie(new je(.03,.16,.03),A.chrome);y.position.set(p,.52,-.08),m.add(y)})}else{let v=new ie(new je(.42,.055,.42),A.sofaFabric);v.position.y=.45,v.castShadow=!0,m.add(v);let g=new ie(new je(.44,.03,.44),A.woodDark);g.position.y=.42,m.add(g);let _=new ie(new je(.41,.42,.045),A.sofaFabric);_.position.set(0,.68,-.2),_.rotation.x=-.09,_.castShadow=!0,m.add(_),[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([p,M])=>{let y=new ie(new We(.02,.013,.43,8),A.woodDark);y.position.set(p,.215,M),y.castShadow=!0,m.add(y)})}m.position.set(l*t,0,h),m.rotation.y=u*t,e.add(m)}function r(l,h,u,f=1){let m=new ie(new We(.06*f,.08*f,.04*f,12),A.brass);m.position.set(l*t,h+.02*f,u),e.add(m);let v=new ie(new We(.012*f,.015*f,.22*f,8),A.brass);v.position.set(l*t,h+.14*f,u),e.add(v);let g=new ie(new We(.08*f,.13*f,.16*f,14),A.lampShade);g.position.set(l*t,h+.28*f,u),g.castShadow=!0,e.add(g)}function a(l,h,u,f=0){let m=new Bt,v=new ie(new je(.32,.015,.22),A.steel);v.position.y=.008,m.add(v);let g=new ie(new je(.32,.21,.012),A.frame);g.position.set(0,.11,-.105),g.rotation.x=-.22,m.add(g);let _=new ie(new je(.29,.18,.004),A.mirror);_.position.set(0,.11,-.098),_.rotation.x=-.22,m.add(_),m.position.set(l*t,h,u),m.rotation.y=f*t,e.add(m)}switch(i.type){case"kitchen_hob":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let u=Math.max(-l+.25,Math.min(l-.25,i.hobOffsetX||0)),f=-Math.max(-h+.23,Math.min(h-.23,i.hobOffsetY||0));n(u-.23,u+.23,.9,.93,f-.22,f+.22,A.frame),[-.11,.11].forEach(m=>[-.1,.1].forEach(v=>{let g=new ie(new We(.065,.065,.018,16),A.steel);g.position.set((u+m)*t,.945,f+v),e.add(g)})),i.hoodSide==="west"?n(-l-.01,-l+.025,.93,1.55,f-.28,f+.28,A.granite):n(u-.28,u+.28,.93,1.55,h-.025,h+.01,A.granite),n(u-.28,u+.28,1.86,2.04,f-.29,f+.29,A.steel),n(u-.12,u+.12,2.04,2.62,f-.13,f+.13,A.steel),i.hoodSide==="west"?n(l-.025,l+.01,.18,.48,-h+.12,h-.12,A.woodLight):n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight);break}case"kitchen_sink":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let u=Math.max(-l+.23,Math.min(l-.23,i.sinkOffsetX||0)),f=-Math.max(-h+.2,Math.min(h-.2,i.sinkOffsetY||0));n(u-.22,u+.22,.9,.93,f-.19,f+.19,A.steel),n(u-.17,u+.17,.91,.925,f-.14,f+.14,A.frame);let m=new ie(new We(.018,.018,.22,10),A.chrome);m.position.set((u+.16)*t,1.02,f+.11),e.add(m),n(u+.1,u+.23,1.11,1.14,f+.06,f+.1,A.chrome),i.w>i.d?n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight):i.wallSide==="east"?n(-l-.01,-l+.025,.18,.48,-h+.12,h-.12,A.woodLight):n(l-.025,l+.01,.18,.48,-h+.12,h-.12,A.woodLight);break}case"kitchen_prep":{let l=i.w/2,h=i.d/2;n(-l,l,0,.84,-h,h,A.cabinet),n(-l-.015,l+.015,.84,.9,-h-.015,h+.015,A.granite);let u=Math.min(.9,Math.max(.25,i.w-.1)),f=Math.min(.44,Math.max(.2,i.d-.1)),m=Math.max(-l+u/2+.04,Math.min(l-u/2-.04,i.boardOffsetX||0)),v=-Math.max(-h+f/2+.04,Math.min(h-f/2-.04,i.boardOffsetY||0));n(m-u/2,m+u/2,.905,.93,v-f/2,v+f/2,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([g,_,p])=>{let M=new ie(new Cn(.045,10,8),p);M.scale.set(1.2,.38,.8),M.position.set((m+g)*t,.965,v-_),e.add(M)}),i.wallSide==="north"?n(-l+.12,l-.12,.18,.48,h-.025,h+.01,A.woodLight):n(-l+.12,l-.12,.18,.48,-h-.01,-h+.025,A.woodLight);break}case"kitchen_u_ne":{let l=i.w/2,h=i.d/2;[[-l,-l+.6,-h+.15,h-.6],[l-.6,l,-h+.95,h-.6],[-l+.9,l,h-.6,h]].forEach(([y,b,w,x])=>{n(y,b,0,.84,w,x,A.cabinet),n(y-.015,b+.015,.84,.9,w-.015,x+.015,A.granite)}),[-1,0,1].forEach(y=>n(-l+.57,-l+.6,.18,.48,y*.52-.2,y*.52+.2,A.woodLight)),[-1,0,1].forEach(y=>n(l-.6,l-.57,.18,.48,y*.48-.16,y*.48+.16,A.woodLight)),[-.45,.15,.75,1.35].forEach(y=>n(y-.22,y+.22,.18,.48,h-.6,h-.57,A.woodLight));let f=-l+.3,m=-.175;n(f-.23,f+.23,.9,.93,m-.22,m+.22,A.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(b=>{let w=new ie(new We(.065,.065,.018,16),A.steel);w.position.set((f+y)*t,.945,m+b),e.add(w)})),n(-l+.02,-l+.045,.93,1.55,m-.28,m+.28,A.granite),n(-l+.02,-l+.58,1.86,2.04,m-.25,m+.25,A.steel),n(-l+.18,-l+.43,2.04,2.62,m-.11,m+.11,A.steel);let v=l-.3,g=.075;n(v-.23,v+.23,.9,.93,g-.19,g+.19,A.steel),n(v-.18,v+.18,.91,.925,g-.14,g+.14,A.frame);let _=new ie(new We(.018,.018,.22,10),A.chrome);_.position.set((v+.16)*t,1.02,g-.08),e.add(_),n(v+.1,v+.23,1.11,1.14,g-.1,g-.06,A.chrome);let p=-.075,M=h-.3;n(p-.47,p+.43,.905,.93,M-.22,M+.22,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([y,b,w])=>{let x=new ie(new Cn(.045,10,8),w);x.scale.set(1.2,.38,.8),x.position.set((p+y)*t,.965,M+b),e.add(x)});break}case"kitchen_u":{let l=i.w/2,h=i.d/2;[[-l,-l+.6,-h+.85,h-.6],[-l,l-.85,h-.6,h],[-l+1.05,l-.85,-h,-h+.6]].forEach(([y,b,w,x])=>{n(y,b,0,.84,w,x,A.cabinet),n(y-.015,b+.015,.84,.9,w-.015,x+.015,A.granite)}),[-.45,.05,.55].forEach(y=>n(-l+.57,-l+.6,.18,.48,y-.2,y+.2,A.woodLight)),[-1.15,-.55,.05,.55].forEach(y=>n(y-.22,y+.22,.18,.48,h-.6,h-.57,A.woodLight)),[-.4,.15,.65].forEach(y=>n(y-.2,y+.2,.18,.48,-h+.57,-h+.6,A.woodLight));let f=-.35,m=h-.3;n(f-.23,f+.23,.9,.93,m-.22,m+.22,A.frame),[-.11,.11].forEach(y=>[-.1,.1].forEach(b=>{let w=new ie(new We(.065,.065,.018,16),A.steel);w.position.set((f+y)*t,.945,m+b),e.add(w)})),n(f-.28,f+.28,.93,1.55,h-.045,h-.02,A.granite),n(f-.25,f+.25,1.86,2.04,h-.58,h-.02,A.steel),n(f-.11,f+.11,2.04,2.62,h-.43,h-.18,A.steel);let v=-l+.3,g=-.1;n(v-.2,v+.2,.9,.93,g-.23,g+.23,A.steel),n(v-.15,v+.15,.91,.925,g-.18,g+.18,A.frame);let _=new ie(new We(.018,.018,.22,10),A.chrome);_.position.set((v-.16)*t,1.02,g),e.add(_),n(v-.22,v-.08,1.11,1.14,g-.02,g+.02,A.chrome);let p=.1,M=-h+.3;n(p-.45,p+.45,.905,.93,M-.2,M+.2,A.woodLight),[[-.25,-.05,A.kidsBlanket1],[-.05,.05,A.pillowAccent],[.18,.08,A.sofaCushion]].forEach(([y,b,w])=>{let x=new ie(new Cn(.045,10,8),w);x.scale.set(1.2,.38,.8),x.position.set((p+y)*t,.965,M+b),e.add(x)});break}case"kitchen_l":{n(.34,.94,0,.85,-1.31,1.32,A.cabinet),n(.3,.95,.85,.9,-1.32,1.34,A.granite),n(-.95,.34,0,.85,-1.31,-.71,A.cabinet),n(-.97,.32,.85,.9,-1.32,-.69,A.granite),[-.9,-.35,.2,.8].forEach(f=>{n(.325,.34,.65,.78,f,f+.02,A.chrome)}),[-.75,-.25,.15].forEach(f=>{n(f,f+.02,.65,.78,-.71,-.695,A.chrome)}),n(-.62,.12,.9,.935,-1.24,-.77,A.tvScreen),[[-.44,-1.11],[-.06,-1.11],[-.44,-.9],[-.06,-.9]].forEach(([f,m])=>{let v=new ie(new We(.075,.08,.025,16),A.frame);v.position.set(f*t,.945,m),e.add(v)}),n(-.65,.15,1.68,1.78,-1.3,-.82,A.steel),n(-.38,-.12,1.78,2.55,-1.3,-1.04,A.steel),n(.42,.82,.88,.91,-.28,.52,A.chrome),n(.46,.78,.89,.915,-.24,.48,A.frame);let l=new ie(new We(.016,.018,.24,10),A.chrome);l.position.set(.84*t,1.02,.12),e.add(l);let h=new ie(new tr(.07,.014,8,14,Math.PI),A.chrome);h.position.set(.77*t,1.14,.12),e.add(h);let u=new ie(new We(.07,.09,.2,12),A.steel);u.position.set(.62*t,1,-.85),u.castShadow=!0,e.add(u),n(.58,.94,1.55,2.25,.85,1.42,A.cabinet),n(.57,.585,1.62,1.85,.9,.92,A.chrome);break}case"kitchen_bar":{let l=i.w/2,h=i.d/2;n(-l,l,0,.88,-h+.08,h-.04,A.woodDark),n(-l-.04,l+.04,.88,.93,-h,h,A.granite),[-.36,.36].forEach(f=>{let m=new ie(new We(.025,.03,.64,10),A.chrome);m.position.set(f*t,.32,h+.22),e.add(m);let v=new ie(new We(.16,.16,.02,14),A.chrome);v.position.set(f*t,.01,h+.22),e.add(v);let g=new ie(new We(.18,.17,.06,16),A.sofaCushion);g.position.set(f*t,.66,h+.22),g.castShadow=!0,e.add(g)});let u=new ie(new We(.14,.11,.04,14),A.woodMed);u.position.set(0,.95,0),e.add(u);break}case"fridge":{n(-.36,.36,.02,1.9,-.37,.37,A.steel),n(-.365,-.355,.06,1.88,-.015,.015,A.frame),n(-.365,-.355,.72,.74,-.36,.36,A.frame),n(-.38,-.355,1.15,1.48,-.22,-.1,A.tvScreen),n(-.39,-.365,.95,1.65,-.07,-.04,A.chrome),n(-.39,-.365,.95,1.65,.04,.07,A.chrome);break}case"dining_set_8":{n(-.48,.48,.72,.78,-1.02,1.02,A.woodDark),n(-.44,.44,.68,.72,-.96,.96,A.woodMed),[[-.38,-.92],[.38,-.92],[-.38,.92],[.38,.92]].forEach(([f,m])=>{let v=new ie(new We(.04,.025,.69,10),A.woodDark);v.position.set(f*t,.345,m),v.castShadow=!0,e.add(v)}),n(-.13,.13,.78,.788,-.88,.88,A.pillowAccent);let l=new ie(new We(.15,.08,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let h=new ie(new Cn(.042,10,10),A.kidsBlanket1);h.position.set(-.04,.87,.02),e.add(h);let u=new ie(new Cn(.042,10,10),A.sofaCushion);u.position.set(.04,.87,-.02),e.add(u),[-.64,0,.64].forEach(f=>{[-.28,.28].forEach(m=>{let v=new ie(new We(.1,.08,.015,16),A.ceramic);v.position.set(m*t,.788,f),e.add(v)}),s(-.76,f,Math.PI/2),s(.76,f,-Math.PI/2)}),s(0,-1.3,0),s(0,1.3,Math.PI);break}case"dining_set_6":{n(-.4,.4,.72,.78,-.7,.7,A.woodDark),n(-.36,.36,.68,.72,-.66,.66,A.woodMed),[[-.3,-.48],[.3,-.48],[-.3,.48],[.3,.48]].forEach(([l,h])=>{let u=new ie(new We(.035,.025,.68,10),A.woodDark);u.position.set(l*t,.34,h),u.castShadow=!0,e.add(u)}),[-.36,.36].forEach(l=>{let h=new ie(new We(.095,.08,.015,16),A.ceramic);h.position.set(0,.79,l),e.add(h),s(-.58,l,Math.PI/2),s(.58,l,-Math.PI/2)});break}case"laundry_set":{n(-.68,-.06,.02,.86,-.32,.32,A.ceramic),n(-.66,-.08,.72,.84,-.33,-.31,A.steel);let l=new ie(new tr(.17,.025,10,20),A.chrome);l.position.set(-.37*t,.43,-.325),e.add(l);let h=new ie(new We(.15,.15,.02,18),A.glass);h.rotation.x=Math.PI/2,h.position.set(-.37*t,.43,-.32),e.add(h),[[.06,-.28],[.68,-.28],[.06,.28],[.68,.28]].forEach(([u,f])=>{n(u-.02,u+.02,0,1.75,f-.02,f+.02,A.frame)}),[.12,.65,1.18,1.7].forEach(u=>{n(.04,.7,u,u+.03,-.3,.3,A.woodMed)}),n(.12,.62,.15,.45,-.22,.22,A.sofaFabric),n(.14,.38,.68,.94,-.2,.2,A.pillowAccent),n(.42,.64,.68,.9,-.2,.2,A.bookBlue),n(.14,.58,1.21,1.48,-.2,.2,A.cabinet);break}case"dining_set_10":{n(-.52,.52,.72,.78,-1.26,1.26,A.woodDark),n(-.48,.48,.68,.72,-1.2,1.2,A.woodMed),[[-.42,-1.16],[.42,-1.16],[-.42,1.16],[.42,1.16]].forEach(([f,m])=>{let v=new ie(new We(.04,.025,.69,10),A.woodDark);v.position.set(f*t,.345,m),v.castShadow=!0,e.add(v)}),n(-.14,.14,.78,.788,-1.1,1.1,A.pillowAccent);let l=new ie(new We(.16,.09,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let h=new ie(new Cn(.045,10,10),A.kidsBlanket1);h.position.set(-.04,.87,.02),e.add(h);let u=new ie(new Cn(.045,10,10),A.sofaCushion);u.position.set(.04,.87,-.02),e.add(u),[-.95,-.32,.32,.95].forEach(f=>{[-.32,.32].forEach(m=>{let v=new ie(new We(.11,.09,.015,16),A.ceramic);v.position.set(m*t,.788,f),e.add(v)}),s(-.82,f,Math.PI/2),s(.82,f,-Math.PI/2)}),s(0,-1.55,0),s(0,1.55,Math.PI);break}case"rug":{n(-i.w/2,i.w/2,0,.015,-i.d/2,i.d/2,A.rug);break}case"sofa3":{let l=i.w/2,h=i.d/2;n(-l,l,.08,.28,-h,h,A.woodDark),[-l+.18,0,l-.18].forEach((u,f)=>{let m=(i.w-.36)/3-.02;n(u-m/2+.17*(f===0?1:0)-.17*(f===2?1:0),u+m/2,.28,.43,-h+.18,h-.02,A.sofaFabric)}),n(-l,l,.43,.82,-h,-h+.2,A.sofaFabric),n(-l,-l+.17,.28,.62,-h,h,A.sofaFabric),n(l-.17,l,.28,.62,-h,h,A.sofaFabric),n(-l+.23,-l+.5,.43,.69,-h+.21,-h+.44,A.sofaCushion),n(l-.5,l-.23,.43,.69,-h+.21,-h+.44,A.pillowAccent);break}case"sectional_sofa":{let l=i.w/2,h=i.d/2,u=.17,f=.86;n(-l,l,.08,.16,-h,-h+f,A.woodDark),n(l-f,l,.08,.16,-h+f,h,A.woodDark),n(-l,l,.16,.3,-h,-h+f,A.sofaFabric),n(l-f,l,.16,.3,-h+f,h,A.sofaFabric),[[-.95,-.32],[-.3,.3],[.32,.94]].forEach(([m,v])=>{n(m,v,.3,.44,-h+.2,-h+f-.01,A.sofaFabric),n(m+.02,v-.02,.44,.78,-h+.16,-h+.32,A.sofaFabric)}),[[-.78,-.02],[0,.76],[.78,1.48]].forEach(([m,v])=>{n(l-f+.01,l-.2,.3,.44,m,v,A.sofaFabric),n(l-.32,l-.16,.44,.78,m+.02,v-.02,A.sofaFabric)}),n(-l,l,.3,.85,-h,-h+.16,A.sofaFabric),n(l-.16,l,.3,.85,-h,h,A.sofaFabric),n(-l,-l+u,.3,.64,-h,-h+f,A.sofaFabric),n(l-f,l,.3,.64,h-u,h,A.sofaFabric),n(-l+u+.05,-l+u+.34,.44,.72,-h+.24,-h+.46,A.sofaCushion),n(l-.48,l-.24,.44,.72,-h+.24,-h+.52,A.pillowAccent),n(l-.48,l-.24,.44,.72,h-u-.38,h-u-.08,A.sofaCushion),[[-l+.06,-h+.06],[l-.06,-h+.06],[-l+.06,-h+f-.06],[l-.06,h-.06],[l-f+.06,h-.06]].forEach(([m,v])=>{let g=new ie(new We(.025,.015,.08,8),A.woodDark);g.position.set(m*t,.04,v),e.add(g)});break}case"coffee_table":{let l=i.w/2,h=i.d/2;n(-l,l,.34,.39,-h,h,A.woodDark),n(-l+.05,l-.05,.14,.17,-h+.06,h-.06,A.woodMed),[[-l+.06,-h+.06],[l-.06,-h+.06],[-l+.06,h-.06],[l-.06,h-.06]].forEach(([f,m])=>{let v=new ie(new We(.022,.018,.34,8),A.frame);v.position.set(f*t,.17,m),v.castShadow=!0,e.add(v)}),n(-.14,.08,.39,.42,-.18,.04,A.bookBlue),n(-.12,.06,.42,.445,-.16,.02,A.bookGreen);let u=new ie(new We(.038,.03,.07,10),A.ceramic);u.position.set(.14*t,.425,.16),e.add(u);break}case"lounge_chair":{n(-.28,.28,.28,.36,-.3,.3,A.woodMed),n(-.28,-.23,.28,.56,-.3,.3,A.woodDark),n(.23,.28,.28,.56,-.3,.3,A.woodDark),n(-.26,.26,.36,.8,-.3,-.2,A.woodDark),n(-.22,.22,.36,.45,-.19,.28,A.bedLinen),n(-.22,.22,.45,.78,-.2,-.1,A.bedLinen),[[-.24,-.26],[.24,-.26],[-.24,.26],[.24,.26]].forEach(([l,h])=>{let u=new ie(new We(.02,.015,.28,8),A.woodDark);u.position.set(l*t,.14,h),e.add(u)});break}case"queen_bed":{let l=i.w/2,h=i.d/2,u=Math.min(1.905,i.w-.14),f=Math.min(1.524,i.d-.09),m=-l+.12,v=m+u,g=f/2;n(-l,l,.1,.4,-h,h,A.woodDark),n(-l,-l+.12,.1,1.08,-h-.02,h+.02,A.woodDark),n(-l+.12,-l+.16,.42,1.02,-g,g,A.sofaFabric),n(m,v,.4,.59,-g,g,A.bedLinen),n(m+u*.42,v,.59,.65,-g,g,A.bedBlanket);let _=.45,p=Math.min(.62,g*.78);[-1,1].forEach(M=>{let y=M*(g/2);n(m+.06,m+.06+_,.6,.72,y-p/2,y+p/2,A.bedLinen)});break}case"l_desk":{n(-.64,.63,.72,.76,-.62,-.12,A.woodLight),n(-.64,-.14,.72,.76,-.12,.63,A.woodLight),n(-.62,.58,0,.72,-.6,-.16,A.woodMed),a(-.1,.76,-.38,Math.PI),r(-.48,.76,-.45,.85),s(.24,.24,-.75,!0);break}case"desk":{n(-.3,.3,.72,.76,-.42,.42,A.woodLight),n(-.26,.28,0,.72,-.4,.4,A.woodMed),a(.05,.76,0,Math.PI/2),n(-.18,.12,.76,.82,.22,.38,A.bookBlue),s(-.58,0,-Math.PI/2,!0);break}case"desktop_desk":{let l=i.w/2,h=i.d/2;n(-l,l,.7,.74,-h,h,A.woodLight),n(-l+.04,-l+.08,0,.7,-h+.04,h-.04,A.woodMed),n(l-.08,l-.04,0,.7,-h+.04,h-.04,A.woodMed),n(-.035,.035,.74,.82,-.16,-.08,A.frame),n(-.18,.18,.82,1.12,-.22,-.18,A.frame),n(-.15,.15,.85,1.09,-.175,-.17,A.bookBlue),n(-.2,.2,.75,.78,.01,.17,A.frame),n(.28,.4,.02,.46,-.16,.16,A.frame),n(.31,.37,.47,.5,-.08,.04,A.brass),s(0,.5,Math.PI,!0);break}case"bookcase":{let l=i.w/2,h=i.d/2,u=[.04,.42,.8,1.18,1.56,1.94],f=2.08;n(-l,-l+.035,0,f,-h,h,A.woodDark),n(l-.035,l,0,f,-h,h,A.woodDark),n(-l+.035,l-.035,0,.04,-h,h,A.woodMed),n(-l+.035,l-.035,f-.04,f,-h,h,A.woodMed),n(-l+.035,l-.035,.04,f-.04,h-.025,h,A.woodLight),u.forEach(p=>n(-l+.035,l-.035,p,p+.032,-h,h,A.woodLight));let m=[A.bookBlue,A.sofaCushion,A.pillowAccent,A.bedBlanket,A.woodDark,A.sofaFabric],v=Math.max(.4,i.w-.12),g=Math.max(3,Math.floor(v/.145)),_=v/g;u.slice(0,5).forEach((p,M)=>{for(let y=0;y<g;y++){let b=-v/2+y*_+.015,w=Math.min(.11,_-.025),x=.24+(y+M)%3*.032,S=m[(y+M)%m.length];n(b,b+w,p+.034,p+.034+x,-h+.02,h-.03,S)}});break}case"wardrobe":{let l=i.w/2,h=i.d/2;n(-l,l,0,2.15,-h,h,A.woodMed),n(-l+.02,-.01,.05,1.72,h-.01,h+.015,A.woodLight),n(.01,l-.02,.05,1.72,h-.01,h+.015,A.woodLight),n(-l+.02,l-.02,1.75,2.12,h-.01,h+.015,A.woodDark),n(-.07,-.04,.85,1.15,h+.015,h+.04,A.brass),n(.04,.07,.85,1.15,h+.015,h+.04,A.brass);break}case"indian_wc":{n(-.31,.31,.025,.075,-.41,.41,A.ceramic);let l=new ie(new We(.22,.2,.055,24),A.ceramic);l.scale.set(1,1,1.65),l.position.set(0,.085,0),l.castShadow=!0,e.add(l);let h=new Ce({color:4609115,roughness:.42,metalness:.05}),u=new ie(new We(.145,.13,.012,22),h);u.scale.set(1,1,1.55),u.position.set(0,.115,0),e.add(u),n(-.31,-.18,.045,.065,-.3,.3,A.ceramic),n(.18,.31,.045,.065,-.3,.3,A.ceramic);break}case"wc":{n(-.38,-.14,.34,.78,-.22,.22,A.ceramic);let l=new ie(new We(.025,.025,.02,10),A.chrome);l.position.set(-.26*t,.79,0),e.add(l);let h=new ie(new We(.14,.12,.34,16),A.ceramic);h.position.set(.08*t,.17,0),h.castShadow=!0,e.add(h);let u=new ie(new We(.2,.15,.16,18),A.ceramic);u.scale.set(1.25,1,.92),u.position.set(.12*t,.34,0),u.castShadow=!0,e.add(u);let f=new ie(new We(.19,.19,.025,18),A.ceramic);f.scale.set(1.22,1,.9),f.position.set(.12*t,.43,0),e.add(f);break}case"sink":{n(-.26,.28,.42,.76,-.32,.32,A.woodMed),n(-.28,.29,.76,.8,-.34,.34,A.ceramic);let l=new ie(new We(.19,.15,.11,18),A.ceramic);l.position.set(-.04*t,.85,0),l.castShadow=!0,e.add(l);let h=new ie(new We(.015,.015,.14,10),A.chrome);h.position.set(.18*t,.87,0),e.add(h),n(.25,.29,1.05,1.85,-.28,.28,A.mirror),n(-.28,-.26,.6,.62,.34,.56,A.chrome),n(-.3,-.24,.32,.62,.38,.52,A.pillowAccent);break}case"tap":{n(-.045,.045,.4,.48,-.035,.035,A.chrome);let l=new ie(new We(.018,.018,.16,10),A.chrome);l.position.set(0,.55,0),e.add(l),n(-.018,.018,.61,.64,-.015,.16,A.chrome),n(-.055,.055,.46,.49,-.035,.035,A.chrome);break}case"bunk_bed":{let l=i.colorKey==="kidsBlanket2"?A.kidsBlanket2:A.kidsBlanket1;[[-.46,-.95],[.46,-.95],[-.46,.95],[.46,.95]].forEach(([h,u])=>{let f=new ie(new We(.038,.038,1.84,10),A.woodMed);f.position.set(h*t,.92,u),f.castShadow=!0,e.add(f)}),n(-.46,.46,.22,.28,-.95,.95,A.woodDark),n(-.44,.44,.28,.43,-.93,.93,A.bedLinen),n(-.43,.43,.43,.47,-.44,.92,l),n(-.3,.3,.43,.53,-.88,-.58,A.bedLinen),n(-.46,.46,1.22,1.28,-.95,.95,A.woodDark),n(-.44,.44,1.28,1.43,-.93,.93,A.bedLinen),n(-.43,.43,1.43,1.47,-.44,.92,l),n(-.3,.3,1.43,1.53,-.88,-.58,A.bedLinen),n(-.47,-.43,1.56,1.61,-.95,.95,A.woodMed),n(.43,.47,1.56,1.61,-.95,.2,A.woodMed),n(.5,.54,0,1.48,.3,.34,A.woodDark),n(.5,.54,0,1.48,.68,.72,A.woodDark);for(let h=1;h<=4;h++)n(.5,.54,h*.3,h*.3+.03,.32,.7,A.woodDark);break}case"plant":{let l=new ie(new We(.19,.13,.36,16),A.pillowAccent);l.position.y=.18,l.castShadow=!0,e.add(l);let h=new ie(new We(.17,.17,.03,14),A.woodDark);h.position.y=.35,e.add(h);let u=new Ce({color:3897922,roughness:.8});for(let f=0;f<6;f++){let m=f*Math.PI*2/6,v=new ie(new Cn(.14,10,8),u);v.scale.set(.7,1.6,.45),v.position.set(Math.cos(m)*.12,.55+f%2*.1,Math.sin(m)*.12),v.rotation.z=-Math.cos(m)*.45,v.rotation.x=Math.sin(m)*.45,v.castShadow=!0,e.add(v)}break}}let o=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?sn("commonBath"):{x:0,y:0},c=xt(i.hx+o.x,i.hy+o.y),d=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Fe.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Fe.plinthHeightM-.02:Fe.plinthHeightM+.02;return e.position.set(c.x,d,c.z),e.rotation.y=ys.degToRad((K.mirrorX?1:-1)*(i.rotDeg||0)),e.userData.furnitureId=i.id,e.traverse(l=>{l.isMesh&&(l.userData.furnitureId=i.id,cc.push(l))}),e}function yr(){if(nc.clear(),cc.length=0,Ia.clear(),Ki.visible=!1,!!K.showFurniture&&(Qe.furniture.forEach(i=>{let e=IM(i);nc.add(e),Ia.set(i.id,e)}),K.editMode&&K.selectedFurnitureId)){let i=Ia.get(K.selectedFurnitureId);i&&(Ki.setFromObject(i),Ki.visible=!0)}}function fd(){if(Ss.innerHTML="",gr.length=0,!K.showLabels||K.showStructure)return;let i=$l(Be);if(Be==="plan3"&&K.buildingView==="upper"||i.roomStats.forEach(s=>{let r=s.id==="common_bath"?sn("commonBath"):{x:0,y:0},a=s.id==="staircase"?oc():null,o=a?a.hx:(s.x0+s.x1)/2+r.x,c=a?a.hy:(s.y0+s.y1)/2+r.y,d=xt(o,c),l=document.createElement("div");l.className="label-pill room-label",l.innerHTML=`<strong>${s.shortName}</strong><span>${Zt(s.widthM)} \xD7 ${Zt(s.lengthM)}</span><span>${si(s.areaSqM,s.areaSqFt)}</span>`,Ss.appendChild(l);let h=s.id==="staircase"?2.45:s.id==="common_bath"?2.05:s.id==="bath_2"?2.25:1.55;gr.push({el:l,pos:new U(d.x,Fe.plinthHeightM+h,d.z)})}),Be==="plan3"&&K.buildingView!=="ground"){let s=Fe.plinthHeightM+Fe.wallHeightM,r=Ta(sn("stair").x,sn("stair").y);ct.rooms.filter(a=>["upper_bed1","upper_bed2","upper_bed3","upper_bath1","upper_bath2","upper_bath3","upper_landing","upper_north_landing"].includes(a.id)).forEach(a=>{let o=a.labelHx??(a.x0+a.x1)/2,c=a.id==="upper_north_landing"?(r.northLanding.y0+r.northLanding.y1)/2:a.labelHy??(a.y0+a.y1)/2,d=xt(o,c),l=document.createElement("div");l.className="label-pill room-label";let h=a.id==="upper_landing"?r.landing:a.id==="upper_north_landing"?r.northLanding:a,u=a.id==="upper_landing"?r.landingAreaM2:a.id==="upper_north_landing"?(h.x1-h.x0)*(h.y1-h.y0):a.areaM2;l.innerHTML=`<strong>${a.name}</strong><span>${a.id==="upper_landing"?`Hall around \xD8 ${($i.radiusM*2).toFixed(2)} m stair`:`${Zt(h.x1-h.x0)} \xD7 ${Zt(h.y1-h.y0)}`}</span><span>${si(u,u*10.7639)}</span>`,Ss.appendChild(l),gr.push({el:l,pos:new U(d.x,s+1.55,d.z)})})}let e=xt((St.x0+St.x1)/2,(St.y0+St.y1)/2),t=document.createElement("div");t.className="label-pill room-label",t.innerHTML=`<strong>Sit-Out Porch</strong><span>${Zt(Fe.porchWidthM)} \xD7 ${Zt(Fe.porchDepthM)}</span><span>${si(i.porchSqM,i.porchSqFt)}</span>`,Ss.appendChild(t),gr.push({el:t,pos:new U(e.x,Fe.plinthHeightM+1.4,e.z)}),[{px:0,py:.35,y:.7,text:`FRONT (SOUTH) \u2022 ${Zt(At.frontSouthM)}`},{px:0,py:24.8,y:1.8,text:`BACK (NORTH) \u2022 ${Zt(At.backNorthM)}`},{px:-5.4,py:12.275,y:.9,text:`ROAD SIDE (WEST) \u2022 ${Zt(At.westRoadM)}`},{px:5.5,py:12.275,y:.9,text:`EAST \u2022 ${Zt(At.eastM)}`}].forEach(s=>{let r=bi(s.px,s.py),a=document.createElement("div");a.className="label-pill plot-label",a.textContent=s.text,Ss.appendChild(a),gr.push({el:a,pos:new U(r.x,s.y,r.z)})})}function LM(){if(!K.showLabels)return;let i=Zn.clientWidth,e=Zn.clientHeight,t=new U,n=document.querySelector(".hud-controls"),s=n&&!n.classList.contains("collapsed")?266:16,r=!Yn.classList.contains("hidden"),a=[];gr.forEach(({el:o,pos:c})=>{if(t.copy(c).project(gt),t.z>1||t.z<-1){o.style.opacity="0";return}let d=Math.max(76,Math.min(i-76,(t.x*.5+.5)*i)),l=Math.max(78,Math.min(e-48,(-t.y*.5+.5)*e));if(d<s&&l<e-110&&l>78){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${d.toFixed(1)}px, ${l.toFixed(1)}px)`;return}if(r&&d>i-300&&l>e-180){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${d.toFixed(1)}px, ${l.toFixed(1)}px)`;return}let h=o.offsetWidth||110,u=o.offsetHeight||32;for(let f=0;f<4;f++){let m=a.find(v=>Math.abs(v.x-d)<(v.w+h)*.46&&Math.abs(v.y-l)<(v.h+u)*.52);if(!m)break;l=m.y-(m.h+u)*.54}a.push({x:d,y:l,w:h,h:u}),o.style.opacity="1",o.style.transform=`translate(-50%, -50%) translate(${d.toFixed(1)}px, ${l.toFixed(1)}px)`})}function bn(){en.visible=K.showYard&&!K.showStructure,CM(),PM(),cp(),RM(),yr(),fd();let i=Be==="plan3",e=!i||K.buildingView!=="upper",t=i&&K.buildingView!=="ground";qe.visible=e&&!K.showStructure,un.visible=t&&!K.showStructure,Qt.visible=!K.walkMode&&!K.showStructure&&!(i&&K.buildingView==="upper"),Ei.visible=K.showStructure,nc.visible=e&&!K.showStructure&&K.showFurniture,Ca.forEach(n=>{let s=xt(n.userData.hx,n.userData.hy);n.position.x=s.x,n.position.z=s.z})}function hp(i){K.lighting=i,i==="day"?(yn.background.set(14412020),yn.fog.color.set(14412020),kt.color.set(16774885),kt.intensity=1.45,kt.position.set(16,26,14),Ql.intensity=.78,Ca.forEach(e=>e.intensity=e.userData.baseIntensity)):i==="sunset"?(yn.background.set(15780264),yn.fog.color.set(15780264),kt.color.set(16755302),kt.intensity=1.3,kt.position.set(-22,9,10),Ql.intensity=.55,Ca.forEach(e=>e.intensity=e.userData.baseIntensity*1.8)):(yn.background.set(1252393),yn.fog.color.set(1252393),kt.color.set(7047349),kt.intensity=.35,kt.position.set(12,20,-14),Ql.intensity=.25,Ca.forEach(e=>e.intensity=e.userData.baseIntensity*3.8))}function DM(i){if(K.walkMode&&fp(!1),i==="overview")gt.position.set(17.5,16.5,22.5),Rt.target.set(-2.2,1,-.5);else if(i==="top")gt.position.set(-2.2,28,.01),Rt.target.set(-2.2,.5,-.8);else if(i==="front")gt.position.set(-2,7.2,22),Rt.target.set(-2,1.5,1.5);else if(i==="road")gt.position.set(-22,9,4.5),Rt.target.set(0,1.5,-1.5);else if(i==="interior"){let e=xt(1.25,.65),t=xt(2.05,4.1);gt.position.set(e.x,Fe.plinthHeightM+1.85,e.z),Rt.target.set(t.x,Fe.plinthHeightM+.95,t.z)}Rt.update()}var Un=new oa,La=new re,ec=new pn(new U(0,1,0),-(Fe.plinthHeightM+.02)),Fn=new U,ws={x:0,y:0},wi=null,bs=null,Es=null,ic=0,sc=0,dp=0,up=0,Ts=!1,Na=!1,ri=0,Da=0,_r=null,In=new Set,ip=document.getElementById("item-inspector"),NM=document.getElementById("ii-title"),FM=document.getElementById("ii-coords"),rc=document.getElementById("ii-flip"),UM=document.getElementById("edit-panel"),hd=document.getElementById("btn-edit-mode"),As=document.getElementById("hud-hint"),ai=document.getElementById("btn-walk-mode");function hc(){let i=Math.cos(Da),e=new U(Math.sin(ri)*i,Math.sin(Da),-Math.cos(ri)*i);gt.lookAt(gt.position.clone().add(e))}function pd(){return Be==="plan3"&&K.buildingView==="upper"}function OM(){K.editMode&&_p(!1),_r={position:gt.position.clone(),target:Rt.target.clone(),buildingView:K.buildingView},Be==="plan3"&&K.buildingView!=="upper"&&(K.buildingView="ground",Fa());let i=pd(),e=i?xt(.92,7.05):xt(1.25,.65);gt.position.set(e.x,Fe.plinthHeightM+(i?Fe.wallHeightM:0)+1.62,e.z),ri=0,Da=0,K.walkMode=!0,Rt.enabled=!1,Dt.domElement.style.cursor="crosshair",ai&&(ai.classList.add("active"),ai.setAttribute("aria-pressed","true"),ai.textContent="\u2713 Walk Mode ON \xB7 Esc to exit"),As.textContent="Walk Mode: \u2191 / \u2193 move \xB7 \u2190 / \u2192 turn \xB7 A / D sidestep \xB7 drag to look \xB7 Esc to exit",Ss.style.display="none",bn(),hc()}function dc(){K.walkMode&&(K.walkMode=!1,In.clear(),Na=!1,Rt.enabled=!0,Dt.domElement.style.cursor=K.editMode?"crosshair":"grab",ai&&(ai.classList.remove("active"),ai.setAttribute("aria-pressed","false"),ai.textContent="Walk Inside the House"),_r&&(K.buildingView=_r.buildingView,gt.position.copy(_r.position),Rt.target.copy(_r.target),_r=null),Ss.style.display="",Fa(),bn(),Rt.update(),As.textContent="Drag to orbit \xB7 Right-drag to pan \xB7 Scroll to zoom \xB7 Click any room floor for exact dimensions")}function fp(i){i?OM():dc()}function sp(i,e){if(i<-4.25||i>4.25||e<-1.9||e>24.7)return!0;let n=pd(),s=n?ct.walls:Pt.walls,r=(n?ct.doors:Pt.doors).map(a=>n?a:jl(a));for(let a of s){let o=n?a:dd(a);if(!(i+.19>o.x0&&i-.19<o.x1&&e+.19>o.y0&&e-.19<o.y1))continue;if(!r.some(l=>l.wallId!==o.id?!1:l.orientation==="H"?i>=l.x0+.19&&i<=l.x1-.19:e>=l.y0+.19&&e<=l.y1-.19))return!0}if(n){let a=mr(sn("stair").x,sn("stair").y);if(i+.19>a.x0&&i-.19<a.x1&&e+.19>a.y0&&e-.19<a.y1)return!0}return!1}function BM(){if(Be!=="plan3")return;let i=Ai(gt.position.x,gt.position.z),e=oc();if(Math.hypot(i.hx-e.hx,i.hy-e.hy)>1.55){As.textContent="Move closer to the spiral stair, then press E to change floors.";return}let t=!pd();K.buildingView=t?"upper":"ground";let n=xt(t?.92:e.hx,e.hy);gt.position.set(n.x,Fe.plinthHeightM+(t?Fe.wallHeightM:0)+1.62,n.z),Fa(),bn(),hc(),As.textContent=`Walk Mode \xB7 ${t?"First floor":"Ground floor"} \xB7 Press E near the stair to change floors \xB7 Esc to exit`}function kM(i){if(!K.walkMode||In.size===0)return;let e=(In.has("arrowup")||In.has("w")?1:0)-(In.has("arrowdown")||In.has("s")?1:0),t=(In.has("d")?1:0)-(In.has("a")?1:0),n=(In.has("arrowright")?1:0)-(In.has("arrowleft")?1:0);ri+=n*1.85*i;let s=Math.hypot(e,t);if(s>0){let r=Math.min(2.5*i,.15),a=Math.max(1,Math.ceil(r/.06));for(let o=0;o<a;o++){let c=r/a/s,d=(Math.sin(ri)*e+Math.cos(ri)*t)*c,l=(-Math.cos(ri)*e+Math.sin(ri)*t)*c,h=Ai(gt.position.x,gt.position.z),u=Ai(gt.position.x+d,gt.position.z).hx,f=Ai(gt.position.x,gt.position.z+l).hy;sp(u,h.hy)||(gt.position.x+=d);let m=Ai(gt.position.x,gt.position.z);sp(m.hx,f)||(gt.position.z+=l)}}hc()}function rp(i){return K.snapGrid?Math.round(i*10)/10:+i.toFixed(2)}function Cs(){return Qe.furniture.find(i=>i.id===K.selectedFurnitureId)||null}function Ji(){let i=Cs();if(!K.editMode||!i){ip.classList.add("hidden"),Ki.visible=!1;return}Yn.classList.add("hidden"),NM.textContent=i.name,FM.textContent=`X: ${od(i.hx)}, Y: ${od(i.hy)} \u2022 Rot: ${i.rotDeg||0}\xB0${i.flipX?" \u2022 Flipped":""}`,rc&&rc.classList.toggle("active",!!i.flipX),ip.classList.remove("hidden");let e=Ia.get(i.id);e&&(Ki.setFromObject(e),Ki.visible=!0)}function Rs(i){K.selectedFurnitureId=i,Ji()}function uc(i){let e=Ia.get(i.id);if(e){let t=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?sn("commonBath"):{x:0,y:0},n=xt(i.hx+t.x,i.hy+t.y),s=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Fe.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Fe.plinthHeightM-.02:Fe.plinthHeightM+.02;e.position.set(n.x,s,n.z),e.rotation.y=ys.degToRad((K.mirrorX?1:-1)*(i.rotDeg||0))}Ji()}function md(i){let e=Dt.domElement.getBoundingClientRect();La.x=(i.clientX-e.left)/e.width*2-1,La.y=-((i.clientY-e.top)/e.height)*2+1}Dt.domElement.addEventListener("pointerdown",i=>{if(ws={x:i.clientX,y:i.clientY},Ts=!1,K.walkMode){i.button===0&&(Na=!0,ws={x:i.clientX,y:i.clientY},Dt.domElement.setPointerCapture(i.pointerId),i.preventDefault());return}if(!K.editMode||i.button!==0)return;md(i),Un.setFromCamera(La,gt);let e=Un.intersectObjects(cd,!1);if(e.length>0){let n=e[0].object.userData.openingId,s=[...Pt.doors,...Pt.windows].find(r=>r.id===n);if(s&&Un.ray.intersectPlane(ec,Fn)){let r=Ai(Fn.x,Fn.z);$n(),Es=n,up=Qe.openings?.[n]?.offsetM||0,dp=s.orientation==="H"?r.hx:r.hy,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing"}return}let t=Un.intersectObjects(cc,!1);if(t.length>0){let n=t[0].object.userData.furnitureId,s=Qe.furniture.find(r=>r.id===n);if(s&&($n(),Rs(n),wi=s,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing",Un.ray.intersectPlane(ec,Fn))){let r=Ai(Fn.x,Fn.z);ic=s.hx-r.hx,sc=s.hy-r.hy}}else{let n=Un.intersectObjects(ld,!1);if(n.length>0){let s=n[0].object.userData.architectureId,r=Qe.architecture?.[s];if(r&&($n(),bs=s,K.selectedFurnitureId=null,Rt.enabled=!1,Dt.domElement.style.cursor="grabbing",Un.ray.intersectPlane(ec,Fn))){let a=Ai(Fn.x,Fn.z);ic=r.hx-a.hx,sc=r.hy-a.hy}}}});Dt.domElement.addEventListener("pointermove",i=>{if(K.walkMode){Na&&(ri+=(i.clientX-ws.x)*.004,Da=ys.clamp(Da-(i.clientY-ws.y)*.003,-1.1,1.1),ws={x:i.clientX,y:i.clientY},hc());return}if(!(!K.editMode||!wi&&!bs&&!Es)&&(md(i),Un.setFromCamera(La,gt),Un.ray.intersectPlane(ec,Fn))){let e=Ai(Fn.x,Fn.z);if(Es){let r=[...Pt.doors,...Pt.windows].find(a=>a.id===Es)?.orientation==="H"?e.hx:e.hy;wM(Es,up+r-dp),Ts=!0,bn();return}if(bs){let s=Qe.architecture[bs],r=bM(bs),a=o=>K.snapGrid?Math.round(o*20)/20:+o.toFixed(2);s.hx=a(Math.max(r.minX,Math.min(r.maxX,e.hx+ic))),s.hy=a(Math.max(r.minY,Math.min(r.maxY,e.hy+sc))),Ts=!0,bn();return}let t=rp(Math.max(-4.2,Math.min(4.2,e.hx+ic))),n=rp(Math.max(-2.2,Math.min(15.2,e.hy+sc)));(t!==wi.hx||n!==wi.hy)&&(Ts=!0),wi.hx=t,wi.hy=n,uc(wi)}});Dt.domElement.addEventListener("pointerup",i=>{if(K.walkMode){Na=!1;return}if(Es){!Ts&&On.length>0?On.pop():Sn(Qe,Be),Es=null,Rt.enabled=!0,Dt.domElement.style.cursor=K.editMode?"crosshair":"grab";return}if(bs){!Ts&&On.length>0?On.pop():Sn(Qe,Be),bs=null,Rt.enabled=!0,Dt.domElement.style.cursor=K.editMode?"crosshair":"grab";return}if(wi){!Ts&&On.length>0?On.pop():Sn(Qe,Be),wi=null,Rt.enabled=!0,Dt.domElement.style.cursor=K.editMode?"crosshair":"grab";return}if(Math.hypot(i.clientX-ws.x,i.clientY-ws.y)>6)return;if(md(i),Un.setFromCamera(La,gt),K.editMode){let t=Un.intersectObjects(cc,!1);t.length>0?Rs(t[0].object.userData.furnitureId):Rs(null);return}let e=Un.intersectObjects(Pa,!1);if(Pa.forEach(t=>{t.material&&t.userData.baseColor!==void 0&&(t.material.color.setHex(t.userData.baseColor),t.material.emissive?.setHex(0))}),e.length>0){let t=e[0].object,n=t.userData.roomId;t.material&&t.material.emissive&&t.material.emissive.setHex(2637650),pp(n)}else K.selectedRoomId=null,Yn.classList.add("hidden")});Dt.domElement.addEventListener("pointercancel",()=>{Na=!1});function pp(i){K.selectedRoomId=i;let e=$l(Be);if(i==="porch"){Yn.innerHTML=`
      <div class="rc-title">${St.name}</div>
      <div class="rc-dim">${Zt(Fe.porchWidthM)} \xD7 ${Zt(Fe.porchDepthM)}</div>
      <div class="rc-area">${si(e.porchSqM,e.porchSqFt)}</div>
      <p class="rc-note">Raised entry sit-out with 2 lounge chairs, dual columns, and front steps to driveway.</p>
    `,Yn.classList.remove("hidden");return}let t=e.roomStats.find(n=>n.id===i);if(!t){K.selectedRoomId=null,Yn.classList.add("hidden");return}Yn.innerHTML=`
    <div class="rc-title">${t.name}</div>
    <div class="rc-dim">${Zt(t.widthM)} \xD7 ${Zt(t.lengthM)}</div>
    <div class="rc-area">${si(t.areaSqM,t.areaSqFt)}</div>
    <p class="rc-note">${t.notes}</p>
  `,Yn.classList.remove("hidden")}var mp=document.getElementById("slider-house-y"),tc=document.getElementById("slider-house-x"),HM=document.getElementById("lbl-front-setback"),zM=document.getElementById("lbl-side-shift");function ji(){let i=Pt.houseLengthM||Fe.lengthM,e=Qe.housePlacement.yOffsetM,t=Qe.housePlacement.xOffsetM,n=Math.max(0,e-Fe.porchDepthM),s=Math.max(0,At.depthM-(e+i)),r=Qh(e),a=Math.max(.1,+(r-Fe.widthM/2-.25).toFixed(2));tc.min=-a,tc.max=a,mp.value=e.toFixed(1),tc.value=Math.max(-a,Math.min(a,t)).toFixed(2),HM.textContent=`${Zt(n)} front / ${Zt(s)} rear`,zM.textContent=od(t)}mp.addEventListener("input",i=>{Qe.housePlacement.yOffsetM=parseFloat(i.target.value);let e=Qh(Qe.housePlacement.yOffsetM),t=Math.max(.1,e-Fe.widthM/2-.25);Qe.housePlacement.xOffsetM=Math.max(-t,Math.min(t,Qe.housePlacement.xOffsetM)),ji(),bn(),Sn(Qe,Be)});tc.addEventListener("input",i=>{Qe.housePlacement.xOffsetM=parseFloat(i.target.value),ji(),bn(),Sn(Qe,Be)});var gp=document.getElementById("add-furniture-select");td.forEach(i=>{let e=document.createElement("option");e.value=i.type,e.textContent=i.name,gp.appendChild(e)});document.getElementById("btn-add-furniture").addEventListener("click",()=>{let i=td.find(t=>t.type===gp.value);if(!i)return;$n();let e={...i,id:`f_custom_${Date.now()}`,hx:1.85,hy:3,rotDeg:0};Qe.furniture.push(e),Sn(Qe,Be),yr(),Rs(e.id)});document.getElementById("toggle-snap").addEventListener("change",i=>{K.snapGrid=i.target.checked});document.getElementById("btn-undo").addEventListener("click",()=>{On.length!==0&&(Qe=JSON.parse(On.pop()),Sn(Qe,Be),ji(),bn(),Ji())});document.getElementById("btn-reset").addEventListener("click",()=>{$n(),Qe=Yf(Be),K.selectedFurnitureId=null,ji(),bn(),Ji()});function _p(i){K.editMode=i,hd.classList.toggle("edit-on",i),hd.textContent=i?"\u2713 Editing ON (Drag Layout & Openings)":"Edit & Move Items",UM.classList.toggle("hidden",!i),Dt.domElement.style.cursor=i?"crosshair":"grab",i?(Yn.classList.add("hidden"),As.textContent="Edit Mode: Drag furniture, staircase, common bathroom, doors or windows \u2022 R rotates \u2022 F flips",ji()):(K.selectedFurnitureId=null,Ji(),As.textContent="Drag to orbit \u2022 Right-drag to pan \u2022 Scroll to zoom \u2022 Click any room floor for exact dimensions")}hd.addEventListener("click",()=>_p(!K.editMode));document.getElementById("ii-close").addEventListener("click",()=>Rs(null));function fc(i){let e=Cs();e&&($n(),e.rotDeg=(((e.rotDeg||0)+i)%360+360)%360,uc(e),Sn(Qe,Be))}function xp(){let i=Cs();i&&($n(),i.flipX=!i.flipX,Sn(Qe,Be),yr(),Rs(i.id))}document.getElementById("ii-rot-l").addEventListener("click",()=>fc(-45));document.getElementById("ii-rot-r").addEventListener("click",()=>fc(45));document.getElementById("ii-rot-90").addEventListener("click",()=>fc(90));rc&&rc.addEventListener("click",xp);document.querySelectorAll("[data-nudge]").forEach(i=>{i.addEventListener("click",()=>{let e=Cs();if(!e)return;$n();let[t,n]=i.dataset.nudge.split(",").map(Number);e.hx=+(e.hx+(K.mirrorX?-t:t)).toFixed(2),e.hy=+(e.hy+n).toFixed(2),uc(e),Sn(Qe,Be)})});document.getElementById("ii-dup").addEventListener("click",()=>{let i=Cs();if(!i)return;$n();let e={...i,id:`f_copy_${Date.now()}`,hx:+(i.hx+.4).toFixed(2),hy:+(i.hy-.4).toFixed(2)};Qe.furniture.push(e),Sn(Qe,Be),yr(),Rs(e.id)});document.getElementById("ii-del").addEventListener("click",()=>{let i=Cs();i&&($n(),Qe.furniture=Qe.furniture.filter(e=>e.id!==i.id),K.selectedFurnitureId=null,Sn(Qe,Be),yr(),Ji())});window.addEventListener("keydown",i=>{if(K.walkMode){if(["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName))return;let e=i.key.toLowerCase();if(e==="escape"){i.preventDefault(),dc();return}["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(e)?(i.preventDefault(),In.add(e)):e==="e"&&!i.repeat&&(i.preventDefault(),BM());return}if(!(!K.editMode||!K.selectedFurnitureId)&&!["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)){if(i.key==="r"||i.key==="R")i.preventDefault(),fc(90);else if(i.key==="f"||i.key==="F")i.preventDefault(),xp();else if(i.key==="Delete"||i.key==="Backspace")i.preventDefault(),document.getElementById("ii-del").click();else if(i.key.startsWith("Arrow")){i.preventDefault();let e=Cs();if(!e)return;$n();let t=i.shiftKey?.25:.1,n=K.mirrorX?-1:1;i.key==="ArrowLeft"&&(e.hx=+(e.hx-t*n).toFixed(2)),i.key==="ArrowRight"&&(e.hx=+(e.hx+t*n).toFixed(2)),i.key==="ArrowUp"&&(e.hy=+(e.hy+t).toFixed(2)),i.key==="ArrowDown"&&(e.hy=+(e.hy-t).toFixed(2)),uc(e),Sn(Qe,Be)}}});window.addEventListener("keyup",i=>In.delete(i.key.toLowerCase()));window.addEventListener("blur",()=>In.clear());var ad=document.querySelector(".hud-controls"),Jl=document.getElementById("btn-toggle-hud");Jl&&ad&&(window.innerWidth<=768&&(ad.classList.add("collapsed"),Jl.textContent="Controls",Rt.target.set(0,1,-.5),gt.position.set(18,16,22),Rt.update(),As.textContent="Drag to orbit \u2022 Pinch to zoom \u2022 Tap room for size"),Jl.addEventListener("click",()=>{let i=ad.classList.toggle("collapsed");Jl.textContent=i?window.innerWidth<=768?"Controls":"Show Controls":"Hide Controls"}));var Aa=document.getElementById("btn-share");Aa&&Aa.addEventListener("click",async()=>{let i=window.location.href;if(navigator.share)try{await navigator.share({title:"Our Dream Home 3D Plan (5.735 Cents)",url:i});return}catch{}try{await navigator.clipboard.writeText(i);let e=Aa.textContent;Aa.textContent="\u2713 Link Copied",setTimeout(()=>Aa.textContent=e,1800)}catch{window.prompt("Copy this link to share:",i)}});document.querySelectorAll("[data-cam]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-cam]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),DM(i.dataset.cam)})});ai&&ai.addEventListener("click",()=>fp(!K.walkMode));document.querySelectorAll("[data-roof]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-roof]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),K.roofMode=i.dataset.roof,cp()})});document.querySelectorAll("[data-building-view]").forEach(i=>{i.addEventListener("click",()=>{Be==="plan3"&&(K.walkMode&&dc(),K.buildingView=i.dataset.buildingView,document.querySelectorAll("[data-building-view]").forEach(e=>e.classList.toggle("active",e===i)),bn())})});var Ti=document.getElementById("toggle-structure-view");Ti&&Ti.addEventListener("click",()=>{K.showStructure=!K.showStructure,Ti.classList.toggle("active",K.showStructure),Ti.setAttribute("aria-pressed",String(K.showStructure)),Ti.textContent=K.showStructure?"\u2713 Structure only shown":"Show structure only",bn()});document.querySelectorAll("[data-light]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-light]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),hp(i.dataset.light)})});document.getElementById("toggle-yard").addEventListener("change",i=>{K.showYard=i.target.checked,en.visible=K.showYard&&!K.showStructure});document.getElementById("toggle-furniture").addEventListener("change",i=>{K.showFurniture=i.target.checked,yr()});document.getElementById("toggle-labels").addEventListener("change",i=>{K.showLabels=i.target.checked,fd()});var yp=document.getElementById("unit-select-3d");yp.value=K.unitMode;yp.addEventListener("change",i=>{K.unitMode=i.target.value,localStorage.setItem(ap,K.unitMode),fd(),gd(),ji(),K.selectedRoomId&&!Yn.classList.contains("hidden")&&pp(K.selectedRoomId),K.selectedFurnitureId&&Ji()});document.getElementById("toggle-mirror").addEventListener("change",i=>{K.mirrorX=i.target.checked,localStorage.setItem("homeplan_mirrorX",K.mirrorX?"1":"0"),bn()});function Fa(){document.querySelectorAll(".plan-pill[data-plan]").forEach(t=>{t.classList.toggle("active",t.dataset.plan===Be)});let i=document.getElementById("plan-badge-3d");i&&(i.textContent=Pt.title);let e=document.getElementById("building-floor-controls");e&&e.classList.toggle("hidden",Be!=="plan3"),document.querySelectorAll("[data-building-view]").forEach(t=>t.classList.toggle("active",t.dataset.buildingView===K.buildingView)),Ti&&(Ti.classList.toggle("active",K.showStructure),Ti.setAttribute("aria-pressed",String(K.showStructure)),Ti.textContent=K.showStructure?"\u2713 Structure only shown":"Show structure only"),document.querySelectorAll('a[href^="2d-plan.html"]').forEach(t=>{t.setAttribute("href",`2d-plan.html?plan=${Be}`)})}function GM(i){!i||i===Be||(K.walkMode&&dc(),Be=nd(i),Pt=vs(Be),Qe=id(Be),K.buildingView=Be==="plan3"?"all":"ground",On.length=0,K.selectedRoomId=null,K.selectedFurnitureId=null,Yn.classList.add("hidden"),Fa(),ji(),bn(),gd(),Ji())}document.querySelectorAll(".plan-pill[data-plan]").forEach(i=>{i.addEventListener("click",()=>GM(i.dataset.plan))});function gd(){let i=$l(Be),e=Be==="plan3"?Fe.widthM*ct.lengthM-(ct.stairOpening.x1-ct.stairOpening.x0)*(ct.stairOpening.y1-ct.stairOpening.y0):0,t=i.totalBuiltSqM+e,n=+(t*10.76391).toFixed(1),s=Be==="plan3"?ct.wallAreaSqM:0,r=i.wallSqM+s,a=+(r*10.76391).toFixed(1),o=i.netIndoorSqM+Math.max(0,e-s),c=+(o*10.76391).toFixed(1);document.getElementById("plot-dimensions").textContent=`${Pt.badge} \xB7 Front ${Zt(At.frontSouthM)} \xB7 Road ${Zt(At.westRoadM)}`,document.getElementById("stat-plot").textContent=`${At.areaCents} Cents (${si(At.areaSqM,At.areaSqFt)})`,document.getElementById("stat-built").textContent=`${si(t,n)}${Be==="plan3"?"":` (${i.usedPct}%)`}`,document.getElementById("stat-wall").textContent=si(r,a),document.getElementById("stat-usable").textContent=si(o,c),document.getElementById("stat-open").textContent=`${si(i.openSqM,i.openSqFt)} (${i.openPct}%)`}Fa();gd();localStorage.getItem("homeplan_mirrorX")==="1"&&(K.mirrorX=!0,document.getElementById("toggle-mirror").checked=!0);ji();bn();hp("day");window.addEventListener("resize",()=>{gt.aspect=Zn.clientWidth/Zn.clientHeight,gt.updateProjectionMatrix(),Dt.setSize(Zn.clientWidth,Zn.clientHeight)});var VM=new la;function Mp(){requestAnimationFrame(Mp);let i=Math.min(VM.getDelta(),.05);if(K.walkMode?kM(i):Rt.update(),LM(),tp){let e=K.walkMode?ri:Rt.getAzimuthalAngle();tp.style.transform=`rotate(${-e*180/Math.PI}deg)`}Dt.render(yn,gt)}Mp()});WM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
