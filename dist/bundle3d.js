(()=>{var ji=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var sp=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function rp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=Er("canvas");return i.style.display="block",i}function rh(...i){let e="THREE."+i.shift();Os?Os("log",e,...i):console.log(e,...i)}function wu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=wu(i);let e="THREE."+i.shift();if(Os)Os("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=wu(i);let e="THREE."+i.shift();if(Os)Os("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function is(...i){let e=i.join(" ");e in hd||(hd[e]=!0,We(...i))}function Tu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function op(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lp(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function cp(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function hp(i,e=1){return e-Math.abs(ah(i,e*2)-e)}function dp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pp(i,e){return i+Math.random()*(e-i)}function mp(i){return i*(.5-Math.random())}function gp(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(i){return i*_r}function xp(i){return i*Bs}function yp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mp(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),u=r((e+n)/2),l=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),c=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*d,h*f,o*u);break;case"YZY":i.set(h*f,o*l,h*d,o*u);break;case"ZXZ":i.set(h*d,h*f,o*l,o*u);break;case"XZX":i.set(o*l,h*_,h*c,o*u);break;case"YXY":i.set(h*c,o*l,h*_,o*u);break;case"ZYZ":i.set(h*_,h*c,o*l,o*u);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,e){if(e.constructor===Float32Array)return i;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cu(i,e){if(e.constructor===Float32Array)return i;let t=lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function Sp(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),h=e.dot(es),u=t.dot(es),l=n.dot(es);if(Math.max(-Math.max(h,u,l),Math.min(h,u,l))>o)return!1}return!0}function Bp(i,e,t,n,s,r,a,o){let h;if(e.side===gn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Wi,o),h===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Oa);return u<t.near||u>t.far?null:{distance:u,point:Oa.clone(),object:i}}function Ba(i,e,t,n,s,r,a,o,h,u){i.getVertexPosition(o,Da),i.getVertexPosition(h,Na),i.getVertexPosition(u,Fa);let l=Bp(i,e,t,n,Da,Na,Fa,wd);if(l){let d=new U;Di.getBarycoord(wd,Da,Na,Fa,d),s&&(l.uv=Di.getInterpolatedAttribute(s,o,h,u,d,new re)),r&&(l.uv1=Di.getInterpolatedAttribute(r,o,h,u,d,new re)),a&&(l.normal=Di.getInterpolatedAttribute(a,o,h,u,d,new U),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a:o,b:h,c:u,normal:new U,materialIndex:0};Di.getNormal(Da,Na,Fa,f.normal),l.face=f,l.barycoord=d}return l}function za(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),t.distanceSqToSegment(ho,uo,_c,Rd)>n)return;_c.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(_c);if(!(u<e.near||u>e.far))return{distance:u,point:Rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function ch(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,l,d){let f=(a-r)/u-(o-r)/(u+l)+(o-a)/l,c=(o-a)/l-(h-a)/(l+d)+(h-o)/d;f*=l,c*=l,s(a,o,f,c)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Dd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function Hp(i,e){let t=1-i;return t*t*e}function zp(i,e){return 2*(1-i)*i*e}function Gp(i,e){return i*i*e}function yr(i,e,t,n){return Hp(i,e)+zp(i,t)+Gp(i,n)}function Vp(i,e){let t=1-i;return t*t*t*e}function Wp(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function qp(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Vp(i,e)+Wp(i,t)+Xp(i,n)+qp(i,s)}function Yp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Pu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,u;if(n&&(r=jp(i,e,r,t)),i.length>80*t){o=i[0],h=i[1];let l=o,d=h;for(let f=t;f<s;f+=t){let c=i[f],_=i[f+1];c<o&&(o=c),_<h&&(h=_),c>l&&(l=c),_>d&&(d=_)}u=Math.max(l-o,d-h),u=u!==0?32767/u:0}return kr(r,a,t,o,h,u,0),a}function Pu(i,e,t,n,s){let r;if(s===cm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nd(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(zr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&im(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,u=i.next;if(r?Kp(i,n,s,r):Zp(i)){e.push(h.i,i.i,u.i),zr(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=$p(os(i),e),kr(i,e,t,n,s,r,2)):a===2&&Jp(i,e,t,n,s,r):kr(os(i),e,t,n,s,r,1);break}}}function Zp(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,h=t.y,u=n.y,l=Math.min(s,r,a),d=Math.min(o,h,u),f=Math.max(s,r,a),c=Math.max(o,h,u),_=n.next;for(;_!==e;){if(_.x>=l&&_.x<=f&&_.y>=d&&_.y<=c&&gr(s,o,r,h,a,u,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Kp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,h=r.x,u=a.x,l=s.y,d=r.y,f=a.y,c=Math.min(o,h,u),_=Math.min(l,d,f),M=Math.max(o,h,u),g=Math.max(l,d,f),m=Tc(c,_,e,t,n),p=Tc(M,g,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=p;){if(v.x>=c&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&gr(o,l,h,d,u,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=c&&x.x<=M&&x.y>=_&&x.y<=g&&x!==s&&x!==a&&gr(o,l,h,d,u,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=c&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&gr(o,l,h,d,u,f,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=p;){if(x.x>=c&&x.x<=M&&x.y>=_&&x.y<=g&&x!==s&&x!==a&&gr(o,l,h,d,u,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $p(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&Du(n,t,t.next,s)&&Hr(n,s)&&Hr(s,n)&&(e.push(n.i,t.i,s.i),zr(t),zr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function Jp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&am(a,o)){let h=Nu(a,o);a=os(a,a.next),h=os(h,h.next),kr(a,e,t,n,s,r,0),kr(h,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,h=r<a-1?e[r+1]*n:i.length,u=Pu(i,o,h,n,!1);u===u.next&&(u.steiner=!0),s.push(rm(u))}s.sort(Qp);for(let r=0;r<s.length;r++)t=em(s[r],t);return t}function Qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function em(i,e){let t=tm(i,e);if(!t)return e;let n=Nu(t,i);return os(n,n.next),os(t,t.next)}function tm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,h=a.x,u=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=h&&n!==t.x&&Lu(s<u?n:r,s,h,u,s<u?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Hr(t,i)&&(d<l||d===l&&(t.x>a.x||t.x===a.x&&nm(a,t)))&&(a=t,l=d)}t=t.next}while(t!==o);return a}function nm(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function im(i,e,t,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let u=0;u<t&&(o++,a=a.nextZ,!!a);u++);let h=t;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Lu(i,e,t,n,s,r,a,o)}function am(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!om(i,e)&&(Hr(i,e)&&Hr(e,i)&&lm(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Xs(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function Du(i,e,t,n){let s=Va(Dt(i,e,t)),r=Va(Dt(i,e,n)),a=Va(Dt(t,n,i)),o=Va(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ga(i,t,e)||r===0&&Ga(i,n,e)||a===0&&Ga(t,i,n)||o===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Va(i){return i>0?1:i<0?-1:0}function om(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function lm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nu(i,e){let t=Ac(i.i,i.x,i.y),n=Ac(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nd(i,e,t,n){let s=Ac(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function dm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function um(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Od(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Od(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Uu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function gm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _m(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Uu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let h=gm(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}function Bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Xd(i,e){return i.distance-e.distance}function Lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Lc(r[a],e,t,!0)}}function fh(i,e,t,n){let s=Tm(n);switch(t){case jc:return i*e;case eh:return i*e/s.components*s.byteLength;case zo:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case Go:return i*e*2/s.components*s.byteLength;case Qc:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(e,8)/2;case Zo:case Ko:case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case oa:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(i){switch(i){case vn:case Zc:return{byteLength:1,components:1};case tr:case Kc:case Xn:return{byteLength:2,components:1};case ko:case Ho:return{byteLength:2,components:4};case Vn:case Bo:case Wn:return{byteLength:4,components:1};case $c:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Gi,Vi,qd,Nc,Yd,ea,No,js,Wi,gn,cn,hs,Qs,Fc,Uc,Oc,Zd,ds,Kd,$d,Jd,jd,Qd,eu,tu,nu,Bc,kc,iu,su,ru,au,ou,lu,cu,hu,du,$a,Ja,ja,Fs,Qa,eo,to,no,Hc,uu,fu,ti,zc,Gc,Vc,ta,Wc,Xc,qc,Yc,us,er,Fo,Uo,Ni,jn,io,jt,pu,na,pn,Oo,yi,vn,Zc,Kc,tr,Bo,Vn,Wn,Xn,ko,Ho,fs,$c,Jc,jc,Qc,qn,pi,vi,eh,zo,Xi,Go,Vo,ia,sa,ra,aa,Wo,Xo,qo,Yo,Zo,Ko,$o,Jo,jo,oa,Qo,el,tl,nl,il,sl,rl,al,ol,ll,cl,hl,dl,ul,fl,pl,ml,gl,_l,xl,la,yl,Mr,so,Za,Sc,bc,Ec,wc,mu,vl,gu,Mi,nn,Sr,br,vt,Ka,_u,xu,yu,vu,th,Mu,Su,nh,ih,bu,sh,Pn,Us,hd,Os,Au,Gn,an,dd,_r,Bs,nr,re,wn,U,jl,ud,$e,Ql,fd,pd,ut,Ms,ro,bp,ks,Ep,tc,mn,It,ao,Tn,wr,oo,wt,Ss,kn,wp,Tp,Ri,ba,bn,md,gd,mi,Hs,Ap,_d,bs,li,Ea,dr,Rp,Cp,xd,yd,vd,Md,Ip,Es,nc,Vt,Ft,Pp,zs,Iu,Ci,wa,je,on,Tr,Ar,Hn,ci,sc,hi,ws,Ts,Sd,rc,ac,oc,lc,cc,hc,Di,gi,di,zn,Ta,As,Rs,Cs,Ii,Pi,Qi,ur,Aa,Ra,es,Gt,Ca,Lp,Ln,Rr,Cr,pt,Dp,fr,uc,ss,Np,In,fc,Is,En,pr,Jt,Wt,pc,Fp,Up,fn,Op,_i,ui,mc,Ia,Pa,Fi,Ui,bd,ts,La,Ed,Da,Na,Fa,gc,Ua,wd,Oa,ee,lo,ns,kp,ka,Oi,Td,co,rs,ho,uo,Ad,mr,Ha,_c,Rd,Gs,Cd,Id,fo,Ir,as,xi,Pr,Lr,Ke,Xe,po,An,Vs,mo,Pd,Ld,xc,yc,vc,Ws,Dr,go,Nr,_o,Fr,Ur,Or,xo,yo,Br,Bi,Rc,Qn,Gr,hm,ls,cs,Vr,Rn,qs,Wr,Fu,pm,mm,ei,vo,Ce,Ys,Mo,So,ki,bo,Eo,wo,To,Cn,Hi,Ao,Ro,Co,Xr,zi,Io,Po,Ou,Lo,Zs,qr,Mc,Hd,zd,Yr,Xa,qa,Jn,Zr,Li,Gd,Vd,ln,Cc,Kr,$r,Ic,Ks,Ls,Ds,$s,Do,dh,xm,uh,ym,vm,Mm,Sm,bm,Em,wm,Pc,Ct,xv,Wd,Jr,Js,Dc,Ya,jr,Qr,ph=ji(()=>{Gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qd=0,Nc=1,Yd=2,ea=1,No=2,js=3,Wi=0,gn=1,cn=2,hs=0,Qs=1,Fc=2,Uc=3,Oc=4,Zd=5,ds=100,Kd=101,$d=102,Jd=103,jd=104,Qd=200,eu=201,tu=202,nu=203,Bc=204,kc=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,du=214,$a=0,Ja=1,ja=2,Fs=3,Qa=4,eo=5,to=6,no=7,Hc=0,uu=1,fu=2,ti=0,zc=1,Gc=2,Vc=3,ta=4,Wc=5,Xc=6,qc=7,Yc=300,us=301,er=302,Fo=303,Uo=304,Ni=1e3,jn=1001,io=1002,jt=1003,pu=1004,na=1005,pn=1006,Oo=1007,yi=1008,vn=1009,Zc=1010,Kc=1011,tr=1012,Bo=1013,Vn=1014,Wn=1015,Xn=1016,ko=1017,Ho=1018,fs=1020,$c=35902,Jc=35899,jc=1021,Qc=1022,qn=1023,pi=1026,vi=1027,eh=1028,zo=1029,Xi=1030,Go=1031,Vo=1033,ia=33776,sa=33777,ra=33778,aa=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,Ko=37492,$o=37496,Jo=37488,jo=37489,oa=37490,Qo=37491,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,dl=37819,ul=37820,fl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,la=36285,yl=36286,Mr=2300,so=2301,Za=2302,Sc=2303,bc=2400,Ec=2401,wc=2402,mu=3200,vl=0,gu=1,Mi="",nn="srgb",Sr="srgb-linear",br="linear",vt="srgb",Ka=7680,_u=519,xu=512,yu=513,vu=514,th=515,Mu=516,Su=517,nh=518,ih=519,bu=35044,sh="300 es",Pn=2e3,Us=2001;hd={},Os=null;Au={[$a]:$a,[ja]:to,[Qa]:Qa,[Fs]:eo,[Ja]:Ja,[to]:ja,[no]:no,[eo]:Fs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,_r=Math.PI/180,Bs=180/Math.PI;nr={DEG2RAD:_r,RAD2DEG:Bs,generateUUID:ps,clamp:nt,euclideanModulo:ah,mapLinear:op,inverseLerp:lp,lerp:xr,damp:cp,pingpong:hp,smoothstep:dp,smootherstep:up,randInt:fp,randFloat:pp,randFloatSpread:mp,seededRandom:gp,degToRad:_p,radToDeg:xp,isPowerOfTwo:yp,ceilPowerOfTwo:vp,floorPowerOfTwo:oh,setQuaternionFromProperEuler:Mp,normalize:Cu,denormalize:Ru},re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],u=n[s+1],l=n[s+2],d=n[s+3],f=r[a+0],c=r[a+1],_=r[a+2],M=r[a+3];if(d!==M||h!==f||u!==c||l!==_){let g=h*f+u*c+l*_+d*M;g<0&&(f=-f,c=-c,_=-_,M=-M,g=-g);let m=1-o;if(g<.9995){let p=Math.acos(g),v=Math.sin(p);m=Math.sin(m*p)/v,o=Math.sin(o*p)/v,h=h*m+f*o,u=u*m+c*o,l=l*m+_*o,d=d*m+M*o}else{h=h*m+f*o,u=u*m+c*o,l=l*m+_*o,d=d*m+M*o;let p=1/Math.sqrt(h*h+u*u+l*l+d*d);h*=p,u*=p,l*=p,d*=p}}e[t]=h,e[t+1]=u,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],h=n[s+1],u=n[s+2],l=n[s+3],d=r[a],f=r[a+1],c=r[a+2],_=r[a+3];return e[t]=o*_+l*d+h*c-u*f,e[t+1]=h*_+l*f+u*d-o*c,e[t+2]=u*_+l*c+o*f-h*d,e[t+3]=l*_-o*d-h*f-u*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,u=o(n/2),l=o(s/2),d=o(r/2),f=h(n/2),c=h(s/2),_=h(r/2);switch(a){case"XYZ":this._x=f*l*d+u*c*_,this._y=u*c*d-f*l*_,this._z=u*l*_+f*c*d,this._w=u*l*d-f*c*_;break;case"YXZ":this._x=f*l*d+u*c*_,this._y=u*c*d-f*l*_,this._z=u*l*_-f*c*d,this._w=u*l*d+f*c*_;break;case"ZXY":this._x=f*l*d-u*c*_,this._y=u*c*d+f*l*_,this._z=u*l*_+f*c*d,this._w=u*l*d-f*c*_;break;case"ZYX":this._x=f*l*d-u*c*_,this._y=u*c*d+f*l*_,this._z=u*l*_-f*c*d,this._w=u*l*d+f*c*_;break;case"YZX":this._x=f*l*d+u*c*_,this._y=u*c*d+f*l*_,this._z=u*l*_-f*c*d,this._w=u*l*d-f*c*_;break;case"XZY":this._x=f*l*d-u*c*_,this._y=u*c*d-f*l*_,this._z=u*l*_+f*c*d,this._w=u*l*d+f*c*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],u=t[2],l=t[6],d=t[10],f=n+o+d;if(f>0){let c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(l-h)*c,this._y=(r-u)*c,this._z=(a-s)*c}else if(n>o&&n>d){let c=2*Math.sqrt(1+n-o-d);this._w=(l-h)/c,this._x=.25*c,this._y=(s+a)/c,this._z=(r+u)/c}else if(o>d){let c=2*Math.sqrt(1+o-n-d);this._w=(r-u)/c,this._x=(s+a)/c,this._y=.25*c,this._z=(h+l)/c}else{let c=2*Math.sqrt(1+d-n-o);this._w=(a-s)/c,this._x=(r+u)/c,this._y=(h+l)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+s*u-r*h,this._y=s*l+a*h+r*o-n*u,this._z=r*l+a*u+n*h-s*o,this._w=a*l-n*o-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);h=Math.sin(h*u)/l,t=Math.sin(t*u)/l,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,u=2*(a*s-o*n),l=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+h*u+a*d-o*l,this.y=n+h*l+o*u-r*d,this.z=s+h*d+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new U,ud=new wn,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,h,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u)}set(e,t,n,s,r,a,o,h,u){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],u=n[1],l=n[4],d=n[7],f=n[2],c=n[5],_=n[8],M=s[0],g=s[3],m=s[6],p=s[1],v=s[4],x=s[7],w=s[2],E=s[5],y=s[8];return r[0]=a*M+o*p+h*w,r[3]=a*g+o*v+h*E,r[6]=a*m+o*x+h*y,r[1]=u*M+l*p+d*w,r[4]=u*g+l*v+d*E,r[7]=u*m+l*x+d*y,r[2]=f*M+c*p+_*w,r[5]=f*g+c*v+_*E,r[8]=f*m+c*x+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*r*l+n*o*h+s*r*u-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],d=l*a-o*u,f=o*h-l*r,c=u*r-a*h,_=t*d+n*f+s*c;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=d*M,e[1]=(s*u-l*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(l*t-s*h)*M,e[5]=(s*r-o*t)*M,e[6]=c*M,e[7]=(n*h-u*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*o)+a+e,-s*u,s*h,-s*(-u*a+h*o)+o+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new $e,fd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut=Sp();ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=Er("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Ep=0,tc=new U,mn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=pn,a=yi,o=qn,h=vn,u=i.DEFAULT_ANISOTROPY,l=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ps(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Yc;mn.DEFAULT_ANISOTROPY=1;It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,u=h[0],l=h[4],d=h[8],f=h[1],c=h[5],_=h[9],M=h[2],g=h[6],m=h[10];if(Math.abs(l-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(u+c+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(u+1)/2,x=(c+1)/2,w=(m+1)/2,E=(l+f)/4,y=(d+M)/4,S=(_+g)/4;return v>x&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=y/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=S/r),this.set(n,s,r,t),this}let p=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-l)*(f-l));return Math.abs(p)<.001&&(p=1),this.x=(g-_)/p,this.y=(d-M)/p,this.z=(f-l)/p,this.w=Math.acos((u+c+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oo=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,h,u,l,d,f,c,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,u,l,d,f,c,_,M,g)}set(e,t,n,s,r,a,o,h,u,l,d,f,c,_,M,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=h,m[2]=u,m[6]=l,m[10]=d,m[14]=f,m[3]=c,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*l,c=a*d,_=o*l,M=o*d;t[0]=h*l,t[4]=-h*d,t[8]=u,t[1]=c+_*u,t[5]=f-M*u,t[9]=-o*h,t[2]=M-f*u,t[6]=_+c*u,t[10]=a*h}else if(e.order==="YXZ"){let f=h*l,c=h*d,_=u*l,M=u*d;t[0]=f+M*o,t[4]=_*o-c,t[8]=a*u,t[1]=a*d,t[5]=a*l,t[9]=-o,t[2]=c*o-_,t[6]=M+f*o,t[10]=a*h}else if(e.order==="ZXY"){let f=h*l,c=h*d,_=u*l,M=u*d;t[0]=f-M*o,t[4]=-a*d,t[8]=_+c*o,t[1]=c+_*o,t[5]=a*l,t[9]=M-f*o,t[2]=-a*u,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let f=a*l,c=a*d,_=o*l,M=o*d;t[0]=h*l,t[4]=_*u-c,t[8]=f*u+M,t[1]=h*d,t[5]=M*u+f,t[9]=c*u-_,t[2]=-u,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,c=a*u,_=o*h,M=o*u;t[0]=h*l,t[4]=M-f*d,t[8]=_*d+c,t[1]=d,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=c*d+_,t[10]=f-M*d}else if(e.order==="XZY"){let f=a*h,c=a*u,_=o*h,M=o*u;t[0]=h*l,t[4]=-d,t[8]=u*l,t[1]=f*d+M,t[5]=a*l,t[9]=c*d-_,t[2]=_*d-c,t[6]=o*l,t[10]=M*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Tp)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ri.crossVectors(n,bn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ri.crossVectors(n,bn)),Ri.normalize(),ba.crossVectors(bn,Ri),s[0]=Ri.x,s[4]=ba.x,s[8]=bn.x,s[1]=Ri.y,s[5]=ba.y,s[9]=bn.y,s[2]=Ri.z,s[6]=ba.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],u=n[12],l=n[1],d=n[5],f=n[9],c=n[13],_=n[2],M=n[6],g=n[10],m=n[14],p=n[3],v=n[7],x=n[11],w=n[15],E=s[0],y=s[4],S=s[8],L=s[12],R=s[1],C=s[5],D=s[9],N=s[13],P=s[2],k=s[6],z=s[10],H=s[14],ie=s[3],X=s[7],j=s[11],Q=s[15];return r[0]=a*E+o*R+h*P+u*ie,r[4]=a*y+o*C+h*k+u*X,r[8]=a*S+o*D+h*z+u*j,r[12]=a*L+o*N+h*H+u*Q,r[1]=l*E+d*R+f*P+c*ie,r[5]=l*y+d*C+f*k+c*X,r[9]=l*S+d*D+f*z+c*j,r[13]=l*L+d*N+f*H+c*Q,r[2]=_*E+M*R+g*P+m*ie,r[6]=_*y+M*C+g*k+m*X,r[10]=_*S+M*D+g*z+m*j,r[14]=_*L+M*N+g*H+m*Q,r[3]=p*E+v*R+x*P+w*ie,r[7]=p*y+v*C+x*k+w*X,r[11]=p*S+v*D+x*z+w*j,r[15]=p*L+v*N+x*H+w*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],u=e[13],l=e[2],d=e[6],f=e[10],c=e[14],_=e[3],M=e[7],g=e[11],m=e[15],p=h*c-u*f,v=o*c-u*d,x=o*f-h*d,w=a*c-u*l,E=a*f-h*l,y=a*d-o*l;return t*(M*p-g*v+m*x)-n*(_*p-g*w+m*E)+s*(_*v-M*w+m*y)-r*(_*x-M*E+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],h=e[2],u=e[6],l=e[10];return t*(a*l-o*u)-n*(r*l-o*h)+s*(r*u-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],u=e[7],l=e[8],d=e[9],f=e[10],c=e[11],_=e[12],M=e[13],g=e[14],m=e[15],p=t*o-n*a,v=t*h-s*a,x=t*u-r*a,w=n*h-s*o,E=n*u-r*o,y=s*u-r*h,S=l*M-d*_,L=l*g-f*_,R=l*m-c*_,C=d*g-f*M,D=d*m-c*M,N=f*m-c*g,P=p*N-v*D+x*C+w*R-E*L+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*N-h*D+u*C)*k,e[1]=(s*D-n*N-r*C)*k,e[2]=(M*y-g*E+m*w)*k,e[3]=(f*E-d*y-c*w)*k,e[4]=(h*R-a*N-u*L)*k,e[5]=(t*N-s*R+r*L)*k,e[6]=(g*x-_*y-m*v)*k,e[7]=(l*y-f*x+c*v)*k,e[8]=(a*D-o*R+u*S)*k,e[9]=(n*R-t*D-r*S)*k,e[10]=(_*E-M*x+m*p)*k,e[11]=(d*x-l*E-c*p)*k,e[12]=(o*L-a*C-h*S)*k,e[13]=(t*C-n*L+s*S)*k,e[14]=(M*v-_*w-g*p)*k,e[15]=(l*w-d*v+f*p)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*h,u*h+s*o,0,u*o+s*h,l*o+n,l*h-s*a,0,u*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,u=r+r,l=a+a,d=o+o,f=r*u,c=r*l,_=r*d,M=a*l,g=a*d,m=o*d,p=h*u,v=h*l,x=h*d,w=n.x,E=n.y,y=n.z;return s[0]=(1-(M+m))*w,s[1]=(c+x)*w,s[2]=(_-v)*w,s[3]=0,s[4]=(c-x)*E,s[5]=(1-(f+m))*E,s[6]=(g+p)*E,s[7]=0,s[8]=(_+v)*y,s[9]=(g-p)*y,s[10]=(1-(f+M))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),h=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let u=1/a,l=1/o,d=1/h;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=l,kn.elements[5]*=l,kn.elements[6]*=l,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=Pn,h=!1){let u=this.elements,l=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),c=(n+s)/(n-s),_,M;if(h)_=r/(a-r),M=a*r/(a-r);else if(o===Pn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Us)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=d,u[9]=c,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,h=!1){let u=this.elements,l=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),c=-(n+s)/(n-s),_,M;if(h)_=1/(a-r),M=a/(a-r);else if(o===Pn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Us)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=d,u[9]=0,u[13]=c,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new U,kn=new wt,wp=new U(0,0,0),Tp=new U(1,1,1),Ri=new U,ba=new U,bn=new U,md=new wt,gd=new wn,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],l=s[9],d=s[2],f=s[6],c=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,c),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,c),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,c));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,c),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,_d=new U,bs=new wn,li=new wt,Ea=new U,dr=new U,Rp=new U,Cp=new wn,xd=new U(1,0,0),yd=new U(0,1,0),vd=new U(0,0,1),Md={type:"added"},Ip={type:"removed"},Es={type:"childadded",child:null},nc={type:"childremoved",child:null},Vt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new mi,n=new wn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new $e}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(dr,Ea,this.up):li.lookAt(Ea,dr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(li),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Md),Es.child=e,this.dispatchEvent(Es),Es.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Md),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let u=0,l=h.length;u<l;u++){let d=h[u];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),u=a(e.textures),l=a(e.images),d=a(e.shapes),f=a(e.skeletons),c=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),c.length>0&&(n.animations=c),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let h=[];for(let u in o){let l=o[u];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ft=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),m=this._getHandJoint(u,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=l.position.distanceTo(d.position),c=.02,_=.005;u.inputState.pinching&&f>c+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=c-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},wa={h:0,s:0,l:0};je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=ah(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return ut.workingToColorSpace(on.copy(this),e),Math.round(nt(on.r*255,0,255))*65536+Math.round(nt(on.g*255,0,255))*256+Math.round(nt(on.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,u,l=(o+a)/2;if(o===a)h=0,u=0;else{let d=a-o;switch(u=l<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=u,e.l=l,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=nn){ut.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wa);let n=xr(Ci.h,wa.h,t),s=xr(Ci.s,wa.s,t),r=xr(Ci.l,wa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new je;je.NAMES=Iu;Tr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ar=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new U,ci=new U,sc=new U,hi=new U,ws=new U,Ts=new U,Sd=new U,rc=new U,ac=new U,oc=new U,lc=new It,cc=new It,hc=new It,Di=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ci.subVectors(n,t),sc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(ci),h=Hn.dot(sc),u=ci.dot(ci),l=ci.dot(sc),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,c=(u*h-o*l)*f,_=(a*l-o*h)*f;return r.set(1-c-_,_,c)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,hi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,hi.x),h.addScaledVector(a,hi.y),h.addScaledVector(o,hi.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ci.subVectors(e,t),Hn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),rc.subVectors(e,n);let h=ws.dot(rc),u=Ts.dot(rc);if(h<=0&&u<=0)return t.copy(n);ac.subVectors(e,s);let l=ws.dot(ac),d=Ts.dot(ac);if(l>=0&&d<=l)return t.copy(s);let f=h*d-l*u;if(f<=0&&h>=0&&l<=0&&h-l>0)return a=h/(h-l),t.copy(n).addScaledVector(ws,a);oc.subVectors(e,r);let c=ws.dot(oc),_=Ts.dot(oc);if(_>=0&&c<=_)return t.copy(r);let M=c*u-h*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(Ts,o);let g=l*_-c*d;if(g<=0&&d-l>=0&&c-_>=0)return Sd.subVectors(r,s),o=(d-l)/(d-l+(c-_)),t.copy(s).addScaledVector(Sd,o);let m=1/(g+M+f);return a=M*m,o=f*m,t.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),Aa.subVectors(this.max,ur),As.subVectors(e.a,ur),Rs.subVectors(e.b,ur),Cs.subVectors(e.c,ur),Ii.subVectors(Rs,As),Pi.subVectors(Cs,Rs),Qi.subVectors(As,Cs);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!dc(t,As,Rs,Cs,Aa)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,As,Rs,Cs,Aa))?!1:(Ra.crossVectors(Ii,Pi),t=[Ra.x,Ra.y,Ra.z],dc(t,As,Rs,Cs,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,Ta=new gi,As=new U,Rs=new U,Cs=new U,Ii=new U,Pi=new U,Qi=new U,ur=new U,Aa=new U,Ra=new U,es=new U;Gt=new U,Ca=new re,Lp=0,Ln=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ru(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cu(e,this.array)}},Rr=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cr=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},pt=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dp=new gi,fr=new U,uc=new U,ss=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(uc)),this.expandByPoint(fr.copy(e.center).sub(uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Np=0,In=new wt,fc=new Vt,Is=new U,En=new gi,pr=new gi,Jt=new U,Wt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?Cr:Rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(En.min,pr.min),En.expandByPoint(Jt),Jt.addVectors(En.max,pr.max),En.expandByPoint(Jt)):(En.expandByPoint(pr.min),En.expandByPoint(pr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Jt.fromBufferAttribute(o,u),h&&(Is.fromBufferAttribute(e,u),Jt.add(Is)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],u=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,h[L]=new U;let l=new U,d=new U,f=new U,c=new re,_=new re,M=new re,g=new U,m=new U;function p(L,R,C){u[L]=u[R]=u[C]=1,l.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),c.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),M.fromBufferAttribute(r,C),d.sub(l),f.sub(l),_.sub(c),M.sub(c);let D=1/(_.x*M.y-M.x*_.y);isFinite(D)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(D),m.copy(f).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(D),o[L].add(g),o[R].add(g),o[C].add(g),h[L].add(m),h[R].add(m),h[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,R=v.length;L<R;++L){let C=v[L],D=C.start,N=C.count;for(let P=D,k=D+N;P<k;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new U,w=new U,E=new U,y=new U;function S(L){E.fromBufferAttribute(s,L),y.copy(E);let R=o[L];x.copy(R),x.sub(E.multiplyScalar(E.dot(R))).normalize(),w.crossVectors(y,R);let D=w.dot(h[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,R=n.count;L<R;++L)u[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,h=new U,u=new U,l=new U,d=new U;if(e)for(let f=0,c=e.count;f<c;f+=3){let _=e.getX(f+0),M=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),o.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,g),o.add(l),h.add(l),u.add(l),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,h.x,h.y,h.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,c=t.count;f<c;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,h){let u=o.array,l=o.itemSize,d=o.normalized,f=new u.constructor(h.length*l),c=0,_=0;for(let M=0,g=h.length;M<g;M++){o.isInterleavedBufferAttribute?c=h[M]*o.data.stride+o.offset:c=h[M]*l;for(let m=0;m<l;m++)f[_++]=u[c++]}return new Ln(f,l,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],u=e(h,n);t.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let h=[],u=r[o];for(let l=0,d=u.length;l<d;l++){let f=u[l],c=e(f,n);h.push(c)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let u=n[h];e.data.attributes[h]=u.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],l=[];for(let d=0,f=u.length;d<f;d++){let c=u[d];l.push(c.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let l=s[u];this.setAttribute(u,l.clone(t))}let r=e.morphAttributes;for(let u in r){let l=[],d=r[u];for(let f=0,c=d.length;f<c;f++)l.push(d[f].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,l=a.length;u<l;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pc=new U,Fp=new U,Up=new $e,fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Up.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Op=0,_i=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Qs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ui=new U,mc=new U,Ia=new U,Pa=new U,Fi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Pa.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),o=Pa.dot(this.direction),h=-Pa.dot(Ia),u=Pa.lengthSq(),l=Math.abs(1-a*a),d,f,c,_;if(l>0)if(d=a*h-o,f=a*o-h,_=r*l,d>=0)if(f>=-_)if(f<=_){let M=1/l;d*=M,f*=M,c=d*(d+a*f+2*o)+f*(a*d+f+2*h)+u}else f=r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*h)+u;else f=-r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*h)+u;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),c=-d*d+f*(f+2*h)+u):f<=_?(d=0,f=Math.min(Math.max(-r,-h),r),c=f*(f+2*h)+u):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),c=-d*d+f*(f+2*h)+u);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),c=-d*d+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(Ia,f),c}intersectSphere(e,t){if(e.radius<0)return null;ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h,u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),l>=0?(r=(e.min.y-f.y)*l,a=(e.max.y-f.y)*l):(r=(e.max.y-f.y)*l,a=(e.min.y-f.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,h=o.x,u=o.y,l=o.z,d=e.x-a.x,f=e.y-a.y,c=e.z-a.z,_=t.x-a.x,M=t.y-a.y,g=t.z-a.z,m=n.x-a.x,p=n.y-a.y,v=n.z-a.z,x=Math.abs(h),w=Math.abs(u),E=Math.abs(l),y,S,L,R,C,D,N,P,k,z,H,ie;if(x>=w&&x>=E?(L=h,D=d,k=_,ie=m,h>=0?(y=u,S=l,R=f,C=c,N=M,P=g,z=p,H=v):(y=l,S=u,R=c,C=f,N=g,P=M,z=v,H=p)):w>=E?(L=u,D=f,k=M,ie=p,u>=0?(y=l,S=h,R=c,C=d,N=g,P=_,z=v,H=m):(y=h,S=l,R=d,C=c,N=_,P=g,z=m,H=v)):(L=l,D=c,k=g,ie=v,l>=0?(y=h,S=u,R=d,C=f,N=_,P=M,z=m,H=p):(y=u,S=h,R=f,C=d,N=M,P=_,z=p,H=m)),L===0)return null;let X=y/L,j=S/L,Q=1/L,Te=R-X*D,ke=C-j*D,Z=N-X*k,Me=P-j*k,Re=z-X*ie,ze=H-j*ie,Se=Re*Me-ze*Z,Ge=Te*ze-ke*Re,Rt=Z*ke-Me*Te;if(s){if(Se<0||Ge<0||Rt<0)return null}else if((Se<0||Ge<0||Rt<0)&&(Se>0||Ge>0||Rt>0))return null;let qe=Se+Ge+Rt;if(qe===0)return null;let rt=Q*(Se*D+Ge*k+Rt*ie);return(qe>0?rt<0:rt>0)?null:this.at(rt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bd=new wt,ts=new Fi,La=new ss,Ed=new U,Da=new U,Na=new U,Fa=new U,gc=new U,Ua=new U,wd=new U,Oa=new U,ee=class extends Vt{constructor(e=new Wt,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ua.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let l=o[h],d=r[h];l!==0&&(gc.fromBufferAttribute(d,e),a?Ua.addScaledVector(gc,l):Ua.addScaledVector(gc.sub(t),l))}t.add(Ua)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(La.containsPoint(ts.origin)===!1&&(ts.intersectSphere(La,Ed)===null||ts.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(bd.copy(r).invert(),ts.copy(e.ray).applyMatrix4(bd),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,f=r.groups,c=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let g=f[_],m=a[g.materialIndex],p=Math.max(g.start,c.start),v=Math.min(o.count,Math.min(g.start+g.count,c.start+c.count));for(let x=p,w=v;x<w;x+=3){let E=o.getX(x),y=o.getX(x+1),S=o.getX(x+2);s=Ba(this,m,e,n,u,l,d,E,y,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,c.start),M=Math.min(o.count,c.start+c.count);for(let g=_,m=M;g<m;g+=3){let p=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);s=Ba(this,a,e,n,u,l,d,p,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){let g=f[_],m=a[g.materialIndex],p=Math.max(g.start,c.start),v=Math.min(h.count,Math.min(g.start+g.count,c.start+c.count));for(let x=p,w=v;x<w;x+=3){let E=x,y=x+1,S=x+2;s=Ba(this,m,e,n,u,l,d,E,y,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,c.start),M=Math.min(h.count,c.start+c.count);for(let g=_,m=M;g<m;g+=3){let p=g,v=g+1,x=g+2;s=Ba(this,a,e,n,u,l,d,p,v,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};lo=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,h,u=jt,l=jt,d,f){super(null,a,o,h,u,l,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=new ss,kp=new re(.5,.5),ka=new U,Oi=class{constructor(e=new fn,t=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],u=r[3],l=r[4],d=r[5],f=r[6],c=r[7],_=r[8],M=r[9],g=r[10],m=r[11],p=r[12],v=r[13],x=r[14],w=r[15];if(s[0].setComponents(u-a,c-l,m-_,w-p).normalize(),s[1].setComponents(u+a,c+l,m+_,w+p).normalize(),s[2].setComponents(u+o,c+d,m+M,w+v).normalize(),s[3].setComponents(u-o,c-d,m-M,w-v).normalize(),n)s[4].setComponents(h,f,g,x).normalize(),s[5].setComponents(u-h,c-f,m-g,w-x).normalize();else if(s[4].setComponents(u-h,c-f,m-g,w-x).normalize(),t===Pn)s[5].setComponents(u+h,c+f,m+g,w+x).normalize();else if(t===Us)s[5].setComponents(h,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=kp.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new wt,co=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},rs=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ho=new U,uo=new U,Ad=new wt,mr=new Fi,Ha=new ss,_c=new U,Rd=new U,Gs=class extends Vt{constructor(e=new Wt,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ho.fromBufferAttribute(t,s-1),uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ho.distanceTo(uo);e.setAttribute("lineDistance",new pt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Ad.copy(s).invert(),mr.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){let c=Math.max(0,a.start),_=Math.min(l.count,a.start+a.count);for(let M=c,g=_-1;M<g;M+=u){let m=l.getX(M),p=l.getX(M+1),v=za(this,e,mr,h,m,p,M);v&&t.push(v)}if(this.isLineLoop){let M=l.getX(_-1),g=l.getX(c),m=za(this,e,mr,h,M,g,_-1);m&&t.push(m)}}else{let c=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=c,g=_-1;M<g;M+=u){let m=za(this,e,mr,h,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=za(this,e,mr,h,_-1,c,_-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Cd=new U,Id=new U,fo=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cd.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cd.distanceTo(Id);e.setAttribute("lineDistance",new pt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ir=class extends mn{constructor(e=[],t=us,n,s,r,a,o,h,u,l){super(e,t,n,s,r,a,o,h,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends mn{constructor(e,t,n,s,r,a,o,h,u){super(e,t,n,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class extends mn{constructor(e,t,n=Vn,s,r,a,o=jt,h=jt,u,l=pi,d=1){if(l!==pi&&l!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,h,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends xi{constructor(e,t=Vn,n=us,s,r,a=jt,o=jt,h,u=pi){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,h,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ke=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],l=[],d=[],f=0,c=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(d,2));function _(M,g,m,p,v,x,w,E,y,S,L){let R=x/y,C=w/S,D=x/2,N=w/2,P=E/2,k=y+1,z=S+1,H=0,ie=0,X=new U;for(let j=0;j<z;j++){let Q=j*C-N;for(let Te=0;Te<k;Te++){let ke=Te*R-D;X[M]=ke*p,X[g]=Q*v,X[m]=P,u.push(X.x,X.y,X.z),X[M]=0,X[g]=0,X[m]=E>0?1:-1,l.push(X.x,X.y,X.z),d.push(Te/y),d.push(1-j/S),H+=1}}for(let j=0;j<S;j++)for(let Q=0;Q<y;Q++){let Te=f+Q+k*j,ke=f+Q+k*(j+1),Z=f+(Q+1)+k*(j+1),Me=f+(Q+1)+k*j;h.push(Te,ke,Me),h.push(ke,Z,Me),ie+=6}o.addGroup(c,ie,L),c+=ie,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xe=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],f=[],c=[],_=0,M=[],g=n/2,m=0;p(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(c,2));function p(){let x=new U,w=new U,E=0,y=(t-e)/n;for(let S=0;S<=r;S++){let L=[],R=S/r,C=R*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,P=N*h+o,k=Math.sin(P),z=Math.cos(P);w.x=C*k,w.y=-R*n+g,w.z=C*z,d.push(w.x,w.y,w.z),x.set(k,y,z).normalize(),f.push(x.x,x.y,x.z),c.push(N,1-R),L.push(_++)}M.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let R=M[L][S],C=M[L+1][S],D=M[L+1][S+1],N=M[L][S+1];(e>0||L!==0)&&(l.push(R,C,N),E+=3),(t>0||L!==r-1)&&(l.push(C,D,N),E+=3)}u.addGroup(m,E,0),m+=E}function v(x){let w=_,E=new re,y=new U,S=0,L=x===!0?e:t,R=x===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*R,0),f.push(0,R,0),c.push(.5,.5),_++;let C=_;for(let D=0;D<=s;D++){let P=D/s*h+o,k=Math.cos(P),z=Math.sin(P);y.x=L*z,y.y=g*R,y.z=L*k,d.push(y.x,y.y,y.z),f.push(0,R,0),E.x=k*.5+.5,E.y=z*.5*R+.5,c.push(E.x,E.y),_++}for(let D=0;D<s;D++){let N=w+D,P=C+D;x===!0?l.push(P,P+1,N):l.push(P+1,P,N),S+=3}u.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),u(n),l(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(p){let v=new U,x=new U,w=new U;for(let E=0;E<t.length;E+=3)c(t[E+0],v),c(t[E+1],x),c(t[E+2],w),h(v,x,w,p)}function h(p,v,x,w){let E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let L=p.clone().lerp(x,S/E),R=v.clone().lerp(x,S/E),C=E-S;for(let D=0;D<=C;D++)D===0&&S===E?y[S][D]=L:y[S][D]=L.clone().lerp(R,D/C)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let R=Math.floor(L/2);L%2===0?(f(y[S][R+1]),f(y[S+1][R]),f(y[S][R])):(f(y[S][R+1]),f(y[S+1][R+1]),f(y[S+1][R]))}}function u(p){let v=new U;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(p),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function l(){let p=new U;for(let v=0;v<r.length;v+=3){p.x=r[v+0],p.y=r[v+1],p.z=r[v+2];let x=g(p)/2/Math.PI+.5,w=m(p)/Math.PI+.5;a.push(x,1-w)}_(),d()}function d(){for(let p=0;p<a.length;p+=6){let v=a[p+0],x=a[p+2],w=a[p+4],E=Math.max(v,x,w),y=Math.min(v,x,w);E>.9&&y<.1&&(v<.2&&(a[p+0]+=1),x<.2&&(a[p+2]+=1),w<.2&&(a[p+4]+=1))}}function f(p){r.push(p.x,p.y,p.z)}function c(p,v){let x=p*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function _(){let p=new U,v=new U,x=new U,w=new U,E=new re,y=new re,S=new re;for(let L=0,R=0;L<r.length;L+=9,R+=6){p.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),x.set(r[L+6],r[L+7],r[L+8]),E.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(p).add(v).add(x).divideScalar(3);let C=g(w);M(E,R+0,p,C),M(y,R+2,v,C),M(S,R+4,x,C)}}function M(p,v,x,w){w<0&&p.x===1&&(a[v]=p.x-1),x.x===0&&x.z===0&&(a[v]=w/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let l=n[s],f=n[s+1]-l,c=(a-l)/f;return(s+c)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new re:new U);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,h=new wt;for(let c=0;c<=e;c++){let _=c/e;s[c]=this.getTangentAt(_,new U)}r[0]=new U,a[0]=new U;let u=Number.MAX_VALUE,l=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let c=1;c<=e;c++){if(r[c]=r[c-1].clone(),a[c]=a[c-1].clone(),o.crossVectors(s[c-1],s[c]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(nt(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(h.makeRotationAxis(o,_))}a[c].crossVectors(s[c],r[c])}if(t===!0){let c=Math.acos(nt(r[0].dot(r[e]),-1,1));c/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(c=-c);for(let _=1;_<=e;_++)r[_].applyMatrix4(h.makeRotationAxis(s[_],c*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=h-this.aX,c=u-this.aY;h=f*l-c*d+this.aX,u=f*d+c*l+this.aY}return n.set(h,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends Vs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Pd=new U,Ld=new U,xc=new ch,yc=new ch,vc=new ch,Ws=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,l;this.closed||o>0?u=s[(o-1)%r]:(Ld.subVectors(s[0],s[1]).add(s[0]),u=Ld);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Pd),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,_=Math.pow(u.distanceToSquared(d),c),M=Math.pow(d.distanceToSquared(f),c),g=Math.pow(f.distanceToSquared(l),c);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),xc.initNonuniformCatmullRom(u.x,d.x,f.x,l.x,_,M,g),yc.initNonuniformCatmullRom(u.y,d.y,f.y,l.y,_,M,g),vc.initNonuniformCatmullRom(u.z,d.z,f.z,l.z,_,M,g)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(u.x,d.x,f.x,l.x,this.tension),yc.initCatmullRom(u.y,d.y,f.y,l.y,this.tension),vc.initCatmullRom(u.z,d.z,f.z,l.z,this.tension));return n.set(xc.calc(h),yc.calc(h),vc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Dr=class extends An{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends An{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vr(e,s.x,r.x,a.x,o.x),vr(e,s.y,r.y,a.y,o.y),vr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nr=class extends An{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends An{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends An{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends An{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y),yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],l=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Dd(o,h.x,u.x,l.x,d.x),Dd(o,h.y,u.y,l.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},xo=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Ws,CubicBezierCurve:Dr,CubicBezierCurve3:go,EllipseCurve:Vs,LineCurve:Nr,LineCurve3:_o,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Ur,SplineCurve:Or}),yo=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let u=0;u<h.length;u++){let l=h[u];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Br=class extends yo{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Nr(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Dr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){let u=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+u,t+l,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){let u=new Vs(e,t,n,s,r,a,o,h);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let l=u.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends Br{constructor(e){super(e),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Br().fromJSON(s))}return this}};Rc=class{static triangulate(e,t,n=2){return Yp(e,t,n)}},Qn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Fd(e),Ud(n,e);let a=e.length;t.forEach(Fd);for(let h=0;h<t.length;h++)s.push(a),a+=t[h].length,Ud(n,t[h]);let o=Rc.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};Gr=class i extends Wt{constructor(e=new Bi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,h=e.length;o<h;o++){let u=e[o];a(u)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let h=[],u=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,c=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:c-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:hm,v,x=!1,w,E,y,S;if(m){v=m.getSpacedPoints(l),x=!0,f=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(l,ne),E=new U,y=new U,S=new U}f||(g=0,c=0,_=0,M=0);let L=o.extractPoints(u),R=L.shape,C=L.holes;if(!Qn.isClockWise(R)){R=R.reverse();for(let ne=0,fe=C.length;ne<fe;ne++){let ce=C[ne];Qn.isClockWise(ce)&&(C[ne]=ce.reverse())}}function N(ne){let ce=10000000000000001e-36,Ae=ne[0];for(let ve=1;ve<=ne.length;ve++){let et=ve%ne.length,Ue=ne[et],lt=Ue.x-Ae.x,ct=Ue.y-Ae.y,_t=lt*lt+ct*ct,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ae.x),Math.abs(Ae.y)),Ht=ce*B*B;if(_t<=Ht){ne.splice(et,1),ve--;continue}Ae=Ue}}N(R),C.forEach(N);let P=C.length,k=R;for(let ne=0;ne<P;ne++){let fe=C[ne];R=R.concat(fe)}function z(ne,fe,ce){return fe||Ye("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(fe,ce)}let H=R.length;function ie(ne,fe,ce){let Ae,ve,et,Ue=ne.x-fe.x,lt=ne.y-fe.y,ct=ce.x-ne.x,_t=ce.y-ne.y,B=Ue*Ue+lt*lt,Ht=Ue*_t-lt*ct;if(Math.abs(Ht)>Number.EPSILON){let at=Math.sqrt(B),bt=Math.sqrt(ct*ct+_t*_t),_e=fe.x-lt/at,Nt=fe.y+Ue/at,Ve=ce.x-_t/bt,Ze=ce.y+ct/bt,I=((Ve-_e)*_t-(Ze-Nt)*ct)/(Ue*_t-lt*ct);Ae=_e+Ue*I-ne.x,ve=Nt+lt*I-ne.y;let b=Ae*Ae+ve*ve;if(b<=2)return new re(Ae,ve);et=Math.sqrt(b/2)}else{let at=!1;Ue>Number.EPSILON?ct>Number.EPSILON&&(at=!0):Ue<-Number.EPSILON?ct<-Number.EPSILON&&(at=!0):Math.sign(lt)===Math.sign(_t)&&(at=!0),at?(Ae=-lt,ve=Ue,et=Math.sqrt(B)):(Ae=Ue,ve=lt,et=Math.sqrt(B/2))}return new re(Ae/et,ve/et)}let X=[];for(let ne=0,fe=k.length,ce=fe-1,Ae=ne+1;ne<fe;ne++,ce++,Ae++)ce===fe&&(ce=0),Ae===fe&&(Ae=0),X[ne]=ie(k[ne],k[ce],k[Ae]);let j=[],Q,Te=X.concat();for(let ne=0,fe=P;ne<fe;ne++){let ce=C[ne];Q=[];for(let Ae=0,ve=ce.length,et=ve-1,Ue=Ae+1;Ae<ve;Ae++,et++,Ue++)et===ve&&(et=0),Ue===ve&&(Ue=0),Q[Ae]=ie(ce[Ae],ce[et],ce[Ue]);j.push(Q),Te=Te.concat(Q)}let ke;if(g===0)ke=Qn.triangulateShape(k,C);else{let ne=[],fe=[];for(let ce=0;ce<g;ce++){let Ae=ce/g,ve=c*Math.cos(Ae*Math.PI/2),et=_*Math.sin(Ae*Math.PI/2)+M;for(let Ue=0,lt=k.length;Ue<lt;Ue++){let ct=z(k[Ue],X[Ue],et);Ge(ct.x,ct.y,-ve),Ae===0&&ne.push(ct)}for(let Ue=0,lt=P;Ue<lt;Ue++){let ct=C[Ue];Q=j[Ue];let _t=[];for(let B=0,Ht=ct.length;B<Ht;B++){let at=z(ct[B],Q[B],et);Ge(at.x,at.y,-ve),Ae===0&&_t.push(at)}Ae===0&&fe.push(_t)}}ke=Qn.triangulateShape(ne,fe)}let Z=ke.length,Me=_+M;for(let ne=0;ne<H;ne++){let fe=f?z(R[ne],Te[ne],Me):R[ne];x?(y.copy(w.normals[0]).multiplyScalar(fe.x),E.copy(w.binormals[0]).multiplyScalar(fe.y),S.copy(v[0]).add(y).add(E),Ge(S.x,S.y,S.z)):Ge(fe.x,fe.y,0)}for(let ne=1;ne<=l;ne++)for(let fe=0;fe<H;fe++){let ce=f?z(R[fe],Te[fe],Me):R[fe];x?(y.copy(w.normals[ne]).multiplyScalar(ce.x),E.copy(w.binormals[ne]).multiplyScalar(ce.y),S.copy(v[ne]).add(y).add(E),Ge(S.x,S.y,S.z)):Ge(ce.x,ce.y,d/l*ne)}for(let ne=g-1;ne>=0;ne--){let fe=ne/g,ce=c*Math.cos(fe*Math.PI/2),Ae=_*Math.sin(fe*Math.PI/2)+M;for(let ve=0,et=k.length;ve<et;ve++){let Ue=z(k[ve],X[ve],Ae);Ge(Ue.x,Ue.y,d+ce)}for(let ve=0,et=C.length;ve<et;ve++){let Ue=C[ve];Q=j[ve];for(let lt=0,ct=Ue.length;lt<ct;lt++){let _t=z(Ue[lt],Q[lt],Ae);x?Ge(_t.x,_t.y+v[l-1].y,v[l-1].x+ce):Ge(_t.x,_t.y,d+ce)}}}Re(),ze();function Re(){let ne=s.length/3;if(f){let fe=0,ce=H*fe;for(let Ae=0;Ae<Z;Ae++){let ve=ke[Ae];Rt(ve[2]+ce,ve[1]+ce,ve[0]+ce)}fe=l+g*2,ce=H*fe;for(let Ae=0;Ae<Z;Ae++){let ve=ke[Ae];Rt(ve[0]+ce,ve[1]+ce,ve[2]+ce)}}else{for(let fe=0;fe<Z;fe++){let ce=ke[fe];Rt(ce[2],ce[1],ce[0])}for(let fe=0;fe<Z;fe++){let ce=ke[fe];Rt(ce[0]+H*l,ce[1]+H*l,ce[2]+H*l)}}n.addGroup(ne,s.length/3-ne,0)}function ze(){let ne=s.length/3,fe=0;Se(k,fe),fe+=k.length;for(let ce=0,Ae=C.length;ce<Ae;ce++){let ve=C[ce];Se(ve,fe),fe+=ve.length}n.addGroup(ne,s.length/3-ne,1)}function Se(ne,fe){let ce=ne.length;for(;--ce>=0;){let Ae=ce,ve=ce-1;ve<0&&(ve=ne.length-1);for(let et=0,Ue=l+g*2;et<Ue;et++){let lt=H*et,ct=H*(et+1),_t=fe+Ae+lt,B=fe+ve+lt,Ht=fe+ve+ct,at=fe+Ae+ct;qe(_t,B,Ht,at)}}}function Ge(ne,fe,ce){h.push(ne),h.push(fe),h.push(ce)}function Rt(ne,fe,ce){rt(ne),rt(fe),rt(ce);let Ae=s.length/3,ve=p.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);ot(ve[0]),ot(ve[1]),ot(ve[2])}function qe(ne,fe,ce,Ae){rt(ne),rt(fe),rt(Ae),rt(fe),rt(ce),rt(Ae);let ve=s.length/3,et=p.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);ot(et[0]),ot(et[1]),ot(et[3]),ot(et[1]),ot(et[2]),ot(et[3])}function rt(ne){s.push(h[ne*3+0]),s.push(h[ne*3+1]),s.push(h[ne*3+2])}function ot(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xo[s.type]().fromJSON(s)),new i(n,e.options)}},hm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],h=e[n*3+1],u=e[s*3],l=e[s*3+1];return[new re(r,a),new re(o,h),new re(u,l)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],h=e[t*3+2],u=e[n*3],l=e[n*3+1],d=e[n*3+2],f=e[s*3],c=e[s*3+1],_=e[s*3+2],M=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-l)<Math.abs(a-u)?[new re(a,1-h),new re(u,1-d),new re(f,1-_),new re(M,1-m)]:[new re(o,1-h),new re(l,1-d),new re(c,1-_),new re(g,1-m)]}};ls=class i extends po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cs=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),u=o+1,l=h+1,d=e/o,f=t/h,c=[],_=[],M=[],g=[];for(let m=0;m<l;m++){let p=m*f-a;for(let v=0;v<u;v++){let x=v*d-r;_.push(x,-p,0),M.push(0,0,1),g.push(v/o),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let p=0;p<o;p++){let v=p+u*m,x=p+u*(m+1),w=p+1+u*(m+1),E=p+1+u*m;c.push(v,x,E),c.push(x,w,E)}this.setIndex(c),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vr=class i extends Wt{constructor(e=new Bi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(e)===!1)u(e);else for(let l=0;l<e.length;l++)u(e[l]),this.addGroup(o,h,l),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(a,2));function u(l){let d=s.length/3,f=l.extractPoints(t),c=f.shape,_=f.holes;Qn.isClockWise(c)===!1&&(c=c.reverse());for(let g=0,m=_.length;g<m;g++){let p=_[g];Qn.isClockWise(p)===!0&&(_[g]=p.reverse())}let M=Qn.triangulateShape(c,_);for(let g=0,m=_.length;g<m;g++){let p=_[g];c=c.concat(p)}for(let g=0,m=c.length;g<m;g++){let p=c[g];s.push(p.x,p.y,0),r.push(0,0,1),a.push(p.x,p.y)}for(let g=0,m=M.length;g<m;g++){let p=M[g],v=p[0]+d,x=p[1]+d,w=p[2]+d;n.push(v,x,w),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return um(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};Rn=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),u=0,l=[],d=new U,f=new U,c=[],_=[],M=[],g=[];for(let m=0;m<=n;m++){let p=[],v=m/n,x=a+v*o,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w),y=0;m===0&&a===0?y=.5/t:m===n&&h===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;d.x=-E*Math.cos(R),d.y=w,d.z=E*Math.sin(R),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(L+y,1-v),p.push(u++)}l.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let v=l[m][p+1],x=l[m][p],w=l[m+1][p],E=l[m+1][p+1];(m!==0||a>0)&&c.push(v,x,E),(m!==n-1||h<Math.PI)&&c.push(x,w,E)}this.setIndex(c),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qs=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],l=[],d=[],f=new U,c=new U,_=new U;for(let M=0;M<=n;M++){let g=a+M/n*o;for(let m=0;m<=s;m++){let p=m/s*r;c.x=(e+t*Math.cos(g))*Math.cos(p),c.y=(e+t*Math.cos(g))*Math.sin(p),c.z=t*Math.sin(g),u.push(c.x,c.y,c.z),f.x=e*Math.cos(p),f.y=e*Math.sin(p),_.subVectors(c,f).normalize(),l.push(_.x,_.y,_.z),d.push(m/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let g=1;g<=s;g++){let m=(s+1)*M+g-1,p=(s+1)*(M-1)+g-1,v=(s+1)*(M-1)+g,x=(s+1)*M+g;h.push(m,p,x),h.push(p,v,x)}this.setIndex(h),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Wr=class i extends Wt{constructor(e=new Ur(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,h=new U,u=new re,l=new U,d=[],f=[],c=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(c,2));function M(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),p(),m()}function g(v){l=e.getPointAt(v/t,l);let x=a.normals[v],w=a.binormals[v];for(let E=0;E<=s;E++){let y=E/s*Math.PI*2,S=Math.sin(y),L=-Math.cos(y);h.x=L*x.x+S*w.x,h.y=L*x.y+S*w.y,h.z=L*x.z+S*w.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=l.x+n*h.x,o.y=l.y+n*h.y,o.z=l.z+n*h.z,d.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let x=1;x<=s;x++){let w=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),y=(s+1)*v+x,S=(s+1)*(v-1)+x;_.push(w,E,S),_.push(E,y,S)}}function p(){for(let v=0;v<=t;v++)for(let x=0;x<=s;x++)u.x=v/t,u.y=x/s,c.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Fu={clone:ms,merge:hn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vo=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ys=class extends Ce{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Mo=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bo=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,h=2*n-t;break;case wc:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let u=(n-t)*.5,l=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(h-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,c=this._weightNext,_=(n-t)/(s-t),M=_*_,g=M*_,m=-f*g+2*f*M-f*_,p=(1+f)*g+(-1.5-2*f)*M+(-.5+f)*_+1,v=(-1-c)*g+(1.5+c)*M+.5*_,x=c*g-c*M;for(let w=0;w!==o;++w)r[w]=m*a[l+w]+p*a[u+w]+v*a[h+w]+x*a[d+w];return r}},Eo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=(n-t)/(s-t),d=1-l;for(let f=0;f!==o;++f)r[f]=a[u+f]*d+a[h+f]*l;return r}},wo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,u=h-o,l=this.inTangents,d=this.outTangents;if(!l||!d){let _=(n-t)/(s-t),M=1-_;for(let g=0;g!==o;++g)r[g]=a[u+g]*M+a[h+g]*_;return r}let f=o*2,c=e-1;for(let _=0;_!==o;++_){let M=a[u+_],g=a[h+_],m=c*f+_*2,p=d[m],v=d[m+1],x=e*f+_*2,w=l[x],E=l[x+1],y=_m(n,t,p,w,s);r[_]=Uu(y,M,v,E,g)}return r}};Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wa(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break;case Sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wa(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wa(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){Ye("KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){Ye("KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&ap(s))for(let o=0,h=s.length;o!==h;++o){let u=s[o];if(isNaN(u)){Ye("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Za,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,u=e[o],l=e[o+1];if(u!==l&&(o!==1||u!==e[0]))if(s)h=!0;else{let d=o*n,f=d-n,c=d+n;for(let _=0;_!==n;++_){let M=t[d+_];if(M!==t[f+_]||M!==t[c+_]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let c=0;c!==n;++c)t[f+c]=t[d+c]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,u=0;u!==n;++u)t[h+u]=t[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=so;Hi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Mr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;Ao=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="color";Ro=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="number";Co=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(s-t),u=e*o;for(let l=u+o;u!==l;u+=4)wn.slerpFlat(r,0,a,u-o,a,u,h);return r}},Xr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Cn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Mr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Io=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="vector";Po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,d){return u.push(l,d),this},this.removeHandler=function(l){let d=u.indexOf(l);return d!==-1&&u.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=u.length;d<f;d+=2){let c=u[d],_=u[d+1];if(c.global&&(c.lastIndex=0),c.test(l))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new Po,Lo=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";Zs=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qr=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mc=new wt,Hd=new U,zd=new U,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Mc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),t.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xa=new U,qa=new wn,Jn=new U,Zr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,qa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xa,qa,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new U,Gd=new re,Vd=new re,ln=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cc=class extends Yr{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Kr=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends Yr{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ls=-90,Ds=1,$s=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new ln(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new ln(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new ln(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let h=new ln(Ls,Ds,e,t);h.layers=this.layers,this.add(h);let u=new ln(Ls,Ds,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(let u of t)this.remove(u);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,u,l]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,f,c),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Do=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dh="\\[\\]\\.:\\/",xm=new RegExp("["+dh+"]","g"),uh="[^"+dh+"]",ym="[^"+dh.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",uh),Mm=/(WCOD+)?/.source.replace("WCOD",ym),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),Em=new RegExp("^"+vm+Mm+Sm+bm+"$"),wm=["material","materials","bones","map"],Pc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===u){u=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Pc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];xv=new Float32Array(1),Wd=new wt,Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new Fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ye("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(e,t=!0,n=[]){return Lc(e,this,n,t),n.sort(Xd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Lc(e[s],this,n,t);return n.sort(Xd),n}};Js=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Dc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Ya=new gi,jr=class extends fo{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Wt;r.setIndex(new Ln(n,1)),r.setAttribute("position",new Ln(s,3)),super(r,new rs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ya.setFromObject(this.object),Ya.isEmpty())return;let e=Ya.min,t=Ya.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Qr=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function af(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rm(i){let e=new WeakMap;function t(o,h){let u=o.array,l=o.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,l),o.onUploadCallback();let c;if(u instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)c=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)c=i.SHORT;else if(u instanceof Uint32Array)c=i.UNSIGNED_INT;else if(u instanceof Int32Array)c=i.INT;else if(u instanceof Int8Array)c=i.BYTE;else if(u instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:c,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,u){let l=h.array,d=h.updateRanges;if(i.bindBuffer(u,o),d.length===0)i.bufferSubData(u,0,l);else{d.sort((c,_)=>c.start-_.start);let f=0;for(let c=1;c<d.length;c++){let _=d[f],M=d[c];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,d[f]=M)}d.length=f+1;for(let c=0,_=d.length;c<_;c++){let M=d[c];i.bufferSubData(u,M.start*l.BYTES_PER_ELEMENT,l,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,h),u.version=o.version}}return{get:s,remove:r,update:a}}function c_(i,e,t,n,s,r){let a=new je(0),o=s===!0?0:1,h,u,l=null,d=0,f=null;function c(p){let v=p.isScene===!0?p.background:null;if(v&&v.isTexture){let x=p.backgroundBlurriness>0;v=e.get(v,x)}return v}function _(p){let v=!1,x=c(p);x===null?g(a,o):x&&x.isColor&&(g(x,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(p,v){let x=c(v);x&&x.isCubeTexture?(u===void 0&&(u=new ee(new Ke(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(of),u.material.toneMapped=ut.getTransfer(x.colorSpace)!==vt,(l!==x||d!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,l=x,d=x.version,f=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new ee(new cs(2,2),new ei({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ut.getTransfer(x.colorSpace)!==vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,l=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function g(p,v){p.getRGB(Ml,hh(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,r)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,v=1){a.set(p),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,g(a,o)},render:_,addToRenderList:M,dispose:m}}function h_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,D,N,P,k){let z=!1,H=d(C,P,N,D);r!==H&&(r=H,u(r.object)),z=c(C,P,N,k),z&&_(C,P,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(C,D,N,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function h(){return i.createVertexArray()}function u(C){return i.bindVertexArray(C)}function l(C){return i.deleteVertexArray(C)}function d(C,D,N,P){let k=P.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let H=C.isInstancedMesh===!0?C.id:0,ie=z[H];ie===void 0&&(ie={},z[H]=ie);let X=ie[N.id];X===void 0&&(X={},ie[N.id]=X);let j=X[k];return j===void 0&&(j=f(h()),X[k]=j),j}function f(C){let D=[],N=[],P=[];for(let k=0;k<t;k++)D[k]=0,N[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function c(C,D,N,P){let k=r.attributes,z=D.attributes,H=0,ie=N.getAttributes();for(let X in ie)if(ie[X].location>=0){let Q=k[X],Te=z[X];if(Te===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Te=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Te=C.instanceColor)),Q===void 0||Q.attribute!==Te||Te&&Q.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function _(C,D,N,P){let k={},z=D.attributes,H=0,ie=N.getAttributes();for(let X in ie)if(ie[X].location>=0){let Q=z[X];Q===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let Te={};Te.attribute=Q,Q&&Q.data&&(Te.data=Q.data),k[X]=Te,H++}r.attributes=k,r.attributesNum=H,r.index=P}function M(){let C=r.newAttributes;for(let D=0,N=C.length;D<N;D++)C[D]=0}function g(C){m(C,0)}function m(C,D){let N=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;N[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),k[C]!==D&&(i.vertexAttribDivisor(C,D),k[C]=D)}function p(){let C=r.newAttributes,D=r.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==C[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function v(C,D,N,P,k,z,H){H===!0?i.vertexAttribIPointer(C,D,N,k,z):i.vertexAttribPointer(C,D,N,P,k,z)}function x(C,D,N,P){M();let k=P.attributes,z=N.getAttributes(),H=D.defaultAttributeValues;for(let ie in z){let X=z[ie];if(X.location>=0){let j=k[ie];if(j===void 0&&(ie==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),ie==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let Q=j.normalized,Te=j.itemSize,ke=e.get(j);if(ke===void 0)continue;let Z=ke.buffer,Me=ke.type,Re=ke.bytesPerElement,ze=Me===i.INT||Me===i.UNSIGNED_INT||j.gpuType===Bo;if(j.isInterleavedBufferAttribute){let Se=j.data,Ge=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Rt=j.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let qe=0;qe<X.locationSize;qe++)m(X.location+qe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let qe=0;qe<X.locationSize;qe++)g(X.location+qe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let qe=0;qe<X.locationSize;qe++)v(X.location+qe,Te/X.locationSize,Me,Q,Ge*Re,(Rt+Te/X.locationSize*qe)*Re,ze)}else{if(j.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se,j.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Se=0;Se<X.locationSize;Se++)v(X.location+Se,Te/X.locationSize,Me,Q,Te*Re,Te/X.locationSize*Se*Re,ze)}}else if(H!==void 0){let Q=H[ie];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(X.location,Q);break;case 3:i.vertexAttrib3fv(X.location,Q);break;case 4:i.vertexAttrib4fv(X.location,Q);break;default:i.vertexAttrib1fv(X.location,Q)}}}}p()}function w(){L();for(let C in n){let D=n[C];for(let N in D){let P=D[N];for(let k in P){let z=P[k];for(let H in z)l(z[H].object),delete z[H];delete P[k]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let N in D){let P=D[N];for(let k in P){let z=P[k];for(let H in z)l(z[H].object),delete z[H];delete P[k]}}delete n[C.id]}function y(C){for(let D in n){let N=n[D];for(let P in N){let k=N[P];if(k[C.id]===void 0)continue;let z=k[C.id];for(let H in z)l(z[H].object),delete z[H];delete k[C.id]}}}function S(C){for(let D in n){let N=n[D],P=C.isInstancedMesh===!0?C.id:0,k=N[P];if(k!==void 0){for(let z in k){let H=k[z];for(let ie in H)l(H[ie].object),delete H[ie];delete k[z]}delete N[P],Object.keys(N).length===0&&delete n[D]}}}function L(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:g,disableUnusedAttributes:p}}function d_(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,l){l!==0&&(i.drawArraysInstanced(n,h,u,l),t.update(u,n,l))}function o(h,u,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,l);let f=0;for(let c=0;c<l;c++)f+=u[c];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==qn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vn&&y!==Wn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",l=h(u);l!==u&&(We("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:v,maxFragmentUniforms:x,maxSamples:w,samples:E}}function f_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new fn,o=new $e,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let c=d.length!==0||f||n!==0||s;return s=f,n=d.length,c},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=l(d,f,0)},this.setState=function(d,f,c){let _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?l(null):u();else{let p=r?0:n,v=p*4,x=m.clippingState||null;h.value=x,x=l(_,f,v,c);for(let w=0;w!==v;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(d,f,c,_){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=h.value,_!==!0||g===null){let m=c+M*4,p=f.matrixWorldInverse;o.getNormalMatrix(p),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=c;v!==M;++v,x+=4)a.copy(d[v]).applyMatrix4(p,o),a.normal.toArray(g,x),g[x+3]=a.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function ku(i,e,t){return new da(i,{minFilter:yi,generateMipmaps:e,type:Xn,colorSpace:Sr,depthBuffer:t})}function ua(i,e,t){return new ei({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:gn,blending:hs,depthTest:!1,depthWrite:!1})}function y_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function v_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function M_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function Hu(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,c=!1){return f==null?null:c?a(f):r(f)}function r(f){if(f&&f.isTexture){let c=f.mapping;if(c===Fo||c===Uo)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let M=new da(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",u),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let c=f.mapping,_=c===Fo||c===Uo,M=c===us||c===er;if(_||M){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new bl(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let p=f.image;return _&&p&&p.height>0||M&&p&&h(p)?(n===null&&(n=new bl(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",l),g.texture):null}}}return f}function o(f,c){return c===Fo?f.mapping=us:c===Uo&&(f.mapping=er),f}function h(f){let c=0,_=6;for(let M=0;M<_;M++)f[M]!==void 0&&c++;return c===_}function u(f){let c=f.target;c.removeEventListener("dispose",u);let _=e.get(c);_!==void 0&&(e.delete(c),_.dispose())}function l(f){let c=f.target;c.removeEventListener("dispose",l);let _=t.get(c);_!==void 0&&(t.delete(c),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function b_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&is("WebGLRenderer: "+n+" extension not supported."),s}}}function E_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){h(_.target)}function h(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function l(_){let M=_.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function d(_){let M=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let p=M!==null?M.array.length:g.array.length/3-1,v=g.count>=65535?Cr:Rr,x=new v(Math.ceil(p/3)*6,1),w=x.array;if(M!==null){let y=M.array;m=M.version;for(let S=0,L=0;S<p;S+=3){let R=y[S+0],C=y[S+1],D=y[S+2];w[L++]=R,w[L++]=C,w[L++]=C,w[L++]=D,w[L++]=D,w[L++]=R}}else{m=g.version;for(let y=0,S=0;y<p;y+=3){let L=y+0,R=y+1,C=y+2;w[S++]=L,w[S++]=R,w[S++]=R,w[S++]=C,w[S++]=C,w[S++]=L}}x.version=m;let E=r.get(_);E&&e.remove(E),r.set(_,x)}function f(_){let M=r.get(_);if(M){let g=_.index;g!==null&&M.version<g.version&&d(_)}else d(_);return r.get(_)}function c(){for(let _ in s){let M=s[_].deref();M!==void 0&&h(M)}}return{get:u,update:l,getWireframeAttribute:f,dispose:c}}function w_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function h(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function u(d,f,c){c!==0&&(i.drawElementsInstanced(n,f,r,d*a,c),t.update(f,n,c))}function l(d,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,c);let M=0;for(let g=0;g<c;g++)M+=f[g];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=u,this.renderMultiDraw=l}function T_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new It;function r(a,o,h){let u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,f=n.get(o);if(f===void 0||f.count!==d){let L=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let c=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],v=0;c===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let x=o.attributes.position.count*v,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*w*4*d),y=new wr(E,x,w,d);y.type=Wn,y.needsUpdate=!0;let S=v*4;for(let R=0;R<d;R++){let C=g[R],D=m[R],N=p[R],P=x*w*4*R;for(let k=0;k<C.count;k++){let z=k*S;c===!0&&(s.fromBufferAttribute(C,k),E[P+z+0]=s.x,E[P+z+1]=s.y,E[P+z+2]=s.z,E[P+z+3]=0),_===!0&&(s.fromBufferAttribute(D,k),E[P+z+4]=s.x,E[P+z+5]=s.y,E[P+z+6]=s.z,E[P+z+7]=0),M===!0&&(s.fromBufferAttribute(N,k),E[P+z+8]=s.x,E[P+z+9]=s.y,E[P+z+10]=s.z,E[P+z+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new re(x,w)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let c=0;for(let M=0;M<u.length;M++)c+=u[M];let _=o.morphTargetsRelative?1:1-c;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R_(i,e,t,n,s){let r=new WeakMap;function a(u){let l=s.render.frame,d=u.geometry,f=e.get(u,d);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==l&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let c=u.skeleton;r.get(c)!==l&&(c.update(),r.set(c,l))}return f}function o(){r=new WeakMap}function h(u){let l=u.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}function I_(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,u=null,l=new Wt;l.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new pt([0,2,0,0,2,0],2));let d=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ee(l,d),c=new $r(-1,1,1,-1,0,1),_=null,M=null,g=!1,m,p=null,v=[],x=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),h!==null&&h.setSize(w,E);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){v=w,x=v.length>0&&v[0].isRenderPass===!0;let E=a.width,y=a.height;v.length>0&&o===null&&(o=new Tn(E,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),h=new Tn(E,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&u===null&&(u=new xi(E,y),r===!0&&(u.format=vi,u.type=fs)),a.dispose(),a.depthTexture=S?u:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<v.length;L++){let R=v[L];R.setSize&&R.setSize(E,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(w,E){if(g||w.toneMapping===ti&&v.length===0)return!1;if(p=E,E!==null){let y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return x===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=m,g=!0;let y=a,S=o;for(let L=0;L<v.length;L++){let R=v[L];R.enabled!==!1&&(R.render(w,S,y,E),R.needsSwap!==!1&&(y=S,S=S===o?h:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,d.defines={},ut.getTransfer(_)===vt&&(d.defines.SRGB_TRANSFER="");let L=C_[M];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(p),w.render(f,c),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),d.dispose()}}function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),qt(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),qt(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),qt(t,n)}}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function G_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function W_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Tl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(df):r=hf,t.setTexture2D(e||r,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(uf):r=mf,t.setTextureCube(e||r,s)}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ff,s)}function $_(i){switch(i){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return F_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return H_;case 35669:case 35673:return z_;case 5125:return G_;case 36294:return V_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return K_}}function J_(i,e){i.uniform1fv(this.addr,e)}function j_(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Q_(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sx(i,e){i.uniform1iv(this.addr,e)}function rx(i,e){i.uniform2iv(this.addr,e)}function ax(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function lx(i,e){i.uniform1uiv(this.addr,e)}function cx(i,e){i.uniform2uiv(this.addr,e)}function hx(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function ux(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(df):a=hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pf,r[a])}function px(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(uf):a=mf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function mx(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ff,r[a])}function gx(i){switch(i){case 5126:return J_;case 35664:return j_;case 35665:return Q_;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function _x(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){Yu(t,u===void 0?new _h(o,i,e):new xh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new yh(o),Yu(t,d)),t=d}}}function Zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function vx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Mx(i){ut._getMatrix(Ku,ut.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(e),o)}else return r}function Sx(i,e){let t=Mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ex(i,e){let t=bx[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function wx(){ut.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Ax(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ha(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function vh(i){return i.replace(Cx,Ix)}function Ix(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}function Qu(i){return i.replace(Px,Lx)}function Lx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Nx(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[i.combine]||"ENVMAP_BLENDING_NONE"}function kx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=Nx(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Ux(t),d=Bx(t),f=Tx(t),c=Ax(r),_=s.createProgram(),M,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ha).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(M=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,c,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?st.tonemapping_pars_fragment:"",t.toneMapping!==ti?Ex("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=vh(a),a=Ju(a,t),a=ju(a,t),o=vh(o),o=Ju(o,t),o=ju(o,t),a=Qu(a),o=Qu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=m+M+a,v=m+g+o,x=Zu(s,s.VERTEX_SHADER,p),w=Zu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,x),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(w)||"",P=C.trim(),k=D.trim(),z=N.trim(),H=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,w);else{let X=$u(s,x,"vertex"),j=$u(s,w,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+j)}else P!==""?We("WebGLProgram: Program Info Log:",P):(k===""||z==="")&&(ie=!1);ie&&(R.diagnostics={runnable:H,programLog:P,vertexShader:{log:k,prefix:M},fragmentShader:{log:z,prefix:g}})}s.deleteShader(x),s.deleteShader(w),y=new ir(s,_),S=Rx(s,_)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,xx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=w,this}function zx(i){return i===Xi||i===oa||i===la}function Gx(i,e,t,n,s,r){let a=new Hs,o=new Mh,h=new Set,u=[],l=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(y){return h.add(y),y===0?"uv":`uv${y}`}function _(y,S,L,R,C,D){let N=R.fog,P=C.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||k,z),ie=f[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&We("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=j!==void 0?j.length:0,Te=0;P.morphAttributes.position!==void 0&&(Te=1),P.morphAttributes.normal!==void 0&&(Te=2),P.morphAttributes.color!==void 0&&(Te=3);let ke,Z,Me,Re;if(ie){let be=ii[ie];ke=be.vertexShader,Z=be.fragmentShader}else{ke=y.vertexShader,Z=y.fragmentShader;let be=o.getVertexShaderStage(y),St=o.getFragmentShaderStage(y);o.update(y,be,St),Me=be.id,Re=St.id}let ze=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ge=C.isInstancedMesh===!0,Rt=C.isBatchedMesh===!0,qe=!!y.map,rt=!!y.matcap,ot=!!H,ne=ot&&H.isPMREMTexture===!0,fe=!!y.aoMap,ce=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,et=!!y.displacementMap,Ue=!!y.emissiveMap,lt=!!y.metalnessMap,ct=!!y.roughnessMap,_t=y.anisotropy>0,B=y.clearcoat>0,Ht=y.diffuseRoughness>0,at=y.dispersion>0,bt=y.retroreflectivity>0,_e=y.iridescence>0,Nt=y.sheen>0,Ve=y.transmission>0,Ze=_t&&!!y.anisotropyMap,I=B&&!!y.clearcoatMap,b=B&&!!y.clearcoatNormalMap,V=B&&!!y.clearcoatRoughnessMap,ae=Ht&&!!y.diffuseRoughnessMap,te=_e&&!!y.iridescenceMap,he=_e&&!!y.iridescenceThicknessMap,xe=Nt&&!!y.sheenColorMap,K=Nt&&!!y.sheenRoughnessMap,$=!!y.specularMap,pe=!!y.specularColorMap,F=!!y.specularIntensityMap,J=Ve&&!!y.transmissionMap,Y=Ve&&!!y.thicknessMap,me=!!y.gradientMap,le=!!y.alphaMap,de=y.alphaTest>0,Oe=!!y.alphaHash,it=!!y.extensions,oe=ti;y.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(oe=i.toneMapping);let He=ne?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,tt={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:ke,fragmentShader:Z,defines:y.defines,customVertexShaderID:Me,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Rt,batchingColor:Rt&&C._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&C.instanceColor!==null,instancingMorph:Ge&&C.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:rt,envMap:ot,envMapMode:ot&&H.mapping,envMapPMREM:ne,envMapMaxLod:ne?He.length-1:null,envMapSize:ne?He[0].width:null,aoMap:fe,lightMap:ce,bumpMap:Ae,normalMap:ve,displacementMap:et,emissiveMap:Ue,normalMapObjectSpace:ve&&y.normalMapType===gu,normalMapTangentSpace:ve&&y.normalMapType===vl,packedNormalMap:ve&&y.normalMapType===vl&&zx(y.normalMap.format),metalnessMap:lt,roughnessMap:ct,anisotropy:_t,anisotropyMap:Ze,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Ht,diffuseRoughnessMap:ae,dispersion:at,retroreflection:bt,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Nt,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:$,specularColorMap:pe,specularIntensityMap:F,transmission:Ve,transmissionMap:J,thicknessMap:Y,gradientMap:me,opaque:y.transparent===!1&&y.blending===Qs&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:Oe,combine:y.combine,mapUv:qe&&c(y.map.channel),aoMapUv:fe&&c(y.aoMap.channel),lightMapUv:ce&&c(y.lightMap.channel),bumpMapUv:Ae&&c(y.bumpMap.channel),normalMapUv:ve&&c(y.normalMap.channel),displacementMapUv:et&&c(y.displacementMap.channel),emissiveMapUv:Ue&&c(y.emissiveMap.channel),metalnessMapUv:lt&&c(y.metalnessMap.channel),roughnessMapUv:ct&&c(y.roughnessMap.channel),anisotropyMapUv:Ze&&c(y.anisotropyMap.channel),clearcoatMapUv:I&&c(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&c(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&c(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&c(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&c(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&c(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&c(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&c(y.sheenRoughnessMap.channel),specularMapUv:$&&c(y.specularMap.channel),specularColorMapUv:pe&&c(y.specularColorMap.channel),specularIntensityMapUv:F&&c(y.specularIntensityMap.channel),transmissionMapUv:J&&c(y.transmissionMap.channel),thicknessMapUv:Y&&c(y.thicknessMap.channel),alphaMapUv:le&&c(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||_t),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(qe||le),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:Te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===vt,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===cn,flipSided:y.side===gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function M(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(S,y),m(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function p(y){let S=f[y.type],L;if(S){let R=ii[S];L=Fu.clone(R.uniforms)}else L=y.uniforms;return L}function v(y,S){let L=l.get(S);return L!==void 0?++L.usedTimes:(L=new kx(i,S,y,s),u.push(L),l.set(S,L)),L}function x(y){if(--y.usedTimes===0){let S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),l.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:p,acquireProgram:v,releaseProgram:x,releaseShaderCache:w,programs:u,dispose:E}}function Vx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let c=0;return f.isInstancedMesh&&(c+=2),f.isSkinnedMesh&&(c+=1),c}function o(f,c,_,M,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:c,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=c,p.material=_,p.materialVariant=a(f),p.groupOrder=M,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function h(f,c,_,M,g,m,p){p.reversedDepth===!0&&(g=-g);let v=o(f,c,_,M,g,m);_.transmission>0?n.push(v):_.transparent===!0?s.push(v):t.push(v)}function u(f,c,_,M,g,m){let p=o(f,c,_,M,g,m);_.transmission>0?n.unshift(p):_.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,c){t.length>1&&t.sort(f||Wx),n.length>1&&n.sort(c||tf),s.length>1&&s.sort(c||tf)}function d(){for(let f=e,c=i.length;f<c;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:d,sort:l}}function Xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new je};break;case"SpotLight":t={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $x(i){let e=new qx,t=Yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new U);let s=new U,r=new wt,a=new wt;function o(u){let l=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let c=0,_=0,M=0,g=0,m=0,p=0,v=0,x=0,w=0,E=0,y=0,S=0,L=0,R=0;u.sort(Kx);for(let D=0,N=u.length;D<N;D++){let P=u[D],k=P.color,z=P.intensity,H=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xi?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=k.r*z,d+=k.g*z,f+=k.b*z;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],z);R++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Q=t.get(P);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=ie;let Te=j.getViewportCount();for(let ke=0;ke<Te;ke++)n.sunShadowMatrix[M+ke]=j.getMatrix(ke),n.sunShadowCascade[M+ke]=j._cascadeData[ke];M+=Te,_++}n.sun[c]=X,c++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,Q=t.get(P);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=X,g++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(z),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[p]=X;let j=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,j.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[p]=j.matrix,P.castShadow){let Q=t.get(P);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.spotShadow[p]=Q,n.spotShadowMap[p]=ie,y++}p++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(k).multiplyScalar(z),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=X,v++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let j=P.shadow,Q=t.get(P);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(z),X.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[x]=X,x++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.sunLength!==c||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==p||C.rectAreaLength!==v||C.hemiLength!==x||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==E||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==R)&&(n.sun.length=c,n.directional.length=g,n.spot.length=p,n.rectArea.length=v,n.point.length=m,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,C.sunLength=c,C.directionalLength=g,C.pointLength=m,C.spotLength=p,C.rectAreaLength=v,C.hemiLength=x,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=E,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=R,n.version=Zx++)}function h(u,l){let d=0,f=0,c=0,_=0,M=0,g=0,m=l.matrixWorldInverse;for(let p=0,v=u.length;p<v;p++){let x=u[p];if(x.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(x.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(x.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(x.isPointLight){let w=n.point[c];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(m),c++}else if(x.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:h,state:n}}function sf(i){let e=new $x(i),t=[],n=[],s=[];function r(d){l.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function h(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function u(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o}}function Jx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sf(i),e.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function ny(i,e,t){let n=new Oi,s=new re,r=new re,a=new It,o=new Mo,h=new So,u={},l=t.maxTextureSize,d={[Wi]:gn,[gn]:Wi,[cn]:cn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),c=f.clone();c.defines.HORIZONTAL_PASS=1;let _=new Wt;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ee(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(E,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===No&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=m!==this.type;N&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){let z=E[P],H=z.shadow;if(H===void 0){We("WebGLShadowMap:",z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();s.multiply(ie),r.copy(H.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===js){if(z.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Tn(s.x,s.y,{format:Xi,type:Xn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),H.map.texture.name=z.name+".shadowMap",H.map.depthTexture=new xi(s.x,s.y,Wn),H.map.depthTexture.name=z.name+".shadowMapDepth",H.map.depthTexture.format=pi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt}else z.isPointLight?(H.map=new da(s.x),H.map.depthTexture=new Pr(s.x,Vn)):(H.map=new Tn(s.x,s.y),H.map.depthTexture=new xi(s.x,s.y,Vn)),H.map.depthTexture.name=z.name+".shadowMap",H.map.depthTexture.format=pi,this.type===ea?(H.map.depthTexture.compareFunction=X?nh:th,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=jt,H.map.depthTexture.magFilter=jt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();z.isPointLight!==!0&&H.updateMatrices(z,S);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Te=0;Te<j;Te++){let ke=H.getCamera(Te);if(z.isPointLight){let Z=H.camera,Me=H.matrix,Re=z.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),ca.setFromMatrixPosition(z.matrixWorld),Z.position.copy(ca),gh.copy(Z.position),gh.add(ey[Te]),Z.up.copy(ty[Te]),Z.lookAt(gh),Z.updateMatrixWorld(),Me.makeTranslation(-ca.x,-ca.y,-ca.z),rf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(rf,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(Te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=H.getFrustum(Te),x(y,S,ke,z,Q,this.type)}H.isPointLightShadow!==!0&&this.type===js&&p(H,S),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,R,C)};function p(E,y){let S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,c.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,c.needsUpdate=!0),E.mapPass===null?E.mapPass=new Tn(s.x,s.y,{format:Xi,type:Xn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,S,f,M,null),c.uniforms.shadow_pass.value=E.mapPass.texture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,S,c,M,null)}function v(E,y,S,L){let R=null,C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)R=C;else if(R=S.isPointLight===!0?h:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=R.uuid,N=y.uuid,P=u[D];P===void 0&&(P={},u[D]=P);let k=P[N];k===void 0&&(k=R.clone(),P[N]=k,y.addEventListener("dispose",w)),R=k}if(R.visible=y.visible,R.wireframe=y.wireframe,L===js?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=S}return R}function x(E,y,S,L,R,C){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===js)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=e.update(E),k=E.material;if(Array.isArray(k)){let z=P.groups;for(let H=0,ie=z.length;H<ie;H++){let X=z[H],j=k[X.materialIndex];if(j&&j.visible){let Q=v(E,j,L,C);E.onBeforeShadow(i,E,y,S,P,Q,X),i.renderBufferDirect(S,null,P,Q,E,X),E.onAfterShadow(i,E,y,S,P,Q,X)}}}else if(k.visible){let z=v(E,k,L,C);E.onBeforeShadow(i,E,y,S,P,z,null),i.renderBufferDirect(S,null,P,z,E,null),E.onAfterShadow(i,E,y,S,P,z,null)}}let N=E.children;for(let P=0,k=N.length;P<k;P++)x(N[P],y,S,L,R,C)}function w(E){E.target.removeEventListener("dispose",w);for(let S in u){let L=u[S],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function iy(i,e){function t(){let F=!1,J=new It,Y=null,me=new It(0,0,0,0);return{setMask:function(le){Y!==le&&!F&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){F=le},setClear:function(le,de,Oe,it,oe){oe===!0&&(le*=it,de*=it,Oe*=it),J.set(le,de,Oe,it),me.equals(J)===!1&&(i.clearColor(le,de,Oe,it),me.copy(J))},reset:function(){F=!1,Y=null,me.set(-1,0,0,0)}}}function n(){let F=!1,J=!1,Y=null,me=null,le=null;return{setReversed:function(de){if(J!==de){let Oe=e.get("EXT_clip_control");de?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),J=de;let it=le;le=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(de){de?Se(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(de){Y!==de&&!F&&(i.depthMask(de),Y=de)},setFunc:function(de){if(J&&(de=Au[de]),me!==de){switch(de){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=de}},setLocked:function(de){F=de},setClear:function(de){le!==de&&(le=de,J&&(de=1-de),i.clearDepth(de))},reset:function(){F=!1,Y=null,me=null,le=null,J=!1}}}function s(){let F=!1,J=null,Y=null,me=null,le=null,de=null,Oe=null,it=null,oe=null;return{setTest:function(He){F||(He?Se(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(He){J!==He&&!F&&(i.stencilMask(He),J=He)},setFunc:function(He,tt,be){(Y!==He||me!==tt||le!==be)&&(i.stencilFunc(He,tt,be),Y=He,me=tt,le=be)},setOp:function(He,tt,be){(de!==He||Oe!==tt||it!==be)&&(i.stencilOp(He,tt,be),de=He,Oe=tt,it=be)},setLocked:function(He){F=He},setClear:function(He){oe!==He&&(i.clearStencil(He),oe=He)},reset:function(){F=!1,J=null,Y=null,me=null,le=null,de=null,Oe=null,it=null,oe=null}}}let r=new t,a=new n,o=new s,h={},u=new WeakMap,l={},d={},f={},c=new WeakMap,_=[],M=null,g=!1,m=null,p=null,v=null,x=null,w=null,E=null,y=null,S=new je(0,0,0),L=0,R=!1,C=null,D=null,N=null,P=null,k=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ie>=2);let j=null,Q={},Te=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Z=new It().fromArray(Te),Me=new It().fromArray(ke);function Re(F,J,Y,me){let le=new Uint8Array(4),de=i.createTexture();i.bindTexture(F,de),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Y;Oe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(J+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return de}let ze={};ze[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(Fs),Ae(!1),ve(Nc),Se(i.CULL_FACE),fe(hs);function Se(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function Ge(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function Rt(F,J){return f[F]!==J?(i.bindFramebuffer(F,J),f[F]=J,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function qe(F,J){let Y=_,me=!1;if(F){Y=c.get(J),Y===void 0&&(Y=[],c.set(J,Y));let le=F.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Oe=le.length;de<Oe;de++)Y[de]=i.COLOR_ATTACHMENT0+de;Y.length=le.length,me=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,me=!0);me&&i.drawBuffers(Y)}function rt(F){return M!==F?(i.useProgram(F),M=F,!0):!1}let ot={[ds]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};ot[Jd]=i.MIN,ot[jd]=i.MAX;let ne={[Qd]:i.ZERO,[eu]:i.ONE,[tu]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[au]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(F,J,Y,me,le,de,Oe,it,oe,He){if(F===hs){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),F!==Zd){if(F!==m||He!==R){if((p!==ds||w!==ds)&&(i.blendEquation(i.FUNC_ADD),p=ds,w=ds),He)switch(F){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}v=null,x=null,E=null,y=null,S.set(0,0,0),L=0,m=F,R=He}return}le=le||J,de=de||Y,Oe=Oe||me,(J!==p||le!==w)&&(i.blendEquationSeparate(ot[J],ot[le]),p=J,w=le),(Y!==v||me!==x||de!==E||Oe!==y)&&(i.blendFuncSeparate(ne[Y],ne[me],ne[de],ne[Oe]),v=Y,x=me,E=de,y=Oe),(it.equals(S)===!1||oe!==L)&&(i.blendColor(it.r,it.g,it.b,oe),S.copy(it),L=oe),m=F,R=!1}function ce(F,J){F.side===cn?Ge(i.CULL_FACE):Se(i.CULL_FACE);let Y=F.side===gn;J&&(Y=!Y),Ae(Y),F.blending===Qs&&F.transparent===!1?fe(hs):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let me=F.stencilWrite;o.setTest(me),me&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){C!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),C=F)}function ve(F){F!==qd?(Se(i.CULL_FACE),F!==D&&(F===Nc?i.cullFace(i.BACK):F===Yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),D=F}function et(F){F!==N&&(H&&i.lineWidth(F),N=F)}function Ue(F,J,Y){F?(Se(i.POLYGON_OFFSET_FILL),(P!==J||k!==Y)&&(P=J,k=Y,a.getReversed()&&(J=-J,Y=-Y),i.polygonOffset(J,Y))):Ge(i.POLYGON_OFFSET_FILL)}function lt(F){F?Se(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function ct(F){F===void 0&&(F=i.TEXTURE0+z-1),j!==F&&(i.activeTexture(F),j=F)}function _t(F,J,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+z-1:Y=j);let me=Q[Y];me===void 0&&(me={type:void 0,texture:void 0},Q[Y]=me),(me.type!==F||me.texture!==J)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(F,J||ze[F]),me.type=F,me.texture=J)}function B(){let F=Q[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function bt(){try{i.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function _e(){try{i.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ze(){try{i.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function I(){try{i.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function b(){try{i.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function V(){try{i.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ae(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function te(F,J){d[F]!==J&&(i.pixelStorei(F,J),d[F]=J)}function he(F){Z.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function xe(F){Me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Me.copy(F))}function K(F,J){let Y=u.get(J);Y===void 0&&(Y=new WeakMap,u.set(J,Y));let me=Y.get(F);me===void 0&&(me=i.getUniformBlockIndex(J,F.name),i.uniformBlockBinding(J,me,me),Y.set(F,me))}function $(F,J,Y){let le=u.get(J).get(F);h[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),h[le]=Y)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},d={},j=null,Q={},f={},h={},c=new WeakMap,_=[],M=null,g=!1,m=null,p=null,v=null,x=null,w=null,E=null,y=null,S=new je(0,0,0),L=0,R=!1,C=null,D=null,N=null,P=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ge,bindFramebuffer:Rt,drawBuffers:qe,useProgram:rt,setBlending:fe,setMaterial:ce,setFlipSided:Ae,setCullFace:ve,setLineWidth:et,setPolygonOffset:Ue,setScissorTest:lt,activeTexture:ct,bindTexture:_t,unbindTexture:B,compressedTexImage2D:Ht,compressedTexImage3D:at,texImage2D:b,texImage3D:V,pixelStorei:te,getParameter:ae,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:Ze,texStorage3D:I,texSubImage2D:bt,texSubImage3D:_e,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ve,scissor:he,viewport:xe,reset:pe}}function sy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new re,l=new WeakMap,d=new Set,f,c=new WeakMap,_=new Set,M=new FinalizationRegistry(I=>_.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,b){return g?new OffscreenCanvas(I,b):Er("canvas")}function p(I,b,V){let ae=1,te=Ze(I);if((te.width>V||te.height>V)&&(ae=V/Math.max(te.width,te.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(ae*te.width),xe=Math.floor(ae*te.height);f===void 0&&(f=m(he,xe));let K=b?m(he,xe):f;return K.width=he,K.height=xe,K.getContext("2d").drawImage(I,0,0,he,xe),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+xe+")."),K}else return"data"in I&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function v(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,b,V,ae,te,he=!1){if(I!==null){if(i[I]!==void 0)return i[I];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8),V===i.UNSIGNED_SHORT&&xe&&(K=xe.R16_EXT),V===i.SHORT&&xe&&(K=xe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),b===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8),V===i.UNSIGNED_SHORT&&xe&&(K=xe.RG16_EXT),V===i.SHORT&&xe&&(K=xe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&xe&&(K=xe.RGB16_EXT),V===i.SHORT&&xe&&(K=xe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let $=he?br:ut.getTransfer(te);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=$===vt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&xe&&(K=xe.RGBA16_EXT),V===i.SHORT&&xe&&(K=xe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(I,b){let V;return I?b===null||b===Vn||b===fs?V=i.DEPTH24_STENCIL8:b===Wn?V=i.DEPTH32F_STENCIL8:b===tr&&(V=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vn||b===fs?V=i.DEPTH_COMPONENT24:b===Wn?V=i.DEPTH_COMPONENT32F:b===tr&&(V=i.DEPTH_COMPONENT16),V}function S(I,b){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==pn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function L(I){let b=new WeakRef(I);n.get(I).__ref=b,_.add(b),M.register(I,b,b)}function R(I){let b=n.get(I).__ref;b!==void 0&&(_.delete(b),M.unregister(b))}function C(I){N(I.target)}function D(I){P(I.target)}function N(I){I.removeEventListener("dispose",C),R(I),z(I),I.isVideoTexture&&l.delete(I),I.isHTMLTexture&&d.delete(I)}function P(I){I.removeEventListener("dispose",D),R(I),ie(I)}function k(){for(let I of _){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):N(b))}_.clear(),d.clear()}function z(I){let b=n.get(I);if(b.__webglInit===void 0)return;let V=I.source,ae=c.get(V);if(ae){let te=ae[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(I),Object.keys(ae).length===0&&c.delete(V)}n.remove(I)}function H(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let V=I.source,ae=c.get(V);delete ae[b.__cacheKey],a.memory.textures--}function ie(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&N(V),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let he=0;he<b.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(b.__webglFramebuffer[te][he]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=I.textures;for(let te=0,he=ae.length;te<he;te++){let xe=n.get(ae[te]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ae[te])}n.remove(I)}let X=0;function j(){X=0}function Q(){return X}function Te(I){X=I}function ke(){let I=X;return I>=s.maxTextures&&We("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function Z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Me(I,b){let V=n.get(I);if(I.isVideoTexture&&Nt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let ae=I.image;if(ae===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,I,b);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function Re(I,b){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){ce(V,I,b);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function ze(I,b){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){ce(V,I,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function Se(I,b){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Ae(V,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let Ge={[Ni]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},Rt={[jt]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},qe={[xu]:i.NEVER,[ih]:i.ALWAYS,[yu]:i.LESS,[th]:i.LEQUAL,[vu]:i.EQUAL,[nh]:i.GEQUAL,[Mu]:i.GREATER,[Su]:i.NOTEQUAL};function rt(I,b){if(b.type===Wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===pn||b.magFilter===Oo||b.magFilter===na||b.magFilter===yi||b.minFilter===pn||b.minFilter===Oo||b.minFilter===na||b.minFilter===yi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ge[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ge[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ge[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Rt[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Rt[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,qe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===jt||b.minFilter!==na&&b.minFilter!==yi||b.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(I,b){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",C),L(b));let ae=b.source,te=c.get(ae);te===void 0&&(te={},c.set(ae,te));let he=Z(b);if(he!==I.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[he].usedTimes++;let xe=te[I.__cacheKey];xe!==void 0&&(te[I.__cacheKey].usedTimes--,xe.usedTimes===0&&H(b)),I.__cacheKey=he,I.__webglTexture=te[he].texture}return V}function ne(I,b,V){return Math.floor(Math.floor(I/V)/b)}function fe(I,b,V,ae){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,ae,b.data);else{he.sort((F,J)=>F.start-J.start);let xe=0;for(let F=1;F<he.length;F++){let J=he[xe],Y=he[F],me=J.start+J.count,le=ne(Y.start,b.width,4),de=ne(J.start,b.width,4);Y.start<=me+1&&le===de&&ne(Y.start+Y.count-1,b.width,4)===le?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++xe,he[xe]=Y)}he.length=xe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let F=0,J=he.length;F<J;F++){let Y=he[F],me=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),de=me%b.width,Oe=Math.floor(me/b.width),it=le,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,de,Oe,it,oe,V,ae,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ce(I,b,V){let ae=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=i.TEXTURE_3D);let te=ot(I,b),he=b.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+V);let xe=n.get(he);if(he.version!==xe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),He=b.colorSpace===Mi?null:ut.getPrimaries(b.colorSpace),tt=b.colorSpace===Mi||oe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=p(b.image,!1,s.maxTextureSize);$=Ve(b,$);let pe=r.convert(b.format,b.colorSpace),F=r.convert(b.type),J=E(b.internalFormat,pe,F,b.normalized,b.colorSpace,b.isVideoTexture);rt(ae,b);let Y,me=b.mipmaps,le=b.isVideoTexture!==!0,de=xe.__version===void 0||te===!0,Oe=he.dataReady,it=S(b,$);if(b.isDepthTexture)J=y(b.format===vi,b.type),de&&(le?t.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,pe,F,null));else if(b.isDataTexture)if(me.length>0){le&&de&&t.texStorage2D(i.TEXTURE_2D,it,J,me[0].width,me[0].height);for(let oe=0,He=me.length;oe<He;oe++)Y=me[oe],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,F,Y.data):t.texImage2D(i.TEXTURE_2D,oe,J,Y.width,Y.height,0,pe,F,Y.data);b.generateMipmaps=!1}else le?(de&&t.texStorage2D(i.TEXTURE_2D,it,J,$.width,$.height),Oe&&fe(b,$,pe,F)):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,pe,F,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,J,me[0].width,me[0].height,$.depth);for(let oe=0,He=me.length;oe<He;oe++)if(Y=me[oe],b.format!==qn)if(pe!==null)if(le){if(Oe)if(b.layerUpdates.size>0){let tt=fh(Y.width,Y.height,b.format,b.type);for(let be of b.layerUpdates){let St=Y.data.subarray(be*tt/Y.data.BYTES_PER_ELEMENT,(be+1)*tt/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,be,Y.width,Y.height,1,pe,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,pe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,J,Y.width,Y.height,$.depth,0,Y.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,pe,F,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,J,Y.width,Y.height,$.depth,0,pe,F,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{le&&de&&t.texStorage2D(i.TEXTURE_2D,it,J,me[0].width,me[0].height);for(let oe=0,He=me.length;oe<He;oe++)Y=me[oe],b.format!==qn?pe!==null?le?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,J,Y.width,Y.height,0,Y.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,pe,F,Y.data):t.texImage2D(i.TEXTURE_2D,oe,J,Y.width,Y.height,0,pe,F,Y.data)}else if(b.isDataArrayTexture)if(le){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,J,$.width,$.height,$.depth),Oe)if(b.layerUpdates.size>0){let oe=fh($.width,$.height,b.format,b.type);for(let He of b.layerUpdates){let tt=$.data.subarray(He*oe/$.data.BYTES_PER_ELEMENT,(He+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,$.width,$.height,1,pe,F,tt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pe,F,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,pe,F,$.data);else if(b.isData3DTexture)le?(de&&t.texStorage3D(i.TEXTURE_3D,it,J,$.width,$.height,$.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pe,F,$.data)):t.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,pe,F,$.data);else if(b.isFramebufferTexture){if(de)if(le)t.texStorage2D(i.TEXTURE_2D,it,J,$.width,$.height);else{let oe=$.width,He=$.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,J,oe,He,0,pe,F,null),oe>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),$.parentNode!==oe){oe.appendChild($),d.add(b),oe.onpaint=He=>{let tt=He.changedElements;for(let be of d)tt.includes(be.image)&&(be.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let tt=i.RGBA,be=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,be,St,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&de){let oe=Ze(me[0]);t.texStorage2D(i.TEXTURE_2D,it,J,oe.width,oe.height)}for(let oe=0,He=me.length;oe<He;oe++)Y=me[oe],le?Oe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,pe,F,Y):t.texImage2D(i.TEXTURE_2D,oe,J,pe,F,Y);b.generateMipmaps=!1}else if(le){if(de){let oe=Ze($);t.texStorage2D(i.TEXTURE_2D,it,J,oe.width,oe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,F,$)}else t.texImage2D(i.TEXTURE_2D,0,J,pe,F,$);v(b)&&b.mipmapsAutoUpdate===!0&&x(ae),xe.__version=he.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ae(I,b,V){if(b.image.length!==6)return;let ae=ot(I,b),te=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let he=n.get(te);if(te.version!==he.__version||ae===!0){t.activeTexture(i.TEXTURE0+V);let xe=ut.getPrimaries(ut.workingColorSpace),K=b.colorSpace===Mi?null:ut.getPrimaries(b.colorSpace),$=b.colorSpace===Mi||xe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pe=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,J=[];for(let be=0;be<6;be++)!pe&&!F?J[be]=p(b.image[be],!0,s.maxCubemapSize):J[be]=F?b.image[be].image:b.image[be],J[be]=Ve(b,J[be]);let Y=J[0],me=r.convert(b.format,b.colorSpace),le=r.convert(b.type),de=E(b.internalFormat,me,le,b.normalized,b.colorSpace),Oe=b.isVideoTexture!==!0,it=he.__version===void 0||ae===!0,oe=te.dataReady,He=S(b,Y);rt(i.TEXTURE_CUBE_MAP,b);let tt;if(b.isDepthTexture){if(de=y(b.format===vi,b.type),it)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,Y.width,Y.height,0,me,le,null)}else if(pe){Oe&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,de,Y.width,Y.height);for(let be=0;be<6;be++){tt=J[be].mipmaps;for(let St=0;St<tt.length;St++){let Kt=tt[St];b.format!==qn?me!==null?Oe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,Kt.width,Kt.height,me,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,de,Kt.width,Kt.height,0,Kt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,0,0,Kt.width,Kt.height,me,le,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St,de,Kt.width,Kt.height,0,me,le,Kt.data)}}}else{if(tt=b.mipmaps,Oe&&it){tt.length>0&&He++;let be=Ze(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,de,be.width,be.height)}for(let be=0;be<6;be++)if(F){Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,J[be].width,J[be].height,me,le,J[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,J[be].width,J[be].height,0,me,le,J[be].data);for(let St=0;St<tt.length;St++){let Ti=tt[St].image[be].image;Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,Ti.width,Ti.height,me,le,Ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,de,Ti.width,Ti.height,0,me,le,Ti.data)}}else{Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,me,le,J[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,de,me,le,J[be]);for(let St=0;St<tt.length;St++){let Kt=tt[St];Oe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,0,0,me,le,Kt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,St+1,de,me,le,Kt.image[be])}}}v(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),he.__version=te.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ve(I,b,V,ae,te,he){let xe=r.convert(V.format,V.colorSpace),K=r.convert(V.type),$=E(V.internalFormat,xe,K,V.normalized,V.colorSpace),pe=n.get(b),F=n.get(V);if(F.__renderTarget=b,!pe.__hasExternalTextures){let J=Math.max(1,b.width>>he),Y=Math.max(1,b.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,$,J,Y,b.depth,0,xe,K,null):t.texImage2D(te,he,$,J,Y,0,xe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,te,F.__webglTexture,0,bt(b)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,te,F.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ae=b.depthTexture,te=ae&&ae.isDepthTexture?ae.type:null,he=y(b.stencilBuffer,te),xe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(b),he,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(b),he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,I)}else{let ae=b.textures;for(let te=0;te<ae.length;te++){let he=ae[te],xe=r.convert(he.format,he.colorSpace),K=r.convert(he.type),$=E(he.internalFormat,xe,K,he.normalized,he.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(b),$,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(I,b,V){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(b.depthTexture);te.__renderTarget=b;let he=ae?b.depthTexture.image[0]:b.depthTexture.image;(!te.__webglTexture||he.width!==b.width||he.height!==b.height)&&(he.width=b.width,he.height=b.height,b.depthTexture.needsUpdate=!0),ae?Se(b.depthTexture,0):Me(b.depthTexture,0);let xe=te.__webglTexture,K=bt(b),$=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,pe=b.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===pi)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,xe,0);else if(b.depthTexture.format===vi)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,$,xe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pe,$,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let b=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ae=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",te)};ae.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=ae}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ae=0;ae<6;ae++)Ue(b.__webglFramebuffer[ae],I,ae);else I.texture.mipmaps.length>0?Ue(b.__webglFramebuffer[0],I,0):Ue(b.__webglFramebuffer,I,0);else if(V){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=i.createRenderbuffer(),et(b.__webglDepthbuffer[ae],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),et(b.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,b,V){let ae=n.get(I);b!==void 0&&ve(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&lt(I)}function _t(I){let b=I.texture,V=n.get(I),ae=n.get(b);I.addEventListener("dispose",D),L(I);let te=I.textures,he=I.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=b.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[K][$]=i.createFramebuffer()}else V.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)V.__webglFramebuffer[K]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xe)for(let K=0,$=te.length;K<$;K++){let pe=n.get(te[K]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let $=te[K];V.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let pe=r.convert($.format,$.colorSpace),F=r.convert($.type),J=E($.internalFormat,pe,F,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),Y=bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,J,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,V.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),et(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),rt(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ve(V.__webglFramebuffer[K][$],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else ve(V.__webglFramebuffer[K],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let K=0,$=te.length;K<$;K++){let pe=te[K],F=n.get(pe),J=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,F.__webglTexture),rt(J,pe),ve(V.__webglFramebuffer,I,pe,i.COLOR_ATTACHMENT0+K,J,0),v(pe)&&x(J)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ae.__webglTexture),rt(K,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)ve(V.__webglFramebuffer[$],I,b,i.COLOR_ATTACHMENT0,K,$);else ve(V.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,K,0);v(b)?x(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function B(I){let b=I.textures;for(let V=0,ae=b.length;V<ae;V++){let te=b[V];if(v(te)&&te.mipmapsAutoUpdate===!0){let he=w(I),xe=n.get(te).__webglTexture;t.bindTexture(he,xe),x(he),t.unbindTexture()}}}let Ht=[];function at(I){if(I.samples>0){if(_e(I)===!1){let b=I.textures,V=I.width,ae=I.height,te=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(I),K=b.length>1;if(K)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let F=n.get(b[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,V,ae,0,0,V,ae,te,i.NEAREST),h===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ht.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let F=n.get(b[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&h){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function bt(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Nt(I){let b=a.render.frame;l.get(I)!==b&&(l.set(I,b),I.update())}function Ve(I,b){let V=I.colorSpace,ae=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Sr&&V!==Mi&&(ut.getTransfer(V)===vt?(ae!==qn||te!==vn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",V)),b}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=ke,this.resetTextureUnits=j,this.getTextureUnits=Q,this.setTextureUnits=Te,this.setTexture2D=Me,this.setTexture2DArray=Re,this.setTexture3D=ze,this.setTextureCube=Se,this.rebindTextures=ct,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=_e,this.dispose=k}function ry(i,e){function t(n,s=Mi){let r,a=ut.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===qn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===Ko||n===$o||n===Jo||n===jo||n===oa||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===Ko)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===dl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===xl||n===la||n===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function cy(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,hh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,p,v,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),l(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&c(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?h(g,m,p,v):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let p=e.get(m),v=p.envMap,x=p.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,p,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*p,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function c(g,m,p){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let p=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hy(i,e,t,n){let s={},r={};function a(p,v){let x=v.program;n.uniformBlockBinding(p,x,s[p.id])}function o(p,v){let x=s[p.id];x===void 0&&(_(p),x=h(p),s[p.id]=x,p.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(p,w);let E=e.render.frame;r[p.id]!==E&&(u(p),r[p.id]=E)}function h(p){let v=i.createBuffer(),x=p.__size,w=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function u(p){let v=s[p.id],x=p.uniforms,w=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,y=x.length;E<y;E++){let S=x[E];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)l(S[L],E,L,w);else l(S,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(p,v,x,w){if(f(p,v,x,w)===!0){let E=p.__offset,y=p.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let R=y[L],C=M(R,!0);d(R,p.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,p.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,p.__data)}}function d(p,v,x){typeof p=="number"||typeof p=="boolean"?v[x]=p:p.isMatrix3?(v[x]=p.elements[0],v[x+1]=p.elements[1],v[x+2]=p.elements[2],v[x+3]=0,v[x+4]=p.elements[3],v[x+5]=p.elements[4],v[x+6]=p.elements[5],v[x+7]=0,v[x+8]=p.elements[6],v[x+9]=p.elements[7],v[x+10]=p.elements[8],v[x+11]=0):ArrayBuffer.isView(p)?v.set(p.subarray(0,v.length-x),x):p.toArray(v,x)}function f(p,v,x,w){let E=p.value,y=v+"_"+x;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);let S=w[y],L=!1;for(let R=0;R<E.length;R++)c(E[R],S,R)===!0&&(L=!0);return L}return c(E,w,y)}function c(p,v,x){if(v[x]===void 0)return typeof p=="number"||typeof p=="boolean"?v[x]=p:ArrayBuffer.isView(p)?v[x]=p.slice():v[x]=p.clone(),!0;{let w=v[x];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return v[x]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function _(p){let v=p.uniforms,x=0,w=16;for(let y=0,S=v.length;y<S;y++){let L=Array.isArray(v[y])?v[y]:[v[y]];for(let R=0,C=L.length;R<C;R++){let D=L[R],N=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(v[y])||Array.isArray(D.value),k=x;for(let H=0,ie=N.length;H<ie;H++){let X=N[H],j=M(X,P),Q=x%w,Te=Q%j.boundary,ke=Q+Te;x+=Te,ke!==0&&w-ke<j.storage&&(x+=w-ke),H===0&&(k=x),x+=j.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((x-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let E=x%w;return E>0&&(x+=w-E),p.__size=x,p.__cache={},this}function M(p,v){let x={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(x.boundary=4,x.storage=4):p.isVector2?(x.boundary=8,x.storage=8):p.isVector3||p.isColor?(x.boundary=16,x.storage=12):p.isVector4?(x.boundary=16,x.storage=16):p.isMatrix3?(x.boundary=16,x.storage=48):p.isMatrix4?(x.boundary=16,x.storage=64):p.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(x.boundary=16,x.storage=p.byteLength):We("WebGLRenderer: Unsupported uniform value type.",p),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(p){let v=p.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let p in s)i.deleteBuffer(s[p]);s={},r={}}return{bind:a,update:o,dispose:m}}function uy(){return ni===null&&(ni=new lo(dy,16,16,Xi,Xn),ni.name="DFG_LUT",ni.minFilter=pn,ni.magFilter=pn,ni.wrapS=jn,ni.wrapT=jn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Cm,Im,Pm,Lm,Dm,Nm,Fm,Um,Om,Bm,km,Hm,zm,Gm,Vm,Wm,Xm,qm,Ym,Zm,Km,$m,Jm,jm,Qm,e0,t0,n0,i0,s0,r0,a0,o0,l0,c0,h0,d0,u0,f0,p0,m0,g0,_0,x0,y0,v0,M0,S0,b0,E0,w0,T0,A0,R0,C0,I0,P0,L0,D0,N0,F0,U0,O0,B0,k0,H0,z0,G0,V0,W0,X0,q0,Y0,Z0,K0,$0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,ag,og,lg,cg,hg,dg,ug,fg,pg,mg,gg,_g,xg,yg,vg,Mg,Sg,bg,Eg,wg,Tg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Fg,Ug,Og,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,Zg,Kg,$g,Jg,jg,Qg,e_,t_,n_,i_,s_,r_,a_,o_,st,Ee,ii,Ml,l_,of,da,Bu,p_,m_,lf,cf,g_,__,x_,bl,C_,hf,df,uf,ff,pf,mf,Gu,Vu,Wu,Xu,qu,_h,xh,yh,mh,ir,xx,yx,Ku,bx,Sl,Cx,Px,Dx,Fx,Ox,Hx,Mh,Sh,Zx,jx,Qx,ey,ty,rf,ca,gh,ay,oy,bh,Eh,ly,gf,dy,ni,El,wh=ji(()=>{ph();ph();Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,Kg=`#define NORMAL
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
}`,$g=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Nm,aomap_fragment:Fm,aomap_pars_fragment:Um,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:Hm,bsdfs:zm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Km,color_pars_vertex:$m,color_vertex:Jm,common:jm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:d0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:x0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:S0,lights_phong_fragment:b0,lights_phong_pars_fragment:E0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:F0,map_pars_fragment:U0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:H0,morphinstance_vertex:z0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:K0,normal_vertex:$0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:ag,dithering_pars_fragment:og,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:dg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:yg,tonemapping_fragment:vg,tonemapping_pars_fragment:Mg,transmission_fragment:Sg,transmission_pars_fragment:bg,uv_pars_fragment:Eg,uv_pars_vertex:wg,uv_vertex:Tg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Lg,cube_frag:Dg,depth_vert:Ng,depth_frag:Fg,distance_vert:Ug,distance_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:Hg,linedashed_frag:zg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:Kg,meshphong_vert:$g,meshphong_frag:Jg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},Ee={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ii={basic:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:hn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:hn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:hn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:hn([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:hn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:hn([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:hn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:hn([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:hn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:hn([Ee.lights,Ee.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};Ml={r:0,b:0,g:0},l_=new wt,of=new $e;of.set(-1,0,0,0,1,0,0,0,1);da=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:hs});r.uniforms.tEquirect.value=t;let a=new ee(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=pn),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bu=256,p_=3,m_=20,lf=256,cf=16,g_=3,__=new U,x_=new je,bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new ee(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=__}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let d=h.autoClear,f=h.autoClearColor,c=h.autoClearDepth,_=h.autoClearStencil,M=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,M===null&&(e.background=h.getClearColor(x_));let g=new $s(n,s,l);return g.position.copy(o),g.update(h,e),h.autoClear=d,h.autoClearColor=f,h.autoClearDepth=c,h.autoClearStencil=_,e.background=M,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bu,oh(e))}_fromTexture(e,t){e.mapping===us||e.mapping===er?this._setSize(e.image.length===0?Bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-p_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=v_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-g_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let h=o>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};C_={[zc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};hf=new mn,df=new xi(1,1),uf=new Pr(1),ff=new wr,pf=new oo,mf=new Ir,Gu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);_x(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};xx=37297,yx=0;Ku=new $e;bx={[zc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[ta]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};Sl=new U;Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Dx={[ea]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};Fx={[er]:"ENVMAP_MODE_REFRACTION"};Ox={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[fu]:"ENVMAP_BLENDING_ADD"};Hx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=Hx++,this.code=e,this.usedTimes=0}};Zx=0;jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,ey=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ty=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rf=new wt,ca=new U,gh=new U;ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,u=null,l=null,d=null,f=null,c=null,_=null,M=typeof XRWebGLBinding<"u",g=new bh,m={},p=t.getContextAttributes(),v=null,x=null,w=[],E=[],y=new re,S=null,L=null,R=new ln;R.viewport=new It;let C=new ln;C.viewport=new It;let D=[R,C],N=new Do,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Me=w[Z];return Me===void 0&&(Me=new zs,w[Z]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(Z){let Me=w[Z];return Me===void 0&&(Me=new zs,w[Z]=Me),Me.getGripSpace()},this.getHand=function(Z){let Me=w[Z];return Me===void 0&&(Me=new zs,w[Z]=Me),Me.getHandSpace()};function z(Z){let Me=E.indexOf(Z.inputSource);if(Me===-1)return;let Re=w[Me];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,u||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ie);for(let Z=0;Z<w.length;Z++){let Me=E[Z];Me!==null&&(E[Z]=null,w[Z].disconnect(Me))}P=null,k=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(v),c=null,f=null,d=null,s=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ie),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ze=null,Se=null;p.depth&&(Se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=p.stencil?vi:pi,ze=p.stencil?fs:Vn);let Ge={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Tn(f.textureWidth,f.textureHeight,{format:qn,type:vn,depthTexture:new xi(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),x=new Tn(c.framebufferWidth,c.framebufferHeight,{format:qn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(Z){for(let Me=0;Me<Z.removed.length;Me++){let Re=Z.removed[Me],ze=E.indexOf(Re);ze>=0&&(E[ze]=null,w[ze].disconnect(Re))}for(let Me=0;Me<Z.added.length;Me++){let Re=Z.added[Me],ze=E.indexOf(Re);if(ze===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=E.length){E.push(Re),ze=Ge;break}else if(E[Ge]===null){E[Ge]=Re,ze=Ge;break}if(ze===-1)break}let Se=w[ze];Se&&Se.connect(Re)}}function X(Z,Me){Me===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Me.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Me=Z.near,Re=Z.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),N.near=C.near=R.near=Me,N.far=C.far=R.far=Re,(P!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,k=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let ze=Z.parent,Se=N.cameras;X(N,ze);for(let Ge=0;Ge<Se.length;Ge++)X(Se[Ge],ze);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,N,ze)};function j(Z,Me,Re){Re===null?Z.matrix.copy(Me.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Me.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Me.projectionMatrix),Z.projectionMatrixInverse.copy(Me.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&c===null))return h},this.setFoveation=function(Z){h=Z,f!==null&&(f.fixedFoveation=Z),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return m[Z]};let Q=null;function Te(Z,Me){if(l=Me.getViewerPose(u||a),_=Me,l!==null){let Re=l.views;c!==null&&(e.setRenderTargetFramebuffer(x,c.framebuffer),e.setRenderTarget(x));let ze=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let qe=0;qe<Re.length;qe++){let rt=Re[qe],ot=null;if(c!==null)ot=c.getViewport(rt);else{let fe=d.getViewSubImage(f,rt);ot=fe.viewport,qe===0&&(e.setRenderTargetTextures(x,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(x))}let ne=D[qe];ne===void 0&&(ne=new ln,ne.layers.enable(qe),ne.viewport=new It,D[qe]=ne),ne.matrix.fromArray(rt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(rt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ot.x,ot.y,ot.width,ot.height),qe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(ne)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let qe=d.getDepthInformation(Re[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(Se&&Se.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let qe=0;qe<Re.length;qe++){let rt=Re[qe].camera;if(rt){let ot=m[rt];ot||(ot=new Lr,m[rt]=ot);let ne=d.getCameraImage(rt);ot.sourceTexture=ne}}}}for(let Re=0;Re<w.length;Re++){let ze=E[Re],Se=w[Re];ze!==null&&Se!==void 0&&Se.update(ze,Me,u||a)}Q&&Q(Z,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),_=null}let ke=new af;ke.setAnimationLoop(Te),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},ly=new wt,gf=new $e;gf.set(-1,0,0,0,1,0,0,0,1);dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;El=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:c=vn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=c,g=new Set([Vo,Go,zo]),m=new Set([vn,Vn,tr,fs,ko,Ho]),p=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,E=null,y=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,D=null,N=null,P=null,k=null;this._outputColorSpace=nn;let z=0,H=0,ie=null,X=-1,j=null,Q=new It,Te=new It,ke=null,Z=new je(0),Me=0,Re=t.width,ze=t.height,Se=1,Ge=null,Rt=null,qe=new It(0,0,Re,ze),rt=new It(0,0,Re,ze),ot=!1,ne=new Oi,fe=new co,ce=!1,Ae=!1,ve=new wt,et=new U,Ue=new It,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function _t(){return ie===null?Se:1}let B=n;function Ht(T,O){return t.getContext(T,O)}let at,bt,_e,Nt,Ve,Ze,I,b,V,ae,te,he,xe,K,$,pe,F,J,Y,me,le,de,Oe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let O="webgl2";if(B=Ht(O,T),B===null)throw Ht(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ye("WebGLRenderer: "+T.message),T}function it(){at=new b_(B),at.init(),le=new ry(B,at),bt=new u_(B,at,e,le),_e=new iy(B,at),bt.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),N=B.createFramebuffer(),P=B.createFramebuffer(),k=B.createFramebuffer(),Nt=new T_(B),Ve=new Vx,Ze=new sy(B,at,_e,Ve,bt,le,Nt),I=new S_(R),b=new Rm(B),de=new h_(B,b),V=new E_(B,b,Nt,de),ae=new R_(B,V,b,de,Nt),J=new A_(B,bt,Ze),$=new f_(Ve),te=new Gx(R,I,at,bt,de,$),he=new cy(R,Ve),xe=new Xx,K=new Jx(at),F=new c_(R,I,_e,ae,_,h),pe=new ny(R,ae,bt),Oe=new hy(B,Nt,bt,_e),Y=new d_(B,at,Nt),me=new w_(B,at,Nt),Nt.programs=te.programs,R.capabilities=bt,R.extensions=at,R.properties=Ve,R.renderLists=xe,R.shadowMap=pe,R.state=_e,R.info=Nt}M!==vn&&(L=new I_(M,t.width,t.height,o,s,r));let oe=new Eh(R,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(T){T!==void 0&&(Se=T,this.setSize(Re,ze,!1))},this.getSize=function(T){return T.set(Re,ze)},this.setSize=function(T,O,q=!0){if(oe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=T,ze=O,t.width=Math.floor(T*Se),t.height=Math.floor(O*Se),q===!0&&(t.style.width=T+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Re*Se,ze*Se).floor()},this.setDrawingBufferSize=function(T,O,q){Re=T,ze=O,Se=q,t.width=Math.floor(T*q),t.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(M===vn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(qe)},this.setViewport=function(T,O,q,G){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,O,q,G),_e.viewport(Q.copy(qe).multiplyScalar(_t()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,O,q,G){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,O,q,G),_e.scissor(Te.copy(rt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){_e.setScissorTest(ot=T)},this.setOpaqueSort=function(T){Ge=T},this.setTransparentSort=function(T){Rt=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let G=0;if(T){let W=!1;if(ie!==null){let ye=ie.texture.format;W=g.has(ye)}if(W){let ye=ie.texture.type,Ie=m.has(ye),ge=F.getClearColor(),we=F.getClearAlpha(),Ne=ge.r,Je=ge.g,ht=ge.b;Ie?(p[0]=Ne,p[1]=Je,p[2]=ht,p[3]=we,B.clearBufferuiv(B.COLOR,0,p)):(v[0]=Ne,v[1]=Je,v[2]=ht,v[3]=we,B.clearBufferiv(B.COLOR,0,v))}else G|=B.COLOR_BUFFER_BIT}O&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",be,!1),F.dispose(),xe.dispose(),K.dispose(),Ze.dispose(),Ve.dispose(),I.dispose(),ae.dispose(),V.dispose(),de.dispose(),Oe.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ed),oe.removeEventListener("sessionend",td),Ki.stop()};function He(T){T.preventDefault(),rh("WebGLRenderer: Context Lost."),C=!0}function tt(){rh("WebGLRenderer: Context Restored."),C=!1;let T=Nt.autoReset,O=pe.enabled,q=pe.autoUpdate,G=pe.needsUpdate,W=pe.type;it(),Nt.autoReset=T,pe.enabled=O,pe.autoUpdate=q,pe.needsUpdate=G,pe.type=W}function be(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let O=T.target;O.removeEventListener("dispose",St),Kt(O)}function Kt(T){Ti(T),Ve.remove(T)}function Ti(T){let O=Ve.get(T).programs;O!==void 0&&(O.forEach(function(q){te.releaseProgram(q)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,G,W,ye){O===null&&(O=lt);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,ge=tp(T,O,q,G,W);_e.setMaterial(G,Ie);let we=q.index,Ne=1;if(G.wireframe===!0){if(we=V.getWireframeAttribute(q),we===void 0)return;Ne=2}let Je=q.drawRange,ht=q.attributes.position,Pe=Je.start*Ne,dt=(Je.start+Je.count)*Ne;ye!==null&&(Pe=Math.max(Pe,ye.start*Ne),dt=Math.min(dt,(ye.start+ye.count)*Ne)),we!==null?(Pe=Math.max(Pe,0),dt=Math.min(dt,we.count)):ht!=null&&(Pe=Math.max(Pe,0),dt=Math.min(dt,ht.count));let zt=dt-Pe;if(zt<0||zt===1/0)return;de.setup(W,G,ge,q,we);let At,Et=Y;if(we!==null&&(At=b.get(we),Et=me,Et.setIndex(At)),W.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*_t()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(W.isLine){let sn=G.linewidth;sn===void 0&&(sn=1),_e.setLineWidth(sn*_t()),W.isLineSegments?Et.setMode(B.LINES):W.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else W.isPoints?Et.setMode(B.POINTS):W.isSprite&&Et.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let sn=W._multiDrawStarts,Le=W._multiDrawCounts,un=W._multiDrawCount,xt=we?b.get(we).bytesPerElement:1,$i=Ve.get(G).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)$i.setValue(B,"_gl_DrawID",rn),Et.render(sn[rn]/xt,Le[rn])}else if(W.isInstancedMesh)Et.renderInstances(Pe,zt,W.count);else if(q.isInstancedBufferGeometry){let sn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,sn);Et.renderInstances(Pe,zt,Le)}else Et.render(Pe,zt)};function Qh(T,O,q,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),ce===!0&&$.setState(T,q,!1),T.transparent===!0&&T.side===cn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,hr(T,O,G),T.side=Wi,T.needsUpdate=!0,hr(T,O,G),T.side=cn):hr(T,O,G)}this.compile=function(T,O,q=null){q===null&&(q=T),D!==null&&D.renderStart(T,O,q),E=K.get(q),E.init(O),S.push(E),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Ae=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Ae),ce===!0&&$.setGlobalState(this.clippingPlanes,O),D!==null&&pe.render(E.state.shadowsArray,q,O);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let ge=ye[Ie];Qh(ge,q,O,W),G.add(ge)}else Qh(ye,q,O,W),G.add(ye)}),E=S.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,O,q=null){let G=this.compile(T,O,q);return new Promise(W=>{function ye(){if(G.forEach(function(Ie){let we=Ve.get(Ie).currentProgram;(we===void 0||we.isReady())&&G.delete(Ie)}),G.size===0){W(T);return}setTimeout(ye,10)}at.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let $l=null;function Qf(T){$l&&$l(T)}function ed(){Ki.stop()}function td(){Ki.start()}let Ki=new af;Ki.setAnimationLoop(Qf),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){$l=T,oe.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},oe.addEventListener("sessionstart",ed),oe.addEventListener("sessionend",td),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(T,O);let q=oe.enabled===!0&&oe.isPresenting===!0,G=L!==null&&(ie===null||q)&&L.begin(R,ie);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,ie),E=K.get(T,S.length),E.init(O),E.state.textureUnits=Ze.getTextureUnits(),S.push(E),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?fe.setFromArrayCamera(O):ne.setFromProjectionMatrix(ve,Pn,O.reversedDepth),Ae=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Ae),w=xe.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Jl(Ie,O,-1/0,R.sortObjects)}Jl(T,O,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),R.sortObjects===!0&&w.sort(Ge,Rt),ct=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ct&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&$.beginShadows();let W=E.state.shadowsArray;if(pe.render(W,T,O),ce===!0&&$.endShadows(),(G&&L.hasRenderPass())===!1){let Ie=w.opaque,ge=w.transmissive;if(E.setupLights(),O.isArrayCamera){let we=O.cameras;if(ge.length>0)for(let Ne=0,Je=we.length;Ne<Je;Ne++){let ht=we[Ne];id(Ie,ge,T,ht)}ct&&F.render(T);for(let Ne=0,Je=we.length;Ne<Je;Ne++){let ht=we[Ne];nd(w,T,ht,ht.viewport)}}else ge.length>0&&id(Ie,ge,T,O),ct&&F.render(T),nd(w,T,O)}ie!==null&&H===0&&(Ze.updateMultisampleRenderTarget(ie),Ze.updateRenderTargetMipmap(ie)),G&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),de.resetDefaultState(),X=-1,j=null,S.pop(),S.length>0?(E=S[S.length-1],Ze.setTextureUnits(E.state.textureUnits),ce===!0&&$.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,D!==null&&D.renderEnd()};function Jl(T,O,q,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Ie=O.isArrayCamera?fe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ie)){G&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);let ge=ae.update(T),we=T.material;we.visible&&w.push(T,ge,we,q,Ue.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ie=O.isArrayCamera?fe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ie)){let ge=ae.update(T),we=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ue.copy(ge.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(we)){let Ne=ge.groups;for(let Je=0,ht=Ne.length;Je<ht;Je++){let Pe=Ne[Je],dt=we[Pe.materialIndex];dt&&dt.visible&&w.push(T,ge,dt,q,Ue.z,Pe,O)}}else we.visible&&w.push(T,ge,we,q,Ue.z,null,O)}}}let ye=T.children;for(let Ie=0,ge=ye.length;Ie<ge;Ie++)Jl(ye[Ie],O,q,G)}function nd(T,O,q,G){let{opaque:W,transmissive:ye,transparent:Ie}=T;E.setupLightsView(q),ce===!0&&$.setGlobalState(R.clippingPlanes,q),G&&_e.viewport(Q.copy(G)),W.length>0&&Ma(W,O,q),ye.length>0&&Ma(ye,O,q),Ie.length>0&&Ma(Ie,O,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function id(T,O,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Pe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Tn(1,1,{generateMipmaps:!0,type:Pe?Xn:vn,minFilter:yi,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ye=E.state.transmissionRenderTarget[G.id],Ie=G.viewport||Q;ye.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let ge=R.getRenderTarget(),we=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(Z),Me=R.getClearAlpha(),Me<1&&R.setClearColor(16777215,.5),R.clear(),ct&&F.render(q);let Je=R.toneMapping;R.toneMapping=ti;let ht=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ce===!0&&$.setGlobalState(R.clippingPlanes,G),Ma(T,q,G),Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye),at.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let dt=0,zt=O.length;dt<zt;dt++){let At=O[dt],{object:Et,geometry:sn,material:Le,group:un}=At;if(Le.side===cn&&Et.layers.test(G.layers)){let xt=Le.side;Le.side=gn,Le.needsUpdate=!0,sd(Et,q,G,sn,Le,un),Le.side=xt,Le.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ze.updateMultisampleRenderTarget(ye),Ze.updateRenderTargetMipmap(ye))}R.setRenderTarget(ge,we,Ne),R.setClearColor(Z,Me),ht!==void 0&&(G.viewport=ht),R.toneMapping=Je}function Ma(T,O,q){let G=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ye=T.length;W<ye;W++){let Ie=T[W],{object:ge,geometry:we,group:Ne}=Ie,Je=Ie.material;Je.allowOverride===!0&&G!==null&&(Je=G),ge.layers.test(q.layers)&&sd(ge,O,q,we,Je,Ne)}}function sd(T,O,q,G,W,ye){D!==null&&W.isNodeMaterial&&D.setObject(T,W),T.onBeforeRender(R,O,q,G,W,ye),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(R,O,q,G,T,ye),W.transparent===!0&&W.side===cn&&W.forceSinglePass===!1?(W.side=gn,W.needsUpdate=!0,R.renderBufferDirect(q,O,G,W,T,ye),W.side=Wi,W.needsUpdate=!0,R.renderBufferDirect(q,O,G,W,T,ye),W.side=cn):R.renderBufferDirect(q,O,G,W,T,ye),T.onAfterRender(R,O,q,G,W,ye)}function rd(T){let O=0;for(let q of T)q.texture!==null&&O++;return O}function hr(T,O,q){O.isScene!==!0&&(O=lt);let G=Ve.get(T),W=E.state.lights,ye=E.state.shadowsArray,Ie=W.state.version,ge=te.getParameters(T,W.state,ye,O,q,E.state.lightProbeGridArray),we=te.getProgramCacheKey(ge),Ne=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=I.get(T.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",St),Ne=new Map,G.programs=Ne,G.programVariants=new Map);let ht=Ne.get(we);if(ht!==void 0){if(G.currentProgram===ht&&G.lightsStateVersion===Ie)return od(T,ge),ht}else ge.uniforms=te.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,q,ge),T.onBeforeCompile(ge,R),ht=te.acquireProgram(ge,we),Ne.set(we,ht),G.uniforms=ge.uniforms;let Pe=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=$.uniform),od(T,ge),G.needsLights=ip(T),G.lightsStateVersion=Ie,G.needsLights&&(Pe.ambientLightColor.value=W.state.ambient,Pe.lightProbe.value=W.state.probe,Pe.sunLights.value=W.state.sun,Pe.sunLightShadows.value=W.state.sunShadow,Pe.directionalLights.value=W.state.directional,Pe.directionalLightShadows.value=W.state.directionalShadow,Pe.spotLights.value=W.state.spot,Pe.spotLightShadows.value=W.state.spotShadow,Pe.rectAreaLights.value=W.state.rectArea,Pe.ltc_1.value=W.state.rectAreaLTC1,Pe.ltc_2.value=W.state.rectAreaLTC2,Pe.pointLights.value=W.state.point,Pe.pointLightShadows.value=W.state.pointShadow,Pe.hemisphereLights.value=W.state.hemi,Pe.sunShadowMatrix.value=W.state.sunShadowMatrix,Pe.sunShadowCascade.value=W.state.sunShadowCascade,Pe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pe.spotLightMatrix.value=W.state.spotLightMatrix,Pe.spotLightMap.value=W.state.spotLightMap,Pe.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=rd(E.state.lightProbeGridArray),G.currentProgram=ht,G.uniformsList=null,ht}function ep(T,O,q,G,W){let ye=Ve.get(T),Ie=ye.currentProgram.id+","+G+","+W,ge=ye.programVariants.get(Ie);return ge===void 0?(ge=hr(T,O,q),ye.programVariants.set(Ie,ge)):(ye.currentProgram=ge,ye.uniformsList=null,ye.outputColorSpace=G,ye.toneMapping=W),ge}function ad(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ir.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function od(T,O){let q=Ve.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function tp(T,O,q,G,W){O.isScene!==!0&&(O=lt),Ze.resetTextureUnits();let ye=O.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,ge=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ut.workingColorSpace,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ne=I.get(G.envMap||Ie,we),Je=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ht=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!q.morphAttributes.position,dt=!!q.morphAttributes.normal,zt=!!q.morphAttributes.color,At=ti;G.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(At=R.toneMapping);let Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,sn=Et!==void 0?Et.length:0,Le=Ve.get(G),un=E.state.lights;if(ce===!0&&(Ae===!0||T!==j)){let Lt=T===j&&G.id===X;$.setState(G,T,Lt)}let xt=!1,$i=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==un.state.version||W.isBatchedMesh&&Le.batching===!1||!W.isBatchedMesh&&Le.batching===!0||W.isBatchedMesh&&Le.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Le.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Le.instancing===!1||!W.isInstancedMesh&&Le.instancing===!0||W.isSkinnedMesh&&Le.skinning===!1||!W.isSkinnedMesh&&Le.skinning===!0||W.isInstancedMesh&&Le.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Le.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Le.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Le.instancingMorph===!1&&W.morphTexture!==null||Le.envMap!==Ne||G.fog===!0&&Le.fog!==ye||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==$.numPlanes||Le.numIntersection!==$.numIntersection)||Le.vertexAlphas!==Je||Le.vertexTangents!==ht||Le.morphTargets!==Pe||Le.morphNormals!==dt||Le.morphColors!==zt||Le.morphTargetsCount!==sn||Le.numLightProbeGrids!==rd(E.state.lightProbeGridArray)?xt=!0:(Le.outputColorSpace!==ge||Le.toneMapping!==At)&&($i=!0):(xt=!0,Le.__version=G.version);let rn=Le.currentProgram;(xt===!0||$i===!0)&&(rn=$i===!0?ep(G,O,W,ge,At):hr(G,O,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,rn,Le));let Sa=!1,Ai=!1,Ji=!1,mt=rn.getUniforms(),tn=Le.uniforms;if(_e.useProgram(rn.program)&&(Sa=!0,Ai=!0,Ji=!0),G.id!==X&&(X=G.id,Ai=!0),Sa||j!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",T.projectionMatrix),mt.setValue(B,"viewMatrix",T.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(B,et.setFromMatrixPosition(T.matrixWorld)),bt.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Ai=!0,Ji=!0)}if(Le.needsLights&&(un.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",un.state.sunShadowMap,Ze),un.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",un.state.directionalShadowMap,Ze),un.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",un.state.spotShadowMap,Ze),un.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",un.state.pointShadowMap,Ze)),W.isSkinnedMesh){mt.setOptional(B,W,"bindMatrix"),mt.setOptional(B,W,"bindMatrixInverse");let Lt=W.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),mt.setValue(B,"boneTexture",Lt.boneTexture,Ze))}W.isBatchedMesh&&(mt.setOptional(B,W,"batchingTexture"),mt.setValue(B,"batchingTexture",W._matricesTexture,Ze),mt.setOptional(B,W,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",W._indirectTexture,Ze),mt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",W._colorsTexture,Ze));let Bn=q.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&J.update(W,q,rn),(Ai||Le.receiveShadow!==W.receiveShadow)&&(Le.receiveShadow=W.receiveShadow,mt.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(tn.envMapIntensity.value=O.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=uy()),Ai){if(mt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Le.needsLights&&np(tn,Ji),ye&&G.fog===!0&&he.refreshFogUniforms(tn,ye),he.refreshMaterialUniforms(tn,G,Se,ze,E.state.transmissionRenderTarget[T.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Lt=x,$t=0;for(let oi of E.state.lightProbeGridArray)oi.texture!==null&&(Lt.textures[$t]=oi.texture,Lt.min[$t]=oi.boundingBox.min,Lt.max[$t]=oi.boundingBox.max,Lt.resolution[$t]=oi.resolution,$t++);for(let oi in Lt)Lt[oi].length=$t;tn.probesSH.value=Lt.textures,tn.probesMin.value=Lt.min,tn.probesMax.value=Lt.max,tn.probesResolution.value=Lt.resolution}ir.upload(B,ad(Le),tn,Ze)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ir.upload(B,ad(Le),tn,Ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(B,"center",W.center),mt.setValue(B,"modelViewMatrix",W.modelViewMatrix),mt.setValue(B,"normalMatrix",W.normalMatrix),mt.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Lt=G.uniformsGroups;for(let $t=0,oi=Lt.length;$t<oi;$t++){let cd=Lt[$t];Oe.update(cd,rn),Oe.bind(cd,rn)}}return rn}function np(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ip(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(T,O,q){let G=Ve.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=O,Ve.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=Ve.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){ie=T,z=O,H=q;let G=null,W=!1,ye=!1;if(T){let ge=Ve.get(T);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),Q.copy(T.viewport),Te.copy(T.scissor),ke=T.scissorTest,_e.viewport(Q),_e.scissor(Te),_e.setScissorTest(ke),X=-1;return}else if(ge.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(ge.__hasExternalTextures)Ze.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(ge.__boundDepthTexture!==Je){if(Je!==null&&Ve.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}let we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Ne=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[O])?G=Ne[O][q]:G=Ne[O],W=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?G=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?G=Ne[q]:G=Ne,Q.copy(T.viewport),Te.copy(T.scissor),ke=T.scissorTest}else Q.copy(qe).multiplyScalar(Se).floor(),Te.copy(rt).multiplyScalar(Se).floor(),ke=ot;if(q!==0&&(G=N),_e.bindFramebuffer(B.FRAMEBUFFER,G)&&_e.drawBuffers(T,G),_e.viewport(Q),_e.scissor(Te),_e.setScissorTest(ke),W){let ge=Ve.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,q)}else if(ye){let ge=O;for(let we=0;we<T.textures.length;we++){let Ne=Ve.get(T.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Ne.__webglTexture,q,ge)}}else if(T!==null&&q!==0){let ge=Ve.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,q)}X=-1};function ld(T){let O=Ve.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=bt.textureFormatReadable(T.format),O.__typeReadable=bt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,q,G,W,ye,Ie,ge=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we){_e.bindFramebuffer(B.FRAMEBUFFER,we);try{let Ne=T.textures[ge],Je=Ne.format,ht=Ne.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Pe=ld(Ne);if(Pe.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&q>=0&&q<=T.height-W&&B.readPixels(O,q,G,W,le.convert(Je),le.convert(ht),ye)}finally{let Ne=ie!==null?Ve.get(ie).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,G,W,ye,Ie,ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(we=we[Ie],Array.isArray(we)&&(we=we[0])),we)if(O>=0&&O<=T.width-G&&q>=0&&q<=T.height-W){_e.bindFramebuffer(B.FRAMEBUFFER,we);let Ne=T.textures[ge],Je=Ne.format,ht=Ne.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let Pe=ld(Ne);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(O,q,G,W,le.convert(Je),le.convert(ht),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let zt=ie!==null?Ve.get(ie).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,zt);let At=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Tu(B,At,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(At),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let G=Math.pow(2,-q),W=Math.floor(T.image.width*G),ye=Math.floor(T.image.height*G),Ie=O!==null?O.x:0,ge=O!==null?O.y:0;Ze.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Ie,ge,W,ye),_e.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,G=null,W=0,ye=0){let Ie,ge,we,Ne,Je,ht,Pe,dt,zt,At=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(q!==null)Ie=q.max.x-q.min.x,ge=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Je=q.min.y,ht=q.isBox3?q.min.z:0;else{let mt=Math.pow(2,-W);Ie=Math.floor(At.width*mt),ge=Math.floor(At.height*mt),T.isDataArrayTexture?we=At.depth:T.isData3DTexture?we=Math.floor(At.depth*mt):we=1,Ne=0,Je=0,ht=0}G!==null?(Pe=G.x,dt=G.y,zt=G.z):(Pe=0,dt=0,zt=0);let Et=le.convert(O.format),sn=le.convert(O.type),Le;O.isData3DTexture?(Ze.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),Le=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let un=_e.getParameter(B.UNPACK_ROW_LENGTH),xt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),$i=_e.getParameter(B.UNPACK_SKIP_PIXELS),rn=_e.getParameter(B.UNPACK_SKIP_ROWS),Sa=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ne),_e.pixelStorei(B.UNPACK_SKIP_ROWS,Je),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let Ai=T.isDataArrayTexture||T.isData3DTexture,Ji=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let mt=Ve.get(T),tn=Ve.get(O),Bn=Ve.get(mt.__renderTarget),Lt=Ve.get(tn.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let $t=0;$t<we;$t++)Ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,W,ht+$t),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(O).__webglTexture,ye,zt+$t)),B.blitFramebuffer(Ne,Je,Ne+Ie,Je+ge,Pe,dt,Pe+Ie,dt+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ve.has(T)){let mt=Ve.get(T),tn=Ve.get(O);_e.bindFramebuffer(B.READ_FRAMEBUFFER,P),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Bn=0;Bn<we;Bn++)Ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,W,ht+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,W),Ji?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,ye,zt+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,ye),W!==0?B.blitFramebuffer(Ne,Je,Ne+Ie,Je+ge,Pe,dt,Pe+Ie,dt+ge,B.COLOR_BUFFER_BIT,B.NEAREST):Ji?B.copyTexSubImage3D(Le,ye,Pe,dt,zt+Bn,Ne,Je,Ie,ge):B.copyTexSubImage2D(Le,ye,Pe,dt,Ne,Je,Ie,ge);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ji?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Le,ye,Pe,dt,zt,Ie,ge,we,Et,sn,At.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,ye,Pe,dt,zt,Ie,ge,we,Et,At.data):B.texSubImage3D(Le,ye,Pe,dt,zt,Ie,ge,we,Et,sn,At):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,Pe,dt,Ie,ge,Et,sn,At.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,Pe,dt,At.width,At.height,Et,At.data):B.texSubImage2D(B.TEXTURE_2D,ye,Pe,dt,Ie,ge,Et,sn,At);_e.pixelStorei(B.UNPACK_ROW_LENGTH,un),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,$i),_e.pixelStorei(B.UNPACK_SKIP_ROWS,rn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Sa),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),_e.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){z=0,H=0,ie=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}});function my(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _y(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function xy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case Gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case Gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Ah)}function yy(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function vy(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(Ah),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yf))}function My(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(Ah)}function by(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function Ey(i){this.enabled!==!1&&i.preventDefault()}function wy(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ty(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _f,Ah,yf,Al,xf,py,Yt,Mn,yt,Th,Rl,vf=ji(()=>{wh();_f={type:"change"},Ah={type:"start"},yf={type:"end"},Al=new Fi,xf=new fn,py=Math.cos(70*nr.DEG2RAD),Yt=new U,Mn=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6,Rl=class extends Qr{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gi.ROTATE,MIDDLE:Gi.DOLLY,RIGHT:Gi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new wn,this._lastTargetPosition=new U,this._quat=new wn().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Js,this._sphericalDelta=new Js,this._scale=1,this._panOffset=new U,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new U,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gy.bind(this),this._onPointerDown=my.bind(this),this._onPointerUp=_y.bind(this),this._onContextMenu=Ey.bind(this),this._onMouseWheel=vy.bind(this),this._onKeyDown=My.bind(this),this._onTouchStart=Sy.bind(this),this._onTouchMove=by.bind(this),this._onMouseDown=xy.bind(this),this._onMouseMove=yy.bind(this),this._interceptControlDown=wy.bind(this),this._interceptControlUp=Ty.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_f),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Mn:n>Math.PI&&(n-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Yt.length();a=this._clampDistance(o*this._scale);let h=o-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new U(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),a=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Al.origin.copy(this.object.position),Al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Al.direction))<py?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Al.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(_f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Mf(i){return i.x1-i.x0>=i.y1-i.y0}function Cl(i=[],e,t=.254){return i.map(n=>{let s={...n};if(n.curtain||Number.isFinite(n.height)&&n.height<3)return s.modelledThicknessM=0,s;if(Mf(n))if(n.exterior&&n.y0<=1e-4)s.y1=s.y0+t;else if(n.exterior&&Number.isFinite(e)&&n.y1>=e-1e-4)s.y0=s.y1-t;else{let r=(n.y0+n.y1)/2;s.y0=r-t/2,s.y1=r+t/2}else if(n.exterior&&n.x0<0)s.x1=s.x0+t;else if(n.exterior&&n.x1>0)s.x0=s.x1-t;else{let r=(n.x0+n.x1)/2;s.x0=r-t/2,s.x1=r+t/2}return s.modelledThicknessM=t,s})}function rr(i=[],e=[],t=.254){let n=new Map(e.map(s=>[s.id,s]));return i.map(s=>{let r=n.get(s.wallId);if(!r)return{...s};let a=s.orientation==="H"?r.y1-r.y0:r.x1-r.x0,o={...s,thickness:r.modelledThicknessM||a||t};return s.orientation==="H"&&Number.isFinite(s.y)&&(o.y=(r.y0+r.y1)/2),s.orientation==="V"&&Number.isFinite(s.x)&&(o.x=(r.x0+r.x1)/2),o})}function Il(i=[],e=[],t=[]){let n=(s,r,a,o,h,u)=>{let l=s[r];for(let d=0;d<e.length;d+=1){let f=e[d],c=t[d];if(Mf(f)!==(a==="y"))continue;let _=a==="x"?f.y0:f.x0,M=a==="x"?f.y1:f.x1;if(Math.min(u,M)-Math.max(h,_)<=1e-4)continue;let g=o==="low"?a==="x"?f.x1:f.y1:a==="x"?f.x0:f.y0;if(Math.abs(g-s[r])>.015)continue;let m=o==="low"?a==="x"?c.x1:c.y1:a==="x"?c.x0:c.y0;l=o==="low"?Math.max(l,m):Math.min(l,m)}return l};return i.map(s=>{let r=n(s,"x0","x","low",s.y0,s.y1),a=n(s,"x1","x","high",s.y0,s.y1),o=n(s,"y0","y","low",s.x0,s.x1),h=n(s,"y1","y","high",s.x0,s.x1);(a-r<.35||h-o<.35)&&({x0:r,x1:a,y0:o,y1:h}=s);let u=(s.x1-s.x0)*(s.y1-s.y0),l=(a-r)*(h-o),d=u>1e-4?l/u:1,f={...s,x0:r,x1:a,y0:o,y1:h};return Number.isFinite(s.areaOverrideSqM)&&(f.areaOverrideSqM=+(s.areaOverrideSqM*d).toFixed(2)),Number.isFinite(s.areaM2)&&(f.areaM2=+l.toFixed(2)),f})}function Sf(i,e){let t={x0:Math.max(i.x0,e.x0),y0:Math.max(i.y0,e.y0),x1:Math.min(i.x1,e.x1),y1:Math.min(i.y1,e.y1)};return t.x1-t.x0>1e-4&&t.y1-t.y0>1e-4?t:null}function Ay(i,e){let t=Sf(i,e);return t?[{x0:i.x0,x1:i.x1,y0:i.y0,y1:t.y0},{x0:i.x0,x1:i.x1,y0:t.y1,y1:i.y1},{x0:i.x0,x1:t.x0,y0:t.y0,y1:t.y1},{x0:t.x1,x1:i.x1,y0:t.y0,y1:t.y1}].filter(n=>n.x1-n.x0>1e-4&&n.y1-n.y0>1e-4):[i]}function Ry(i){let e=i.filter(s=>s&&s.x1-s.x0>1e-4&&s.y1-s.y0>1e-4),t=[...new Set(e.flatMap(s=>[s.x0,s.x1]))].sort((s,r)=>s-r),n=0;for(let s=0;s<t.length-1;s+=1){let r=t[s],a=t[s+1],o=e.filter(d=>d.x0<a-1e-4&&d.x1>r+1e-4).map(d=>[d.y0,d.y1]).sort((d,f)=>d[0]-f[0]),h=0,u=null,l=null;o.forEach(([d,f])=>{u===null?(u=d,l=f):d<=l+1e-4?l=Math.max(l,f):(h+=l-u,u=d,l=f)}),u!==null&&(h+=l-u),n+=(a-r)*h}return n}function Pl(i=[],{bounds:e,exclusions:t=[]}={}){let n=i.filter(s=>s.modelledThicknessM>0).map(({x0:s,y0:r,x1:a,y1:o})=>({x0:s,y0:r,x1:a,y1:o}));return e&&(n=n.map(s=>Sf(s,e)).filter(Boolean)),t.forEach(s=>{n=n.flatMap(r=>Ay(r,s))}),+Ry(n).toFixed(3)}function Ll(i=[],e=.254){return i.map(t=>{let n=Number.isFinite(t.thickness)?t.thickness:e;return t.orientation==="H"?{x0:t.x0,x1:t.x1,y0:t.y-n/2,y1:t.y+n/2}:{x0:t.x-n/2,x1:t.x+n/2,y0:t.y0,y1:t.y1}})}var Rh=ji(()=>{});function Nl(i="plan1"){let e=gs(i),t=e.rooms.map(S=>{let L=+(S.x1-S.x0).toFixed(2),R=+(S.y1-S.y0).toFixed(2),C=+(S.areaOverrideSqM!==void 0?S.areaOverrideSqM:L*R).toFixed(2),D=+(C*10.76391).toFixed(1);return{...S,widthM:L,lengthM:R,areaSqM:C,areaSqFt:D}}),n=+t.reduce((S,L)=>S+L.areaSqM,0).toFixed(2),s=+(n*10.76391).toFixed(1),r=e.houseLengthM||Be.lengthM,a=+(Be.widthM*r).toFixed(2),o=+(a*10.76391).toFixed(1),h=+(Be.porchWidthM*Be.porchDepthM).toFixed(2),u=+(h*10.76391).toFixed(1),l=+(a+h).toFixed(2),d=+(l*10.76391).toFixed(1),f=+e.wallAreaSqM.toFixed(2),c=+(f*10.76391).toFixed(1),_=+(a-f).toFixed(2),M=+(_*10.76391).toFixed(1),g=+(_+h).toFixed(2),m=+(g*10.76391).toFixed(1),p=+(l/40.46856).toFixed(3),v=+(l/Tt.areaSqM*100).toFixed(1),x=+(Tt.areaSqM-l).toFixed(2),w=+(x*10.76391).toFixed(1),E=+(Tt.areaCents-p).toFixed(3),y=+(100-v).toFixed(1);return{roomStats:t,houseLengthM:r,carpetSqM:n,carpetSqFt:s,mainFootprintSqM:a,mainFootprintSqFt:o,porchSqM:h,porchSqFt:u,totalBuiltSqM:l,totalBuiltSqFt:d,wallThicknessIn:10,wallThicknessM:.254,wallSqM:f,wallSqFt:c,netIndoorSqM:_,netIndoorSqFt:M,netUsableSqM:g,netUsableSqFt:m,usedCents:p,usedPct:v,openSqM:x,openSqFt:w,openCents:E,openPct:y}}function Nh(i){let e=Math.round(i*39.3700787),t=Math.floor(e/12),n=e%12;return`${t}' ${n}"`}function Iy(i,e){if(e>=9)return i.map(s=>({...s}));let t={f_mbath_wc:{hy:-1,name:"Bath 1 WC"},f_mbath_sink:{hx:-.22,hy:-.98,name:"Bath 1 Vanity Sink"},f_bath2_wc:{hx:.07,hy:-.87,name:"Bath 2 WC"},f_bath2_sink:{hx:-.05,hy:-.84,name:"Bath 2 Vanity Sink"},f_bed2_bed:{hy:-.3},f_bed2_wardrobe:{hy:-.3},f_bed2_desk:{hy:-.4},f_bath3_wc:{hy:.21},f_bath3_sink:{hy:.21},f_laundry_set:{hy:-.17},f_master_bed:{name:'Bedroom 1 Queen Bed (75"\xD760")'},f_master_desk:{name:"Bedroom 1 Study Desk"},f_master_wardrobe:{name:"Bedroom 1 Wardrobe"},f_kids_bunk1:{name:'Bedroom 3 Queen Bed (75"\xD760")'},f_kids_desk1:{name:"Bedroom 3 Study Desk 1"},f_kids_desk2:{name:"Bedroom 3 Study Desk 2"}},n={f_mbath_wc:s=>s.hy>5,f_mbath_sink:s=>s.hy>5,f_bath2_wc:s=>s.hy>5,f_bath2_sink:s=>s.hy>5,f_bed2_bed:s=>s.hy>7.4,f_bed2_wardrobe:s=>s.hy>8.7,f_bed2_desk:s=>s.hy>7.5,f_bath3_wc:s=>s.hy<9.85,f_bath3_sink:s=>s.hy<9.85,f_laundry_set:s=>s.hy>10};return i.map(s=>{let r=t[s.id];if(!r)return{...s};let a=n[s.id]?.(s)??!0;return{...s,...a&&Number.isFinite(r.hx)?{hx:+(s.hx+r.hx).toFixed(2)}:{},...a&&Number.isFinite(r.hy)?{hy:+(s.hy+r.hy).toFixed(2)}:{},...r.name?{name:r.name}:{}}})}function Fh(i){let e=Math.max(0,Math.min(1,i/Tt.depthM));return(Tt.frontSouthM+(Tt.backNorthM-Tt.frontSouthM)*e)/2}function gs(i="plan1"){let e=fa[i]||fa.plan1;if(!e._wallAdjusted){let t=e.houseLengthM||Be.lengthM,n=e.walls,s=Cl(n,t);e.rooms=Il(e.rooms,n,s),e.doors=rr(e.doors,s),e.windows=rr(e.windows,s),e.walls=s,e.wallThicknessM=.254,e.wallAreaSqM=Pl(s,{bounds:{x0:-Be.widthM/2,x1:Be.widthM/2,y0:0,y1:t},exclusions:Ll(e.doors)}),e._wallAdjusted=!0}return e}function Af(){try{let i=new URLSearchParams(window.location.search).get("plan");if(i&&fa[i])return localStorage.setItem(Ch,i),i;let e=localStorage.getItem(Ch);if(e&&fa[e])return e}catch{}return"plan1"}function Bh(i){let e=fa[i]?i:"plan1";try{localStorage.setItem(Ch,e);let t=new URL(window.location.href);t.searchParams.set("plan",e),window.history.replaceState({},"",t.toString())}catch{}return e}function kh(i="plan1"){let e=gs(i),t=e.defaultFurniture;try{let n=localStorage.getItem(e.storageKey);if(!n&&e.id==="plan1"&&(n=localStorage.getItem(wf)),n){let s=JSON.parse(n),r=Number.isFinite(s?.layoutVersion)?s.layoutVersion:0,a=Number.isFinite(s?.architecture?.stair?.hx)?s.architecture.stair.hx:Dn.stair.hx,o=Number.isFinite(s?.architecture?.commonBath?.hx)?s.architecture.commonBath.hx:Dn.commonBath.hx,h=Number.isFinite(s?.architecture?.commonBath?.hy)?s.architecture.commonBath.hy:Dn.commonBath.hy,u=r<10,l=r<11,d=r<12,f=r<14,c=r<15,_=e.id==="plan1"&&r<16,M=r<17,g=e.id==="plan1"&&r<18||e.id==="plan2"&&r<19,m=Array.isArray(s?.furniture),p=m?s.furniture.find(C=>C.id==="f_kitchen_l"):null,v=e.id==="plan2"?{hx:1.875,hy:12.775,w:3.15,d:3.05,rotDeg:0}:{hx:-1.65,hy:10.72,w:3.55,d:3.32,rotDeg:0},x=u?o-.125:o,w=f?Dn.commonBath.hx:d?Math.max(1.775,Math.min(2.3,x-.05)):x,E=f?Dn.commonBath.hy:d?Math.max(5.5,Math.min(6.4,h-.3)):h,y=s?.openings&&typeof s.openings=="object"?Object.fromEntries(Object.entries(s.openings).filter(([,C])=>Number.isFinite(C?.offsetM)).map(([C,D])=>[C,{offsetM:D.offsetM}])):{};l&&(delete y.D6,delete y.D8),f&&(delete y.D7,delete y.W9,delete y.W16),_&&["D4","D5","D6","D8","D_KITCH","W3","W4","W7","W8","W11","W13","W15","V2"].forEach(C=>delete y[C]);let S=m?Iy(s.furniture,r):t.map(C=>({...C})),L=["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep","f_fridge","f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"],R=S.filter(C=>C.id!=="f_cbath_sink"&&C.id!=="f_kitchen_l"&&!(_&&C.id==="f_kids_desk2")).map(C=>{let D=u&&C.id==="f_cbath_wc"?{...C,hx:+(C.hx-.125).toFixed(2)}:{...C};if(f&&m&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].includes(C.id)){let N=t.find(P=>P.id===C.id);N&&(D={...N})}if((c||_)&&m&&L.includes(C.id)){let N=t.find(P=>P.id===C.id);N&&(D={...N})}if(l){let N=["f_bath3_wc","f_bath3_sink","f_laundry_set"].includes(C.id)?3.4666:["f_kids_bunk1","f_kids_desk1","f_kids_desk2","f_kids_ward1"].includes(C.id)?-1.9:0;N&&(D={...D,hy:+(D.hy+N).toFixed(2)})}return D});if(M){let C=p&&!c&&!_?p:v,D=Number.isFinite(C.w)&&C.w>0?C.w/v.w:1,N=Number.isFinite(C.d)&&C.d>0?C.d/v.d:1,P=(Number.isFinite(C.rotDeg)?C.rotDeg:0)*Math.PI/180;t.filter(z=>["f_kitchen_hob","f_kitchen_sink","f_kitchen_prep"].includes(z.id)).forEach(z=>{let H=(z.hx-v.hx)*D*(C.flipX?-1:1),ie=(z.hy-v.hy)*N,X={...z,hx:+(C.hx+H*Math.cos(P)-ie*Math.sin(P)).toFixed(3),hy:+(C.hy+H*Math.sin(P)+ie*Math.cos(P)).toFixed(3),w:+(z.w*D).toFixed(3),d:+(z.d*N).toFixed(3),rotDeg:(Number.isFinite(C.rotDeg)?C.rotDeg:0)+(z.rotDeg||0),flipX:!!C.flipX};["hobOffsetX","sinkOffsetX","boardOffsetX"].forEach(Q=>{Number.isFinite(X[Q])&&(X[Q]*=D)}),["hobOffsetY","sinkOffsetY","boardOffsetY"].forEach(Q=>{Number.isFinite(X[Q])&&(X[Q]*=N)});let j=R.findIndex(Q=>Q.id===X.id);j>=0?R[j]=X:R.push(X)})}return f&&["f_cbath_wc","f_cbath_tap","f_sectional","f_single_seat","f_coffee_tbl","f_library","f_desktop","f_living_rug"].forEach(C=>{if(R.some(N=>N.id===C))return;let D=t.find(N=>N.id===C);D&&R.push({...D})}),(c||_)&&L.forEach(C=>{if(R.some(N=>N.id===C))return;let D=t.find(N=>N.id===C);D&&R.push({...D})}),{layoutVersion:Dl,housePlacement:{xOffsetM:Number.isFinite(s?.housePlacement?.xOffsetM)?s.housePlacement.xOffsetM:0,yOffsetM:Number.isFinite(s?.housePlacement?.yOffsetM)?s.housePlacement.yOffsetM:Be.yOffsetM},architecture:{stair:{hx:f||g?Dn.stair.hx:u?Math.max(2.3,Math.min(2.4,a-.1)):a,hy:f||g?Dn.stair.hy:Number.isFinite(s?.architecture?.stair?.hy)?s.architecture.stair.hy:Dn.stair.hy},commonBath:{hx:w,hy:E}},openings:y,furniture:R}}}catch{}return{layoutVersion:Dl,housePlacement:{...Tf},architecture:structuredClone(Dn),openings:{},furniture:t.map(n=>({...n}))}}function Sn(i,e="plan1"){let t=gs(e);try{i.layoutVersion=Dl,localStorage.setItem(t.storageKey,JSON.stringify(i))}catch{}}function Rf(i="plan1"){let e=gs(i);try{localStorage.removeItem(e.storageKey),e.id==="plan1"&&localStorage.removeItem(wf)}catch{}return{layoutVersion:Dl,housePlacement:{...Tf},architecture:structuredClone(Dn),openings:{},furniture:e.defaultFurniture.map(t=>({...t}))}}var Tt,Be,Ih,Mt,ar,dn,Ph,Lh,Dh,wf,Dl,Tf,Dn,Uh,Oh,bf,Py,Ly,Dy,Ny,Fy,Uy,Oy,By,ky,Ef,Hy,zy,Gy,Vy,Wy,Xy,qy,Yy,Zy,Ky,$y,Jy,jy,Ch,fa,Cf=ji(()=>{Rh();Tt={areaCents:5.735,areaSqM:232.09,areaSqFt:2498.2,frontSouthM:9.08,backNorthM:9.94,westRoadM:24.56,eastM:24.55,depthM:24.55,corners:[{x:-4.54,y:0,label:"SW"},{x:4.54,y:0,label:"SE"},{x:4.97,y:24.55,label:"NE"},{x:-4.97,y:24.55,label:"NW"}]},Be={widthM:7.3,lengthM:14.5,yOffsetM:6.6,porchDepthM:1.6,porchWidthM:3.5,porchX0:.15,porchX1:3.65,wallHeightM:3.1,plinthHeightM:.45,extWallT:.254,spineWallT:.254,partWallT:.254,spineX0:.225-.254/2,spineX1:.225+.254/2},Ih=[{id:"living",name:"Living Room & Foyer",shortName:"Living Room",wing:"public",x0:.3,x1:3.45,y0:.2,y1:4.8,color:"#d9e8dc",floorType:"tile_warm",notes:"Open 14.49 m\xB2 living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},{id:"staircase",name:"Staircase Hall (To Terrace)",shortName:"Stairs (To Terrace)",wing:"public",x0:.3,x1:3.45,y0:4.8,y1:8.05,areaOverrideSqM:8.86,color:"#ebe4d6",floorType:"tile_warm",notes:"Plan 1 uses a compact 1.56 m diameter spiral stair at the east side of the hall, rising directly to the terrace and leaving the west 0.95 m walkway clear."},{id:"common_bath",name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",wing:"public",x0:2.35,x1:3.45,y0:4.8,y1:6.05,color:"#cfe9f0",floorType:"tile_bath",notes:"Compact 1.10 \xD7 1.25 m guest WC at the east living-room corner, with floor sunken 0.32 m below plinth level and a step-down inside D7."},{id:"dining",name:"Dining Area (Open Plan)",shortName:"Dining",wing:"public",x0:.3,x1:3.45,y0:8.05,y1:11.25,color:"#e5ead8",floorType:"tile_warm",notes:"Bright dining zone with compact extendable six-seat table and wide east window W2; opens directly west into the Kitchen via D_KITCH and north into Bedroom 3 via D5."},{id:"kitchen",name:"U-\u0D30\u0D42\u0D2A\u0D24\u0D4D\u0D24\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",shortName:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33",wing:"public",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#f2e1d5",floorType:"tile_slate",notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D8 \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D4D \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."},{id:"bedroom_1",name:"Bedroom 1",shortName:"Bedroom 1",wing:"private",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#dde5f0",floorType:"wood",notes:"Bedroom 1; same planned floor area as Bedroom 2."},{id:"bath_1",name:"Bedroom 1 Ensuite (Bath 1)",shortName:"Bath 1 (Bed 1)",wing:"private",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 1; clear dimensions and net area are listed in the schedule after the 10-inch walls."},{id:"bath_2",name:"Bedroom 2 Ensuite (Bath 2)",shortName:"Bath 2 (Bed 2)",wing:"private",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 2. Provide a mechanical exhaust duct to roof level; clear dimensions include the 10-inch wall allowance."},{id:"bedroom_2",name:"Bedroom 2",shortName:"Bedroom 2",wing:"private",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",floorType:"wood_light",notes:"Bedroom 2; same planned floor area as Bedroom 1."},{id:"kids_room",name:"Bedroom 3",shortName:"Bedroom 3",wing:"private",x0:.3,x1:3.45,y0:11.25,y1:14.3,color:"#eae0f0",floorType:"wood_light",notes:"North-east Bedroom 3 entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall. Clear dimensions are listed in the schedule."},{id:"bath_3",name:"Bedroom 3 Ensuite (Bath 3)",shortName:"Bath 3 (Bed 3)",wing:"private",x0:-1.6,x1:.15,y0:12.5,y1:14.3,color:"#d4ebf2",floorType:"tile_bath",notes:"Ensuite to Bedroom 3, positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8. Clear dimensions are listed in the schedule."},{id:"laundry_storage",name:"Laundry & Storage Room",shortName:"Laundry / Store",wing:"private",x0:-3.45,x1:-1.7,y0:12.5,y1:14.3,color:"#efe7d6",floorType:"tile_slate",notes:"North-west Laundry & Storage directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard. Clear dimensions are listed in the schedule."}],Mt={id:"porch",name:"Front Sit-Out Porch",shortName:"Sit-Out Porch",x0:.15,x1:3.65,y0:-1.6,y1:0,color:"#e8dfd1"},ar={x0:1.25,x1:3.45,y0:4.8,y1:7.9},dn={hx:2.35,hy:7.03,radiusM:.78,openingHalfM:.88,treadCount:17},Ph=[{id:"ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"ext_north",x0:-3.65,y0:14.3,x1:3.65,y1:14.5,exterior:!0},{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:14.3,exterior:!0},{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:14.3,exterior:!0},{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:14.3,exterior:!1},{id:"part_mb_bath1",x0:-3.45,y0:3.559,x1:.15,y1:3.659,exterior:!1},{id:"part_bath1_bed2",x0:-3.45,y0:5.459,x1:.15,y1:5.559,exterior:!1},{id:"part_bed2_bed3",x0:-3.45,y0:8.941,x1:.15,y1:9.041,exterior:!1},{id:"part_bed3_service",x0:-3.45,y0:12.423,x1:.15,y1:12.523,exterior:!1},{id:"part_bath1_bath2",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667,exterior:!1},{id:"part_bath3_laundry",x0:-1.699,y0:12.5,x1:-1.599,y1:14.3,exterior:!1},{id:"screen_liv_din",x0:1.25,y0:4.68,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"screen_return",x0:1.25,y0:4.46,x1:1.33,y1:4.78,exterior:!1,height:2.55},{id:"screen_wc_return",x0:2.27,y0:4.46,x1:2.35,y1:4.78,exterior:!1,height:2.55},{id:"part_din_bed3",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1},{id:"cbath_west",x0:2.25,y0:4.8,x1:2.35,y1:6.05,exterior:!1,height:2.2},{id:"cbath_south",x0:2.35,y0:4.68,x1:3.45,y1:4.8,exterior:!1,height:2.55},{id:"cbath_north",x0:2.35,y0:6.05,x1:3.45,y1:6.15,exterior:!1,height:2.05}],Lh=[{id:"D1",label:"D1 (Main Double)",wallId:"ext_south",orientation:"H",x0:.6,x1:2.1,y:.1,thickness:.2,height:2.2,swingDir:"+y",doubleDoor:!0,hingeEnd:"start"},{id:"D2",label:"D2 (Bedroom 1)",wallId:"spine_south",orientation:"V",x:.225,y0:2.45,y1:3.33,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"end"},{id:"D3",label:"D3 (Bath 1)",wallId:"part_mb_bath1",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D9",label:"D9 (Bedroom 2)",wallId:"spine_south",orientation:"V",x:.225,y0:6.15,y1:7.03,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},{id:"D10",label:"D10 (Bath 2)",wallId:"part_bath1_bed2",orientation:"H",x0:-1.2,x1:-.45,y:5.5167,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"end"},{id:"D4",label:"D4 (Bath 3 from Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:12.8,y1:13.55,thickness:.15,height:2.05,swingDir:"-x",hingeEnd:"end"},{id:"D5",label:"D5 (Bedroom 3 from Dining)",wallId:"part_din_bed3",orientation:"H",x0:.45,x1:1.33,y:11.25,thickness:.1,height:2.1,swingDir:"+y",hingeEnd:"start"},{id:"D_KITCH",label:"D_KITCH (Dining \u2192 Kitchen Entrance)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.65,thickness:.15,height:2.35,openArch:!0,swingDir:"-x",hingeEnd:"start"},{id:"D8",label:"D8 (Kitchen \u2192 Laundry / Store)",wallId:"part_bed3_service",orientation:"H",x0:-2.65,x1:-1.8,y:12.45,thickness:.1,height:2.1,openArch:!0,swingDir:"+y",hingeEnd:"start"},{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-2.65,x1:-1.8,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"},{id:"D7",label:"D7 (Sunken Guest Common WC)",wallId:"cbath_south",orientation:"H",x0:2.55,x1:3.2,y:4.74,thickness:.12,height:2,swingDir:"+y",hingeEnd:"end"}],Dh=[{id:"W1",label:"W1",wallId:"ext_east",orientation:"V",x:3.55,y0:1.65,y1:3.55,sill:.85,height:1.35},{id:"W9",label:"W9 (Stair Mid-Landing)",wallId:"ext_east",orientation:"V",x:3.55,y0:6.75,y1:7.8,sill:1.85,height:1},{id:"W2",label:"W2",wallId:"ext_east",orientation:"V",x:3.55,y0:8.65,y1:10.65,sill:.85,height:1.35},{id:"W3",label:"W3 (Bedroom 3 East)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.95,y1:13.55,sill:.85,height:1.35},{id:"W4",label:"W4 (Bedroom 3 North)",wallId:"ext_north",orientation:"H",x0:1.55,x1:2.85,y:14.4,sill:.85,height:1.35},{id:"W12",label:"W12 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:7.12,y1:7.92,sill:2.12,height:.58},{id:"W14",label:"W14 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:1,y1:1.8,sill:2.12,height:.58},{id:"W5",label:"W5",wallId:"ext_south",orientation:"H",x0:-2.4,x1:-.9,y:.1,sill:.85,height:1.35},{id:"W6",label:"W6",wallId:"ext_west",orientation:"V",x:-3.55,y0:1.25,y1:2.95,sill:.85,height:1.35},{id:"W10",label:"W10",wallId:"ext_west",orientation:"V",x:-3.55,y0:6.95,y1:8.35,sill:.85,height:1.35},{id:"W7",label:"W7 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_west",orientation:"V",x:-3.55,y0:10.05,y1:11.45,sill:1,height:1.2},{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-1.25,x1:-.35,y:14.4,sill:1.4,height:.7},{id:"V1",label:"V1",wallId:"ext_west",orientation:"V",x:-3.55,y0:4.7,y1:5.3,sill:1.75,height:.48},{id:"V2",label:"V2 (Laundry Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.05,y1:13.85,sill:1.45,height:.65},{id:"W16",label:"W16 (Sunken Common WC High Window)",wallId:"ext_east",orientation:"V",x:3.55,y0:5.05,y1:5.65,sill:1.32,height:.48}];wf="homeplan_edits_v8",Dl=19;Tf={xOffsetM:0,yOffsetM:Be.yOffsetM},Dn={stair:{hx:2.35,hy:6.45},commonBath:{hx:2.9,hy:5.425}};Uh=[{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:-2.075,hy:9.36,w:2.7,d:.6,rotDeg:0,hobOffsetX:.075,hobOffsetY:0,hoodSide:"south"},{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:-3.125,hy:10.595,w:.6,d:1.87,rotDeg:0,sinkOffsetX:0,sinkOffsetY:.225,wallSide:"west"},{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:-1.55,hy:12.08,w:1.65,d:.6,rotDeg:0,boardOffsetX:0,boardOffsetY:0,wallSide:"north"},{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:-.26,hy:11.88,w:.72,d:.74,rotDeg:0},{id:"f_dining_6",type:"dining_set_6",name:"Extendable 4-to-6-Seater Table",hx:2,hy:9.55,w:.9,d:1.4,rotDeg:0},{id:"f_living_rug",type:"rug",name:"Living Area Rug",hx:2.28,hy:2.75,w:1.68,d:2.15,rotDeg:0},{id:"f_sectional",type:"sofa3",name:"Living Three-Seater Sofa",hx:3,hy:2.6,w:1.96,d:.84,rotDeg:90},{id:"f_single_seat",type:"lounge_chair",name:"Living Accent Lounge Chair",hx:1.85,hy:3.76,w:.58,d:.62,rotDeg:0},{id:"f_coffee_tbl",type:"coffee_table",name:"Living Coffee Table",hx:1.98,hy:2.6,w:.56,d:.78,rotDeg:0},{id:"f_library",type:"bookcase",name:"Timber Partition Book Library",hx:1.8,hy:4.57,w:.92,d:.22,rotDeg:180},{id:"f_desktop",type:"desktop_desk",name:"Living Desktop Workstation",hx:3.17,hy:.72,w:.9,d:.52,rotDeg:90},{id:"f_cbath_wc",type:"indian_wc",name:"Common Indian Squat WC",hx:2.74,hy:5.6,w:.58,d:.78,rotDeg:0},{id:"f_cbath_tap",type:"tap",name:"Common WC Tap",hx:2.74,hy:6,w:.12,d:.12,rotDeg:0},{id:"f_porch_ch1",type:"lounge_chair",name:"Porch Lounge Chair 1",hx:2.5,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_porch_ch2",type:"lounge_chair",name:"Porch Lounge Chair 2",hx:3.2,hy:-.78,w:.58,d:.62,rotDeg:0},{id:"f_master_bed",type:"queen_bed",name:'Bedroom 1 Queen Bed (75"\xD760")',hx:-2.4,hy:2.05,w:2.05,d:1.62,rotDeg:0},{id:"f_master_desk",type:"desk",name:"Bedroom 1 Study Desk",hx:-.2,hy:2.15,w:.6,d:.84,rotDeg:0},{id:"f_master_wardrobe",type:"wardrobe",name:"Bedroom 1 Wardrobe",hx:-.45,hy:.58,w:1.07,d:.64,rotDeg:0},{id:"f_mbath_wc",type:"wc",name:"Bath 1 WC",hx:-3.02,hy:4.58,w:.78,d:.6,rotDeg:0},{id:"f_mbath_sink",type:"sink",name:"Bath 1 Vanity Sink",hx:-2.12,hy:4.58,w:.58,d:.62,rotDeg:0},{id:"f_bath2_wc",type:"wc",name:"Bath 2 WC",hx:-.45,hy:4.58,w:.76,d:.58,rotDeg:0},{id:"f_bath2_sink",type:"sink",name:"Bath 2 Vanity Sink",hx:-1.21,hy:4.58,w:.54,d:.6,rotDeg:0},{id:"f_bed2_bed",type:"queen_bed",name:'Bedroom 2 Queen Bed (75"\xD760")',hx:-2.4,hy:7.25,w:2.05,d:1.62,rotDeg:0},{id:"f_bed2_wardrobe",type:"wardrobe",name:"Bedroom 2 Wardrobe",hx:-.45,hy:8.55,w:1.05,d:.62,rotDeg:180},{id:"f_bed2_desk",type:"desk",name:"Bedroom 2 Study Desk",hx:-.2,hy:7.25,w:.6,d:.84,rotDeg:0},{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:2.4,hy:12.25,w:2.05,d:1.62,rotDeg:180,colorKey:"kidsBlanket1"},{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk",hx:2.45,hy:13.98,w:.6,d:.84,rotDeg:-90},{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:.9,hy:13.98,w:1.05,d:.6,rotDeg:0},{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-1.18,hy:13.85,w:.76,d:.58,rotDeg:0},{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-1.28,hy:13.05,w:.54,d:.6,rotDeg:180},{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-3.09,hy:13.4,w:1.44,d:.68,rotDeg:90}],Oh=[{type:"sectional_sofa",name:"Sectional Sofa (L-Shape)",w:2.28,d:3.34},{type:"sofa3",name:"3-Seater Sofa",w:2,d:.84},{type:"lounge_chair",name:"Lounge Chair",w:.58,d:.62},{type:"coffee_table",name:"Coffee Table",w:.8,d:1},{type:"queen_bed",name:'Queen Bed (75"\xD760")',w:2.05,d:1.62},{type:"desk",name:"Study Desk + Chair",w:.6,d:.84},{type:"wardrobe",name:"Wardrobe",w:.95,d:.6},{type:"kitchen_bar",name:"\u0D2A\u0D4D\u0D30\u0D3E\u0D24\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D07\u0D30\u0D3F\u0D2A\u0D4D\u0D2A\u0D3F\u0D1F\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02",w:1.32,d:.58},{type:"dining_set_6",name:"Compact Extendable Dining Table (6 Seats)",w:.9,d:1.7},{type:"fridge",name:"\u0D07\u0D30\u0D1F\u0D4D\u0D1F\u0D35\u0D3E\u0D24\u0D3F\u0D7D \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",w:.72,d:.74},{type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",w:.6,d:2.3,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},{type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:.6,d:1.5,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},{type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",w:2.25,d:.6,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},{type:"kitchen_l",name:"L-\u0D06\u0D15\u0D43\u0D24\u0D3F\u0D2F\u0D3F\u0D32\u0D41\u0D33\u0D4D\u0D33 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",w:1.92,d:2.66},{type:"laundry_set",name:"Washing Machine + Rack",w:1.44,d:.68},{type:"plant",name:"Potted Plant",w:.48,d:.48},{type:"bookcase",name:"Timber Book Library",w:1.25,d:.22},{type:"desktop_desk",name:"Desktop Computer Workstation",w:.8,d:.52}],bf={living:{notes:"Open living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC."},common_bath:{name:"Sunken Guest Common WC",shortName:"Guest WC (-0.32m)",notes:"Compact 1.10 \xD7 1.25 m guest WC in the living-room corner, with floor sunken 0.32 m below plinth level (step down inside D7)."},staircase:{notes:"Plan 2 uses the compact 1.56 m diameter spiral stair to the terrace. It stays north of the sunken corner WC and leaves the west 0.95 m walking route clear."},dining:{x0:.3,x1:3.45,y0:8.05,y1:11.25,notes:"Bright dining zone with extendable six-seat table and wide east window W2; open to the NE Kitchen with a full-width ceiling curtain track."},kitchen:{x0:.3,x1:3.45,y0:11.25,y1:14.3,notes:"\u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D15\u0D3F\u0D34\u0D15\u0D4D\u0D15\u0D7B U-\u0D30\u0D42\u0D2A \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28 \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D07\u0D1F\u0D24\u0D4D \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D32\u0D24\u0D4D \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D7B \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D24\u0D4D\u0D24\u0D3F\u0D28\u0D30\u0D3F\u0D15\u0D3F\u0D32\u0D46 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D \u0D0E\u0D28\u0D4D\u0D28\u0D3F\u0D35 \u0D2A\u0D4D\u0D30\u0D24\u0D4D\u0D2F\u0D47\u0D15\u0D02 \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D35\u0D41\u0D28\u0D4D\u0D28\u0D24\u0D3E\u0D23\u0D4D. \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D24\u0D41\u0D31\u0D2A\u0D4D\u0D2A\u0D3F\u0D32\u0D42\u0D1F\u0D46 \u0D32\u0D4B\u0D7A\u0D1F\u0D4D\u0D30\u0D3F\u0D2F\u0D3F\u0D32\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D33\u0D4D\u0D33 \u0D35\u0D34\u0D3F \u0D24\u0D41\u0D31\u0D28\u0D4D\u0D28\u0D3F\u0D30\u0D3F\u0D15\u0D4D\u0D15\u0D41\u0D02. \u0D2D\u0D3F\u0D24\u0D4D\u0D24\u0D3F \u0D15\u0D28\u0D02 \u0D15\u0D41\u0D31\u0D1A\u0D4D\u0D1A\u0D41\u0D33\u0D4D\u0D33 \u0D09\u0D33\u0D4D\u0D33\u0D33\u0D35\u0D41\u0D15\u0D7E \u0D2A\u0D1F\u0D4D\u0D1F\u0D3F\u0D15\u0D2F\u0D3F\u0D7D \u0D15\u0D3E\u0D23\u0D3E\u0D02."},kids_room:{x0:-3.45,x1:.15,y0:9.0334,y1:12.423,notes:"Bedroom 3 in the west private wing, sized to match Bedrooms 1 and 2; directly followed by Bath 3 and Laundry/Storage."},bath_3:{x0:-3.45,x1:-1.7,y0:12.523,y1:14.3,notes:"Ensuite Bath 3 at the NW corner, matching Baths 1 and 2 in clear internal size, with rear window W8 and west ventilator V2."},laundry_storage:{x0:-1.6,x1:.15,y0:12.523,y1:14.3,notes:"Laundry & Storage beside Bath 3; opens directly into the NE Kitchen and exits to the rear yard via D6."}},Py=Ih.map(i=>bf[i.id]?{...i,...bf[i.id]}:i),Ly=Ph.filter(i=>i.id!=="part_din_bed3").map(i=>i.id==="spine_south"?{...i,y1:12.4}:i).concat([{id:"curtain_dining_kitchen",x0:.3,y0:11.2,x1:3.45,y1:11.3,exterior:!1,height:2.55,curtain:!0}]),Dy={D4:{id:"D4",label:"D4 (Bath 3)",wallId:"part_bed3_service",orientation:"H",x0:-3.1,x1:-2.35,y:12.45,thickness:.1,height:2.05,swingDir:"+y",hingeEnd:"start"},D5:{id:"D5",label:"D5 (Bedroom 3)",wallId:"spine_south",orientation:"V",x:.225,y0:9.25,y1:10.13,thickness:.15,height:2.1,swingDir:"-x",hingeEnd:"start"},D6:{id:"D6",label:"D6 (Laundry to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-1.5,x1:-.6,y:14.4,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"start"}},Ny=Lh.filter(i=>!["D_KITCH","D8"].includes(i.id)).map(i=>Dy[i.id]||i),Fy={W3:{id:"W3",label:"W3 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D3E\u0D32\u0D15\u0D02)",wallId:"ext_east",orientation:"V",x:3.55,y0:12.25,y1:13.65,sill:1.05,height:1.15},W4:{id:"W4",label:"W4 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_north",orientation:"H",x0:1.85,x1:3.05,y:14.4,sill:1.05,height:1.15},W7:{id:"W7",label:"W7 (Bedroom 3)",wallId:"ext_west",orientation:"V",x:-3.55,y0:9.85,y1:11.45,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (Bath 3)",wallId:"ext_north",orientation:"H",x0:-3.2,x1:-1.9,y:14.4,sill:1.35,height:.85},V2:{id:"V2",label:"V2 (Bath 3 Vent)",wallId:"ext_west",orientation:"V",x:-3.55,y0:13.3167,y1:13.9167,sill:1.75,height:.48}},Uy=Dh.map(i=>Fy[i.id]||i).concat([{id:"W11",label:"W11 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D1C\u0D28\u0D7D)",wallId:"ext_east",orientation:"V",x:3.55,y0:11.15,y1:12.2,sill:.9,height:1.35},{id:"W13",label:"W13 (High Vent)",wallId:"spine_south",orientation:"V",x:.225,y0:10.22,y1:11.02,sill:2.12,height:.58},{id:"W15",label:"W15 (Laundry)",wallId:"ext_north",orientation:"H",x0:-.35,x1:.1,y:14.4,sill:1.05,height:1.15}]),Oy={f_kitchen_hob:{id:"f_kitchen_hob",type:"kitchen_hob",name:"\u0D39\u0D4B\u0D2C\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F\u0D2F\u0D41\u0D02",hx:.6,hy:12.55,w:.6,d:2.3,rotDeg:0,hobOffsetX:0,hobOffsetY:.05,hoodSide:"west"},f_kitchen_sink:{id:"f_kitchen_sink",type:"kitchen_sink",name:"\u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C",hx:3.15,hy:12.95,w:.6,d:1.5,rotDeg:0,sinkOffsetX:0,sinkOffsetY:-.1,wallSide:"east"},f_kitchen_prep:{id:"f_kitchen_prep",type:"kitchen_prep",name:"\u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D31\u0D41\u0D02 \u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D41\u0D02",hx:2.325,hy:14,w:2.25,d:.6,rotDeg:0,boardOffsetX:-.525,boardOffsetY:0,wallSide:"north"},f_fridge:{id:"f_fridge",type:"fridge",name:"\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D4D",hx:1.7,hy:11.7,w:.72,d:.74,rotDeg:0},f_kids_bunk1:{id:"f_kids_bunk1",type:"queen_bed",name:'Bedroom 3 Queen Bed (75"\xD760")',hx:-2.4,hy:10.92,w:2.05,d:1.62,rotDeg:0,colorKey:"kidsBlanket1"},f_kids_desk1:{id:"f_kids_desk1",type:"desk",name:"Bedroom 3 Study Desk 1",hx:-.2,hy:11.8,w:.6,d:.84,rotDeg:0},f_kids_ward1:{id:"f_kids_ward1",type:"wardrobe",name:"Bedroom 3 Wardrobe",hx:-2.8,hy:9.5,w:1.05,d:.6,rotDeg:180},f_bath3_wc:{id:"f_bath3_wc",type:"wc",name:"Bath 3 WC",hx:-3.04,hy:13.4,w:.76,d:.58,rotDeg:0},f_bath3_sink:{id:"f_bath3_sink",type:"sink",name:"Bath 3 Vanity Sink",hx:-2.04,hy:13.4,w:.54,d:.6,rotDeg:0},f_laundry_set:{id:"f_laundry_set",type:"laundry_set",name:"Washer & Tall Storage (Kitchen Access)",hx:-.72,hy:12.9,w:1.44,d:.68,rotDeg:0}},By=Uh.map(i=>Oy[i.id]||{...i}).concat([{id:"f_kids_desk2",type:"desk",name:"Bedroom 3 Study Desk 2",hx:-.2,hy:10.75,w:.6,d:.84,rotDeg:0}]),ky=new Set(["kids_room","bath_3","laundry_storage"]),Ef={staircase:{name:"Stair Hall (To First Floor / Terrace)",shortName:"Stairs / Landing",notes:"Switchback stair rises from the ground floor to the first floor and continues through the aligned stairwell opening to the terrace."},dining:{x0:.3,x1:3.45,y0:8.05,y1:12.4,notes:"Expanded bright dining zone (3.15 \xD7 4.35 m) extending north to align flush with the West Kitchen for a complete rectangular footprint; opens west into the Kitchen via D_KITCH with east window W2 and north window W4."},kitchen:{notes:"\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D7B \u0D35\u0D3F\u0D19\u0D4D\u0D19\u0D3F\u0D32\u0D46 U-\u0D30\u0D42\u0D2A \u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33. \u0D39\u0D4B\u0D2C\u0D4D\u2013\u0D1A\u0D3F\u0D2E\u0D4D\u0D2E\u0D3F\u0D28\u0D3F \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, W7 \u0D1C\u0D28\u0D32\u0D3F\u0D28\u0D1F\u0D3F\u0D2F\u0D3F\u0D32\u0D46 \u0D38\u0D3F\u0D19\u0D4D\u0D15\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C, \u0D24\u0D2F\u0D4D\u0D2F\u0D3E\u0D31\u0D3E\u0D15\u0D4D\u0D15\u0D7D/\u0D2A\u0D1A\u0D4D\u0D1A\u0D15\u0D4D\u0D15\u0D31\u0D3F \u0D2C\u0D4B\u0D7C\u0D21\u0D4D \u0D15\u0D57\u0D23\u0D4D\u0D1F\u0D7C \u0D0E\u0D28\u0D4D\u0D28\u0D40 \u0D2E\u0D42\u0D28\u0D4D\u0D28\u0D4D \u0D2D\u0D3E\u0D17\u0D19\u0D4D\u0D19\u0D33\u0D41\u0D02 \u0D2B\u0D4D\u0D30\u0D3F\u0D21\u0D4D\u0D1C\u0D41\u0D02 \u0D35\u0D47\u0D7C\u0D24\u0D3F\u0D30\u0D3F\u0D1A\u0D4D\u0D1A\u0D4D \u0D28\u0D40\u0D15\u0D4D\u0D15\u0D3E\u0D02. \u0D21\u0D48\u0D28\u0D3F\u0D02\u0D17\u0D3F\u0D7D \u0D28\u0D3F\u0D28\u0D4D\u0D28\u0D4D D_KITCH \u0D35\u0D34\u0D3F\u0D2F\u0D41\u0D02 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D41\u0D2A\u0D1F\u0D3F\u0D1E\u0D4D\u0D1E\u0D3E\u0D31\u0D4D D6 \u0D35\u0D34\u0D3F \u0D2A\u0D3F\u0D7B\u0D35\u0D36\u0D24\u0D4D\u0D24\u0D46 \u0D2E\u0D41\u0D31\u0D4D\u0D31\u0D24\u0D4D\u0D24\u0D47\u0D15\u0D4D\u0D15\u0D41\u0D02 \u0D2A\u0D4D\u0D30\u0D35\u0D47\u0D36\u0D28\u0D02."}},Hy=Ih.filter(i=>!ky.has(i.id)).map(i=>Ef[i.id]?{...i,...Ef[i.id]}:i),zy=new Set(["part_bed3_service","part_bath3_laundry","part_din_bed3"]),Gy={ext_north:{id:"ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},ext_west:{id:"ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},ext_east:{id:"ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},spine_south:{id:"spine_south",x0:.15,y0:.2,x1:.3,y1:12.4,exterior:!1}},Vy=Ph.filter(i=>!zy.has(i.id)).map(i=>Gy[i.id]||i),Wy=new Set(["D4","D5","D8"]),Xy={D6:{id:"D6",label:"D6 (Kitchen to Rear Yard)",wallId:"ext_north",orientation:"H",x0:-3.28,x1:-2.43,y:12.5,thickness:.2,height:2.1,swingDir:"+y",hingeEnd:"end"}},qy=Lh.filter(i=>!Wy.has(i.id)).map(i=>Xy[i.id]||i),Yy=new Set(["W3","V2"]),Zy={W2:{id:"W2",label:"W2 (Dining East)",wallId:"ext_east",orientation:"V",x:3.55,y0:9.1,y1:11.35,sill:.85,height:1.35},W4:{id:"W4",label:"W4 (Dining North)",wallId:"ext_north",orientation:"H",x0:1.15,x1:2.65,y:12.5,sill:.85,height:1.35},W8:{id:"W8",label:"W8 (\u0D05\u0D1F\u0D41\u0D15\u0D4D\u0D15\u0D33 \u0D35\u0D1F\u0D15\u0D4D\u0D15\u0D4D)",wallId:"ext_north",orientation:"H",x0:-2.15,x1:-.95,y:12.5,sill:1.05,height:1.15}},Ky=Dh.filter(i=>!Yy.has(i.id)).map(i=>Zy[i.id]||i),$y=new Set(["f_kids_bunk1","f_kids_desk1","f_kids_ward1","f_bath3_wc","f_bath3_sink","f_laundry_set"]),Jy={f_dining_6:{id:"f_dining_6",type:"dining_set_6",name:"Extendable 6-Seater Dining Table",hx:1.92,hy:10.25,w:.95,d:1.7,rotDeg:0}},jy=Uh.filter(i=>!$y.has(i.id)).map(i=>Jy[i.id]||{...i}),Ch="homeplan_active_plan",fa={plan1:{id:"plan1",title:"Plan 1",badge:"Plan 1 \u2022 West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)",storageKey:"homeplan_edits_v8_plan1",houseLengthM:14.5,rooms:Ih,walls:Ph,doors:Lh,windows:Dh,defaultFurniture:Uh},plan2:{id:"plan2",title:"Plan 2",badge:"Plan 2 \u2022 Equal Bedrooms (130.6 sf) + NE Kitchen (103.4 sf)",storageKey:"homeplan_edits_v8_plan2",houseLengthM:14.5,rooms:Py,walls:Ly,doors:Ny,windows:Uy,defaultFurniture:By},plan3:{id:"plan3",title:"Plan 3",badge:"Plan 3 \u2022 Ground: 2 Bed / First: 3 Ensuite Beds (7.30 \xD7 12.60 m)",storageKey:"homeplan_edits_v8_plan3",houseLengthM:12.6,rooms:Hy,walls:Vy,doors:qy,windows:Ky,defaultFurniture:jy}}});function Pf(i,e){let t=[{label:"A",x:-3.65+.254/2},{label:"B",x:.225},{label:"C",x:3.65-.254/2}],n=3.609,s=5.509,r=8.991,o=(e<=13?[.254/2,n,s,r,e-.254/2]:[.254/2,n,s,r,11.2,e-.254/2]).map((h,u)=>({label:String(u+1),y:h}));return{xAxes:t,yAxes:o,stairOpening:i==="plan3"?{x0:1.25,x1:3.45,y0:4.8,y1:8.05,label:"Stair opening \xB7 trim beams"}:{x0:1.47,x1:3.23,y0:6.15,y1:7.91,label:"Spiral opening \xB7 trim beams"}}}var ft,If,Lf=ji(()=>{Rh();ft={id:"plan3-upper",title:"Plan 3 \xB7 First Floor over Kitchen Wing",lengthM:12.6,stairOpening:{x0:1.25,x1:3.45,y0:4.8,y1:8.05},rooms:[{id:"upper_bed1",name:"Bedroom 1",x0:-3.45,x1:.15,y0:.2,y1:3.5667,color:"#e2ecdf",areaM2:12.12},{id:"upper_bath1",name:"Ensuite 1",x0:-3.45,x1:-1.7,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bath2",name:"Ensuite 2",x0:-1.6,x1:.15,y0:3.6667,y1:5.4667,color:"#d4ebf2",areaM2:3.15},{id:"upper_bed2",name:"Bedroom 2",x0:-3.45,x1:.15,y0:5.5667,y1:8.9334,color:"#e2ecdf",areaM2:12.12},{id:"upper_bed3",name:"Bedroom 3",x0:-3.45,x1:.15,y0:9.0334,y1:12.4,color:"#eae0f0",areaM2:12.12},{id:"upper_bath3",name:"Ensuite 3",x0:.3,x1:2.05,y0:10.623,y1:12.4,color:"#d4ebf2",areaM2:3.15},{id:"upper_lounge",name:"Open Hall / Lounge",x0:.3,x1:3.45,y0:.2,y1:4.68,color:"#e5ead8",areaM2:14.11},{id:"upper_landing",name:"Stair Hall / Landing",x0:.3,x1:1.25,y0:4.8,y1:8.05,color:"#ebe4d6",areaM2:3.09},{id:"upper_north_landing",name:"Open Hall \xB7 Bedroom Access",x0:.3,x1:3.45,y0:8.05,y1:10.5,color:"#e5ead8",areaM2:7.72},{id:"upper_linen",name:"Open Hall / Reading Nook",x0:2.15,x1:3.45,y0:10.6,y1:12.4,color:"#efe7d6",areaM2:2.34}],walls:[{id:"u_ext_south",x0:-3.65,y0:0,x1:3.65,y1:.2,exterior:!0},{id:"u_ext_north",x0:-3.65,y0:12.4,x1:3.65,y1:12.6,exterior:!0},{id:"u_ext_west",x0:-3.65,y0:.2,x1:-3.45,y1:12.4,exterior:!0},{id:"u_ext_east",x0:3.45,y0:.2,x1:3.65,y1:12.4,exterior:!0},{id:"u_spine",x0:.15,y0:.2,x1:.3,y1:12.4},{id:"u_bath_row_south",x0:-3.45,y0:3.559,x1:.15,y1:3.659},{id:"u_bath_row_north",x0:-3.45,y0:5.459,x1:.15,y1:5.559},{id:"u_bath_split",x0:-1.699,y0:3.6667,x1:-1.599,y1:5.4667},{id:"u_bed2_north",x0:-3.45,y0:8.941,x1:.15,y1:9.041},{id:"u_bed3_bath_south",x0:.3,y0:10.523,x1:2.05,y1:10.623},{id:"u_bed3_bath_east",x0:2.05,y0:10.6,x1:2.15,y1:12.4}],doors:[{id:"U-D1",label:"Bedroom 1",wallId:"u_spine",orientation:"V",x:.225,y0:2.42,y1:3.3},{id:"U-D2",label:"Ensuite 1",wallId:"u_bath_row_south",orientation:"H",x0:-3.1,x1:-2.35,y:3.6167},{id:"U-D3",label:"Ensuite 2",wallId:"u_bath_row_north",orientation:"H",x0:-1.15,x1:-.4,y:5.5167},{id:"U-D4",label:"Bedroom 2",wallId:"u_spine",orientation:"V",x:.225,y0:6.12,y1:7},{id:"U-D5",label:"Bedroom 3",wallId:"u_spine",orientation:"V",x:.225,y0:9.15,y1:10.03},{id:"U-D6",label:"Ensuite 3",wallId:"u_spine",orientation:"V",x:.225,y0:10.76,y1:11.52}],windows:[{id:"U-W0",label:"Family Lounge",wallId:"u_ext_south",orientation:"H",x0:.72,x1:2.78,y:.1,sill:.85,height:1.5},{id:"U-W1",label:"Bed 1",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:.95,y1:2.55,sill:.9,height:1.35},{id:"U-W2",label:"Bath 1 high vent",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:4,y1:4.75,sill:1.45,height:.45},{id:"U-W3",label:"Bed 2",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:6.25,y1:7.85,sill:.9,height:1.35},{id:"U-W4",label:"Bed 3",wallId:"u_ext_west",orientation:"V",x:-3.55,y0:9.65,y1:11.25,sill:.9,height:1.35},{id:"U-W5",label:"Bath 3 high vent",wallId:"u_ext_north",orientation:"H",x0:.72,x1:1.42,y:12.5,sill:1.55,height:.45},{id:"U-W6",label:"Landing",wallId:"u_ext_east",orientation:"V",x:3.55,y0:8.55,y1:9.85,sill:1,height:1.25}],wetStack:{x0:1.72,x1:2.02,y0:11.95,y1:12.25,label:"Soil / vent stack"},bath2Vent:{x0:-.15,x1:.15,y0:4.2,y1:4.5,label:"Exhaust duct to roof"},beds:[{id:"bed1",x0:-2.95,x1:-.9,y0:.95,y1:2.57},{id:"bed2",x0:-2.95,x1:-.9,y0:6.15,y1:7.77},{id:"bed3",x0:-2.95,x1:-.9,y0:9.6,y1:11.22}],fixtures:[{type:"wc",x0:-3.34,x1:-2.58,y0:4.38,y1:4.96},{type:"sink",x0:-2.34,x1:-1.8,y0:3.92,y1:4.52},{type:"wc",x0:-1.49,x1:-.73,y0:4.38,y1:4.96},{type:"sink",x0:-.55,x1:-.01,y0:3.92,y1:4.52},{type:"wc",x0:.4,x1:1.16,y0:11.32,y1:11.9},{type:"sink",x0:1.4,x1:1.94,y0:11.54,y1:12.14}]},If=ft.walls;ft.walls=Cl(If,ft.lengthM);ft.rooms=Il(ft.rooms,If,ft.walls);ft.doors=rr(ft.doors,ft.walls);ft.windows=rr(ft.windows,ft.walls);ft.wallThicknessM=.254;ft.wallAreaSqM=Pl(ft.walls,{bounds:{x0:-3.65,x1:3.65,y0:0,y1:ft.lengthM},exclusions:[ft.stairOpening,...Ll(ft.doors)]})});function Df(i){if("serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")){let n=!!navigator.serviceWorker.controller,s=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{!n||s||(s=!0,window.location.reload())}),window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{updateViaCache:"none"}).then(r=>r.update().catch(()=>{})).catch(()=>{})})}let e=document.getElementById(i);if(!e)return;let t=null;window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),t=n,e.classList.remove("hidden")}),e.addEventListener("click",async()=>{if(t){t.prompt();let{outcome:n}=await t.userChoice;n==="accepted"&&e.classList.add("hidden"),t=null}}),window.addEventListener("appinstalled",()=>{e.classList.add("hidden"),t=null})}var Nf=ji(()=>{});var gv=sp(()=>{wh();vf();Cf();Lf();Nf();Df("btn-install-app");var Xl=Tt.depthM/2,Fe=Af();Bh(Fe);var Pt=gs(Fe),Qe=kh(Fe),Un=[],Bf="homeplan_unit_mode";function Qy(){let i=localStorage.getItem(Bf);return["both","ft","m"].includes(i)?i:"both"}function Zt(i){return se.unitMode==="m"?`${i.toFixed(2)} m`:se.unitMode==="ft"?Nh(i):`${i.toFixed(2)} m (${Nh(i)})`}function ai(i,e){let t=Number(e).toLocaleString(void 0,{maximumFractionDigits:1});return se.unitMode==="m"?`${i.toFixed(2)} m\xB2`:se.unitMode==="ft"?`${t} sq.ft`:`${t} sq.ft (${i.toFixed(2)} m\xB2)`}function Vh(i){return`${i<0?"\u2212":"+"}${Zt(Math.abs(i))}`}function On(i){let e=Dn[i],t=Qe.architecture?.[i]||e;return{x:t.hx-e.hx,y:t.hy-e.hy}}function kf(i){if(!i.id.startsWith("cbath_"))return i;let e=On("commonBath");return{...i,x0:i.x0+e.x,x1:i.x1+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function Hf(i){if(i.id==="W16"){let t=On("commonBath");return{...i,y0:i.y0+t.y,y1:i.y1+t.y}}if(i.id!=="D7")return{...i};let e=On("commonBath");return i.orientation==="H"?{...i,x0:i.x0+e.x,x1:i.x1+e.x,y:i.y+e.y}:{...i,x:i.x+e.x,y0:i.y0+e.y,y1:i.y1+e.y}}function Kh(i){let e=Hf(i),t=Qe.openings?.[i.id]?.offsetM||0;return e.orientation==="H"?(e.x0+=t,e.x1+=t):(e.y0+=t,e.y1+=t),e}function Hh(i){return Kh(i)}function zh(i){return Kh(i)}function ev(i,e){let t=[...Pt.doors,...Pt.windows].find(p=>p.id===i);if(!t)return;let n=Hf(t),s=kf(Pt.walls.find(p=>p.id===t.wallId)),r=t.orientation==="H",a=r?"x0":"y0",o=r?"x1":"y1",h=r?s.x0:s.y0,u=r?s.x1:s.y1,l=n[o]-n[a],d=[...Pt.doors,...Pt.windows].filter(p=>p.wallId===t.wallId&&p.id!==i).map(Kh).sort((p,v)=>p[a]-v[a]),f=.1,c=[],_=h+.05;d.forEach(p=>{let v=p[a]-l-f;v>=_&&c.push([_,v]),_=Math.max(_,p[o]+f)});let M=u-l-.05;if(M>=_&&c.push([_,M]),!c.length)return;let g=n[a]+e,m=c.map(([p,v])=>Math.max(p,Math.min(v,g))).sort((p,v)=>Math.abs(p-g)-Math.abs(v-g))[0];Qe.openings||={},Qe.openings[i]={offsetM:+(m-n[a]).toFixed(2)}}function Kn(){Un.push(JSON.stringify(Qe)),Un.length>30&&Un.shift()}var se={mirrorX:!1,buildingView:"all",showStructure:!1,roofMode:"full",showYard:!0,showFurniture:!0,showLabels:!0,unitMode:Qy(),lighting:"day",selectedRoomId:null,editMode:!1,snapGrid:!0,selectedFurnitureId:null};function gt(i,e,t=se.mirrorX){let n=(t?-i:i)+Qe.housePlacement.xOffsetM,s=Qe.housePlacement.yOffsetM+e;return{x:n,z:Xl-s}}function Ol(i,e,t=se.mirrorX){let n=i-Qe.housePlacement.xOffsetM,s=t?-n:n,r=Xl-e-Qe.housePlacement.yOffsetM;return{hx:s,hy:r}}function Si(i,e){return{x:i,z:Xl-e}}var Zn=document.getElementById("viewport"),pa=document.getElementById("labels-layer"),Yn=document.getElementById("room-card"),Ff=document.getElementById("compass-needle"),xn=new Ar;xn.background=new je(14412020);xn.fog=new Tr(14412020,.0085);var yn=new ln(45,Zn.clientWidth/Zn.clientHeight,.1,200);yn.position.set(17.5,16.5,22.5);var kt=new El({antialias:!0,powerPreference:"high-performance"});kt.setSize(Zn.clientWidth,Zn.clientHeight);kt.setPixelRatio(Math.min(window.devicePixelRatio,2));kt.shadowMap.enabled=!0;kt.shadowMap.type=No;kt.toneMapping=ta;kt.toneMappingExposure=1.08;Zn.appendChild(kt.domElement);var Ot=new Rl(yn,kt.domElement);Ot.enableDamping=!0;Ot.dampingFactor=.06;Ot.maxPolarAngle=Math.PI/2-.03;Ot.minDistance=4;Ot.maxDistance=55;Ot.target.set(-2.2,1,-.5);var Bl=new qr(16186367,8162159,.78);xn.add(Bl);var Bt=new Ks(16774885,1.45);Bt.position.set(16,26,14);Bt.castShadow=!0;Bt.shadow.mapSize.width=2048;Bt.shadow.mapSize.height=2048;Bt.shadow.camera.near=2;Bt.shadow.camera.far=70;var ql=18;Bt.shadow.camera.left=-ql;Bt.shadow.camera.right=ql;Bt.shadow.camera.top=ql;Bt.shadow.camera.bottom=-ql;Bt.shadow.bias=-5e-4;xn.add(Bt);var zf=new Ks(13230079,.35);zf.position.set(-14,12,-14);xn.add(zf);var _a=[];function lr(i,e,t=.45){let n=new Kr(16768944,t,9.5,1.6),s=gt(i,e,!1);n.position.set(s.x,Be.plinthHeightM+2.65,s.z),n.userData={hx:i,hy:e,baseIntensity:t},xn.add(n),_a.push(n)}lr(1.85,2.6,.4);lr(1.85,7.5,.4);lr(1.85,12.8,.35);lr(-1.65,2.7,.35);lr(-1.65,11.6,.35);lr(1.9,-.8,.3);function ga(i,e,t=6,n=6){let s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,256,256);let a=256/t;for(let h=0;h<t;h++)for(let u=0;u<t;u++){let l=Math.floor((Math.random()-.5)*n);r.fillStyle=`rgba(${l>0?255:0},${l>0?255:0},${l>0?255:0},${Math.abs(l)/255})`,r.fillRect(h*a,u*a,a,a)}r.strokeStyle=e,r.lineWidth=2;for(let h=0;h<=t;h++)r.beginPath(),r.moveTo(h*a,0),r.lineTo(h*a,256),r.stroke(),r.beginPath(),r.moveTo(0,h*a),r.lineTo(256,h*a),r.stroke();let o=new as(s);return o.wrapS=o.wrapT=Ni,o.colorSpace=nn,o}function Uf(i="#b88656",e="#946338"){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);for(let r=0;r<256;r+=32){n.strokeStyle=e,n.lineWidth=2,n.beginPath(),n.moveTo(0,r),n.lineTo(256,r),n.stroke(),n.fillStyle="rgba(0,0,0,0.03)";for(let a=0;a<14;a++)n.fillRect(Math.random()*256,r+Math.random()*28,30+Math.random()*60,1.5)}let s=new as(t);return s.wrapS=s.wrapT=Ni,s.colorSpace=nn,s}function tv(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#4f5a65",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32===0?"#444e58":"#586470",e.fillRect(0,n,256,14),e.fillStyle="rgba(0,0,0,0.22)",e.fillRect(0,n+14,256,2);for(let n=0;n<256;n+=32)e.fillStyle="rgba(255,255,255,0.04)",e.fillRect(n,0,2,256);let t=new as(i);return t.wrapS=t.wrapT=Ni,t.repeat.set(4,4),t.colorSpace=nn,t}var A={extWall:new Ce({color:16052714,roughness:.85}),intWall:new Ce({color:16447472,roughness:.88}),plinth:new Ce({color:7370106,roughness:.92}),woodDark:new Ce({color:6044708,roughness:.65}),woodMed:new Ce({color:10185539,roughness:.62}),woodLight:new Ce({color:13808780,roughness:.7}),screenWood:new Ce({color:8213299,roughness:.58}),curtain:new Ce({color:14207152,roughness:.9,side:cn}),walkway:new Ce({color:12178675,transparent:!0,opacity:.24,roughness:.85,depthWrite:!1}),glass:new Ys({color:10212074,transparent:!0,opacity:.42,roughness:.08,metalness:.1,reflectivity:.9}),frame:new Ce({color:2896440,roughness:.45,metalness:.35}),granite:new Ce({color:2435116,roughness:.25,metalness:.15}),cabinet:new Ce({color:15130579,roughness:.55}),steel:new Ce({color:13620956,roughness:.28,metalness:.82}),ceramic:new Ce({color:16777215,roughness:.18}),sofaFabric:new Ce({color:6058624,roughness:.9}),sofaCushion:new Ce({color:14261094,roughness:.85}),bedLinen:new Ce({color:15660023,roughness:.92}),bedBlanket:new Ce({color:4746114,roughness:.88}),kidsBlanket1:new Ce({color:6458228,roughness:.88}),kidsBlanket2:new Ce({color:12745576,roughness:.88}),rug:new Ce({color:14208962,roughness:.96}),roofMain:new Ce({map:tv(),roughness:.72,metalness:.08,side:cn}),roofCutaway:new Ce({color:5398894,transparent:!0,opacity:.24,roughness:.5,depthWrite:!1,side:cn}),roofWire:new Ui({color:3886430,wireframe:!0,transparent:!0,opacity:.45}),fascia:new Ce({color:15262940,roughness:.6}),grass:new Ce({color:8233826,roughness:.95}),paver:new Ce({map:ga("#b8afa4","#948b80",4,14),roughness:.9}),asphalt:new Ce({color:3817285,roughness:.94}),compound:new Ce({color:14209992,roughness:.88}),brass:new Ce({color:13938487,roughness:.25,metalness:.85}),chrome:new Ce({color:15265266,roughness:.14,metalness:.92}),tvScreen:new Ce({color:724759,roughness:.12,metalness:.4}),lampShade:new Ce({color:16511968,emissive:16765578,emissiveIntensity:.45,roughness:.7}),mirror:new Ce({color:14282231,roughness:.06,metalness:.92}),pillowAccent:new Ce({color:13139285,roughness:.85}),bookBlue:new Ce({color:3497085,roughness:.7}),bookGreen:new Ce({color:6062964,roughness:.7}),carBody:new Ys({color:2902635,roughness:.22,metalness:.55,clearcoat:.8}),tire:new Ce({color:1777186,roughness:.88}),ridgeCap:new Ce({color:3686730,roughness:.55})},si={tile_warm:new Ce({map:ga("#ebe3d5","#cfc5b4",5,10),roughness:.45}),tile_slate:new Ce({map:ga("#cfd4d8","#adb4ba",6,8),roughness:.45}),tile_bath:new Ce({map:ga("#dce8ee","#b6cad4",8,8),roughness:.35}),wood:new Ce({map:Uf("#a9784c","#855832"),roughness:.52}),wood_light:new Ce({map:Uf("#cba173","#a67d52"),roughness:.55}),porch:new Ce({map:ga("#cbbba6","#a89782",4,12),roughness:.7})},en=new Ft,De=new Ft,Ut=new Ft,Qt=new Ft,bi=new Ft,zl=new Ft;xn.add(en,De,Ut,Qt,bi,zl);var xa=[],Wh=[],Xh=[],or=[];function ue(i,e,t,n,s,r,a,o,h=!0,u=!0){let l=gt(e,n),d=gt(t,s),f=Math.min(l.x,d.x),c=Math.max(l.x,d.x),_=Math.min(l.z,d.z),M=Math.max(l.z,d.z),g=Math.max(.01,c-f),m=Math.max(.01,M-_),p=Math.max(.01,a-r),v=new ee(new Ke(g,p,m),o);return v.position.set((f+c)/2,(r+a)/2,(_+M)/2),v.castShadow=h,v.receiveShadow=u,i.add(v),v}function nv(){if(Ut.clear(),Fe!=="plan3")return;let i=Be.plinthHeightM+Be.wallHeightM,e=.18,t=Be.wallHeightM,n=ft.stairOpening;[[-3.65,3.65,0,n.y0],[-3.65,3.65,n.y1,ft.lengthM],[-3.65,n.x0,n.y0,n.y1],[n.x1,3.65,n.y0,n.y1]].forEach(([m,p,v,x])=>{p-m>.01&&x-v>.01&&ue(Ut,m,p,v,x,i-e,i,A.plinth,!0,!0)});let s={"#e2ecdf":si.wood_light,"#eae0f0":si.wood_light,"#d4ebf2":si.tile_bath,"#ebe4d6":si.tile_warm,"#e5ead8":si.tile_warm,"#efe7d6":si.tile_slate};ft.rooms.forEach(m=>{ue(Ut,m.x0,m.x1,m.y0,m.y1,i+.002,i+.025,s[m.color]||si.tile_warm,!1,!0)});let r=[...ft.doors,...ft.windows];ft.walls.forEach(m=>{let p=m.x1-m.x0>=m.y1-m.y0,v=p?m.x0:m.y0,x=p?m.x1:m.y1,w=r.filter(S=>S.wallId===m.id).map(S=>({opening:S,start:p?S.x0:S.y0,end:p?S.x1:S.y1})).sort((S,L)=>S.start-L.start),E=(S,L,R=i,C=i+t)=>{L-S<.01||C-R<.01||(p?ue(Ut,S,L,m.y0,m.y1,R,C,m.exterior?A.extWall:A.intWall):ue(Ut,m.x0,m.x1,S,L,R,C,m.exterior?A.extWall:A.intWall))},y=v;w.forEach(({opening:S,start:L,end:R})=>{E(y,L),S.sill!==void 0?(E(L,R,i,i+S.sill),E(L,R,i+S.sill+S.height,i+t),p?ue(Ut,L,R,m.y0+.035,m.y1-.035,i+S.sill+.08,i+S.sill+S.height-.08,A.glass,!1,!1):ue(Ut,m.x0+.035,m.x1-.035,L,R,i+S.sill+.08,i+S.sill+S.height-.08,A.glass,!1,!1)):E(L,R,i+2.1,i+t),y=Math.max(y,R)}),E(y,x)}),ft.beds.forEach(m=>{ue(Ut,m.x0-.04,m.x1+.04,m.y0-.04,m.y1+.04,i+.03,i+.14,A.woodMed,!0,!1),ue(Ut,m.x0,m.x1,m.y0,m.y1,i+.14,i+.3,new Ce({color:16317180,roughness:.8}),!1,!0),ue(Ut,m.x0+.12,m.x1-.12,m.y0+.12,m.y0+.5,i+.3,i+.36,new Ce({color:14870768,roughness:.9}),!1,!1)}),ft.fixtures.forEach(m=>{let p=new Ce({color:16317180,roughness:.28});ue(Ut,m.x0,m.x1,m.y0,m.y1,i+.03,i+.27,p,!1,!0)});let a=ft.wetStack,o=gt((a.x0+a.x1)/2,(a.y0+a.y1)/2),h=t*2+Be.plinthHeightM,u=new ee(new Xe(.045,.045,h,12),new Ce({color:11817737,roughness:.65}));u.position.set(o.x,h/2+.05,o.z),Ut.add(u);let l=ft.bath2Vent,d=gt((l.x0+l.x1)/2,(l.y0+l.y1)/2),f=t+.55,c=new ee(new Xe(.035,.035,f,10),new Ce({color:947344,roughness:.7}));c.position.set(d.x,i+f/2,d.z),Ut.add(c);let _=i+.025,M=i+1.02;[[n.x0-.04,n.x0+.035,n.y0,n.y1],[n.x1-.035,n.x1+.04,n.y0,n.y1],[n.x0,n.x1,n.y1-.035,n.y1+.04],[n.x0,2.25,n.y0-.04,n.y0+.035]].forEach(([m,p,v,x])=>ue(Ut,m,p,v,x,_,M,A.frame,!1,!1));let g=t/16;for(let m=0;m<4;m++){let p=6.05+m*.25;ue(Ut,1.25,2.25,p,p+.25,i+m*g,i+(m+1)*g,A.woodMed)}ue(Ut,1.25,2.25,7.05,8.05,i+4*g,i+5*g,A.woodMed),ue(Ut,2.25,3.45,7.55,8.05,i+5*g,i+6*g,A.woodMed),ue(Ut,2.35,3.45,7.05,7.55,i+6*g,i+7*g,A.woodMed);for(let m=0;m<9;m++){let p=7.05-m*.25,v=(8+m)*g;ue(Ut,2.35,3.45,p-.25,p,i+v-g,i+v,A.woodMed)}ue(Ut,2.35,3.45,4.8,5.05,i+t-.14,i+t,A.woodMed)}function iv(){bi.clear();let i=Pt.houseLengthM||Be.lengthM,e=Pf(Fe,i),t=new Ce({color:561586,metalness:.25,roughness:.52}),n=new Ce({color:3359061,metalness:.18,roughness:.58}),s=Be.plinthHeightM,r=Be.plinthHeightM+Be.wallHeightM,a=r+Be.wallHeightM,o=Fe==="plan3"?a:r,h=Fe==="plan3"?[r,a]:[r],u=.2;e.xAxes.forEach(l=>e.yAxes.forEach(d=>{ue(bi,l.x-u/2,l.x+u/2,d.y-u/2,d.y+u/2,s,o,t,!1,!1)})),h.forEach(l=>{let d=l-.12,f=l+.06;e.yAxes.forEach(_=>{for(let M=0;M<e.xAxes.length-1;M++){let g=e.xAxes[M].x,m=e.xAxes[M+1].x;_.y>e.stairOpening.y0&&_.y<e.stairOpening.y1&&g<e.stairOpening.x1&&m>e.stairOpening.x0?(e.stairOpening.x0>g&&ue(bi,g,Math.min(m,e.stairOpening.x0),_.y-.09,_.y+.09,d,f,n,!1,!1),e.stairOpening.x1<m&&ue(bi,Math.max(g,e.stairOpening.x1),m,_.y-.09,_.y+.09,d,f,n,!1,!1)):ue(bi,g,m,_.y-.09,_.y+.09,d,f,n,!1,!1)}}),e.xAxes.forEach(_=>{for(let M=0;M<e.yAxes.length-1;M++)ue(bi,_.x-.09,_.x+.09,e.yAxes[M].y,e.yAxes[M+1].y,d,f,n,!1,!1)});let c=e.stairOpening;[[c.x0-.09,c.x1+.09,c.y0-.09,c.y0+.09],[c.x0-.09,c.x1+.09,c.y1-.09,c.y1+.09],[c.x0-.09,c.x0+.09,c.y0,c.y1],[c.x1-.09,c.x1+.09,c.y0,c.y1]].forEach(([_,M,g,m])=>ue(bi,_,M,g,m,d,f,new Ce({color:15357964,roughness:.6}),!1,!1))})}function sv(){en.clear();let i=new ee(new cs(140,140),new Ce({color:12963256,roughness:.98}));i.rotation.x=-Math.PI/2,i.position.y=-.04,i.receiveShadow=!0,en.add(i);let e=new Bi,t=Si(Tt.corners[0].x,Tt.corners[0].y),n=Si(Tt.corners[1].x,Tt.corners[1].y),s=Si(Tt.corners[2].x,Tt.corners[2].y),r=Si(Tt.corners[3].x,Tt.corners[3].y);e.moveTo(t.x,-t.z),e.lineTo(n.x,-n.z),e.lineTo(s.x,-s.z),e.lineTo(r.x,-r.z),e.closePath();let a=new Vr(e),o=new ee(a,A.grass);o.rotation.x=-Math.PI/2,o.position.y=0,o.receiveShadow=!0,en.add(o);let h=[t,n,s,r,t].map(S=>new U(S.x,.03,S.z)),u=new Gs(new Wt().setFromPoints(h),new rs({color:16044894,linewidth:2}));en.add(u);let l=new ee(new Ke(4.4,.06,32),A.asphalt);l.position.set(-7.15,-.01,0),l.rotation.y=-.0175,l.receiveShadow=!0,en.add(l);for(let S=-13;S<=13;S+=3){let L=new ee(new Ke(.14,.015,1.5),new Ce({color:15787702}));L.position.set(-7.15+S*.0175,.025,S),en.add(L)}let d=new ee(new Ke(22,.06,4.2),A.asphalt);d.position.set(-1.5,-.01,Xl+2.3),d.receiveShadow=!0,en.add(d);let f=Math.min(-1.6,-(Qe.housePlacement.yOffsetM-.15)),c=gt(Be.porchX0-.4,f),_=gt(Be.porchX1+.2,0),M=Math.abs(_.x-c.x),g=Math.abs(_.z-c.z),m=new ee(new Ke(M,.04,g),A.paver);m.position.set((c.x+_.x)/2,.02,(c.z+_.z)/2),m.receiveShadow=!0,en.add(m);function p(S,L,R=1.25,C=.16){let D=L.x-S.x,N=L.z-S.z,P=Math.hypot(D,N),k=new ee(new Ke(P,R,C),A.compound);k.position.set((S.x+L.x)/2,R/2,(S.z+L.z)/2),k.rotation.y=-Math.atan2(N,D),k.castShadow=!0,k.receiveShadow=!0,en.add(k)}p(n,s),p(s,r),p(r,t);let v=Si(-1.2,0),x=Si(2.8,0);if(p(t,v),p(x,n),[v,x].forEach((S,L)=>{let R=new ee(new Ke(.35,1.75,.35),A.plinth);R.position.set(S.x,.875,S.z),R.castShadow=!0,en.add(R);let C=new ee(new Ke(.24,.14,.24),A.lampShade);C.position.set(S.x,1.82,S.z),en.add(C);let D=new Ft,N=new ee(new Ke(1.65,1.35,.05),A.frame);N.position.set(L===0?.82:-.82,.72,0),N.castShadow=!0,D.add(N),D.position.set(S.x,0,S.z),D.rotation.y=L===0?-1.35:1.35,en.add(D)}),Math.max(0,Qe.housePlacement.yOffsetM-Be.porchDepthM)>=3.8){let S=new Ft,L=new ee(new Ke(1.74,.52,4.15),A.carBody);L.position.y=.44,L.castShadow=!0,S.add(L);let R=new ee(new Ke(1.48,.48,2.15),A.carBody);R.position.set(0,.9,-.15),R.castShadow=!0,S.add(R);let C=new ee(new Ke(1.42,.42,2.22),A.glass);C.position.set(0,.9,-.15),S.add(C),[[-.86,1.25],[.86,1.25],[-.86,-1.25],[.86,-1.25]].forEach(([N,P])=>{let k=new ee(new Xe(.3,.3,.22,18),A.tire);k.rotation.z=Math.PI/2,k.position.set(N,.3,P),k.castShadow=!0,S.add(k);let z=new ee(new Xe(.18,.18,.23,12),A.chrome);z.rotation.z=Math.PI/2,z.position.set(N,.3,P),S.add(z)}),[-.6,.6].forEach(N=>{let P=new ee(new Ke(.28,.1,.04),A.lampShade);P.position.set(N,.5,-2.08),S.add(P);let k=new ee(new Ke(.28,.1,.04),new Ce({color:13378082,emissive:5570560}));k.position.set(N,.52,2.08),S.add(k)});let D=gt((Be.porchX0+Be.porchX1)/2-.15,-Be.porchDepthM-2.35);S.position.set(D.x,.04,D.z),en.add(S)}let E=new Ce({color:4947262,roughness:.9});[[-3.6,.9],[-2.9,.9],[-2.2,.9],[3.6,.9]].forEach(([S,L])=>{let R=Si(S,L),C=new ee(new ls(.36,1),E);C.scale.set(1.2,.75,1),C.position.set(R.x,.24,R.z),C.castShadow=!0,en.add(C)});function y(S,L,R=1){let C=Si(S,L),D=new Ft,N=new ee(new Xe(.11*R,.16*R,1.8*R,8),A.woodDark);N.position.y=.9*R,N.castShadow=!0,D.add(N);let P=new Ce({color:5209922,roughness:.85}),k=new Ce({color:6461009,roughness:.85}),z=new ee(new ls(1.05*R,1),P);z.position.y=2.4*R,z.castShadow=!0,D.add(z);let H=new ee(new ls(.78*R,1),k);H.position.set(.45*R,2.05*R,.25*R),H.castShadow=!0,D.add(H),D.position.set(C.x,0,C.z),en.add(D)}y(-3.5,2.2,1.05),y(3.5,23,1.15),y(-3.8,22.8,.95),y(3.95,1.25,.65)}function rv(){De.clear(),xa.length=0,Wh.length=0,Xh.length=0;let i=Be.plinthHeightM,e=Be.wallHeightM,t=Pt.houseLengthM||Be.lengthM,n=On("commonBath"),s=.32,r=2.35+n.x,a=3.45+n.x,o=4.8+n.y,h=6.05+n.y;[[-3.65,3.65,0,o],[-3.65,3.65,h,t],[-3.65,r,o,h],[a,3.65,o,h]].forEach(([p,v,x,w])=>{ue(De,p,v,x,w,0,i,A.plinth)}),ue(De,r,a,o,h,0,i-s,A.plinth),ue(De,Mt.x0,Mt.x1,Mt.y0,Mt.y1,0,i-.04,A.plinth);for(let p=0;p<3;p++){let v=Mt.y0-(p+1)*.3,x=Mt.y0-p*.3,w=(i-.04)*((3-p)/3.4);ue(De,Mt.x0+.5,Mt.x1-.5,v,x,0,w,A.paver)}let u=ue(De,Mt.x0+.05,Mt.x1-.05,Mt.y0+.05,Mt.y1,i-.04,i-.01,si.porch,!1,!0);u.userData={roomId:"porch"},xa.push(u);let l=.24;ue(De,Mt.x0+.05,Mt.x0+.05+l,Mt.y0+.05,Mt.y0+.05+l,i-.02,i+2.75,A.extWall),ue(De,Mt.x1-.05-l,Mt.x1-.05,Mt.y0+.05,Mt.y0+.05+l,i-.02,i+2.75,A.extWall),Pt.rooms.forEach(p=>{let v=p.id==="common_bath"?On("commonBath"):{x:0,y:0},x={...p,x0:p.x0+v.x,x1:p.x1+v.x,y0:p.y0+v.y,y1:p.y1+v.y},w=si[x.floorType].clone();w.map&&(w.map=w.map.clone(),w.map.needsUpdate=!0,w.map.repeat.set((x.x1-x.x0)/1.8,(x.y1-x.y0)/1.8));let E=x.id==="common_bath",y=E?i-s:i,S=ue(De,x.x0,x.x1,x.y0,x.y1,y,y+.02,w,!1,!0);S.userData={roomId:x.id,baseColor:w.color.getHex()},xa.push(S),E&&(ue(De,x.x0+.14,x.x1-.12,x.y0,x.y0+.2,y+.02,i-s/2,A.woodMed,!1,!0),ue(De,x.x1-.015,x.x1,x.y0,x.y1,y+.02,i,A.intWall,!1,!0))}),ue(De,.3,1.25,4.8,8.05,i+.021,i+.025,A.walkway,!1,!1),Pt.walls.forEach(p=>{let v=kf(p);if(v.id==="screen_return"||v.id==="screen_wc_return"){let N=v.height||2.55;ue(De,v.x0,v.x1,v.y0,v.y1,i,i+N-.06,A.woodLight),ue(De,v.x0,v.x1,v.y0,v.y1,i+N-.06,i+N,A.woodDark);return}if(v.id==="screen_liv_din"){let N=v.height||2.55,P=2.08;ue(De,v.x0,v.x1,v.y0,v.y1,i,i+P,A.woodLight),ue(De,v.x0,v.x0+.06,v.y0,v.y1,i+P,i+N-.06,A.woodDark),ue(De,v.x1-.06,v.x1,v.y0,v.y1,i+P,i+N-.06,A.woodDark),ue(De,v.x0,v.x1,v.y0,v.y1,i+N-.06,i+N,A.woodDark);let k=11,z=(v.x1-v.x0-.16)/(k-1);for(let H=0;H<k;H++){let ie=v.x0+.08+H*z;ue(De,ie-.018,ie+.018,v.y0+.02,v.y1-.02,i+P,i+N-.06,A.screenWood)}return}if(v.curtain){let N=(v.y0+v.y1)/2;ue(De,v.x0,v.x1,N-.025,N+.025,i+v.height-.08,i+v.height-.03,A.brass);for(let[P,k]of[[v.x0+.08,v.x0+.48],[v.x1-.48,v.x1-.08]])for(let z=0;z<5;z++){let H=P+z/4*(k-P);ue(De,H-.035,H+.035,N-.018,N+.018,i+.05,i+v.height-.12,A.curtain,!1,!1)}return}let x=v.height||(v.exterior?e:e-.015),w=v.exterior?A.extWall:A.intWall,E=v.x1-v.x0>=v.y1-v.y0,y=[];Pt.doors.map(Hh).filter(N=>N.wallId===v.id).forEach(N=>{y.push({start:E?N.x0:N.y0,end:E?N.x1:N.y1,sill:0,top:N.height})}),Pt.windows.map(zh).filter(N=>N.wallId===v.id).forEach(N=>{y.push({start:E?N.x0:N.y0,end:E?N.x1:N.y1,sill:N.sill,top:N.sill+N.height})}),y.sort((N,P)=>N.start-P.start);let S=E?v.x0:v.y0,L=E?v.x1:v.y1,R=S;function C(N,P,k,z){P-N<.01||z-k<.01||(E?ue(De,N,P,v.y0,v.y1,i+k,i+z,w):ue(De,v.x0,v.x1,N,P,i+k,i+z,w))}let D=v.id.startsWith("cbath_")?-s:0;y.forEach(N=>{C(R,N.start,D,x),N.sill>D+.01&&C(N.start,N.end,D,N.sill),N.top<x-.01&&C(N.start,N.end,N.top,x),R=N.end}),C(R,L,D,x)}),Pt.doors.map(Hh).forEach(p=>{if(p.orientation==="H"){let x=p.x1-p.x0,w=p.y-p.thickness/2,E=p.y+p.thickness/2;if(ue(De,p.x0,p.x0+.05,w,E,i,i+p.height,A.woodDark),ue(De,p.x1-.05,p.x1,w,E,i,i+p.height,A.woodDark),ue(De,p.x0,p.x1,w,E,i+p.height-.05,i+p.height,A.woodDark),p.doubleDoor){let y=(x-.1)/2-.01,S=gt(p.x0+.05,p.y),L=new Ft,R=new ee(new Ke(y,p.height-.05,.045),A.woodDark);R.position.set((se.mirrorX?-1:1)*y/2,(p.height-.05)/2,0),R.castShadow=!0,L.add(R);let C=new ee(new Ke(.14,p.height-.55,.052),A.glass);C.position.set((se.mirrorX?-1:1)*(y-.16),(p.height-.05)/2+.05,0),L.add(C);let D=new ee(new Ke(.03,.24,.08),A.brass);D.position.set((se.mirrorX?-1:1)*(y-.07),1.02,0),L.add(D),L.position.set(S.x,i,S.z),L.rotation.y=(se.mirrorX?-1:1)*.45,De.add(L);let N=gt(p.x1-.05,p.y),P=new Ft,k=new ee(new Ke(y,p.height-.05,.045),A.woodDark);k.position.set((se.mirrorX?1:-1)*y/2,(p.height-.05)/2,0),k.castShadow=!0,P.add(k);let z=new ee(new Ke(.14,p.height-.55,.052),A.glass);z.position.set((se.mirrorX?1:-1)*(y-.16),(p.height-.05)/2+.05,0),P.add(z);let H=new ee(new Ke(.03,.24,.08),A.brass);H.position.set((se.mirrorX?1:-1)*(y-.07),1.02,0),P.add(H),P.position.set(N.x,i,N.z),P.rotation.y=(se.mirrorX?1:-1)*-.12,De.add(P)}else if(!p.openArch){let y=x-.1,S=p.hingeEnd==="start"?p.x0+.05:p.x1-.05,L=p.hingeEnd==="start"?1:-1,R=p.swingDir==="+y"?1:-1,C=gt(S,p.y),D=new ee(new Ke(y,p.height-.05,.04),A.woodMed);D.geometry.translate((se.mirrorX?-1:1)*L*y/2,(p.height-.05)/2,0),D.position.set(C.x,i,C.z),D.rotation.y=(se.mirrorX?-1:1)*L*R*.48,D.castShadow=!0,De.add(D)}}else{let x=p.y1-p.y0,w=p.x-p.thickness/2,E=p.x+p.thickness/2;if(ue(De,w,E,p.y0,p.y0+.05,i,i+p.height,A.woodDark),ue(De,w,E,p.y1-.05,p.y1,i,i+p.height,A.woodDark),ue(De,w,E,p.y0,p.y1,i+p.height-.05,i+p.height,A.woodDark),p.pocket){ue(De,w+.015,E-.015,p.y0+.05,p.y1-.05,i+.03,i+p.height-.05,A.woodMed);return}if(p.openArch)return;let y=x-.05*2,S=p.hingeEnd==="start"?p.y0+.05:p.y1-.05,L=p.hingeEnd==="start"?1:-1,R=p.swingDir==="-x"?-1:1,C=gt(p.x,S),D=new ee(new Ke(.04,p.height-.05,y),A.woodMed);D.geometry.translate(0,(p.height-.05)/2,-L*y/2),D.position.set(C.x,i,C.z),D.rotation.y=(se.mirrorX?-1:1)*L*R*-.5,D.castShadow=!0,De.add(D)}}),Pt.windows.map(zh).forEach(p=>{if(p.orientation==="H"){let x=p.y-.04,w=p.y+.04;ue(De,p.x0,p.x1,p.y-.12,p.y+.12,i+p.sill-.03,i+p.sill,A.plinth),ue(De,p.x0,p.x0+.045,x,w,i+p.sill,i+p.sill+p.height,A.frame),ue(De,p.x1-.045,p.x1,x,w,i+p.sill,i+p.sill+p.height,A.frame),ue(De,p.x0,p.x1,x,w,i+p.sill+p.height-.045,i+p.sill+p.height,A.frame);let E=(p.x0+p.x1)/2;ue(De,E-.02,E+.02,x,w,i+p.sill,i+p.sill+p.height,A.frame),ue(De,p.x0+.045,p.x1-.045,p.y-.01,p.y+.01,i+p.sill+.02,i+p.sill+p.height-.045,A.glass,!1,!1)}else{let x=p.x-.04,w=p.x+.04;ue(De,p.x-.12,p.x+.12,p.y0,p.y1,i+p.sill-.03,i+p.sill,A.plinth),ue(De,x,w,p.y0,p.y0+.045,i+p.sill,i+p.sill+p.height,A.frame),ue(De,x,w,p.y1-.045,p.y1,i+p.sill,i+p.sill+p.height,A.frame),ue(De,x,w,p.y0,p.y1,i+p.sill+p.height-.045,i+p.sill+p.height,A.frame);let E=(p.y0+p.y1)/2;ue(De,x,w,E-.02,E+.02,i+p.sill,i+p.sill+p.height,A.frame),ue(De,p.x-.01,p.x+.01,p.y0+.045,p.y1-.045,i+p.sill+.02,i+p.sill+p.height-.045,A.glass,!1,!1)}});let d=new Ui({transparent:!0,opacity:0,depthWrite:!1,side:cn});[...Pt.doors.map(Hh),...Pt.windows.map(zh)].forEach(p=>{let v=p.orientation==="H",x=v?gt(p.x0,p.y):gt(p.x,p.y0),w=v?gt(p.x1,p.y):gt(p.x,p.y1),E=new ee(new Ke(v?Math.abs(w.x-x.x)+.16:.34,.04,v?.34:Math.abs(w.z-x.z)+.16),d);E.position.set((x.x+w.x)/2,i+.1,(x.z+w.z)/2),E.userData.openingId=p.id,De.add(E),Xh.push(E)});let f=i+.02,c=On("stair"),_=.25,M=Be.wallHeightM/16;if(Fe==="plan1"||Fe==="plan2"){let N=function(P){let k=[],z=E*5,H=.14,ie=.86;for(let Q=0;Q<=z;Q++){let Te=H+Q/z*(ie-H),ke=S+Te*Math.PI*2,Z=gt(p+P*Math.cos(ke),v+P*Math.sin(ke));k.push(new U(Z.x,f+Te*C+.94,Z.z))}let X=new Ws(k),j=new ee(new Wr(X,z,.022,8,!1),A.frame);j.castShadow=!0,De.add(j)},p=dn.hx+c.x,v=dn.hy+c.y,x=dn.radiusM,w=.13,E=dn.treadCount,y=(e-.02)/E,S=Math.PI,L=gt(p,v),R=Math.PI*2/E;for(let P=0;P<E;P++){let k=S+P*R,z=S+(P+1)*R,H=new Bi;H.moveTo(w*Math.cos(k),w*Math.sin(k)),H.lineTo(x*Math.cos(k),x*Math.sin(k)),H.absarc(0,0,x,k,z,!1),H.lineTo(w*Math.cos(z),w*Math.sin(z)),H.absarc(0,0,w,z,k,!0),H.closePath();let ie=new Gr(H,{depth:.085,bevelEnabled:!1,curveSegments:8});ie.rotateX(-Math.PI/2);let X=new ee(ie,P%2?A.woodMed:A.woodLight);X.position.set(L.x,f+(P+1)*y-.085,L.z),X.scale.x=se.mirrorX?-1:1,X.castShadow=!0,X.receiveShadow=!0,De.add(X)}let C=e-.02,D=new ee(new Xe(w*.85,w*.85,C,24),A.frame);D.position.set(L.x,f+C/2,L.z),D.castShadow=!0,D.receiveShadow=!0,De.add(D),N(x-.08),N(w+.07);for(let P=2;P<E-3;P+=2){let k=(P+1)/E,z=S+k*Math.PI*2,H=gt(p+(x-.08)*Math.cos(z),v+(x-.08)*Math.sin(z)),ie=f+k*C,X=new ee(new Ke(.025,.9,.025),A.frame);X.position.set(H.x,ie+.45,H.z),X.castShadow=!0,De.add(X)}}else{let p=function(v,x,w,E,y){let S=gt(v,x),L=gt(v,w),R=new U(S.x,f+E,S.z),C=new U(L.x,f+y,L.z),D=new U().subVectors(C,R),N=new ee(new Ke(.045,.055,D.length()),A.frame);N.position.copy(R).add(C).multiplyScalar(.5),N.quaternion.setFromUnitVectors(new U(0,0,1),D.normalize()),N.castShadow=!0,De.add(N),[[S,E-.9,E],[L,y-.9,y]].forEach(([P,k,z])=>{let H=Math.max(.45,z-k),ie=new ee(new Ke(.04,H,.04),A.frame);ie.position.set(P.x,f+k+H/2,P.z),ie.castShadow=!0,De.add(ie)})};for(let v=0;v<4;v++){let x=6.05+v*_+c.y,w=(v+1)*M;ue(De,1.25+c.x,2.25+c.x,x,x+_,f+w-M,f+w,A.woodMed)}ue(De,1.25+c.x,2.25+c.x,7.05+c.y,8.05+c.y,f+5*M-.14,f+5*M,A.woodMed),ue(De,2.25+c.x,3.45+c.x,7.55+c.y,8.05+c.y,f+6*M-M,f+6*M,A.woodMed),ue(De,2.35+c.x,3.45+c.x,7.05+c.y,7.55+c.y,f+7*M-M,f+7*M,A.woodMed);for(let v=0;v<9;v++){let x=7.05-v*_+c.y,w=(8+v)*M;ue(De,2.35+c.x,3.45+c.x,x-_,x,f+w-M,f+w,A.woodMed)}{let v=gt(2.9+c.x,7.05+c.y),x=gt(2.9+c.x,4.8+c.y),w=x.z-v.z,E=10*M,y=Math.hypot(w,E),S=new ee(new Ke(1.1,.1,y),A.intWall);S.position.set((v.x+x.x)/2,f+12*M-.085,(v.z+x.z)/2),S.rotation.x=-Math.atan2(E,w),S.castShadow=!0,S.receiveShadow=!0,De.add(S)}p(1.25+c.x,6.08+c.y,7.05+c.y,.92,1.65),p(2.25+c.x,6.08+c.y,7.05+c.y,.92,1.65),p(2.35+c.x,7.05+c.y,4.85+c.y,2.18,4),p(3.4+c.x,7.05+c.y,4.85+c.y,2.18,4)}let g=new Ui({transparent:!0,opacity:0,depthWrite:!1,side:cn}),m=On("commonBath");[{id:"stair",x0:Fe==="plan1"||Fe==="plan2"?dn.hx+c.x-dn.radiusM:1.25+c.x,x1:Fe==="plan1"||Fe==="plan2"?dn.hx+c.x+dn.radiusM:3.45+c.x,y0:Fe==="plan1"||Fe==="plan2"?dn.hy+c.y-dn.radiusM:4.8+c.y,y1:Fe==="plan1"||Fe==="plan2"?dn.hy+c.y+dn.radiusM:8.05+c.y},{id:"commonBath",x0:2.25+m.x,x1:3.45+m.x,y0:4.68+m.y,y1:6.15+m.y}].forEach(p=>{let v=gt(p.x0,p.y0),x=gt(p.x1,p.y1),w=new ee(new Ke(Math.abs(x.x-v.x),.025,Math.abs(x.z-v.z)),g);w.position.set((v.x+x.x)/2,i+(p.id==="commonBath"?.12:.08),(v.z+x.z)/2),w.userData.architectureId=p.id,De.add(w),Wh.push(w)}),nv()}function Gf(){if(Qt.clear(),se.roofMode==="off")return;let i=Fe==="plan3"&&se.buildingView!=="ground",e=Be.plinthHeightM+Be.wallHeightM*(i?2:1),t=.16,n=.03,s=.88,r=se.roofMode==="full"?A.extWall:se.roofMode==="cutaway"?A.roofCutaway:A.roofWire,a=se.roofMode==="full"?si.porch:se.roofMode==="cutaway"?A.roofCutaway:A.roofWire,o=se.roofMode==="full"?A.extWall:se.roofMode==="cutaway"?A.roofCutaway:A.roofWire,h=Pt.houseLengthM||Be.lengthM,u=On("stair"),l=dn.hx+u.x,d=dn.hy+u.y,f=dn.openingHalfM,c=Fe==="plan1"||Fe==="plan2"?{x0:l-f,x1:l+f,y0:d-f,y1:d+f}:{...ar,x0:ar.x0+u.x,x1:ar.x1+u.x,y0:ar.y0+u.y,y1:(Fe==="plan3"?8.05:ar.y1)+u.y};[[-3.65,3.65,0,c.y0],[-3.65,3.65,c.y1,h],[-3.65,c.x0,c.y0,c.y1],[c.x1,3.65,c.y0,c.y1]].forEach(([x,w,E,y])=>{if(!(w-x<.01||y-E<.01)&&(ue(Qt,x,w,E,y,e,e+t,r,se.roofMode==="full",!0),se.roofMode==="full")){let S=Math.max(x,-3.49),L=Math.min(w,3.49),R=Math.max(E,.16),C=Math.min(y,h-.16);if(L>S&&C>R){let D=a.clone();D.map&&(D.map=D.map.clone(),D.map.needsUpdate=!0,D.map.repeat.set((L-S)/1.8,(C-R)/1.8)),ue(Qt,S,L,R,C,e+t,e+t+n,D,!1,!0)}}});let M=e+t+s,g=e+t,m=.16;[[-3.65,3.65,0,m],[-3.65,3.65,h-m,h],[-3.65,-3.65+m,m,h-m],[3.65-m,3.65,m,h-m]].forEach(([x,w,E,y])=>{ue(Qt,x,w,E,y,g,M,o,se.roofMode==="full",!0),se.roofMode==="full"&&ue(Qt,x-.02,w+.02,E-.02,y+.02,M,M+.05,A.plinth,!0,!0)});let p=g+.92;if(Fe==="plan1"||Fe==="plan2"){let x=d-.43,w=d+.43;[[c.x0,c.x1,c.y1-.02,c.y1+.04],[c.x0-.04,c.x0+.02,c.y0,x],[c.x0-.04,c.x0+.02,w,c.y1],[c.x1-.02,c.x1+.04,c.y0,c.y1],[c.x0,c.x1,c.y0-.04,c.y0+.02]].forEach(([E,y,S,L])=>{ue(Qt,E,y,S,L,g+.06,p-.06,A.glass,!1,!1),ue(Qt,E,y,S-.01,L+.01,p-.05,p,A.frame)}),[[c.x0,c.y0],[c.x1,c.y0],[c.x0,c.y1],[c.x1,c.y1],[c.x0,x],[c.x0,w]].forEach(([E,y])=>{ue(Qt,E-.04,E+.04,y-.04,y+.04,g,p+.02,A.frame)})}else{let x=2.35+u.x;ue(Qt,c.x0,c.x1,c.y1-.02,c.y1+.04,g+.06,p-.06,A.glass,!1,!1),ue(Qt,c.x0,c.x1,c.y1-.03,c.y1+.05,p-.05,p,A.frame),ue(Qt,c.x0,x,c.y0-.04,c.y0+.02,g+.06,p-.06,A.glass,!1,!1),ue(Qt,c.x0,x,c.y0-.05,c.y0+.03,p-.05,p,A.frame),ue(Qt,c.x0-.04,c.x0+.02,c.y0,c.y1,g+.06,p-.06,A.glass,!1,!1),ue(Qt,c.x0-.05,c.x0+.03,c.y0,c.y1,p-.05,p,A.frame),[[c.x0,c.y0],[x,c.y0],[c.x0,c.y1],[c.x1,c.y1]].forEach(([w,E])=>{ue(Qt,w-.04,w+.04,E-.04,E+.04,g,p+.02,A.frame)})}let v=Be.plinthHeightM+2.76;ue(Qt,Mt.x0-.15,Mt.x1+.15,Mt.y0-.2,Mt.y1+.05,v,v+.18,r,se.roofMode==="full",!0)}var Yl=[],ya=new Map,qi=new jr(new Vt,16096779);qi.visible=!1;xn.add(qi);function av(i){let e=new Ft,t=(se.mirrorX?-1:1)*(i.flipX?-1:1);function n(l,d,f,c,_,M,g){let m=l*t,p=d*t,v=Math.min(m,p),x=Math.max(m,p),w=Math.max(.01,x-v),E=Math.max(.01,c-f),y=Math.max(.01,M-_),S=new ee(new Ke(w,E,y),g);return S.position.set((v+x)/2,(f+c)/2,(_+M)/2),S.castShadow=!0,S.receiveShadow=!0,e.add(S),S}function s(l,d,f,c=!1){let _=new Ft;if(c){let M=new ee(new Xe(.025,.03,.34,8),A.chrome);M.position.y=.23,_.add(M);for(let p=0;p<5;p++){let v=p*Math.PI*2/5,x=new ee(new Ke(.03,.025,.25),A.frame);x.position.set(Math.sin(v)*.12,.06,Math.cos(v)*.12),x.rotation.y=v,_.add(x);let w=new ee(new Rn(.024,6,6),A.tire);w.position.set(Math.sin(v)*.23,.024,Math.cos(v)*.23),_.add(w)}let g=new ee(new Ke(.45,.06,.44),A.frame);g.position.y=.44,g.castShadow=!0,_.add(g);let m=new ee(new Ke(.42,.48,.05),A.frame);m.position.set(0,.7,-.2),m.rotation.x=-.1,m.castShadow=!0,_.add(m),[-.22,.22].forEach(p=>{let v=new ee(new Ke(.035,.03,.26),A.frame);v.position.set(p,.6,-.04),_.add(v);let x=new ee(new Ke(.03,.16,.03),A.chrome);x.position.set(p,.52,-.08),_.add(x)})}else{let M=new ee(new Ke(.42,.055,.42),A.sofaFabric);M.position.y=.45,M.castShadow=!0,_.add(M);let g=new ee(new Ke(.44,.03,.44),A.woodDark);g.position.y=.42,_.add(g);let m=new ee(new Ke(.41,.42,.045),A.sofaFabric);m.position.set(0,.68,-.2),m.rotation.x=-.09,m.castShadow=!0,_.add(m),[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].forEach(([p,v])=>{let x=new ee(new Xe(.02,.013,.43,8),A.woodDark);x.position.set(p,.215,v),x.castShadow=!0,_.add(x)})}_.position.set(l*t,0,d),_.rotation.y=f*t,e.add(_)}function r(l,d,f,c=1){let _=new ee(new Xe(.06*c,.08*c,.04*c,12),A.brass);_.position.set(l*t,d+.02*c,f),e.add(_);let M=new ee(new Xe(.012*c,.015*c,.22*c,8),A.brass);M.position.set(l*t,d+.14*c,f),e.add(M);let g=new ee(new Xe(.08*c,.13*c,.16*c,14),A.lampShade);g.position.set(l*t,d+.28*c,f),g.castShadow=!0,e.add(g)}function a(l,d,f,c=0){let _=new Ft,M=new ee(new Ke(.32,.015,.22),A.steel);M.position.y=.008,_.add(M);let g=new ee(new Ke(.32,.21,.012),A.frame);g.position.set(0,.11,-.105),g.rotation.x=-.22,_.add(g);let m=new ee(new Ke(.29,.18,.004),A.mirror);m.position.set(0,.11,-.098),m.rotation.x=-.22,_.add(m),_.position.set(l*t,d,f),_.rotation.y=c*t,e.add(_)}switch(i.type){case"kitchen_hob":{let l=i.w/2,d=i.d/2;n(-l,l,0,.84,-d,d,A.cabinet),n(-l-.015,l+.015,.84,.9,-d-.015,d+.015,A.granite);let f=Math.max(-l+.25,Math.min(l-.25,i.hobOffsetX||0)),c=-Math.max(-d+.23,Math.min(d-.23,i.hobOffsetY||0));n(f-.23,f+.23,.9,.93,c-.22,c+.22,A.frame),[-.11,.11].forEach(_=>[-.1,.1].forEach(M=>{let g=new ee(new Xe(.065,.065,.018,16),A.steel);g.position.set((f+_)*t,.945,c+M),e.add(g)})),i.hoodSide==="west"?n(-l-.01,-l+.025,.93,1.55,c-.28,c+.28,A.granite):n(f-.28,f+.28,.93,1.55,d-.025,d+.01,A.granite),n(f-.28,f+.28,1.86,2.04,c-.29,c+.29,A.steel),n(f-.12,f+.12,2.04,2.62,c-.13,c+.13,A.steel),i.hoodSide==="west"?n(l-.025,l+.01,.18,.48,-d+.12,d-.12,A.woodLight):n(-l+.12,l-.12,.18,.48,-d-.01,-d+.025,A.woodLight);break}case"kitchen_sink":{let l=i.w/2,d=i.d/2;n(-l,l,0,.84,-d,d,A.cabinet),n(-l-.015,l+.015,.84,.9,-d-.015,d+.015,A.granite);let f=Math.max(-l+.23,Math.min(l-.23,i.sinkOffsetX||0)),c=-Math.max(-d+.2,Math.min(d-.2,i.sinkOffsetY||0));n(f-.22,f+.22,.9,.93,c-.19,c+.19,A.steel),n(f-.17,f+.17,.91,.925,c-.14,c+.14,A.frame);let _=new ee(new Xe(.018,.018,.22,10),A.chrome);_.position.set((f+.16)*t,1.02,c+.11),e.add(_),n(f+.1,f+.23,1.11,1.14,c+.06,c+.1,A.chrome),i.w>i.d?n(-l+.12,l-.12,.18,.48,-d-.01,-d+.025,A.woodLight):i.wallSide==="east"?n(-l-.01,-l+.025,.18,.48,-d+.12,d-.12,A.woodLight):n(l-.025,l+.01,.18,.48,-d+.12,d-.12,A.woodLight);break}case"kitchen_prep":{let l=i.w/2,d=i.d/2;n(-l,l,0,.84,-d,d,A.cabinet),n(-l-.015,l+.015,.84,.9,-d-.015,d+.015,A.granite);let f=Math.min(.9,Math.max(.25,i.w-.1)),c=Math.min(.44,Math.max(.2,i.d-.1)),_=Math.max(-l+f/2+.04,Math.min(l-f/2-.04,i.boardOffsetX||0)),M=-Math.max(-d+c/2+.04,Math.min(d-c/2-.04,i.boardOffsetY||0));n(_-f/2,_+f/2,.905,.93,M-c/2,M+c/2,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([g,m,p])=>{let v=new ee(new Rn(.045,10,8),p);v.scale.set(1.2,.38,.8),v.position.set((_+g)*t,.965,M-m),e.add(v)}),i.wallSide==="north"?n(-l+.12,l-.12,.18,.48,d-.025,d+.01,A.woodLight):n(-l+.12,l-.12,.18,.48,-d-.01,-d+.025,A.woodLight);break}case"kitchen_u_ne":{let l=i.w/2,d=i.d/2;[[-l,-l+.6,-d+.15,d-.6],[l-.6,l,-d+.95,d-.6],[-l+.9,l,d-.6,d]].forEach(([x,w,E,y])=>{n(x,w,0,.84,E,y,A.cabinet),n(x-.015,w+.015,.84,.9,E-.015,y+.015,A.granite)}),[-1,0,1].forEach(x=>n(-l+.57,-l+.6,.18,.48,x*.52-.2,x*.52+.2,A.woodLight)),[-1,0,1].forEach(x=>n(l-.6,l-.57,.18,.48,x*.48-.16,x*.48+.16,A.woodLight)),[-.45,.15,.75,1.35].forEach(x=>n(x-.22,x+.22,.18,.48,d-.6,d-.57,A.woodLight));let c=-l+.3,_=-.175;n(c-.23,c+.23,.9,.93,_-.22,_+.22,A.frame),[-.11,.11].forEach(x=>[-.1,.1].forEach(w=>{let E=new ee(new Xe(.065,.065,.018,16),A.steel);E.position.set((c+x)*t,.945,_+w),e.add(E)})),n(-l+.02,-l+.045,.93,1.55,_-.28,_+.28,A.granite),n(-l+.02,-l+.58,1.86,2.04,_-.25,_+.25,A.steel),n(-l+.18,-l+.43,2.04,2.62,_-.11,_+.11,A.steel);let M=l-.3,g=.075;n(M-.23,M+.23,.9,.93,g-.19,g+.19,A.steel),n(M-.18,M+.18,.91,.925,g-.14,g+.14,A.frame);let m=new ee(new Xe(.018,.018,.22,10),A.chrome);m.position.set((M+.16)*t,1.02,g-.08),e.add(m),n(M+.1,M+.23,1.11,1.14,g-.1,g-.06,A.chrome);let p=-.075,v=d-.3;n(p-.47,p+.43,.905,.93,v-.22,v+.22,A.woodLight),[[-.28,-.05,A.kidsBlanket1],[-.08,.05,A.pillowAccent],[.16,.09,A.sofaCushion]].forEach(([x,w,E])=>{let y=new ee(new Rn(.045,10,8),E);y.scale.set(1.2,.38,.8),y.position.set((p+x)*t,.965,v+w),e.add(y)});break}case"kitchen_u":{let l=i.w/2,d=i.d/2;[[-l,-l+.6,-d+.85,d-.6],[-l,l-.85,d-.6,d],[-l+1.05,l-.85,-d,-d+.6]].forEach(([x,w,E,y])=>{n(x,w,0,.84,E,y,A.cabinet),n(x-.015,w+.015,.84,.9,E-.015,y+.015,A.granite)}),[-.45,.05,.55].forEach(x=>n(-l+.57,-l+.6,.18,.48,x-.2,x+.2,A.woodLight)),[-1.15,-.55,.05,.55].forEach(x=>n(x-.22,x+.22,.18,.48,d-.6,d-.57,A.woodLight)),[-.4,.15,.65].forEach(x=>n(x-.2,x+.2,.18,.48,-d+.57,-d+.6,A.woodLight));let c=-.35,_=d-.3;n(c-.23,c+.23,.9,.93,_-.22,_+.22,A.frame),[-.11,.11].forEach(x=>[-.1,.1].forEach(w=>{let E=new ee(new Xe(.065,.065,.018,16),A.steel);E.position.set((c+x)*t,.945,_+w),e.add(E)})),n(c-.28,c+.28,.93,1.55,d-.045,d-.02,A.granite),n(c-.25,c+.25,1.86,2.04,d-.58,d-.02,A.steel),n(c-.11,c+.11,2.04,2.62,d-.43,d-.18,A.steel);let M=-l+.3,g=-.1;n(M-.2,M+.2,.9,.93,g-.23,g+.23,A.steel),n(M-.15,M+.15,.91,.925,g-.18,g+.18,A.frame);let m=new ee(new Xe(.018,.018,.22,10),A.chrome);m.position.set((M-.16)*t,1.02,g),e.add(m),n(M-.22,M-.08,1.11,1.14,g-.02,g+.02,A.chrome);let p=.1,v=-d+.3;n(p-.45,p+.45,.905,.93,v-.2,v+.2,A.woodLight),[[-.25,-.05,A.kidsBlanket1],[-.05,.05,A.pillowAccent],[.18,.08,A.sofaCushion]].forEach(([x,w,E])=>{let y=new ee(new Rn(.045,10,8),E);y.scale.set(1.2,.38,.8),y.position.set((p+x)*t,.965,v+w),e.add(y)});break}case"kitchen_l":{n(.34,.94,0,.85,-1.31,1.32,A.cabinet),n(.3,.95,.85,.9,-1.32,1.34,A.granite),n(-.95,.34,0,.85,-1.31,-.71,A.cabinet),n(-.97,.32,.85,.9,-1.32,-.69,A.granite),[-.9,-.35,.2,.8].forEach(c=>{n(.325,.34,.65,.78,c,c+.02,A.chrome)}),[-.75,-.25,.15].forEach(c=>{n(c,c+.02,.65,.78,-.71,-.695,A.chrome)}),n(-.62,.12,.9,.935,-1.24,-.77,A.tvScreen),[[-.44,-1.11],[-.06,-1.11],[-.44,-.9],[-.06,-.9]].forEach(([c,_])=>{let M=new ee(new Xe(.075,.08,.025,16),A.frame);M.position.set(c*t,.945,_),e.add(M)}),n(-.65,.15,1.68,1.78,-1.3,-.82,A.steel),n(-.38,-.12,1.78,2.55,-1.3,-1.04,A.steel),n(.42,.82,.88,.91,-.28,.52,A.chrome),n(.46,.78,.89,.915,-.24,.48,A.frame);let l=new ee(new Xe(.016,.018,.24,10),A.chrome);l.position.set(.84*t,1.02,.12),e.add(l);let d=new ee(new qs(.07,.014,8,14,Math.PI),A.chrome);d.position.set(.77*t,1.14,.12),e.add(d);let f=new ee(new Xe(.07,.09,.2,12),A.steel);f.position.set(.62*t,1,-.85),f.castShadow=!0,e.add(f),n(.58,.94,1.55,2.25,.85,1.42,A.cabinet),n(.57,.585,1.62,1.85,.9,.92,A.chrome);break}case"kitchen_bar":{let l=i.w/2,d=i.d/2;n(-l,l,0,.88,-d+.08,d-.04,A.woodDark),n(-l-.04,l+.04,.88,.93,-d,d,A.granite),[-.36,.36].forEach(c=>{let _=new ee(new Xe(.025,.03,.64,10),A.chrome);_.position.set(c*t,.32,d+.22),e.add(_);let M=new ee(new Xe(.16,.16,.02,14),A.chrome);M.position.set(c*t,.01,d+.22),e.add(M);let g=new ee(new Xe(.18,.17,.06,16),A.sofaCushion);g.position.set(c*t,.66,d+.22),g.castShadow=!0,e.add(g)});let f=new ee(new Xe(.14,.11,.04,14),A.woodMed);f.position.set(0,.95,0),e.add(f);break}case"fridge":{n(-.36,.36,.02,1.9,-.37,.37,A.steel),n(-.365,-.355,.06,1.88,-.015,.015,A.frame),n(-.365,-.355,.72,.74,-.36,.36,A.frame),n(-.38,-.355,1.15,1.48,-.22,-.1,A.tvScreen),n(-.39,-.365,.95,1.65,-.07,-.04,A.chrome),n(-.39,-.365,.95,1.65,.04,.07,A.chrome);break}case"dining_set_8":{n(-.48,.48,.72,.78,-1.02,1.02,A.woodDark),n(-.44,.44,.68,.72,-.96,.96,A.woodMed),[[-.38,-.92],[.38,-.92],[-.38,.92],[.38,.92]].forEach(([c,_])=>{let M=new ee(new Xe(.04,.025,.69,10),A.woodDark);M.position.set(c*t,.345,_),M.castShadow=!0,e.add(M)}),n(-.13,.13,.78,.788,-.88,.88,A.pillowAccent);let l=new ee(new Xe(.15,.08,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let d=new ee(new Rn(.042,10,10),A.kidsBlanket1);d.position.set(-.04,.87,.02),e.add(d);let f=new ee(new Rn(.042,10,10),A.sofaCushion);f.position.set(.04,.87,-.02),e.add(f),[-.64,0,.64].forEach(c=>{[-.28,.28].forEach(_=>{let M=new ee(new Xe(.1,.08,.015,16),A.ceramic);M.position.set(_*t,.788,c),e.add(M)}),s(-.76,c,Math.PI/2),s(.76,c,-Math.PI/2)}),s(0,-1.3,0),s(0,1.3,Math.PI);break}case"dining_set_6":{n(-.4,.4,.72,.78,-.7,.7,A.woodDark),n(-.36,.36,.68,.72,-.66,.66,A.woodMed),[[-.3,-.48],[.3,-.48],[-.3,.48],[.3,.48]].forEach(([l,d])=>{let f=new ee(new Xe(.035,.025,.68,10),A.woodDark);f.position.set(l*t,.34,d),f.castShadow=!0,e.add(f)}),[-.36,.36].forEach(l=>{let d=new ee(new Xe(.095,.08,.015,16),A.ceramic);d.position.set(0,.79,l),e.add(d),s(-.58,l,Math.PI/2),s(.58,l,-Math.PI/2)});break}case"laundry_set":{n(-.68,-.06,.02,.86,-.32,.32,A.ceramic),n(-.66,-.08,.72,.84,-.33,-.31,A.steel);let l=new ee(new qs(.17,.025,10,20),A.chrome);l.position.set(-.37*t,.43,-.325),e.add(l);let d=new ee(new Xe(.15,.15,.02,18),A.glass);d.rotation.x=Math.PI/2,d.position.set(-.37*t,.43,-.32),e.add(d),[[.06,-.28],[.68,-.28],[.06,.28],[.68,.28]].forEach(([f,c])=>{n(f-.02,f+.02,0,1.75,c-.02,c+.02,A.frame)}),[.12,.65,1.18,1.7].forEach(f=>{n(.04,.7,f,f+.03,-.3,.3,A.woodMed)}),n(.12,.62,.15,.45,-.22,.22,A.sofaFabric),n(.14,.38,.68,.94,-.2,.2,A.pillowAccent),n(.42,.64,.68,.9,-.2,.2,A.bookBlue),n(.14,.58,1.21,1.48,-.2,.2,A.cabinet);break}case"dining_set_10":{n(-.52,.52,.72,.78,-1.26,1.26,A.woodDark),n(-.48,.48,.68,.72,-1.2,1.2,A.woodMed),[[-.42,-1.16],[.42,-1.16],[-.42,1.16],[.42,1.16]].forEach(([c,_])=>{let M=new ee(new Xe(.04,.025,.69,10),A.woodDark);M.position.set(c*t,.345,_),M.castShadow=!0,e.add(M)}),n(-.14,.14,.78,.788,-1.1,1.1,A.pillowAccent);let l=new ee(new Xe(.16,.09,.08,16),A.ceramic);l.position.set(0,.82,0),e.add(l);let d=new ee(new Rn(.045,10,10),A.kidsBlanket1);d.position.set(-.04,.87,.02),e.add(d);let f=new ee(new Rn(.045,10,10),A.sofaCushion);f.position.set(.04,.87,-.02),e.add(f),[-.95,-.32,.32,.95].forEach(c=>{[-.32,.32].forEach(_=>{let M=new ee(new Xe(.11,.09,.015,16),A.ceramic);M.position.set(_*t,.788,c),e.add(M)}),s(-.82,c,Math.PI/2),s(.82,c,-Math.PI/2)}),s(0,-1.55,0),s(0,1.55,Math.PI);break}case"rug":{n(-i.w/2,i.w/2,0,.015,-i.d/2,i.d/2,A.rug);break}case"sofa3":{let l=i.w/2,d=i.d/2;n(-l,l,.08,.28,-d,d,A.woodDark),[-l+.18,0,l-.18].forEach((f,c)=>{let _=(i.w-.36)/3-.02;n(f-_/2+.17*(c===0?1:0)-.17*(c===2?1:0),f+_/2,.28,.43,-d+.18,d-.02,A.sofaFabric)}),n(-l,l,.43,.82,-d,-d+.2,A.sofaFabric),n(-l,-l+.17,.28,.62,-d,d,A.sofaFabric),n(l-.17,l,.28,.62,-d,d,A.sofaFabric),n(-l+.23,-l+.5,.43,.69,-d+.21,-d+.44,A.sofaCushion),n(l-.5,l-.23,.43,.69,-d+.21,-d+.44,A.pillowAccent);break}case"sectional_sofa":{let l=i.w/2,d=i.d/2,f=.17,c=.86;n(-l,l,.08,.16,-d,-d+c,A.woodDark),n(l-c,l,.08,.16,-d+c,d,A.woodDark),n(-l,l,.16,.3,-d,-d+c,A.sofaFabric),n(l-c,l,.16,.3,-d+c,d,A.sofaFabric),[[-.95,-.32],[-.3,.3],[.32,.94]].forEach(([_,M])=>{n(_,M,.3,.44,-d+.2,-d+c-.01,A.sofaFabric),n(_+.02,M-.02,.44,.78,-d+.16,-d+.32,A.sofaFabric)}),[[-.78,-.02],[0,.76],[.78,1.48]].forEach(([_,M])=>{n(l-c+.01,l-.2,.3,.44,_,M,A.sofaFabric),n(l-.32,l-.16,.44,.78,_+.02,M-.02,A.sofaFabric)}),n(-l,l,.3,.85,-d,-d+.16,A.sofaFabric),n(l-.16,l,.3,.85,-d,d,A.sofaFabric),n(-l,-l+f,.3,.64,-d,-d+c,A.sofaFabric),n(l-c,l,.3,.64,d-f,d,A.sofaFabric),n(-l+f+.05,-l+f+.34,.44,.72,-d+.24,-d+.46,A.sofaCushion),n(l-.48,l-.24,.44,.72,-d+.24,-d+.52,A.pillowAccent),n(l-.48,l-.24,.44,.72,d-f-.38,d-f-.08,A.sofaCushion),[[-l+.06,-d+.06],[l-.06,-d+.06],[-l+.06,-d+c-.06],[l-.06,d-.06],[l-c+.06,d-.06]].forEach(([_,M])=>{let g=new ee(new Xe(.025,.015,.08,8),A.woodDark);g.position.set(_*t,.04,M),e.add(g)});break}case"coffee_table":{let l=i.w/2,d=i.d/2;n(-l,l,.34,.39,-d,d,A.woodDark),n(-l+.05,l-.05,.14,.17,-d+.06,d-.06,A.woodMed),[[-l+.06,-d+.06],[l-.06,-d+.06],[-l+.06,d-.06],[l-.06,d-.06]].forEach(([c,_])=>{let M=new ee(new Xe(.022,.018,.34,8),A.frame);M.position.set(c*t,.17,_),M.castShadow=!0,e.add(M)}),n(-.14,.08,.39,.42,-.18,.04,A.bookBlue),n(-.12,.06,.42,.445,-.16,.02,A.bookGreen);let f=new ee(new Xe(.038,.03,.07,10),A.ceramic);f.position.set(.14*t,.425,.16),e.add(f);break}case"lounge_chair":{n(-.28,.28,.28,.36,-.3,.3,A.woodMed),n(-.28,-.23,.28,.56,-.3,.3,A.woodDark),n(.23,.28,.28,.56,-.3,.3,A.woodDark),n(-.26,.26,.36,.8,-.3,-.2,A.woodDark),n(-.22,.22,.36,.45,-.19,.28,A.bedLinen),n(-.22,.22,.45,.78,-.2,-.1,A.bedLinen),[[-.24,-.26],[.24,-.26],[-.24,.26],[.24,.26]].forEach(([l,d])=>{let f=new ee(new Xe(.02,.015,.28,8),A.woodDark);f.position.set(l*t,.14,d),e.add(f)});break}case"queen_bed":{let l=i.w/2,d=i.d/2,f=Math.min(1.905,i.w-.14),c=Math.min(1.524,i.d-.09),_=-l+.12,M=_+f,g=c/2;n(-l,l,.1,.4,-d,d,A.woodDark),n(-l,-l+.12,.1,1.08,-d-.02,d+.02,A.woodDark),n(-l+.12,-l+.16,.42,1.02,-g,g,A.sofaFabric),n(_,M,.4,.59,-g,g,A.bedLinen),n(_+f*.42,M,.59,.65,-g,g,A.bedBlanket);let m=.45,p=Math.min(.62,g*.78);[-1,1].forEach(v=>{let x=v*(g/2);n(_+.06,_+.06+m,.6,.72,x-p/2,x+p/2,A.bedLinen)});break}case"l_desk":{n(-.64,.63,.72,.76,-.62,-.12,A.woodLight),n(-.64,-.14,.72,.76,-.12,.63,A.woodLight),n(-.62,.58,0,.72,-.6,-.16,A.woodMed),a(-.1,.76,-.38,Math.PI),r(-.48,.76,-.45,.85),s(.24,.24,-.75,!0);break}case"desk":{n(-.3,.3,.72,.76,-.42,.42,A.woodLight),n(-.26,.28,0,.72,-.4,.4,A.woodMed),a(.05,.76,0,Math.PI/2),n(-.18,.12,.76,.82,.22,.38,A.bookBlue),s(-.58,0,-Math.PI/2,!0);break}case"desktop_desk":{let l=i.w/2,d=i.d/2;n(-l,l,.7,.74,-d,d,A.woodLight),n(-l+.04,-l+.08,0,.7,-d+.04,d-.04,A.woodMed),n(l-.08,l-.04,0,.7,-d+.04,d-.04,A.woodMed),n(-.035,.035,.74,.82,-.16,-.08,A.frame),n(-.18,.18,.82,1.12,-.22,-.18,A.frame),n(-.15,.15,.85,1.09,-.175,-.17,A.bookBlue),n(-.2,.2,.75,.78,.01,.17,A.frame),n(.28,.4,.02,.46,-.16,.16,A.frame),n(.31,.37,.47,.5,-.08,.04,A.brass),s(0,.5,Math.PI,!0);break}case"bookcase":{let l=i.w/2,d=i.d/2,f=[.04,.42,.8,1.18,1.56,1.94],c=2.08;n(-l,-l+.035,0,c,-d,d,A.woodDark),n(l-.035,l,0,c,-d,d,A.woodDark),n(-l+.035,l-.035,0,.04,-d,d,A.woodMed),n(-l+.035,l-.035,c-.04,c,-d,d,A.woodMed),n(-l+.035,l-.035,.04,c-.04,d-.025,d,A.woodLight),f.forEach(p=>n(-l+.035,l-.035,p,p+.032,-d,d,A.woodLight));let _=[A.bookBlue,A.sofaCushion,A.pillowAccent,A.bedBlanket,A.woodDark,A.sofaFabric],M=Math.max(.4,i.w-.12),g=Math.max(3,Math.floor(M/.145)),m=M/g;f.slice(0,5).forEach((p,v)=>{for(let x=0;x<g;x++){let w=-M/2+x*m+.015,E=Math.min(.11,m-.025),y=.24+(x+v)%3*.032,S=_[(x+v)%_.length];n(w,w+E,p+.034,p+.034+y,-d+.02,d-.03,S)}});break}case"wardrobe":{let l=i.w/2,d=i.d/2;n(-l,l,0,2.15,-d,d,A.woodMed),n(-l+.02,-.01,.05,1.72,d-.01,d+.015,A.woodLight),n(.01,l-.02,.05,1.72,d-.01,d+.015,A.woodLight),n(-l+.02,l-.02,1.75,2.12,d-.01,d+.015,A.woodDark),n(-.07,-.04,.85,1.15,d+.015,d+.04,A.brass),n(.04,.07,.85,1.15,d+.015,d+.04,A.brass);break}case"indian_wc":{n(-.31,.31,.025,.075,-.41,.41,A.ceramic);let l=new ee(new Xe(.22,.2,.055,24),A.ceramic);l.scale.set(1,1,1.65),l.position.set(0,.085,0),l.castShadow=!0,e.add(l);let d=new Ce({color:4609115,roughness:.42,metalness:.05}),f=new ee(new Xe(.145,.13,.012,22),d);f.scale.set(1,1,1.55),f.position.set(0,.115,0),e.add(f),n(-.31,-.18,.045,.065,-.3,.3,A.ceramic),n(.18,.31,.045,.065,-.3,.3,A.ceramic);break}case"wc":{n(-.38,-.14,.34,.78,-.22,.22,A.ceramic);let l=new ee(new Xe(.025,.025,.02,10),A.chrome);l.position.set(-.26*t,.79,0),e.add(l);let d=new ee(new Xe(.14,.12,.34,16),A.ceramic);d.position.set(.08*t,.17,0),d.castShadow=!0,e.add(d);let f=new ee(new Xe(.2,.15,.16,18),A.ceramic);f.scale.set(1.25,1,.92),f.position.set(.12*t,.34,0),f.castShadow=!0,e.add(f);let c=new ee(new Xe(.19,.19,.025,18),A.ceramic);c.scale.set(1.22,1,.9),c.position.set(.12*t,.43,0),e.add(c);break}case"sink":{n(-.26,.28,.42,.76,-.32,.32,A.woodMed),n(-.28,.29,.76,.8,-.34,.34,A.ceramic);let l=new ee(new Xe(.19,.15,.11,18),A.ceramic);l.position.set(-.04*t,.85,0),l.castShadow=!0,e.add(l);let d=new ee(new Xe(.015,.015,.14,10),A.chrome);d.position.set(.18*t,.87,0),e.add(d),n(.25,.29,1.05,1.85,-.28,.28,A.mirror),n(-.28,-.26,.6,.62,.34,.56,A.chrome),n(-.3,-.24,.32,.62,.38,.52,A.pillowAccent);break}case"tap":{n(-.045,.045,.4,.48,-.035,.035,A.chrome);let l=new ee(new Xe(.018,.018,.16,10),A.chrome);l.position.set(0,.55,0),e.add(l),n(-.018,.018,.61,.64,-.015,.16,A.chrome),n(-.055,.055,.46,.49,-.035,.035,A.chrome);break}case"bunk_bed":{let l=i.colorKey==="kidsBlanket2"?A.kidsBlanket2:A.kidsBlanket1;[[-.46,-.95],[.46,-.95],[-.46,.95],[.46,.95]].forEach(([d,f])=>{let c=new ee(new Xe(.038,.038,1.84,10),A.woodMed);c.position.set(d*t,.92,f),c.castShadow=!0,e.add(c)}),n(-.46,.46,.22,.28,-.95,.95,A.woodDark),n(-.44,.44,.28,.43,-.93,.93,A.bedLinen),n(-.43,.43,.43,.47,-.44,.92,l),n(-.3,.3,.43,.53,-.88,-.58,A.bedLinen),n(-.46,.46,1.22,1.28,-.95,.95,A.woodDark),n(-.44,.44,1.28,1.43,-.93,.93,A.bedLinen),n(-.43,.43,1.43,1.47,-.44,.92,l),n(-.3,.3,1.43,1.53,-.88,-.58,A.bedLinen),n(-.47,-.43,1.56,1.61,-.95,.95,A.woodMed),n(.43,.47,1.56,1.61,-.95,.2,A.woodMed),n(.5,.54,0,1.48,.3,.34,A.woodDark),n(.5,.54,0,1.48,.68,.72,A.woodDark);for(let d=1;d<=4;d++)n(.5,.54,d*.3,d*.3+.03,.32,.7,A.woodDark);break}case"plant":{let l=new ee(new Xe(.19,.13,.36,16),A.pillowAccent);l.position.y=.18,l.castShadow=!0,e.add(l);let d=new ee(new Xe(.17,.17,.03,14),A.woodDark);d.position.y=.35,e.add(d);let f=new Ce({color:3897922,roughness:.8});for(let c=0;c<6;c++){let _=c*Math.PI*2/6,M=new ee(new Rn(.14,10,8),f);M.scale.set(.7,1.6,.45),M.position.set(Math.cos(_)*.12,.55+c%2*.1,Math.sin(_)*.12),M.rotation.z=-Math.cos(_)*.45,M.rotation.x=Math.sin(_)*.45,M.castShadow=!0,e.add(M)}break}}let o=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?On("commonBath"):{x:0,y:0},h=gt(i.hx+o.x,i.hy+o.y),u=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Be.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Be.plinthHeightM-.02:Be.plinthHeightM+.02;return e.position.set(h.x,u,h.z),e.rotation.y=nr.degToRad((se.mirrorX?1:-1)*(i.rotDeg||0)),e.userData.furnitureId=i.id,e.traverse(l=>{l.isMesh&&(l.userData.furnitureId=i.id,Yl.push(l))}),e}function cr(){if(zl.clear(),Yl.length=0,ya.clear(),qi.visible=!1,!!se.showFurniture&&(Qe.furniture.forEach(i=>{let e=av(i);zl.add(e),ya.set(i.id,e)}),se.editMode&&se.selectedFurnitureId)){let i=ya.get(se.selectedFurnitureId);i&&(qi.setFromObject(i),qi.visible=!0)}}function $h(){if(pa.innerHTML="",or.length=0,!se.showLabels||se.showStructure)return;let i=Nl(Fe);if(Fe==="plan3"&&se.buildingView==="upper"||i.roomStats.forEach(s=>{let r=s.id==="staircase"?On("stair"):{x:0,y:0},a=s.id==="common_bath"?On("commonBath"):{x:0,y:0},o=s.id==="staircase"?2.35+r.x:(s.x0+s.x1)/2+a.x,h=s.id==="staircase"?7.55+r.y:(s.y0+s.y1)/2+a.y,u=gt(o,h),l=document.createElement("div");l.className="label-pill room-label",l.innerHTML=`<strong>${s.shortName}</strong><span>${Zt(s.widthM)} \xD7 ${Zt(s.lengthM)}</span><span>${ai(s.areaSqM,s.areaSqFt)}</span>`,pa.appendChild(l);let d=s.id==="staircase"?2.45:s.id==="common_bath"?2.05:s.id==="bath_2"?2.25:1.55;or.push({el:l,pos:new U(u.x,Be.plinthHeightM+d,u.z)})}),Fe==="plan3"&&se.buildingView!=="ground"){let s=Be.plinthHeightM+Be.wallHeightM;ft.rooms.filter(r=>["upper_bed1","upper_bed2","upper_bed3","upper_bath1","upper_bath2","upper_bath3","upper_north_landing"].includes(r.id)).forEach(r=>{let a=gt((r.x0+r.x1)/2,(r.y0+r.y1)/2),o=document.createElement("div");o.className="label-pill room-label",o.innerHTML=`<strong>${r.name}</strong><span>${Zt(r.x1-r.x0)} \xD7 ${Zt(r.y1-r.y0)}</span><span>${ai(r.areaM2,r.areaM2*10.7639)}</span>`,pa.appendChild(o),or.push({el:o,pos:new U(a.x,s+1.55,a.z)})})}let e=gt((Mt.x0+Mt.x1)/2,(Mt.y0+Mt.y1)/2),t=document.createElement("div");t.className="label-pill room-label",t.innerHTML=`<strong>Sit-Out Porch</strong><span>${Zt(Be.porchWidthM)} \xD7 ${Zt(Be.porchDepthM)}</span><span>${ai(i.porchSqM,i.porchSqFt)}</span>`,pa.appendChild(t),or.push({el:t,pos:new U(e.x,Be.plinthHeightM+1.4,e.z)}),[{px:0,py:.35,y:.7,text:`FRONT (SOUTH) \u2022 ${Zt(Tt.frontSouthM)}`},{px:0,py:24.8,y:1.8,text:`BACK (NORTH) \u2022 ${Zt(Tt.backNorthM)}`},{px:-5.4,py:12.275,y:.9,text:`ROAD SIDE (WEST) \u2022 ${Zt(Tt.westRoadM)}`},{px:5.5,py:12.275,y:.9,text:`EAST \u2022 ${Zt(Tt.eastM)}`}].forEach(s=>{let r=Si(s.px,s.py),a=document.createElement("div");a.className="label-pill plot-label",a.textContent=s.text,pa.appendChild(a),or.push({el:a,pos:new U(r.x,s.y,r.z)})})}function ov(){if(!se.showLabels)return;let i=Zn.clientWidth,e=Zn.clientHeight,t=new U,n=document.querySelector(".hud-controls"),s=n&&!n.classList.contains("collapsed")?266:16,r=!Yn.classList.contains("hidden"),a=[];or.forEach(({el:o,pos:h})=>{if(t.copy(h).project(yn),t.z>1||t.z<-1){o.style.opacity="0";return}let u=Math.max(76,Math.min(i-76,(t.x*.5+.5)*i)),l=Math.max(78,Math.min(e-48,(-t.y*.5+.5)*e));if(u<s&&l<e-110&&l>78){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}if(r&&u>i-300&&l>e-180){o.style.opacity="0.15",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`;return}let d=o.offsetWidth||110,f=o.offsetHeight||32;for(let c=0;c<4;c++){let _=a.find(M=>Math.abs(M.x-u)<(M.w+d)*.46&&Math.abs(M.y-l)<(M.h+f)*.52);if(!_)break;l=_.y-(_.h+f)*.54}a.push({x:u,y:l,w:d,h:f}),o.style.opacity="1",o.style.transform=`translate(-50%, -50%) translate(${u.toFixed(1)}px, ${l.toFixed(1)}px)`})}function $n(){en.visible=se.showYard&&!se.showStructure,sv(),rv(),Gf(),iv(),cr(),$h();let i=Fe==="plan3",e=!i||se.buildingView!=="upper",t=i&&se.buildingView!=="ground";De.visible=e&&!se.showStructure,Ut.visible=t&&!se.showStructure,Qt.visible=!se.showStructure&&!(i&&se.buildingView==="upper"),bi.visible=se.showStructure,zl.visible=e&&!se.showStructure&&se.showFurniture,_a.forEach(n=>{let s=gt(n.userData.hx,n.userData.hy);n.position.x=s.x,n.position.z=s.z})}function Vf(i){se.lighting=i,i==="day"?(xn.background.set(14412020),xn.fog.color.set(14412020),Bt.color.set(16774885),Bt.intensity=1.45,Bt.position.set(16,26,14),Bl.intensity=.78,_a.forEach(e=>e.intensity=e.userData.baseIntensity)):i==="sunset"?(xn.background.set(15780264),xn.fog.color.set(15780264),Bt.color.set(16755302),Bt.intensity=1.3,Bt.position.set(-22,9,10),Bl.intensity=.55,_a.forEach(e=>e.intensity=e.userData.baseIntensity*1.8)):(xn.background.set(1252393),xn.fog.color.set(1252393),Bt.color.set(7047349),Bt.intensity=.35,Bt.position.set(12,20,-14),Bl.intensity=.25,_a.forEach(e=>e.intensity=e.userData.baseIntensity*3.8))}function lv(i){if(i==="overview")yn.position.set(17.5,16.5,22.5),Ot.target.set(-2.2,1,-.5);else if(i==="top")yn.position.set(-2.2,28,.01),Ot.target.set(-2.2,.5,-.8);else if(i==="front")yn.position.set(-2,7.2,22),Ot.target.set(-2,1.5,1.5);else if(i==="road")yn.position.set(-22,9,4.5),Ot.target.set(0,1.5,-1.5);else if(i==="interior"){let e=gt(1.25,.65),t=gt(2.05,4.1);yn.position.set(e.x,Be.plinthHeightM+1.85,e.z),Ot.target.set(t.x,Be.plinthHeightM+.95,t.z)}Ot.update()}var Fn=new Jr,va=new re,kl=new fn(new U(0,1,0),-(Be.plinthHeightM+.02)),Nn=new U,qh={x:0,y:0},Ei=null,ri=null,_s=null,Gl=0,Vl=0,Wf=0,Xf=0,xs=!1,Of=document.getElementById("item-inspector"),cv=document.getElementById("ii-title"),hv=document.getElementById("ii-coords"),Wl=document.getElementById("ii-flip"),dv=document.getElementById("edit-panel"),Yh=document.getElementById("btn-edit-mode"),Zh=document.getElementById("hud-hint");function Fl(i){return se.snapGrid?Math.round(i*10)/10:+i.toFixed(2)}function vs(){return Qe.furniture.find(i=>i.id===se.selectedFurnitureId)||null}function Yi(){let i=vs();if(!se.editMode||!i){Of.classList.add("hidden"),qi.visible=!1;return}Yn.classList.add("hidden"),cv.textContent=i.name,hv.textContent=`X: ${Vh(i.hx)}, Y: ${Vh(i.hy)} \u2022 Rot: ${i.rotDeg||0}\xB0${i.flipX?" \u2022 Flipped":""}`,Wl&&Wl.classList.toggle("active",!!i.flipX),Of.classList.remove("hidden");let e=ya.get(i.id);e&&(qi.setFromObject(e),qi.visible=!0)}function ys(i){se.selectedFurnitureId=i,Yi()}function Zl(i){let e=ya.get(i.id);if(e){let t=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?On("commonBath"):{x:0,y:0},n=gt(i.hx+t.x,i.hy+t.y),s=i.id==="f_cbath_wc"||i.id==="f_cbath_tap"?Be.plinthHeightM-.3:i.type==="lounge_chair"&&i.hy<0?Be.plinthHeightM-.02:Be.plinthHeightM+.02;e.position.set(n.x,s,n.z),e.rotation.y=nr.degToRad((se.mirrorX?1:-1)*(i.rotDeg||0))}Yi()}function Jh(i){let e=kt.domElement.getBoundingClientRect();va.x=(i.clientX-e.left)/e.width*2-1,va.y=-((i.clientY-e.top)/e.height)*2+1}kt.domElement.addEventListener("pointerdown",i=>{if(qh={x:i.clientX,y:i.clientY},xs=!1,!se.editMode||i.button!==0)return;Jh(i),Fn.setFromCamera(va,yn);let e=Fn.intersectObjects(Xh,!1);if(e.length>0){let n=e[0].object.userData.openingId,s=[...Pt.doors,...Pt.windows].find(r=>r.id===n);if(s&&Fn.ray.intersectPlane(kl,Nn)){let r=Ol(Nn.x,Nn.z);Kn(),_s=n,Xf=Qe.openings?.[n]?.offsetM||0,Wf=s.orientation==="H"?r.hx:r.hy,Ot.enabled=!1,kt.domElement.style.cursor="grabbing"}return}let t=Fn.intersectObjects(Yl,!1);if(t.length>0){let n=t[0].object.userData.furnitureId,s=Qe.furniture.find(r=>r.id===n);if(s&&(Kn(),ys(n),Ei=s,Ot.enabled=!1,kt.domElement.style.cursor="grabbing",Fn.ray.intersectPlane(kl,Nn))){let r=Ol(Nn.x,Nn.z);Gl=s.hx-r.hx,Vl=s.hy-r.hy}}else{let n=Fn.intersectObjects(Wh,!1);if(n.length>0){let s=n[0].object.userData.architectureId,r=Qe.architecture?.[s];if(r&&(Kn(),ri=s,se.selectedFurnitureId=null,Ot.enabled=!1,kt.domElement.style.cursor="grabbing",Fn.ray.intersectPlane(kl,Nn))){let a=Ol(Nn.x,Nn.z);Gl=r.hx-a.hx,Vl=r.hy-a.hy}}}});kt.domElement.addEventListener("pointermove",i=>{if(!(!se.editMode||!Ei&&!ri&&!_s)&&(Jh(i),Fn.setFromCamera(va,yn),Fn.ray.intersectPlane(kl,Nn))){let e=Ol(Nn.x,Nn.z);if(_s){let r=[...Pt.doors,...Pt.windows].find(a=>a.id===_s)?.orientation==="H"?e.hx:e.hy;ev(_s,Xf+r-Wf),xs=!0,$n();return}if(ri){let s=Qe.architecture[ri],r=ri==="stair"?2.35:2.9,a=ri==="stair"?2.35:2.9,o=ri==="stair"?Fe==="plan1"||Fe==="plan2"?6.35:6.45:5.425,h=ri==="stair"?Fe==="plan1"||Fe==="plan2"?6.5:6.65:5.6;s.hx=Fl(Math.max(r,Math.min(a,e.hx+Gl))),s.hy=Fl(Math.max(o,Math.min(h,e.hy+Vl))),xs=!0,$n();return}let t=Fl(Math.max(-4.2,Math.min(4.2,e.hx+Gl))),n=Fl(Math.max(-2.2,Math.min(15.2,e.hy+Vl)));(t!==Ei.hx||n!==Ei.hy)&&(xs=!0),Ei.hx=t,Ei.hy=n,Zl(Ei)}});kt.domElement.addEventListener("pointerup",i=>{if(_s){!xs&&Un.length>0?Un.pop():Sn(Qe,Fe),_s=null,Ot.enabled=!0,kt.domElement.style.cursor=se.editMode?"crosshair":"grab";return}if(ri){!xs&&Un.length>0?Un.pop():Sn(Qe,Fe),ri=null,Ot.enabled=!0,kt.domElement.style.cursor=se.editMode?"crosshair":"grab";return}if(Ei){!xs&&Un.length>0?Un.pop():Sn(Qe,Fe),Ei=null,Ot.enabled=!0,kt.domElement.style.cursor=se.editMode?"crosshair":"grab";return}if(Math.hypot(i.clientX-qh.x,i.clientY-qh.y)>6)return;if(Jh(i),Fn.setFromCamera(va,yn),se.editMode){let t=Fn.intersectObjects(Yl,!1);t.length>0?ys(t[0].object.userData.furnitureId):ys(null);return}let e=Fn.intersectObjects(xa,!1);if(xa.forEach(t=>{t.material&&t.userData.baseColor!==void 0&&(t.material.color.setHex(t.userData.baseColor),t.material.emissive?.setHex(0))}),e.length>0){let t=e[0].object,n=t.userData.roomId;t.material&&t.material.emissive&&t.material.emissive.setHex(2637650),qf(n)}else se.selectedRoomId=null,Yn.classList.add("hidden")});function qf(i){se.selectedRoomId=i;let e=Nl(Fe);if(i==="porch"){Yn.innerHTML=`
      <div class="rc-title">${Mt.name}</div>
      <div class="rc-dim">${Zt(Be.porchWidthM)} \xD7 ${Zt(Be.porchDepthM)}</div>
      <div class="rc-area">${ai(e.porchSqM,e.porchSqFt)}</div>
      <p class="rc-note">Raised entry sit-out with 2 lounge chairs, dual columns, and front steps to driveway.</p>
    `,Yn.classList.remove("hidden");return}let t=e.roomStats.find(n=>n.id===i);if(!t){se.selectedRoomId=null,Yn.classList.add("hidden");return}Yn.innerHTML=`
    <div class="rc-title">${t.name}</div>
    <div class="rc-dim">${Zt(t.widthM)} \xD7 ${Zt(t.lengthM)}</div>
    <div class="rc-area">${ai(t.areaSqM,t.areaSqFt)}</div>
    <p class="rc-note">${t.notes}</p>
  `,Yn.classList.remove("hidden")}var Yf=document.getElementById("slider-house-y"),Hl=document.getElementById("slider-house-x"),uv=document.getElementById("lbl-front-setback"),fv=document.getElementById("lbl-side-shift");function Zi(){let i=Pt.houseLengthM||Be.lengthM,e=Qe.housePlacement.yOffsetM,t=Qe.housePlacement.xOffsetM,n=Math.max(0,e-Be.porchDepthM),s=Math.max(0,Tt.depthM-(e+i)),r=Fh(e),a=Math.max(.1,+(r-Be.widthM/2-.25).toFixed(2));Hl.min=-a,Hl.max=a,Yf.value=e.toFixed(1),Hl.value=Math.max(-a,Math.min(a,t)).toFixed(2),uv.textContent=`${Zt(n)} front / ${Zt(s)} rear`,fv.textContent=Vh(t)}Yf.addEventListener("input",i=>{Qe.housePlacement.yOffsetM=parseFloat(i.target.value);let e=Fh(Qe.housePlacement.yOffsetM),t=Math.max(.1,e-Be.widthM/2-.25);Qe.housePlacement.xOffsetM=Math.max(-t,Math.min(t,Qe.housePlacement.xOffsetM)),Zi(),$n(),Sn(Qe,Fe)});Hl.addEventListener("input",i=>{Qe.housePlacement.xOffsetM=parseFloat(i.target.value),Zi(),$n(),Sn(Qe,Fe)});var Zf=document.getElementById("add-furniture-select");Oh.forEach(i=>{let e=document.createElement("option");e.value=i.type,e.textContent=i.name,Zf.appendChild(e)});document.getElementById("btn-add-furniture").addEventListener("click",()=>{let i=Oh.find(t=>t.type===Zf.value);if(!i)return;Kn();let e={...i,id:`f_custom_${Date.now()}`,hx:1.85,hy:3,rotDeg:0};Qe.furniture.push(e),Sn(Qe,Fe),cr(),ys(e.id)});document.getElementById("toggle-snap").addEventListener("change",i=>{se.snapGrid=i.target.checked});document.getElementById("btn-undo").addEventListener("click",()=>{Un.length!==0&&(Qe=JSON.parse(Un.pop()),Sn(Qe,Fe),Zi(),$n(),Yi())});document.getElementById("btn-reset").addEventListener("click",()=>{Kn(),Qe=Rf(Fe),se.selectedFurnitureId=null,Zi(),$n(),Yi()});function pv(i){se.editMode=i,Yh.classList.toggle("edit-on",i),Yh.textContent=i?"\u2713 Editing ON (Drag Layout & Openings)":"Edit & Move Items",dv.classList.toggle("hidden",!i),kt.domElement.style.cursor=i?"crosshair":"grab",i?(Yn.classList.add("hidden"),Zh.textContent="Edit Mode: Drag furniture, staircase, common bathroom, doors or windows \u2022 R rotates \u2022 F flips",Zi()):(se.selectedFurnitureId=null,Yi(),Zh.textContent="Drag to orbit \u2022 Right-drag to pan \u2022 Scroll to zoom \u2022 Click any room floor for exact dimensions")}Yh.addEventListener("click",()=>pv(!se.editMode));document.getElementById("ii-close").addEventListener("click",()=>ys(null));function Kl(i){let e=vs();e&&(Kn(),e.rotDeg=(((e.rotDeg||0)+i)%360+360)%360,Zl(e),Sn(Qe,Fe))}function Kf(){let i=vs();i&&(Kn(),i.flipX=!i.flipX,Sn(Qe,Fe),cr(),ys(i.id))}document.getElementById("ii-rot-l").addEventListener("click",()=>Kl(-45));document.getElementById("ii-rot-r").addEventListener("click",()=>Kl(45));document.getElementById("ii-rot-90").addEventListener("click",()=>Kl(90));Wl&&Wl.addEventListener("click",Kf);document.querySelectorAll("[data-nudge]").forEach(i=>{i.addEventListener("click",()=>{let e=vs();if(!e)return;Kn();let[t,n]=i.dataset.nudge.split(",").map(Number);e.hx=+(e.hx+(se.mirrorX?-t:t)).toFixed(2),e.hy=+(e.hy+n).toFixed(2),Zl(e),Sn(Qe,Fe)})});document.getElementById("ii-dup").addEventListener("click",()=>{let i=vs();if(!i)return;Kn();let e={...i,id:`f_copy_${Date.now()}`,hx:+(i.hx+.4).toFixed(2),hy:+(i.hy-.4).toFixed(2)};Qe.furniture.push(e),Sn(Qe,Fe),cr(),ys(e.id)});document.getElementById("ii-del").addEventListener("click",()=>{let i=vs();i&&(Kn(),Qe.furniture=Qe.furniture.filter(e=>e.id!==i.id),se.selectedFurnitureId=null,Sn(Qe,Fe),cr(),Yi())});window.addEventListener("keydown",i=>{if(!(!se.editMode||!se.selectedFurnitureId)&&!["INPUT","SELECT","TEXTAREA"].includes(document.activeElement?.tagName)){if(i.key==="r"||i.key==="R")i.preventDefault(),Kl(90);else if(i.key==="f"||i.key==="F")i.preventDefault(),Kf();else if(i.key==="Delete"||i.key==="Backspace")i.preventDefault(),document.getElementById("ii-del").click();else if(i.key.startsWith("Arrow")){i.preventDefault();let e=vs();if(!e)return;Kn();let t=i.shiftKey?.25:.1,n=se.mirrorX?-1:1;i.key==="ArrowLeft"&&(e.hx=+(e.hx-t*n).toFixed(2)),i.key==="ArrowRight"&&(e.hx=+(e.hx+t*n).toFixed(2)),i.key==="ArrowUp"&&(e.hy=+(e.hy+t).toFixed(2)),i.key==="ArrowDown"&&(e.hy=+(e.hy-t).toFixed(2)),Zl(e),Sn(Qe,Fe)}}});var Gh=document.querySelector(".hud-controls"),Ul=document.getElementById("btn-toggle-hud");Ul&&Gh&&(window.innerWidth<=768&&(Gh.classList.add("collapsed"),Ul.textContent="Controls",Ot.target.set(0,1,-.5),yn.position.set(18,16,22),Ot.update(),Zh.textContent="Drag to orbit \u2022 Pinch to zoom \u2022 Tap room for size"),Ul.addEventListener("click",()=>{let i=Gh.classList.toggle("collapsed");Ul.textContent=i?window.innerWidth<=768?"Controls":"Show Controls":"Hide Controls"}));var ma=document.getElementById("btn-share");ma&&ma.addEventListener("click",async()=>{let i=window.location.href;if(navigator.share)try{await navigator.share({title:"Our Dream Home 3D Plan (5.735 Cents)",url:i});return}catch{}try{await navigator.clipboard.writeText(i);let e=ma.textContent;ma.textContent="\u2713 Link Copied",setTimeout(()=>ma.textContent=e,1800)}catch{window.prompt("Copy this link to share:",i)}});document.querySelectorAll("[data-cam]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-cam]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),lv(i.dataset.cam)})});document.querySelectorAll("[data-roof]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-roof]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),se.roofMode=i.dataset.roof,Gf()})});document.querySelectorAll("[data-building-view]").forEach(i=>{i.addEventListener("click",()=>{Fe==="plan3"&&(se.buildingView=i.dataset.buildingView,document.querySelectorAll("[data-building-view]").forEach(e=>e.classList.toggle("active",e===i)),$n())})});var wi=document.getElementById("toggle-structure-view");wi&&wi.addEventListener("click",()=>{se.showStructure=!se.showStructure,wi.classList.toggle("active",se.showStructure),wi.setAttribute("aria-pressed",String(se.showStructure)),wi.textContent=se.showStructure?"\u2713 Structure only shown":"Show structure only",$n()});document.querySelectorAll("[data-light]").forEach(i=>{i.addEventListener("click",()=>{document.querySelectorAll("[data-light]").forEach(e=>e.classList.remove("active")),i.classList.add("active"),Vf(i.dataset.light)})});document.getElementById("toggle-yard").addEventListener("change",i=>{se.showYard=i.target.checked,en.visible=se.showYard&&!se.showStructure});document.getElementById("toggle-furniture").addEventListener("change",i=>{se.showFurniture=i.target.checked,cr()});document.getElementById("toggle-labels").addEventListener("change",i=>{se.showLabels=i.target.checked,$h()});var $f=document.getElementById("unit-select-3d");$f.value=se.unitMode;$f.addEventListener("change",i=>{se.unitMode=i.target.value,localStorage.setItem(Bf,se.unitMode),$h(),jh(),Zi(),se.selectedRoomId&&!Yn.classList.contains("hidden")&&qf(se.selectedRoomId),se.selectedFurnitureId&&Yi()});document.getElementById("toggle-mirror").addEventListener("change",i=>{se.mirrorX=i.target.checked,localStorage.setItem("homeplan_mirrorX",se.mirrorX?"1":"0"),$n()});function Jf(){document.querySelectorAll(".plan-pill[data-plan]").forEach(t=>{t.classList.toggle("active",t.dataset.plan===Fe)});let i=document.getElementById("plan-badge-3d");i&&(i.textContent=Pt.title);let e=document.getElementById("building-floor-controls");e&&e.classList.toggle("hidden",Fe!=="plan3"),document.querySelectorAll("[data-building-view]").forEach(t=>t.classList.toggle("active",t.dataset.buildingView===se.buildingView)),wi&&(wi.classList.toggle("active",se.showStructure),wi.setAttribute("aria-pressed",String(se.showStructure)),wi.textContent=se.showStructure?"\u2713 Structure only shown":"Show structure only"),document.querySelectorAll('a[href^="2d-plan.html"]').forEach(t=>{t.setAttribute("href",`2d-plan.html?plan=${Fe}`)})}function mv(i){!i||i===Fe||(Fe=Bh(i),Pt=gs(Fe),Qe=kh(Fe),se.buildingView=Fe==="plan3"?"all":"ground",Un.length=0,se.selectedRoomId=null,se.selectedFurnitureId=null,Yn.classList.add("hidden"),Jf(),Zi(),$n(),jh(),Yi())}document.querySelectorAll(".plan-pill[data-plan]").forEach(i=>{i.addEventListener("click",()=>mv(i.dataset.plan))});function jh(){let i=Nl(Fe),e=Fe==="plan3"?Be.widthM*ft.lengthM-(ft.stairOpening.x1-ft.stairOpening.x0)*(ft.stairOpening.y1-ft.stairOpening.y0):0,t=i.totalBuiltSqM+e,n=+(t*10.76391).toFixed(1),s=Fe==="plan3"?ft.wallAreaSqM:0,r=i.wallSqM+s,a=+(r*10.76391).toFixed(1),o=i.netIndoorSqM+Math.max(0,e-s),h=+(o*10.76391).toFixed(1);document.getElementById("plot-dimensions").textContent=`${Pt.badge} \xB7 Front ${Zt(Tt.frontSouthM)} \xB7 Road ${Zt(Tt.westRoadM)}`,document.getElementById("stat-plot").textContent=`${Tt.areaCents} Cents (${ai(Tt.areaSqM,Tt.areaSqFt)})`,document.getElementById("stat-built").textContent=`${ai(t,n)}${Fe==="plan3"?"":` (${i.usedPct}%)`}`,document.getElementById("stat-wall").textContent=ai(r,a),document.getElementById("stat-usable").textContent=ai(o,h),document.getElementById("stat-open").textContent=`${ai(i.openSqM,i.openSqFt)} (${i.openPct}%)`}Jf();jh();localStorage.getItem("homeplan_mirrorX")==="1"&&(se.mirrorX=!0,document.getElementById("toggle-mirror").checked=!0);Zi();$n();Vf("day");window.addEventListener("resize",()=>{yn.aspect=Zn.clientWidth/Zn.clientHeight,yn.updateProjectionMatrix(),kt.setSize(Zn.clientWidth,Zn.clientHeight)});function jf(){if(requestAnimationFrame(jf),Ot.update(),ov(),Ff){let i=Ot.getAzimuthalAngle();Ff.style.transform=`rotate(${-i*180/Math.PI}deg)`}kt.render(xn,yn)}jf()});gv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
