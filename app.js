(()=>{var ay=Object.create;var lm=Object.defineProperty;var ly=Object.getOwnPropertyDescriptor;var cy=Object.getOwnPropertyNames;var hy=Object.getPrototypeOf,uy=Object.prototype.hasOwnProperty;var fy=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var dy=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of cy(e))!uy.call(n,s)&&s!==t&&lm(n,s,{get:()=>e[s],enumerable:!(i=ly(e,s))||i.enumerable});return n};var py=(n,e,t)=>(t=n!=null?ay(hy(n)):{},dy(e||!n||!n.__esModule?lm(t,"default",{value:n,enumerable:!0}):t,n));var w0=fy(bd=>{var m0=Object.defineProperty,gT=n=>m0(n,"__esModule",{value:!0}),_T=(n,e)=>{for(var t in e)m0(n,t,{get:e[t],enumerable:!0})};gT(bd);_T(bd,{GIFEncoder:()=>b0,applyPalette:()=>ET,default:()=>FT,nearestColor:()=>IT,nearestColorIndex:()=>v0,nearestColorIndexWithDistance:()=>S0,prequantize:()=>TT,quantize:()=>MT,snapColorsToPalette:()=>RT});var xT={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function g0(n=256){let e=0,t=new Uint8Array(n);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(s){i(e+1),t[e]=s,e++},writeBytes(s,r=0,o=s.length){i(e+o);for(let a=0;a<o;a++)t[e++]=s[a+r]},writeBytesView(s,r=0,o=s.byteLength){i(e+o),t.set(s.subarray(r,r+o),e),e+=o}};function i(s){var r=t.length;if(r>=s)return;var o=1024*1024;s=Math.max(s,r*(r<o?2:1.125)>>>0),r!=0&&(s=Math.max(s,256));let a=t;t=new Uint8Array(s),e>0&&t.set(a.subarray(0,e),0)}}var yd=12,f0=5003,yT=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function vT(n,e,t,i,s=g0(512),r=new Uint8Array(256),o=new Int32Array(f0),a=new Int32Array(f0)){let l=o.length,c=Math.max(2,i);r.fill(0),a.fill(0),o.fill(-1);let h=0,u=0,f=c+1,d=f,p=!1,x=d,g=(1<<x)-1,m=1<<f-1,_=m+1,b=m+2,S=0,M=t[0],E=0;for(let T=l;T<65536;T*=2)++E;E=8-E,s.writeByte(c),y(m);let v=t.length;for(let T=1;T<v;T++)e:{let w=t[T],A=(w<<yd)+M,R=w<<E^M;if(o[R]===A){M=a[R];break e}let N=R===0?1:l-R;for(;o[R]>=0;)if(R-=N,R<0&&(R+=l),o[R]===A){M=a[R];break e}y(M),M=w,b<1<<yd?(a[R]=b++,o[R]=A):(o.fill(-1),b=m+2,p=!0,y(m))}return y(M),y(_),s.writeByte(0),s.bytesView();function y(T){for(h&=yT[u],u>0?h|=T<<u:h=T,u+=x;u>=8;)r[S++]=h&255,S>=254&&(s.writeByte(S),s.writeBytesView(r,0,S),S=0),h>>=8,u-=8;if((b>g||p)&&(p?(x=d,g=(1<<x)-1,p=!1):(++x,g=x===yd?1<<x:(1<<x)-1)),T==_){for(;u>0;)r[S++]=h&255,S>=254&&(s.writeByte(S),s.writeBytesView(r,0,S),S=0),h>>=8,u-=8;S>0&&(s.writeByte(S),s.writeBytesView(r,0,S),S=0)}}}var ST=vT;function _0(n,e,t){return n<<8&63488|e<<2&992|t>>3}function x0(n,e,t,i){return n>>4|e&240|(t&240)<<4|(i&240)<<8}function y0(n,e,t){return n>>4<<8|e&240|t>>4}function Rh(n,e,t){return n<e?e:n>t?t:n}function Ba(n){return n*n}function d0(n,e,t){var i=0,s=1e100;let r=n[e],o=r.cnt,a=r.ac,l=r.rc,c=r.gc,h=r.bc;for(var u=r.fw;u!=0;u=n[u].fw){let d=n[u],p=d.cnt,x=o*p/(o+p);if(!(x>=s)){var f=0;t&&(f+=x*Ba(d.ac-a),f>=s)||(f+=x*Ba(d.rc-l),!(f>=s)&&(f+=x*Ba(d.gc-c),!(f>=s)&&(f+=x*Ba(d.bc-h),!(f>=s)&&(s=f,i=u))))}}r.err=s,r.nn=i}function vd(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function bT(n,e){let t=e==="rgb444"?4096:65536,i=new Array(t),s=n.length;if(e==="rgba4444")for(let r=0;r<s;++r){let o=n[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255,u=x0(h,c,l,a),f=u in i?i[u]:i[u]=vd();f.rc+=h,f.gc+=c,f.bc+=l,f.ac+=a,f.cnt++}else if(e==="rgb444")for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=y0(c,l,a),u=h in i?i[h]:i[h]=vd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}else for(let r=0;r<s;++r){let o=n[r],a=o>>16&255,l=o>>8&255,c=o&255,h=_0(c,l,a),u=h in i?i[h]:i[h]=vd();u.rc+=c,u.gc+=l,u.bc+=a,u.cnt++}return i}function MT(n,e,t={}){let{format:i="rgb565",clearAlpha:s=!0,clearAlphaColor:r=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=t;if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(n.buffer),c=t.useSqrt!==!1,h=i==="rgba4444",u=bT(l,i),f=u.length,d=f-1,p=new Uint32Array(f+1);for(var x=0,m=0;m<f;++m){let F=u[m];if(F!=null){var g=1/F.cnt;h&&(F.ac*=g),F.rc*=g,F.gc*=g,F.bc*=g,u[x++]=F}}Ba(e)/x<.022&&(c=!1);for(var m=0;m<x-1;++m)u[m].fw=m+1,u[m+1].bk=m,c&&(u[m].cnt=Math.sqrt(u[m].cnt));c&&(u[m].cnt=Math.sqrt(u[m].cnt));var _,b,S;for(m=0;m<x;++m){d0(u,m,!1);var M=u[m].err;for(b=++p[0];b>1&&(S=b>>1,!(u[_=p[S]].err<=M));b=S)p[b]=_;p[b]=m}var E=x-e;for(m=0;m<E;){for(var v;;){var y=p[1];if(v=u[y],v.tm>=v.mtm&&u[v.nn].mtm<=v.tm)break;v.mtm==d?y=p[1]=p[p[0]--]:(d0(u,y,!1),v.tm=m);var M=u[y].err;for(b=1;(S=b+b)<=p[0]&&(S<p[0]&&u[p[S]].err>u[p[S+1]].err&&S++,!(M<=u[_=p[S]].err));b=S)p[b]=_;p[b]=y}var T=u[v.nn],w=v.cnt,A=T.cnt,g=1/(w+A);h&&(v.ac=g*(w*v.ac+A*T.ac)),v.rc=g*(w*v.rc+A*T.rc),v.gc=g*(w*v.gc+A*T.gc),v.bc=g*(w*v.bc+A*T.bc),v.cnt+=T.cnt,v.mtm=++m,u[T.bk].fw=T.fw,u[T.fw].bk=T.bk,T.mtm=d}let R=[];var N=0;for(m=0;;++N){let P=Rh(Math.round(u[m].rc),0,255),F=Rh(Math.round(u[m].gc),0,255),B=Rh(Math.round(u[m].bc),0,255),z=255;h&&(z=Rh(Math.round(u[m].ac),0,255),a&&(z=z<=(typeof a=="number"?a:127)?0:255),s&&z<=o&&(P=F=B=r,z=0));let J=h?[P,F,B,z]:[P,F,B];if(wT(R,J)||R.push(J),(m=u[m].fw)==0)break}return R}function wT(n,e){for(let t=0;t<n.length;t++){let i=n[t],s=i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2],r=i.length>=4&&e.length>=4?i[3]===e[3]:!0;if(s&&r)return!0}return!1}function Ph(n,e){var t=0,i;for(i=0;i<n.length;i++){let s=n[i]-e[i];t+=s*s}return t}function Ih(n,e){return e>1?Math.round(n/e)*e:n}function TT(n,{roundRGB:e=5,roundAlpha:t=10,oneBitAlpha:i=null}={}){let s=new Uint32Array(n.buffer);for(let r=0;r<s.length;r++){let o=s[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,h=o&255;a=Ih(a,t),i&&(a=a<=(typeof i=="number"?i:127)?0:255),h=Ih(h,e),c=Ih(c,e),l=Ih(l,e),s[r]=a<<24|l<<16|c<<8|h<<0}}function ET(n,e,t="rgb565"){if(!n||!n.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(n instanceof Uint8Array)&&!(n instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let i=new Uint32Array(n.buffer),s=i.length,r=t==="rgb444"?4096:65536,o=new Uint8Array(s),a=new Array(r),l=t==="rgba4444";if(t==="rgba4444")for(let c=0;c<s;c++){let h=i[c],u=h>>24&255,f=h>>16&255,d=h>>8&255,p=h&255,x=x0(p,d,f,u),g=x in a?a[x]:a[x]=AT(p,d,f,u,e);o[c]=g}else{let c=t==="rgb444"?y0:_0;for(let h=0;h<s;h++){let u=i[h],f=u>>16&255,d=u>>8&255,p=u&255,x=c(p,d,f),g=x in a?a[x]:a[x]=CT(p,d,f,e);o[h]=g}}return o}function AT(n,e,t,i,s){let r=0,o=1e100;for(let a=0;a<s.length;a++){let l=s[a],c=l[3],h=ur(c-i);if(h>o)continue;let u=l[0];if(h+=ur(u-n),h>o)continue;let f=l[1];if(h+=ur(f-e),h>o)continue;let d=l[2];h+=ur(d-t),!(h>o)&&(o=h,r=a)}return r}function CT(n,e,t,i){let s=0,r=1e100;for(let o=0;o<i.length;o++){let a=i[o],l=a[0],c=ur(l-n);if(c>r)continue;let h=a[1];if(c+=ur(h-e),c>r)continue;let u=a[2];c+=ur(u-t),!(c>r)&&(r=c,s=o)}return s}function RT(n,e,t=5){if(!n.length||!e.length)return;let i=n.map(o=>o.slice(0,3)),s=t*t,r=n[0].length;for(let o=0;o<e.length;o++){let a=e[o];a.length<r?a=[a[0],a[1],a[2],255]:a.length>r?a=a.slice(0,3):a=a.slice();let l=S0(i,a.slice(0,3),Ph),c=l[0],h=l[1];h>0&&h<=s&&(n[c]=a)}}function ur(n){return n*n}function v0(n,e,t=Ph){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return s}function S0(n,e,t=Ph){let i=1/0,s=-1;for(let r=0;r<n.length;r++){let o=n[r],a=t(e,o);a<i&&(i=a,s=r)}return[s,i]}function IT(n,e,t=Ph){return n[v0(n,e,t)]}function b0(n={}){let{initialCapacity:e=4096,auto:t=!0}=n,i=g0(e),s=5003,r=new Uint8Array(256),o=new Int32Array(s),a=new Int32Array(s),l=!1;return{reset(){i.reset(),l=!1},finish(){i.writeByte(xT.trailer)},bytes(){return i.bytes()},bytesView(){return i.bytesView()},get buffer(){return i.buffer},get stream(){return i},writeHeader:c,writeFrame(h,u,f,d={}){let{transparent:p=!1,transparentIndex:x=0,delay:g=0,palette:m=null,repeat:_=0,colorDepth:b=8,dispose:S=-1}=d,M=!1;if(t?l||(M=!0,c(),l=!0):M=!!d.first,u=Math.max(0,Math.floor(u)),f=Math.max(0,Math.floor(f)),M){if(!m)throw new Error("First frame must include a { palette } option");LT(i,u,f,m,b),p0(i,m),_>=0&&DT(i,_)}let E=Math.round(g/10);PT(i,S,E,p,x);let v=!!m&&!M;NT(i,u,f,v?m:null),v&&p0(i,m),UT(i,h,u,f,b,r,o,a)}};function c(){M0(i,"GIF89a")}}function PT(n,e,t,i,s){n.writeByte(33),n.writeByte(249),n.writeByte(4),s<0&&(s=0,i=!1);var r,o;i?(r=1,o=2):(r=0,o=0),e>=0&&(o=e&7),o<<=2,n.writeByte(0|o|0|r),Ls(n,t),n.writeByte(s||0),n.writeByte(0)}function LT(n,e,t,i,s=8){let a=Sd(i.length)-1,l=128|s-1<<4|0|a,c=0,h=0;Ls(n,e),Ls(n,t),n.writeBytes([l,c,h])}function DT(n,e){n.writeByte(33),n.writeByte(255),n.writeByte(11),M0(n,"NETSCAPE2.0"),n.writeByte(3),n.writeByte(1),Ls(n,e),n.writeByte(0)}function p0(n,e){let t=1<<Sd(e.length);for(let i=0;i<t;i++){let s=[0,0,0];i<e.length&&(s=e[i]),n.writeByte(s[0]),n.writeByte(s[1]),n.writeByte(s[2])}}function NT(n,e,t,i){if(n.writeByte(44),Ls(n,0),Ls(n,0),Ls(n,e),Ls(n,t),i){let o=Sd(i.length)-1;n.writeByte(128|o)}else n.writeByte(0)}function UT(n,e,t,i,s=8,r,o,a){ST(t,i,e,s,n,r,o,a)}function Ls(n,e){n.writeByte(e&255),n.writeByte(e>>8&255)}function M0(n,e){for(var t=0;t<e.length;t++)n.writeByte(e.charCodeAt(t))}function Sd(n){return Math.max(Math.ceil(Math.log2(n)),1)}var FT=b0});var Is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hm=0,Sf=1,Vm=2;var Ea=1,Gm=2,co=3,xi=0,_n=1,cn=2,or=0,ho=1,bf=2,Mf=3,wf=4,Wm=5;var ar=100,Xm=101,$m=102,qm=103,Ym=104,Zm=200,Km=201,Jm=202,jm=203,Tf=204,Ef=205,Qm=206,eg=207,tg=208,ng=209,ig=210,sg=211,rg=212,og=213,ag=214,ec=0,tc=1,nc=2,jr=3,ic=4,sc=5,rc=6,oc=7,Af=0,lg=1,cg=2,Ui=0,Cf=1,Rf=2,If=3,Pf=4,Lf=5,Df=6,Nf=7;var Uf=300,lr=301,uo=302,Lc=303,Dc=304,ac=1e3,Li=1001,lc=1002,ln=1003,hg=1004;var Aa=1005;var Nn=1006,Nc=1007;var rs=1008;var zn=1009,Ff=1010,Of=1011,fo=1012,Uc=1013,yi=1014,vi=1015,Si=1016,Fc=1017,Oc=1018,cr=1020,Bf=35902,kf=35899,zf=1021,Hf=1022,bi=1023,es=1026,os=1027,Vf=1028,Bc=1029,Ps=1030,kc=1031;var zc=1033,Ca=33776,Ra=33777,Ia=33778,Pa=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,Xc=36196,$c=37492,qc=37496,Yc=37488,Zc=37489,La=37490,Kc=37491,Jc=37808,jc=37809,Qc=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,hh=37821,uh=36492,fh=36494,dh=36495,ph=36283,mh=36284,Da=36285,gh=36286;var ta=2300,cc=2301,jl=2302,uf=2303,ff=2400,df=2401,pf=2402;var ug=3200;var _h=0,fg=1,as="",Ln="srgb",na="srgb-linear",ia="linear",_t="srgb";var Ql=7680;var dg=519,pg=512,mg=513,gg=514,Gf=515,_g=516,xg=517,Wf=518,Xf=519,yg=35044;var $f="300 es",oi=2e3,Qr=2001;function my(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function gy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vg(){let n=sa("canvas");return n.style.display="block",n}var cm={},eo=null;function qf(...n){let e="THREE."+n.shift();eo?eo("log",e,...n):console.log(e,...n)}function Sg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Sg(n);let e="THREE."+n.shift();if(eo)eo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=Sg(n);let e="THREE."+n.shift();if(eo)eo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qo(...n){let e=n.join(" ");e in cm||(cm[e]=!0,Ue(...n))}function bg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Mg={[ec]:ec,[nc]:rc,[ic]:ic,[jr]:sc,[tc]:tc,[rc]:nc,[oc]:oc,[sc]:jr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hm=1234567,Kr=Math.PI/180,to=180/Math.PI;function po(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Yf(n,e){return(n%e+e)%e}function _y(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function xy(n,e,t){return n!==e?(t-n)/(e-n):0}function ea(n,e,t){return(1-t)*n+t*e}function yy(n,e,t,i){return ea(n,e,1-Math.exp(-t*i))}function vy(n,e=1){return e-Math.abs(Yf(n,e*2)-e)}function Sy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function by(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function My(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wy(n,e){return n+Math.random()*(e-n)}function Ty(n){return n*(.5-Math.random())}function Ey(n){n!==void 0&&(hm=n);let e=hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ay(n){return n*Kr}function Cy(n){return n*to}function Ry(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Iy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Py(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wg(n,e){if(e.constructor===Float32Array)return n;let t=Kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Tg(n,e){if(e.constructor===Float32Array)return n;let t=Kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hn={DEG2RAD:Kr,RAD2DEG:to,generateUUID:po,clamp:We,euclideanModulo:Yf,mapLinear:_y,inverseLerp:xy,lerp:ea,damp:yy,pingpong:vy,smoothstep:Sy,smootherstep:by,randInt:My,randFloat:wy,randFloatSpread:Ty,seededRandom:Ey,degToRad:Ay,radToDeg:Cy,isPowerOfTwo:Ry,ceilPowerOfTwo:Iy,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Py,normalize:Tg,denormalize:wg},td=class td{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};td.prototype.isVector2=!0;var Ce=td,Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nd=class nd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(um.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hu.copy(this).projectOnVector(e),this.sub(Hu)}reflect(e){return this.sub(Hu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nd.prototype.isVector3=!0;var L=nd,Hu=new L,um=new Xn,id=class id{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],S=s[7],M=s[2],E=s[5],v=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*g+a*b+l*E,r[6]=o*m+a*S+l*v,r[1]=c*x+h*_+u*M,r[4]=c*g+h*b+u*E,r[7]=c*m+h*S+u*v,r[2]=f*x+d*_+p*M,r[5]=f*g+d*b+p*E,r[8]=f*m+d*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return Qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return Qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};id.prototype.isMatrix3=!0;var He=id,Vu=new He,fm=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dm=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ly(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:fm,fromXYZ:dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var et=Ly();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ur===void 0&&(Ur=sa("canvas")),Ur.width=e.width,Ur.height=e.height;let s=Ur.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ur}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dy=0,no=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Ny=0,Wu=new L,Bn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Li,s=Li,r=Nn,o=rs,a=bi,l=zn,c=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=po(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ac:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ac:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Uf;Bn.DEFAULT_ANISOTROPY=1;var sd=class sd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,S=(d+1)/2,M=(m+1)/2,E=(h+f)/4,v=(u+x)/4,y=(p+g)/4;return b>S&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=v/i):S>M?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=y/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=v/r,s=y/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sd.prototype.isVector4=!0;var kt=sd,uc=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new no(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pc=class Pc{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uy,e,Fy)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ss.crossVectors(i,Gn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ss.crossVectors(i,Gn)),Ss.normalize(),El.crossVectors(Gn,Ss),s[0]=Ss.x,s[4]=El.x,s[8]=Gn.x,s[1]=Ss.y,s[5]=El.y,s[9]=Gn.y,s[2]=Ss.z,s[6]=El.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],b=i[7],S=i[11],M=i[15],E=s[0],v=s[4],y=s[8],T=s[12],w=s[1],A=s[5],R=s[9],N=s[13],P=s[2],F=s[6],B=s[10],z=s[14],J=s[3],G=s[7],Y=s[11],ne=s[15];return r[0]=o*E+a*w+l*P+c*J,r[4]=o*v+a*A+l*F+c*G,r[8]=o*y+a*R+l*B+c*Y,r[12]=o*T+a*N+l*z+c*ne,r[1]=h*E+u*w+f*P+d*J,r[5]=h*v+u*A+f*F+d*G,r[9]=h*y+u*R+f*B+d*Y,r[13]=h*T+u*N+f*z+d*ne,r[2]=p*E+x*w+g*P+m*J,r[6]=p*v+x*A+g*F+m*G,r[10]=p*y+x*R+g*B+m*Y,r[14]=p*T+x*N+g*z+m*ne,r[3]=_*E+b*w+S*P+M*J,r[7]=_*v+b*A+S*F+M*G,r[11]=_*y+b*R+S*B+M*Y,r[15]=_*T+b*N+S*z+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=l*d-c*f,b=a*d-c*u,S=a*f-l*u,M=o*d-c*h,E=o*f-l*h,v=o*u-a*h;return t*(x*_-g*b+m*S)-i*(p*_-g*M+m*E)+s*(p*b-x*M+m*v)-r*(p*S-x*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*a-i*o,b=t*l-s*o,S=t*c-r*o,M=i*l-s*a,E=i*c-r*a,v=s*c-r*l,y=h*x-u*p,T=h*g-f*p,w=h*m-d*p,A=u*g-f*x,R=u*m-d*x,N=f*m-d*g,P=_*N-b*R+S*A+M*w-E*T+v*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(a*N-l*R+c*A)*F,e[1]=(s*R-i*N-r*A)*F,e[2]=(x*v-g*E+m*M)*F,e[3]=(f*E-u*v-d*M)*F,e[4]=(l*w-o*N-c*T)*F,e[5]=(t*N-s*w+r*T)*F,e[6]=(g*S-p*v-m*b)*F,e[7]=(h*v-f*S+d*b)*F,e[8]=(o*R-a*w+c*y)*F,e[9]=(i*w-t*R-r*y)*F,e[10]=(p*E-x*S+m*_)*F,e[11]=(u*S-h*E-d*_)*F,e[12]=(a*T-o*A-l*y)*F,e[13]=(t*A-i*T+s*y)*F,e[14]=(x*b-p*M-g*_)*F,e[15]=(h*M-u*b+f*_)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=l*c,b=l*h,S=l*u,M=i.x,E=i.y,v=i.z;return s[0]=(1-(x+m))*M,s[1]=(d+S)*M,s[2]=(p-b)*M,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(f+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+b)*v,s[9]=(g-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),a=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,u=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===oi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===oi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pc.prototype.isMatrix4=!0;var ke=Pc,Fr=new L,di=new ke,Uy=new L(0,0,0),Fy=new L(1,1,1),Ss=new L,El=new L,Gn=new L,pm=new ke,mm=new Xn,ts=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mm.setFromEuler(this),this.setFromQuaternion(mm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ts.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Oy=0,gm=new L,Or=new Xn,qi=new ke,Al=new L,Yo=new L,By=new L,ky=new Xn,_m=new L(1,0,0),xm=new L(0,1,0),ym=new L(0,0,1),vm={type:"added"},zy={type:"removed"},Br={type:"childadded",child:null},Xu={type:"childremoved",child:null},jt=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new ts,i=new Xn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new He}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(_m,e)}rotateY(e){return this.rotateOnAxis(xm,e)}rotateZ(e){return this.rotateOnAxis(ym,e)}translateOnAxis(e,t){return gm.copy(e).applyQuaternion(this.quaternion),this.position.add(gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_m,e)}translateY(e){return this.translateOnAxis(xm,e)}translateZ(e){return this.translateOnAxis(ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Al.copy(e):Al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Yo,Al,this.up):qi.lookAt(Al,Yo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(qi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),Br.child=e,this.dispatchEvent(Br),Br.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zy),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,By),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,ky,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new L(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hy={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function $u(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Yf(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=$u(o,r,e+1/3),this.g=$u(o,r,e),this.b=$u(o,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return et.workingToColorSpace(En.copy(this),e),Math.round(We(En.r*255,0,255))*65536+Math.round(We(En.g*255,0,255))*256+Math.round(We(En.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ln){et.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Cl);let i=ea(bs.h,Cl.h,t),s=ea(bs.s,Cl.s,t),r=ea(bs.l,Cl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Oe;Oe.NAMES=Eg;var oa=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new L,Yi=new L,qu=new L,Zi=new L,kr=new L,zr=new L,Sm=new L,Yu=new L,Zu=new L,Ku=new L,Ju=new kt,ju=new kt,Qu=new kt,mn=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Yi.subVectors(i,t),qu.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Yi),l=pi.dot(qu),c=Yi.dot(Yi),h=Yi.dot(qu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ju.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Yi.subVectors(e,t),pi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),pi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),zr.subVectors(r,i),Yu.subVectors(e,i);let l=kr.dot(Yu),c=zr.dot(Yu);if(l<=0&&c<=0)return t.copy(i);Zu.subVectors(e,s);let h=kr.dot(Zu),u=zr.dot(Zu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(kr,o);Ku.subVectors(e,r);let d=kr.dot(Ku),p=zr.dot(Ku);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(zr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Sm.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Sm,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(i).addScaledVector(kr,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Il.subVectors(this.max,Zo),Hr.subVectors(e.a,Zo),Vr.subVectors(e.b,Zo),Gr.subVectors(e.c,Zo),Ms.subVectors(Vr,Hr),ws.subVectors(Gr,Vr),Js.subVectors(Hr,Gr);let t=[0,-Ms.z,Ms.y,0,-ws.z,ws.y,0,-Js.z,Js.y,Ms.z,0,-Ms.x,ws.z,0,-ws.x,Js.z,0,-Js.x,-Ms.y,Ms.x,0,-ws.y,ws.x,0,-Js.y,Js.x,0];return!ef(t,Hr,Vr,Gr,Il)||(t=[1,0,0,0,1,0,0,0,1],!ef(t,Hr,Vr,Gr,Il))?!1:(Pl.crossVectors(Ms,ws),t=[Pl.x,Pl.y,Pl.z],ef(t,Hr,Vr,Gr,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new L,new L,new L,new L,new L,new L,new L,new L],mi=new L,Rl=new vt,Hr=new L,Vr=new L,Gr=new L,Ms=new L,ws=new L,Js=new L,Zo=new L,Il=new L,Pl=new L,js=new L;function ef(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){js.fromArray(n,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=e.dot(js),c=t.dot(js),h=i.dot(js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qt=new L,Ll=new Ce,Vy=0,ct=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yg,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Kf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tg(e,this.array)}};var aa=class extends ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gy=new vt,Ko=new L,tf=new L,tr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ko,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(tf)),this.expandByPoint(Ko.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wy=0,ri=new ke,nf=new jt,Wr=new L,Wn=new vt,Jo=new vt,an=new L,Rt=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(my(e)?la:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return nf.lookAt(e),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Wn.min,Jo.min),Wn.expandByPoint(an),an.addVectors(Wn.max,Jo.max),Wn.expandByPoint(an)):(Wn.expandByPoint(Jo.min),Wn.expandByPoint(Jo.max))}Wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),an.add(Wr)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ct(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new L,l[T]=new L;let h=new L,u=new L,f=new L,d=new Ce,p=new Ce,x=new Ce,g=new L,m=new L;function _(T,w,A){c[T]=c[w]=c[A]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[T].add(g),a[w].add(g),a[A].add(g),l[T].add(m),l[w].add(m),l[A].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,w=b.length;T<w;++T){let A=b[T],R=A.start,N=A.count;for(let P=R,F=R+N;P<F;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new L,M=new L,E=new L,v=new L;function y(T){E.fromBufferAttribute(s,T),v.copy(E);let w=a[T];S.copy(w),S.sub(E.multiplyScalar(E.dot(w))).normalize(),M.crossVectors(v,w);let R=M.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,R)}for(let T=0,w=i.count;T<w;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ct(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sf=new L,Xy=new L,$y=new He,Jt=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sf.subVectors(i,t).cross(Xy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(sf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$y.getNormalMatrix(e),s=this.coplanarPoint(sf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qy=0,ns=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=po(),this.name="",this.type="Material",this.blending=ho,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=Ef,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ql,this.stencilZFail=Ql,this.stencilZPass=Ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jt().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new L,rf=new L,Dl=new L,Nl=new L,qn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rf.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(rf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rf).addScaledVector(Dl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=i.x-o.x,_=i.y-o.y,b=i.z-o.z,S=Math.abs(l),M=Math.abs(c),E=Math.abs(h),v,y,T,w,A,R,N,P,F,B,z,J;if(S>=M&&S>=E?(T=l,R=u,F=p,J=m,l>=0?(v=c,y=h,w=f,A=d,N=x,P=g,B=_,z=b):(v=h,y=c,w=d,A=f,N=g,P=x,B=b,z=_)):M>=E?(T=c,R=f,F=x,J=_,c>=0?(v=h,y=l,w=d,A=u,N=g,P=p,B=b,z=m):(v=l,y=h,w=u,A=d,N=p,P=g,B=m,z=b)):(T=h,R=d,F=g,J=b,h>=0?(v=l,y=c,w=u,A=f,N=p,P=x,B=m,z=_):(v=c,y=l,w=f,A=u,N=x,P=p,B=_,z=m)),T===0)return null;let G=v/T,Y=y/T,ne=1/T,ye=w-G*R,we=A-Y*R,K=N-G*F,se=P-Y*F,re=B-G*J,xe=z-Y*J,le=re*se-xe*K,De=ye*xe-we*re,ut=K*we-se*ye;if(s){if(le<0||De<0||ut<0)return null}else if((le<0||De<0||ut<0)&&(le>0||De>0||ut>0))return null;let Re=le+De+ut;if(Re===0)return null;let Xe=ne*(le*R+De*F+ut*J);return(Re>0?Xe<0:Xe>0)?null:this.at(Xe/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nr=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bm=new ke,Qs=new qn,Ul=new tr,Mm=new L,Fl=new L,Ol=new L,Bl=new L,of=new L,kl=new L,wm=new L,zl=new L,kn=class extends jt{constructor(e=new Rt,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){kl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(of.fromBufferAttribute(u,e),o?kl.addScaledVector(of,h):kl.addScaledVector(of.sub(t),h))}t.add(kl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(Ul.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Ul,Mm)===null||Qs.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(bm.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(bm),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,M=b;S<M;S+=3){let E=a.getX(S),v=a.getX(S+1),y=a.getX(S+2);s=Hl(this,m,e,i,c,h,u,E,v,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),b=a.getX(g+1),S=a.getX(g+2);s=Hl(this,o,e,i,c,h,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,M=b;S<M;S+=3){let E=S,v=S+1,y=S+2;s=Hl(this,m,e,i,c,h,u,E,v,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,S=g+2;s=Hl(this,o,e,i,c,h,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yy(n,e,t,i,s,r,o,a){let l;if(e.side===_n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===xi,a),l===null)return null;zl.copy(a),zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zl);return c<t.near||c>t.far?null:{distance:c,point:zl.clone(),object:n}}function Hl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Fl),n.getVertexPosition(l,Ol),n.getVertexPosition(c,Bl);let h=Yy(n,e,t,i,Fl,Ol,Bl,wm);if(h){let u=new L;mn.getBarycoord(wm,Fl,Ol,Bl,u),s&&(h.uv=mn.getInterpolatedAttribute(s,a,l,c,u,new Ce)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new Ce)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};mn.getNormal(Fl,Ol,Bl,f.normal),h.face=f,h.barycoord=u}return h}var dc=class extends Bn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ln,h=ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=new tr,Zy=new Ce(.5,.5),Vl=new L,Es=class{constructor(e=new Jt,t=new Jt,i=new Jt,s=new Jt,r=new Jt,o=new Jt){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],S=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,m-p,M-_).normalize(),s[1].setComponents(c+o,d+h,m+p,M+_).normalize(),s[2].setComponents(c+a,d+u,m+x,M+b).normalize(),s[3].setComponents(c-a,d-u,m-x,M-b).normalize(),i)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,d-f,m-g,M-S).normalize();else if(s[4].setComponents(c-l,d-f,m-g,M-S).normalize(),t===oi)s[5].setComponents(c+l,d+f,m+g,M+S).normalize();else if(t===Qr)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Zy.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tm=new ke,pc=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Tm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Es),i[s].setFromProjectionMatrix(Tm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var is=class extends ns{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mc=new L,gc=new L,Em=new ke,jo=new qn,Gl=new tr,af=new L,Am=new L,ro=class extends jt{constructor(e=new Rt,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)mc.fromBufferAttribute(t,s-1),gc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=mc.distanceTo(gc);e.setAttribute("lineDistance",new Bt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),Gl.radius+=r,e.ray.intersectsSphere(Gl)===!1)return;Em.copy(s).invert(),jo.copy(e.ray).applyMatrix4(Em);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),_=h.getX(x+1),b=Wl(this,e,jo,l,m,_,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Wl(this,e,jo,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=Wl(this,e,jo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Wl(this,e,jo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(mc.fromBufferAttribute(a,s),gc.fromBufferAttribute(a,r),t.distanceSqToSegment(mc,gc,af,Am)>i)return;af.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(af);if(!(c<e.near||c>e.far))return{distance:c,point:Am.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cm=new L,Rm=new L,ir=class extends ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Cm.fromBufferAttribute(t,s),Rm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cm.distanceTo(Rm);e.setAttribute("lineDistance",new Bt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ca=class extends Bn{constructor(e=[],t=lr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ss=class extends Bn{constructor(e,t,i=yi,s,r,o,a=ln,l=ln,c,h=es,u=1){if(h!==es&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new no(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends ss{constructor(e,t=yi,i=lr,s,r,o=ln,a=ln,l,c=es){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ua=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oo=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(x,g,m,_,b,S,M,E,v,y,T){let w=S/v,A=M/y,R=S/2,N=M/2,P=E/2,F=v+1,B=y+1,z=0,J=0,G=new L;for(let Y=0;Y<B;Y++){let ne=Y*A-N;for(let ye=0;ye<F;ye++){let we=ye*w-R;G[x]=we*_,G[g]=ne*b,G[m]=P,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(ye/v),u.push(1-Y/y),z+=1}}for(let Y=0;Y<y;Y++)for(let ne=0;ne<v;ne++){let ye=f+ne+F*Y,we=f+ne+F*(Y+1),K=f+(ne+1)+F*(Y+1),se=f+(ne+1)+F*Y;l.push(ye,we,se),l.push(we,K,se),J+=6}a.addGroup(d,J,T),d+=J,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xl=new L,$l=new L,lf=new L,ql=new mn,fa=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Kr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=ql;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ql.getNormal(lf),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let b=(_+1)%3,S=u[_],M=u[b],E=ql[h[_]],v=ql[h[b]],y=`${S}_${M}`,T=`${M}_${S}`,w=f.get(T);w?(lf.dot(w.normal)<=r&&(d.push(E.x,E.y,E.z),d.push(v.x,v.y,v.z)),f.set(T,null)):f.has(y)||f.set(y,{index0:c[_],index1:c[b],normal:lf.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:g}=p;Xl.fromBufferAttribute(a,x),$l.fromBufferAttribute(a,g),d.push(Xl.x,Xl.y,Xl.z),d.push($l.x,$l.y,$l.z)}this.setAttribute("position",new Bt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var da=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let b=0;b<c;b++){let S=b*u-r;p.push(S,-_,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let b=_+c*m,S=_+c*(m+1),M=_+1+c*(m+1),E=_+1+c*m;d.push(b,S,E),d.push(S,M,E)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pa=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],b=m/i,S=o+b*a,M=e*Math.cos(S),E=Math.sqrt(e*e-M*M),v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let y=0;y<=t;y++){let T=y/t,w=s+T*r;u.x=-E*Math.cos(w),u.y=M,u.z=E*Math.sin(w),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-b),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let b=h[m][_+1],S=h[m][_],M=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&d.push(b,S,E),(m!==i-1||l<Math.PI)&&d.push(S,M,E)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Im(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Im(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function An(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let s in i)e[s]=i[s]}return e}function Im(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ky(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Ag={clone:hr,merge:An},Jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jy,this.fragmentShader=jy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_c=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ma=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_h,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xc=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var As=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends As{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ff,endingEnd:ff}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:r=e,a=2*t-i;break;case pf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case df:o=e,l=2*i-t;break;case pf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[c+M]+b*o[l+M]+S*o[u+M];return r}},Sc=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},bc=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mc=class extends As{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*f+p*2,_=u[m],b=u[m+1],S=e*f+p*2,M=h[S],E=h[S+1],v=ev(i,t,_,M,s);r[p]=Cg(v,x,b,E,g)}return r}};function Cg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Qy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ev(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Cg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Qy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Yl(e.settings)&&(i.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case cc:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ue("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Yl(this.settings)&&(Pm(this.settings.inTangents,e),Pm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Yl(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Be("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=cc;var Cs=class extends Yn{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ta;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};wc.prototype.ValueTypeName="color";var Tc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Tc.prototype.ValueTypeName="number";var Ec=class extends As{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Yn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ta;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Ac.prototype.ValueTypeName="vector";var mf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Dm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Dm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Dm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rg=new Cc,sr=class{constructor(e){this.manager=e!==void 0?e:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},gf=class extends Error{constructor(e,t){super(e),this.response=t}},_a=class extends sr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mf.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:i,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:S})=>{if(b)m.close();else{x+=S.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,v=h.length;E<v;E++){let y=h[E];y.onProgress&&y.onProgress(M)}m.enqueue(S),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new gf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{mf.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xa=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ya=class extends xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cf=new ke,Nm=new L,Um=new L,Rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(cf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zl=new L,Kl=new Xn,Pi=new L,va=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,Kl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Kl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zl,Kl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Kl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new L,Fm=new Ce,Om=new Ce,Dn=class extends va{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Fm,Om),t.subVectors(Om,Fm)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends va{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_f=class extends Rc{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=-90,qr=1,ao=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn($r,qr,e,t);s.layers=this.layers,this.add(s);let r=new Dn($r,qr,e,t);r.layers=this.layers,this.add(r);let o=new Dn($r,qr,e,t);o.layers=this.layers,this.add(o);let a=new Dn($r,qr,e,t);a.layers=this.layers,this.add(a);let l=new Dn($r,qr,e,t);l.layers=this.layers,this.add(l);let c=new Dn($r,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ic=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jf="\\[\\]\\.:\\/",tv=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",nv="[^"+jf.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",Qf),sv=/(WCOD+)?/.source.replace("WCOD",nv),rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),av=new RegExp("^"+iv+sv+rv+ov+"$"),lv=["material","materials","bones","map"],xf=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tv,"")}static parseTrackName(e){let t=av.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=xf;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);var Bm=new ke,ba=class{constructor(e,t,i=0,s=1/0){this.ray=new qn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bm),this}intersectObject(e,t=!0,i=[]){return yf(e,this,i,t),i.sort(km),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)yf(e[s],this,i,t);return i.sort(km),i}};function km(n,e){return n.distance-e.distance}function yf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)yf(r[o],e,t,!0)}}var Ma=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ue("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},lo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=We(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(We(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var rd=class rd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};rd.prototype.isMatrix2=!0;var vf=rd;var zm=new L,Jl=new L,Yr=new L,Zr=new L,hf=new L,cv=new L,hv=new L,gn=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){zm.subVectors(e,this.start),Jl.subVectors(this.end,this.start);let i=Jl.dot(Jl);if(i===0)return 0;let r=Jl.dot(zm)/i;return t&&(r=We(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=cv,i=hv){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Yr.subVectors(c,a),Zr.subVectors(h,l),hf.subVectors(a,l);let u=Yr.dot(Yr),f=Zr.dot(Zr),d=Zr.dot(hf);if(u<=s&&f<=s)return t.copy(a),i.copy(l),t.distanceToSquared(i);if(u<=s)r=0,o=d/f,o=We(o,0,1);else{let p=Yr.dot(hf);if(f<=s)o=0,r=We(-p/u,0,1);else{let x=Yr.dot(Zr),g=u*f-x*x;g!==0?r=We((x*d-p*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=We(-p/u,0,1)):o>1&&(o=1,r=We((x-p)/u,0,1))}}return t.copy(a).addScaledVector(Yr,r),i.copy(l).addScaledVector(Zr,o),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var wa=class extends ir{constructor(e=10,t=10,i=4473924,s=8947848){i=new Oe(i),s=new Oe(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===r?i:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Rt;h.setAttribute("position",new Bt(l,3)),h.setAttribute("color",new Bt(c,3));let u=new is({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Ta=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ed(n,e,t,i){let s=uv(i);switch(t){case zf:return n*e;case Vf:return n*e/s.components*s.byteLength;case Bc:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case kc:return n*e*2/s.components*s.byteLength;case Hf:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case zc:return n*e*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Wc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case Gc:return Math.max(n,8)*Math.max(e,8)/2;case Xc:case $c:case Yc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qc:case La:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uh:case fh:case dh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Da:case gh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uv(n){switch(n){case zn:case Ff:return{byteLength:1,components:1};case fo:case Of:case Si:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case yi:case Uc:case vi:return{byteLength:4,components:1};case Bf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xv(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Dv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vv=`#define PI 3.141592653589793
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
} // validated`,Gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rS=`#ifdef USE_GRADIENTMAP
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
}`,oS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hS=`#ifdef USE_ENVMAP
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
#endif`,uS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mS=`PhysicalMaterial material;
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
#endif`,gS=`uniform sampler2D dfgLUT;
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
}`,_S=`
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
#endif`,xS=`#if defined( RE_IndirectDiffuse )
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
#endif`,yS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,SS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ES=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CS=`#if defined( USE_POINTS_UV )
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
#endif`,RS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,PS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LS=`#if defined( USE_MORPHCOLORS )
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
#endif`,DS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NS=`#ifdef USE_MORPHTARGETS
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
#endif`,US=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,HS=`#ifdef USE_NORMALMAP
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
#endif`,VS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$S=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ib=`float getShadowMask() {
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
}`,sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#ifdef USE_TRANSMISSION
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yb=`uniform sampler2D t2D;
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sb=`uniform float backgroundBlurriness;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`#include <common>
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
}`,Tb=`#if DEPTH_PACKING == 3200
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
}`,Eb=`#define DISTANCE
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
}`,Ab=`#define DISTANCE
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`uniform float scale;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Lb=`#include <common>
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
}`,Db=`uniform vec3 diffuse;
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
}`,Nb=`#define LAMBERT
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
}`,Ub=`#define LAMBERT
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
}`,Fb=`#define MATCAP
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
}`,Ob=`#define MATCAP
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
}`,Bb=`#define NORMAL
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
}`,kb=`#define NORMAL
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
}`,zb=`#define PHONG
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
}`,Hb=`#define PHONG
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
}`,Vb=`#define STANDARD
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
}`,Gb=`#define STANDARD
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
}`,Wb=`#define TOON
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
}`,Xb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,qb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,Kb=`uniform float rotation;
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
}`,Jb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:yv,alphahash_pars_fragment:vv,alphamap_fragment:Sv,alphamap_pars_fragment:bv,alphatest_fragment:Mv,alphatest_pars_fragment:wv,aomap_fragment:Tv,aomap_pars_fragment:Ev,batching_pars_vertex:Av,batching_vertex:Cv,begin_vertex:Rv,beginnormal_vertex:Iv,bsdfs:Pv,iridescence_fragment:Lv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Fv,clipping_planes_vertex:Ov,color_fragment:Bv,color_pars_fragment:kv,color_pars_vertex:zv,color_vertex:Hv,common:Vv,defaultnormal_vertex:Gv,displacementmap_pars_vertex:Wv,displacementmap_vertex:Xv,emissivemap_fragment:$v,emissivemap_pars_fragment:qv,colorspace_fragment:Yv,colorspace_pars_fragment:Zv,envmap_fragment:Kv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:jv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:hS,envmap_vertex:eS,fog_vertex:tS,fog_pars_vertex:nS,fog_fragment:iS,fog_pars_fragment:sS,gradientmap_pars_fragment:rS,lightmap_pars_fragment:oS,lights_lambert_fragment:aS,lights_lambert_pars_fragment:lS,lights_pars_begin:cS,lights_toon_fragment:uS,lights_toon_pars_fragment:fS,lights_phong_fragment:dS,lights_phong_pars_fragment:pS,lights_physical_fragment:mS,lights_physical_pars_fragment:gS,lights_fragment_begin:_S,lights_fragment_maps:xS,lights_fragment_end:yS,lightprobes_pars_fragment:vS,logdepthbuf_fragment:SS,logdepthbuf_pars_fragment:bS,logdepthbuf_pars_vertex:MS,logdepthbuf_vertex:wS,map_fragment:TS,map_pars_fragment:ES,map_particle_fragment:AS,map_particle_pars_fragment:CS,metalnessmap_fragment:RS,metalnessmap_pars_fragment:IS,morphinstance_vertex:PS,morphcolor_vertex:LS,morphnormal_vertex:DS,morphtarget_pars_vertex:NS,morphtarget_vertex:US,normal_fragment_begin:FS,normal_fragment_maps:OS,normal_pars_fragment:BS,normal_pars_vertex:kS,normal_vertex:zS,normalmap_pars_fragment:HS,clearcoat_normal_fragment_begin:VS,clearcoat_normal_fragment_maps:GS,clearcoat_pars_fragment:WS,iridescence_pars_fragment:XS,opaque_fragment:$S,packing:qS,premultiplied_alpha_fragment:YS,project_vertex:ZS,dithering_fragment:KS,dithering_pars_fragment:JS,roughnessmap_fragment:jS,roughnessmap_pars_fragment:QS,shadowmap_pars_fragment:eb,shadowmap_pars_vertex:tb,shadowmap_vertex:nb,shadowmask_pars_fragment:ib,skinbase_vertex:sb,skinning_pars_vertex:rb,skinning_vertex:ob,skinnormal_vertex:ab,specularmap_fragment:lb,specularmap_pars_fragment:cb,tonemapping_fragment:hb,tonemapping_pars_fragment:ub,transmission_fragment:fb,transmission_pars_fragment:db,uv_pars_fragment:pb,uv_pars_vertex:mb,uv_vertex:gb,worldpos_vertex:_b,background_vert:xb,background_frag:yb,backgroundCube_vert:vb,backgroundCube_frag:Sb,cube_vert:bb,cube_frag:Mb,depth_vert:wb,depth_frag:Tb,distance_vert:Eb,distance_frag:Ab,equirect_vert:Cb,equirect_frag:Rb,linedashed_vert:Ib,linedashed_frag:Pb,meshbasic_vert:Lb,meshbasic_frag:Db,meshlambert_vert:Nb,meshlambert_frag:Ub,meshmatcap_vert:Fb,meshmatcap_frag:Ob,meshnormal_vert:Bb,meshnormal_frag:kb,meshphong_vert:zb,meshphong_frag:Hb,meshphysical_vert:Vb,meshphysical_frag:Gb,meshtoon_vert:Wb,meshtoon_frag:Xb,points_vert:$b,points_frag:qb,shadow_vert:Yb,shadow_frag:Zb,sprite_vert:Kb,sprite_frag:Jb},Se={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Oi={basic:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:An([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:An([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:An([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:An([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:An([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:An([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:An([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:An([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:An([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:An([Se.lights,Se.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Oi.physical={uniforms:An([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var xh={r:0,b:0,g:0},jb=new ke,jg=new He;jg.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e,t,i,s,r){let o=new Oe(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let S=_.backgroundBlurriness>0;b=e.get(b,S)}return b}function p(_){let b=!1,S=d(_);S===null?g(o,a):S&&S.isColor&&(g(S,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,b){let S=d(b);S&&S.isCubeTexture?(c===void 0&&(c=new kn(new oo(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:hr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jb.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jg),c.material.toneMapped=et.getTransfer(S.colorSpace)!==_t,(h!==S||u!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new kn(new da(2,2),new Ni({name:"BackgroundMaterial",uniforms:hr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=et.getTransfer(S.colorSpace)!==_t,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,b){_.getRGB(xh,Jf(n)),t.buffers.color.setClear(xh.r,xh.g,xh.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:p,addToRenderList:x,dispose:m}}function eM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(A,R,N,P,F){let B=!1,z=u(A,P,N,R);r!==z&&(r=z,c(r.object)),B=d(A,P,N,F),B&&p(A,P,N,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(A,R,N,P),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function u(A,R,N,P){let F=P.wireframe===!0,B=i[R.id];B===void 0&&(B={},i[R.id]=B);let z=A.isInstancedMesh===!0?A.id:0,J=B[z];J===void 0&&(J={},B[z]=J);let G=J[N.id];G===void 0&&(G={},J[N.id]=G);let Y=G[F];return Y===void 0&&(Y=f(l()),G[F]=Y),Y}function f(A){let R=[],N=[],P=[];for(let F=0;F<t;F++)R[F]=0,N[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,R,N,P){let F=r.attributes,B=R.attributes,z=0,J=N.getAttributes();for(let G in J)if(J[G].location>=0){let ne=F[G],ye=B[G];if(ye===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ye=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ye=A.instanceColor)),ne===void 0||ne.attribute!==ye||ye&&ne.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(A,R,N,P){let F={},B=R.attributes,z=0,J=N.getAttributes();for(let G in J)if(J[G].location>=0){let ne=B[G];ne===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor));let ye={};ye.attribute=ne,ne&&ne.data&&(ye.data=ne.data),F[G]=ye,z++}r.attributes=F,r.attributesNum=z,r.index=P}function x(){let A=r.newAttributes;for(let R=0,N=A.length;R<N;R++)A[R]=0}function g(A){m(A,0)}function m(A,R){let N=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;N[A]=1,P[A]===0&&(n.enableVertexAttribArray(A),P[A]=1),F[A]!==R&&(n.vertexAttribDivisor(A,R),F[A]=R)}function _(){let A=r.newAttributes,R=r.enabledAttributes;for(let N=0,P=R.length;N<P;N++)R[N]!==A[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function b(A,R,N,P,F,B,z){z===!0?n.vertexAttribIPointer(A,R,N,F,B):n.vertexAttribPointer(A,R,N,P,F,B)}function S(A,R,N,P){x();let F=P.attributes,B=N.getAttributes(),z=R.defaultAttributeValues;for(let J in B){let G=B[J];if(G.location>=0){let Y=F[J];if(Y===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let ne=Y.normalized,ye=Y.itemSize,we=e.get(Y);if(we===void 0)continue;let K=we.buffer,se=we.type,re=we.bytesPerElement,xe=se===n.INT||se===n.UNSIGNED_INT||Y.gpuType===Uc;if(Y.isInterleavedBufferAttribute){let le=Y.data,De=le.isInterleavedBuffer===!0?le.stride:le.itemSize,ut=Y.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Re=0;Re<G.locationSize;Re++)m(G.location+Re,le.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<G.locationSize;Re++)g(G.location+Re);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Re=0;Re<G.locationSize;Re++)b(G.location+Re,ye/G.locationSize,se,ne,De*re,(ut+ye/G.locationSize*Re)*re,xe)}else{if(Y.isInstancedBufferAttribute){for(let le=0;le<G.locationSize;le++)m(G.location+le,Y.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let le=0;le<G.locationSize;le++)g(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let le=0;le<G.locationSize;le++)b(G.location+le,ye/G.locationSize,se,ne,ye*re,ye/G.locationSize*le*re,xe)}}else if(z!==void 0){let ne=z[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(G.location,ne);break;case 3:n.vertexAttrib3fv(G.location,ne);break;case 4:n.vertexAttrib4fv(G.location,ne);break;default:n.vertexAttrib1fv(G.location,ne)}}}}_()}function M(){T();for(let A in i){let R=i[A];for(let N in R){let P=R[N];for(let F in P){let B=P[F];for(let z in B)h(B[z].object),delete B[z];delete P[F]}}delete i[A]}}function E(A){if(i[A.id]===void 0)return;let R=i[A.id];for(let N in R){let P=R[N];for(let F in P){let B=P[F];for(let z in B)h(B[z].object),delete B[z];delete P[F]}}delete i[A.id]}function v(A){for(let R in i){let N=i[R];for(let P in N){let F=N[P];if(F[A.id]===void 0)continue;let B=F[A.id];for(let z in B)h(B[z].object),delete B[z];delete F[A.id]}}}function y(A){for(let R in i){let N=i[R],P=A.isInstancedMesh===!0?A.id:0,F=N[P];if(F!==void 0){for(let B in F){let z=F[B];for(let J in z)h(z[J].object),delete z[J];delete F[B]}delete N[P],Object.keys(N).length===0&&delete i[R]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function tM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==zn&&v!==vi&&!y&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:M,samples:E}}function iM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Jt,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,b=_*4,S=m.clippingState||null;l.value=S,S=h(p,f,b,d);for(let M=0;M!==b;++M)S[M]=t[M];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=d;b!==x;++b,S+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Fa=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oo(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:or});r.uniforms.tEquirect.value=t;let o=new kn(s,r),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=Nn),new ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ig=256,sM=3,rM=20,Qg=256,e0=16,oM=3,aM=new L,lM=new Oe,vh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ao(1,10,null),this._boxMesh=new kn(new oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=aM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(lM));let g=new ao(i,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ig,Zf(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===uo?this._setSize(e.image.length===0?Ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Pg(e,!1,!1),i=Math.log2(e)-sM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lr||e.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cM(),this._integrationMaterial=hM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/e0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-oM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Pg(n,e,t){return new Fa(n,{minFilter:rs,generateMipmaps:e,type:Si,colorSpace:na,depthBuffer:t})}function Oa(n,e,t){return new Ni({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:_n,blending:or,depthTest:!1,depthWrite:!1})}function cM(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qg}u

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
	`)}function hM(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function uM(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rM}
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
	`)}function Lg(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dg(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lc||d===Dc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Fa(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Lc||d===Dc,x=d===lr||d===uo;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new vh(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new vh(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Lc?f.mapping=lr:d===Dc&&(f.mapping=uo),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function dM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qo("WebGLRenderer: "+i+" extension not supported."),s}}}function pM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?la:aa,S=new b(Math.ceil(_/3)*6,1),M=S.array;if(x!==null){let v=x.array;m=x.version;for(let y=0,T=0;y<_;y+=3){let w=v[y+0],A=v[y+1],R=v[y+2];M[T++]=w,M[T++]=A,M[T++]=A,M[T++]=R,M[T++]=R,M[T++]=w}}else{m=g.version;for(let v=0,y=0;v<_;v+=3){let T=v+0,w=v+1,A=v+2;M[y++]=T,M[y++]=w,M[y++]=w,M[y++]=A,M[y++]=A,M[y++]=T}}S.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,S)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function mM(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _M(n,e,t){let i=new WeakMap,s=new kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*M*4*u),v=new ra(E,S,M,u);v.type=vi,v.needsUpdate=!0;let y=b*4;for(let w=0;w<u;w++){let A=g[w],R=m[w],N=_[w],P=S*M*4*w;for(let F=0;F<A.count;F++){let B=F*y;d===!0&&(s.fromBufferAttribute(A,F),E[P+B+0]=s.x,E[P+B+1]=s.y,E[P+B+2]=s.z,E[P+B+3]=0),p===!0&&(s.fromBufferAttribute(R,F),E[P+B+4]=s.x,E[P+B+5]=s.y,E[P+B+6]=s.z,E[P+B+7]=0),x===!0&&(s.fromBufferAttribute(N,F),E[P+B+8]=s.x,E[P+B+9]=s.y,E[P+B+10]=s.z,E[P+B+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ce(S,M)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var yM={[Cf]:"LINEAR_TONE_MAPPING",[Rf]:"REINHARD_TONE_MAPPING",[If]:"CINEON_TONE_MAPPING",[Pf]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[Nf]:"NEUTRAL_TONE_MAPPING",[Lf]:"CUSTOM_TONE_MAPPING"};function vM(n,e,t,i,s,r){let o=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Rt;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new _c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new kn(h,u),d=new rr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],S=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let v=0;v<b.length;v++){let y=b[v];y.setSize&&y.setSize(M,E)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let E=o.width,v=o.height;b.length>0&&a===null&&(a=new $n(E,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new $n(E,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&b.some(T=>T.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ss(E,v),r===!0&&(c.format=os,c.type=cr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let T=0;T<b.length;T++){let w=b[T];w.setSize&&w.setSize(E,v),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(M,E){if(g||M.toneMapping===Ui&&b.length===0)return!1;if(_=E,E!==null){let v=E.width,y=E.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return S===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Ui,!0},this.hasRenderPass=function(){return S},this.end=function(M,E){M.toneMapping=m,g=!0;let v=o,y=a;for(let T=0;T<b.length;T++){let w=b[T];w.enabled!==!1&&(w.render(M,y,v,E),w.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},et.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let T=yM[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(_),M.render(f,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var t0=new Bn,n0=new ss(1,1),i0=new ha(1),s0=new ra,r0=new fc,o0=new ca,Ng=[],Ug=[],Fg=new Float32Array(16),Og=new Float32Array(9),Bg=new Float32Array(4);function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ng[s];if(r===void 0&&(r=new Float32Array(s),Ng[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mh(n,e){let t=Ug[e];t===void 0&&(t=new Int32Array(e),Ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function MM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function wM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function TM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Bg.set(i),n.uniformMatrix2fv(this.addr,!1,Bg),en(t,i)}}function EM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Og.set(i),n.uniformMatrix3fv(this.addr,!1,Og),en(t,i)}}function AM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Fg.set(i),n.uniformMatrix4fv(this.addr,!1,Fg),en(t,i)}}function CM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function RM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function IM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function PM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function LM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function wh(n){return n.version===0&&(n.compareFunction=Xf,n.needsUpdate=!0),n}function FM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wh(n0):r=t0,t.setTexture2D(e||r,s)}function OM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||r0,s)}function BM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wh(i0):r=o0,t.setTextureCube(e||r,s)}function kM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||s0,s)}function zM(n){switch(n){case 5126:return SM;case 35664:return bM;case 35665:return MM;case 35666:return wM;case 35674:return TM;case 35675:return EM;case 35676:return AM;case 5124:case 35670:return CM;case 35667:case 35671:return RM;case 35668:case 35672:return IM;case 35669:case 35673:return PM;case 5125:return LM;case 36294:return DM;case 36295:return NM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return FM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return kM}}function HM(n,e){n.uniform1fv(this.addr,e)}function VM(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function GM(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function WM(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function XM(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $M(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qM(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function YM(n,e){n.uniform1iv(this.addr,e)}function ZM(n,e){n.uniform2iv(this.addr,e)}function KM(n,e){n.uniform3iv(this.addr,e)}function JM(n,e){n.uniform4iv(this.addr,e)}function jM(n,e){n.uniform1uiv(this.addr,e)}function QM(n,e){n.uniform2uiv(this.addr,e)}function ew(n,e){n.uniform3uiv(this.addr,e)}function tw(n,e){n.uniform4uiv(this.addr,e)}function nw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=wh(n0):o=t0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function iw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||r0,r[o])}function sw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=wh(i0):o=o0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function rw(n,e,t){let i=this.cache,s=e.length,r=Mh(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||s0,r[o])}function ow(n){switch(n){case 5126:return HM;case 35664:return VM;case 35665:return GM;case 35666:return WM;case 35674:return XM;case 35675:return $M;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return ZM;case 35668:case 35672:return KM;case 35669:case 35673:return JM;case 5125:return jM;case 36294:return QM;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return rw}}var ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zM(t.type)}},cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ow(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;function kg(n,e){n.seq.push(e),n.map[e.id]=e}function aw(n,e,t){let i=n.name,s=i.length;for(od.lastIndex=0;;){let r=od.exec(i),o=od.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kg(t,c===void 0?new ld(a,n,e):new cd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new hd(a),kg(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);aw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function zg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var lw=37297,cw=0;function hw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Hg=new He;function uw(n){et._getMatrix(Hg,et.workingColorSpace,n);let e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+hw(n.getShaderSource(e),a)}else return r}function fw(n,e){let t=uw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dw={[Cf]:"Linear",[Rf]:"Reinhard",[If]:"Cineon",[Pf]:"ACESFilmic",[Df]:"AgX",[Nf]:"Neutral",[Lf]:"Custom"};function pw(n,e){let t=dw[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yh=new L;function mw(){et.getLuminanceCoefficients(yh);let n=yh.x.toFixed(4),e=yh.y.toFixed(4),t=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function _w(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ua(n){return n!==""}function Gg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(yw,vw)}function vw(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var Sw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(n){return n.replace(Sw,bw)}function bw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $g(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Mw={[Ea]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function ww(n){return Mw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tw={[uo]:"ENVMAP_MODE_REFRACTION"};function Ew(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Tw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Aw={[Af]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[cg]:"ENVMAP_BLENDING_ADD"};function Cw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Aw[n.combine]||"ENVMAP_BLENDING_NONE"}function Rw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ww(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ew(t),u=Cw(t),f=gw(t),d=_w(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(x=[$g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),g=[$g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ui?pw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,fw("linearToOutputTexel",t.outputColorSpace),mw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),o=ud(o),o=Gg(o,t),o=Wg(o,t),a=ud(a),a=Gg(a,t),a=Wg(a,t),o=Xg(o),a=Xg(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===$f?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$f?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+o,b=m+g+a,S=zg(s,s.VERTEX_SHADER,_),M=zg(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(w){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(M)||"",P=A.trim(),F=R.trim(),B=N.trim(),z=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,M);else{let G=Vg(s,S,"vertex"),Y=Vg(s,M,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?Ue("WebGLProgram: Program Info Log:",P):(F===""||B==="")&&(J=!1);J&&(w.diagnostics={runnable:z,programLog:P,vertexShader:{log:F,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(S),s.deleteShader(M),v=new mo(s,p),y=xw(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,lw)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=M,this}var Iw=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dd(e),t.set(e,i)),i}},dd=class{constructor(e){this.id=Iw++,this.code=e,this.usedTimes=0}};function Pw(n){return n===Ps||n===La||n===Da}function Lw(n,e,t,i,s,r){let o=new io,a=new fd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,T,w,A,R){let N=w.fog,P=A.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||F,B),J=f[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=Y!==void 0?Y.length:0,ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let we,K,se,re;if(J){let ve=Oi[J];we=ve.vertexShader,K=ve.fragmentShader}else{we=v.vertexShader,K=v.fragmentShader;let ve=a.getVertexShaderStage(v),yt=a.getFragmentShaderStage(v);a.update(v,ve,yt),se=ve.id,re=yt.id}let xe=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),De=A.isInstancedMesh===!0,ut=A.isBatchedMesh===!0,Re=!!v.map,Xe=!!v.matcap,rt=!!z,$e=rt&&z.isPMREMTexture===!0,Vt=!!v.aoMap,Ut=!!v.lightMap,dn=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Ii=!!v.displacementMap,sn=!!v.emissiveMap,ti=!!v.metalnessMap,ni=!!v.roughnessMap,ii=v.anisotropy>0,V=v.clearcoat>0,si=v.diffuseRoughness>0,Ft=v.dispersion>0,Ot=v.retroreflectivity>0,_e=v.iridescence>0,Kt=v.sheen>0,Fe=v.transmission>0,Ve=ii&&!!v.anisotropyMap,D=V&&!!v.clearcoatMap,C=V&&!!v.clearcoatNormalMap,$=V&&!!v.clearcoatRoughnessMap,oe=si&&!!v.diffuseRoughnessMap,ie=_e&&!!v.iridescenceMap,he=_e&&!!v.iridescenceThicknessMap,me=Kt&&!!v.sheenColorMap,Q=Kt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,O=!!v.specularIntensityMap,te=Fe&&!!v.transmissionMap,j=Fe&&!!v.thicknessMap,de=!!v.gradientMap,ce=!!v.alphaMap,ue=v.alphaTest>0,Pe=!!v.alphaHash,Ye=!!v.extensions,ae=Ui;v.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ne=$e?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qe={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:we,fragmentShader:K,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:ut,batchingColor:ut&&A._colorsTexture!==null,instancing:De,instancingColor:De&&A.instanceColor!==null,instancingMorph:De&&A.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:Xe,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ne.length-1:null,envMapSize:$e?Ne[0].width:null,aoMap:Vt,lightMap:Ut,bumpMap:dn,normalMap:Mt,displacementMap:Ii,emissiveMap:sn,normalMapObjectSpace:Mt&&v.normalMapType===fg,normalMapTangentSpace:Mt&&v.normalMapType===_h,packedNormalMap:Mt&&v.normalMapType===_h&&Pw(v.normalMap.format),metalnessMap:ti,roughnessMap:ni,anisotropy:ii,anisotropyMap:Ve,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:$,diffuseRoughness:si,diffuseRoughnessMap:oe,dispersion:Ft,retroreflection:Ot,iridescence:_e,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Kt,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:fe,specularIntensityMap:O,transmission:Fe,transmissionMap:te,thicknessMap:j,gradientMap:de,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Pe,combine:v.combine,mapUv:Re&&d(v.map.channel),aoMapUv:Vt&&d(v.aoMap.channel),lightMapUv:Ut&&d(v.lightMap.channel),bumpMapUv:dn&&d(v.bumpMap.channel),normalMapUv:Mt&&d(v.normalMap.channel),displacementMapUv:Ii&&d(v.displacementMap.channel),emissiveMapUv:sn&&d(v.emissiveMap.channel),metalnessMapUv:ti&&d(v.metalnessMap.channel),roughnessMapUv:ni&&d(v.roughnessMap.channel),anisotropyMapUv:Ve&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:fe&&d(v.specularColorMap.channel),specularIntensityMapUv:O&&d(v.specularIntensityMap.channel),transmissionMapUv:te&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:ce&&d(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Mt||ii),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(Re||ce),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:le,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:R.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:sn&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cn,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)y.push(T),y.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(g(y,v),m(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let y=f[v.type],T;if(y){let w=Oi[y];T=Ag.clone(w.uniforms)}else T=v.uniforms;return T}function b(v,y){let T=h.get(y);return T!==void 0?++T.usedTimes:(T=new Rw(n,y,v,s),c.push(T),h.set(y,T)),T}function S(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:E}}function Dw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Nw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function l(f,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=a(f,d,p,x,g,m);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(f,d,p,x,g,m){let _=a(f,d,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||Nw),i.length>1&&i.sort(d||qg),s.length>1&&s.sort(d||qg)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Uw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Yg,n.set(i,[o])):s>=r.length?(o=new Yg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Oe};break;case"SpotLight":t={position:new L,direction:new L,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Ow(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Bw=0;function kw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zw(n){let e=new Fw,t=Ow(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new ke,o=new ke;function a(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,b=0,S=0,M=0,E=0,v=0,y=0,T=0,w=0;c.sort(kw);for(let R=0,N=c.length;R<N;R++){let P=c[R],F=P.color,B=P.intensity,z=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ps?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],B);w++}else if(P.isSunLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,ne=t.get(P);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=ne,i.sunShadowMap[p]=J;let ye=Y.getViewportCount();for(let we=0;we<ye;we++)i.sunShadowMatrix[x+we]=Y.getMatrix(we),i.sunShadowCascade[x+we]=Y._cascadeData[we];x+=ye,p++}i.sun[d]=G,d++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,ne=t.get(P);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=P.shadow.matrix,M++}i.directional[g]=G,g++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[_]=G;let Y=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,Y.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=Y.matrix,P.castShadow){let ne=t.get(P);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.spotShadow[_]=ne,i.spotShadowMap[_]=J,v++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(F).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=G,b++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Y=P.shadow,ne=t.get(P);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,i.pointShadow[m]=ne,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=G,m++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[S]=G,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==M||A.numPointShadows!==E||A.numSpotShadows!==v||A.numSpotMaps!==y||A.numLightProbes!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=M,A.numPointShadows=E,A.numSpotShadows=v,A.numSpotMaps=y,A.numLightProbes=w,i.version=Bw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Zg(n){let e=new zw(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zg(n),e.set(s,[a])):r>=o.length?(a=new Zg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gw=`uniform sampler2D shadow_pass;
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
}`,Ww=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Xw=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Kg=new ke,Na=new L,ad=new L;function $w(n,e,t){let i=new Es,s=new Ce,r=new Ce,o=new kt,a=new xc,l=new yc,c={},h=t.maxTextureSize,u={[xi]:_n,[_n]:xi,[cn]:cn},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Vw,fragmentShader:Gw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let m=this.type;this.render=function(E,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Gm&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let T=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(or),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=E.length;P<F;P++){let B=E[P],z=B.shadow;if(z===void 0){Ue("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===co){if(B.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $n(s.x,s.y,{format:Ps,type:Si,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ss(s.x,s.y,vi),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=es,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln}else B.isPointLight?(z.map=new Fa(s.x),z.map.depthTexture=new ha(s.x,yi)):(z.map=new $n(s.x,s.y),z.map.depthTexture=new ss(s.x,s.y,yi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=es,this.type===Ea?(z.map.depthTexture.compareFunction=G?Wf:Gf,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,y);let ne=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let ye=0;ye<Y;ye++){let we=z.getCamera(ye);if(B.isPointLight){let K=z.camera,se=z.matrix,re=B.distance||K.far;re!==K.far&&(K.far=re,K.updateProjectionMatrix()),Na.setFromMatrixPosition(B.matrixWorld),K.position.copy(Na),ad.copy(K.position),ad.add(Ww[ye]),K.up.copy(Xw[ye]),K.lookAt(ad),K.updateMatrixWorld(),se.makeTranslation(-Na.x,-Na.y,-Na.z),Kg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Kg,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(z.map),n.clear());let K=z.getViewport(ye);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(o)}i=z.getFrustum(ye),S(v,y,we,B,ne,this.type)}z.isPointLightShadow!==!0&&this.type===co&&_(z,y),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,w,A)};function _(E,v){let y=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new $n(s.x,s.y,{format:Ps,type:Si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,y,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,y,d,x,null)}function b(E,v,y,T){let w=null,A=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)w=A;else if(w=y.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=w.uuid,N=v.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let F=P[N];F===void 0&&(F=w.clone(),P[N]=F,v.addEventListener("dispose",M)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,T===co?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:u[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=y}return w}function S(E,v,y,T,w,A){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===co)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let P=e.update(E),F=E.material;if(Array.isArray(F)){let B=P.groups;for(let z=0,J=B.length;z<J;z++){let G=B[z],Y=F[G.materialIndex];if(Y&&Y.visible){let ne=b(E,Y,T,A);E.onBeforeShadow(n,E,v,y,P,ne,G),n.renderBufferDirect(y,null,P,ne,E,G),E.onAfterShadow(n,E,v,y,P,ne,G)}}}else if(F.visible){let B=b(E,F,T,A);E.onBeforeShadow(n,E,v,y,P,B,null),n.renderBufferDirect(y,null,P,B,E,null),E.onAfterShadow(n,E,v,y,P,B,null)}}let N=E.children;for(let P=0,F=N.length;P<F;P++)S(N[P],v,y,T,w,A)}function M(E){E.target.removeEventListener("dispose",M);for(let y in c){let T=c[y],w=E.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function qw(n,e){function t(){let O=!1,te=new kt,j=null,de=new kt(0,0,0,0);return{setMask:function(ce){j!==ce&&!O&&(n.colorMask(ce,ce,ce,ce),j=ce)},setLocked:function(ce){O=ce},setClear:function(ce,ue,Pe,Ye,ae){ae===!0&&(ce*=Ye,ue*=Ye,Pe*=Ye),te.set(ce,ue,Pe,Ye),de.equals(te)===!1&&(n.clearColor(ce,ue,Pe,Ye),de.copy(te))},reset:function(){O=!1,j=null,de.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,j=null,de=null,ce=null;return{setReversed:function(ue){if(te!==ue){let Pe=e.get("EXT_clip_control");ue?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=ue;let Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return te},setTest:function(ue){ue?le(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ue){j!==ue&&!O&&(n.depthMask(ue),j=ue)},setFunc:function(ue){if(te&&(ue=Mg[ue]),de!==ue){switch(ue){case ec:n.depthFunc(n.NEVER);break;case tc:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case rc:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=ue}},setLocked:function(ue){O=ue},setClear:function(ue){ce!==ue&&(ce=ue,te&&(ue=1-ue),n.clearDepth(ue))},reset:function(){O=!1,j=null,de=null,ce=null,te=!1}}}function s(){let O=!1,te=null,j=null,de=null,ce=null,ue=null,Pe=null,Ye=null,ae=null;return{setTest:function(Ne){O||(Ne?le(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ne){te!==Ne&&!O&&(n.stencilMask(Ne),te=Ne)},setFunc:function(Ne,qe,ve){(j!==Ne||de!==qe||ce!==ve)&&(n.stencilFunc(Ne,qe,ve),j=Ne,de=qe,ce=ve)},setOp:function(Ne,qe,ve){(ue!==Ne||Pe!==qe||Ye!==ve)&&(n.stencilOp(Ne,qe,ve),ue=Ne,Pe=qe,Ye=ve)},setLocked:function(Ne){O=Ne},setClear:function(Ne){ae!==Ne&&(n.clearStencil(Ne),ae=Ne)},reset:function(){O=!1,te=null,j=null,de=null,ce=null,ue=null,Pe=null,Ye=null,ae=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,S=null,M=null,E=null,v=null,y=new Oe(0,0,0),T=0,w=!1,A=null,R=null,N=null,P=null,F=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=J>=2);let Y=null,ne={},ye=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),K=new kt().fromArray(ye),se=new kt().fromArray(we);function re(O,te,j,de){let ce=new Uint8Array(4),ue=n.createTexture();n.bindTexture(O,ue),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<j;Pe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(te+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ue}let xe={};xe[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(n.DEPTH_TEST),o.setFunc(jr),dn(!1),Mt(Sf),le(n.CULL_FACE),Vt(or);function le(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function De(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ut(O,te){return f[O]!==te?(n.bindFramebuffer(O,te),f[O]=te,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Re(O,te){let j=p,de=!1;if(O){j=d.get(te),j===void 0&&(j=[],d.set(te,j));let ce=O.textures;if(j.length!==ce.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Pe=ce.length;ue<Pe;ue++)j[ue]=n.COLOR_ATTACHMENT0+ue;j.length=ce.length,de=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,de=!0);de&&n.drawBuffers(j)}function Xe(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let rt={[ar]:n.FUNC_ADD,[Xm]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};rt[qm]=n.MIN,rt[Ym]=n.MAX;let $e={[Zm]:n.ZERO,[Km]:n.ONE,[Jm]:n.SRC_COLOR,[Tf]:n.SRC_ALPHA,[ig]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[jm]:n.ONE_MINUS_SRC_COLOR,[Ef]:n.ONE_MINUS_SRC_ALPHA,[ng]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[sg]:n.CONSTANT_COLOR,[rg]:n.ONE_MINUS_CONSTANT_COLOR,[og]:n.CONSTANT_ALPHA,[ag]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(O,te,j,de,ce,ue,Pe,Ye,ae,Ne){if(O===or){g===!0&&(De(n.BLEND),g=!1);return}if(g===!1&&(le(n.BLEND),g=!0),O!==Wm){if(O!==m||Ne!==w){if((_!==ar||M!==ar)&&(n.blendEquation(n.FUNC_ADD),_=ar,M=ar),Ne)switch(O){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bf:n.blendFunc(n.ONE,n.ONE);break;case Mf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",O);break}else switch(O){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mf:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",O);break}b=null,S=null,E=null,v=null,y.set(0,0,0),T=0,m=O,w=Ne}return}ce=ce||te,ue=ue||j,Pe=Pe||de,(te!==_||ce!==M)&&(n.blendEquationSeparate(rt[te],rt[ce]),_=te,M=ce),(j!==b||de!==S||ue!==E||Pe!==v)&&(n.blendFuncSeparate($e[j],$e[de],$e[ue],$e[Pe]),b=j,S=de,E=ue,v=Pe),(Ye.equals(y)===!1||ae!==T)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ae),y.copy(Ye),T=ae),m=O,w=!1}function Ut(O,te){O.side===cn?De(n.CULL_FACE):le(n.CULL_FACE);let j=O.side===_n;te&&(j=!j),dn(j),O.blending===ho&&O.transparent===!1?Vt(or):Vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;a.setTest(de),de&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),sn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function dn(O){A!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),A=O)}function Mt(O){O!==Hm?(le(n.CULL_FACE),O!==R&&(O===Sf?n.cullFace(n.BACK):O===Vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),R=O}function Ii(O){O!==N&&(z&&n.lineWidth(O),N=O)}function sn(O,te,j){O?(le(n.POLYGON_OFFSET_FILL),(P!==te||F!==j)&&(P=te,F=j,o.getReversed()&&(te=-te,j=-j),n.polygonOffset(te,j))):De(n.POLYGON_OFFSET_FILL)}function ti(O){O?le(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function ni(O){O===void 0&&(O=n.TEXTURE0+B-1),Y!==O&&(n.activeTexture(O),Y=O)}function ii(O,te,j){j===void 0&&(Y===null?j=n.TEXTURE0+B-1:j=Y);let de=ne[j];de===void 0&&(de={type:void 0,texture:void 0},ne[j]=de),(de.type!==O||de.texture!==te)&&(Y!==j&&(n.activeTexture(j),Y=j),n.bindTexture(O,te||xe[O]),de.type=O,de.texture=te)}function V(){let O=ne[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function si(){try{n.compressedTexImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ft(){try{n.compressedTexImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function _e(){try{n.texSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Kt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function Ve(){try{n.texStorage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function D(){try{n.texStorage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function C(){try{n.texImage2D(...arguments)}catch(O){Be("WebGLState:",O)}}function $(){try{n.texImage3D(...arguments)}catch(O){Be("WebGLState:",O)}}function oe(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ie(O,te){u[O]!==te&&(n.pixelStorei(O,te),u[O]=te)}function he(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function me(O){se.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function Q(O,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let de=j.get(O);de===void 0&&(de=n.getUniformBlockIndex(te,O.name),n.uniformBlockBinding(te,de,de),j.set(O,de))}function ee(O,te,j){let ce=c.get(te).get(O);l[ce]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,j),l[ce]=j)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,ne={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,S=null,M=null,E=null,v=null,y=new Oe(0,0,0),T=0,w=!1,A=null,R=null,N=null,P=null,F=null,K.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:De,bindFramebuffer:ut,drawBuffers:Re,useProgram:Xe,setBlending:Vt,setMaterial:Ut,setFlipSided:dn,setCullFace:Mt,setLineWidth:Ii,setPolygonOffset:sn,setScissorTest:ti,activeTexture:ni,bindTexture:ii,unbindTexture:V,compressedTexImage2D:si,compressedTexImage3D:Ft,texImage2D:C,texImage3D:$,pixelStorei:ie,getParameter:oe,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Ve,texStorage3D:D,texSubImage2D:Ot,texSubImage3D:_e,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Fe,scissor:he,viewport:me,reset:fe}}function Yw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,C){return g?new OffscreenCanvas(D,C):sa("canvas")}function _(D,C,$){let oe=1,ie=Ve(D);if((ie.width>$||ie.height>$)&&(oe=$/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let he=Math.floor(oe*ie.width),me=Math.floor(oe*ie.height);f===void 0&&(f=m(he,me));let Q=C?m(he,me):f;return Q.width=he,Q.height=me,Q.getContext("2d").drawImage(D,0,0,he,me),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+me+")."),Q}else return"data"in D&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function b(D){return D.generateMipmaps}function S(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,C,$,oe,ie,he=!1){if(D!==null){if(n[D]!==void 0)return n[D];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=C;if(C===n.RED&&($===n.FLOAT&&(Q=n.R32F),$===n.HALF_FLOAT&&(Q=n.R16F),$===n.UNSIGNED_BYTE&&(Q=n.R8),$===n.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),$===n.SHORT&&me&&(Q=me.R16_SNORM_EXT)),C===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(Q=n.R8UI),$===n.UNSIGNED_SHORT&&(Q=n.R16UI),$===n.UNSIGNED_INT&&(Q=n.R32UI),$===n.BYTE&&(Q=n.R8I),$===n.SHORT&&(Q=n.R16I),$===n.INT&&(Q=n.R32I)),C===n.RG&&($===n.FLOAT&&(Q=n.RG32F),$===n.HALF_FLOAT&&(Q=n.RG16F),$===n.UNSIGNED_BYTE&&(Q=n.RG8),$===n.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),$===n.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),C===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(Q=n.RG8UI),$===n.UNSIGNED_SHORT&&(Q=n.RG16UI),$===n.UNSIGNED_INT&&(Q=n.RG32UI),$===n.BYTE&&(Q=n.RG8I),$===n.SHORT&&(Q=n.RG16I),$===n.INT&&(Q=n.RG32I)),C===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),$===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),$===n.UNSIGNED_INT&&(Q=n.RGB32UI),$===n.BYTE&&(Q=n.RGB8I),$===n.SHORT&&(Q=n.RGB16I),$===n.INT&&(Q=n.RGB32I)),C===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),$===n.UNSIGNED_INT&&(Q=n.RGBA32UI),$===n.BYTE&&(Q=n.RGBA8I),$===n.SHORT&&(Q=n.RGBA16I),$===n.INT&&(Q=n.RGBA32I)),C===n.RGB&&($===n.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),$===n.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),C===n.RGBA){let ee=he?ia:et.getTransfer(ie);$===n.FLOAT&&(Q=n.RGBA32F),$===n.HALF_FLOAT&&(Q=n.RGBA16F),$===n.UNSIGNED_BYTE&&(Q=ee===_t?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),$===n.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(D,C){let $;return D?C===null||C===yi||C===cr?$=n.DEPTH24_STENCIL8:C===vi?$=n.DEPTH32F_STENCIL8:C===fo&&($=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===yi||C===cr?$=n.DEPTH_COMPONENT24:C===vi?$=n.DEPTH_COMPONENT32F:C===fo&&($=n.DEPTH_COMPONENT16),$}function y(D,C){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==Nn?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function T(D){let C=new WeakRef(D);i.get(D).__ref=C,p.add(C),x.register(D,C,C)}function w(D){let C=i.get(D).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function A(D){N(D.target)}function R(D){P(D.target)}function N(D){D.removeEventListener("dispose",A),w(D),B(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function P(D){D.removeEventListener("dispose",R),w(D),J(D)}function F(){for(let D of p){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):N(C))}p.clear(),u.clear()}function B(D){let C=i.get(D);if(C.__webglInit===void 0)return;let $=D.source,oe=d.get($);if(oe){let ie=oe[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(D),Object.keys(oe).length===0&&d.delete($)}i.remove(D)}function z(D){let C=i.get(D);n.deleteTexture(C.__webglTexture);let $=D.source,oe=d.get($);delete oe[C.__cacheKey],o.memory.textures--}function J(D){let C=i.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&N($),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let he=0;he<C.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(C.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)n.deleteFramebuffer(C.__webglFramebuffer[ie]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let oe=D.textures;for(let ie=0,he=oe.length;ie<he;ie++){let me=i.get(oe[ie]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(oe[ie])}i.remove(D)}let G=0;function Y(){G=0}function ne(){return G}function ye(D){G=D}function we(){let D=G;return D>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function K(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function se(D,C){let $=i.get(D);if(D.isVideoTexture&&Kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let oe=D.image;if(oe===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut($,D,C);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+C)}function re(D,C){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ut($,D,C);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+C)}function xe(D,C){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ut($,D,C);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+C)}function le(D,C){let $=i.get(D);if(D.version>0&&$.__version!==D.version){dn($,D,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+C)}let De={[ac]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},ut={[ln]:n.NEAREST,[hg]:n.NEAREST_MIPMAP_NEAREST,[Aa]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Nc]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},Re={[pg]:n.NEVER,[Xf]:n.ALWAYS,[mg]:n.LESS,[Gf]:n.LEQUAL,[gg]:n.EQUAL,[Wf]:n.GEQUAL,[_g]:n.GREATER,[xg]:n.NOTEQUAL};function Xe(D,C){if(C.type===vi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Nn||C.magFilter===Nc||C.magFilter===Aa||C.magFilter===rs||C.minFilter===Nn||C.minFilter===Nc||C.minFilter===Aa||C.minFilter===rs)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,De[C.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,De[C.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,De[C.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ut[C.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ut[C.minFilter]),C.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Re[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ln||C.minFilter!==Aa&&C.minFilter!==rs||C.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function rt(D,C){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",A),T(C));let oe=C.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let he=K(C);if(he!==D.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ie[he].usedTimes++;let me=ie[D.__cacheKey];me!==void 0&&(ie[D.__cacheKey].usedTimes--,me.usedTimes===0&&z(C)),D.__cacheKey=he,D.__webglTexture=ie[he].texture}return $}function $e(D,C,$){return Math.floor(Math.floor(D/$)/C)}function Vt(D,C,$,oe){let he=D.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,$,oe,C.data);else{he.sort((O,te)=>O.start-te.start);let me=0;for(let O=1;O<he.length;O++){let te=he[me],j=he[O],de=te.start+te.count,ce=$e(j.start,C.width,4),ue=$e(te.start,C.width,4);j.start<=de+1&&ce===ue&&$e(j.start+j.count-1,C.width,4)===ce?te.count=Math.max(te.count,j.start+j.count-te.start):(++me,he[me]=j)}he.length=me+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let O=0,te=he.length;O<te;O++){let j=he[O],de=Math.floor(j.start/4),ce=Math.ceil(j.count/4),ue=de%C.width,Pe=Math.floor(de/C.width),Ye=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,ue,Pe,Ye,ae,$,oe,C.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Ut(D,C,$){let oe=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=n.TEXTURE_3D);let ie=rt(D,C),he=C.source;t.bindTexture(oe,D.__webglTexture,n.TEXTURE0+$);let me=i.get(he);if(he.version!==me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ae=et.getPrimaries(et.workingColorSpace),Ne=C.colorSpace===as?null:et.getPrimaries(C.colorSpace),qe=C.colorSpace===as||ae===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let ee=_(C.image,!1,s.maxTextureSize);ee=Fe(C,ee);let fe=r.convert(C.format,C.colorSpace),O=r.convert(C.type),te=E(C.internalFormat,fe,O,C.normalized,C.colorSpace,C.isVideoTexture);Xe(oe,C);let j,de=C.mipmaps,ce=C.isVideoTexture!==!0,ue=me.__version===void 0||ie===!0,Pe=he.dataReady,Ye=y(C,ee);if(C.isDepthTexture)te=v(C.format===os,C.type),ue&&(ce?t.texStorage2D(n.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,O,null));else if(C.isDataTexture)if(de.length>0){ce&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,O,j.data):t.texImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,fe,O,j.data);C.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,ee.width,ee.height),Pe&&Vt(C,ee,fe,O)):t.texImage2D(n.TEXTURE_2D,0,te,ee.width,ee.height,0,fe,O,ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,te,de[0].width,de[0].height,ee.depth);for(let ae=0,Ne=de.length;ae<Ne;ae++)if(j=de[ae],C.format!==bi)if(fe!==null)if(ce){if(Pe)if(C.layerUpdates.size>0){let qe=ed(j.width,j.height,C.format,C.type);for(let ve of C.layerUpdates){let yt=j.data.subarray(ve*qe/j.data.BYTES_PER_ELEMENT,(ve+1)*qe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ve,j.width,j.height,1,fe,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,ee.depth,fe,O,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,te,j.width,j.height,ee.depth,0,fe,O,j.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,te,de[0].width,de[0].height);for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],C.format!==bi?fe!==null?ce?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,j.width,j.height,fe,O,j.data):t.texImage2D(n.TEXTURE_2D,ae,te,j.width,j.height,0,fe,O,j.data)}else if(C.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,te,ee.width,ee.height,ee.depth),Pe)if(C.layerUpdates.size>0){let ae=ed(ee.width,ee.height,C.format,C.type);for(let Ne of C.layerUpdates){let qe=ee.data.subarray(Ne*ae/ee.data.BYTES_PER_ELEMENT,(Ne+1)*ae/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,ee.width,ee.height,1,fe,O,qe)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,O,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,fe,O,ee.data);else if(C.isData3DTexture)ce?(ue&&t.texStorage3D(n.TEXTURE_3D,Ye,te,ee.width,ee.height,ee.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,O,ee.data)):t.texImage3D(n.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,fe,O,ee.data);else if(C.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(n.TEXTURE_2D,Ye,te,ee.width,ee.height);else{let ae=ee.width,Ne=ee.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(n.TEXTURE_2D,qe,te,ae,Ne,0,fe,O,null),ae>>=1,Ne>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),u.add(C),ae.onpaint=Ne=>{let qe=Ne.changedElements;for(let ve of u)qe.includes(ve.image)&&(ve.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{let qe=n.RGBA,ve=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,qe,ve,yt,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ce&&ue){let ae=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Ye,te,ae.width,ae.height)}for(let ae=0,Ne=de.length;ae<Ne;ae++)j=de[ae],ce?Pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,O,j):t.texImage2D(n.TEXTURE_2D,ae,te,fe,O,j);C.generateMipmaps=!1}else if(ce){if(ue){let ae=Ve(ee);t.texStorage2D(n.TEXTURE_2D,Ye,te,ae.width,ae.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,O,ee)}else t.texImage2D(n.TEXTURE_2D,0,te,fe,O,ee);b(C)&&C.mipmapsAutoUpdate===!0&&S(oe),me.__version=he.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function dn(D,C,$){if(C.image.length!==6)return;let oe=rt(D,C),ie=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+$);let he=i.get(ie);if(ie.version!==he.__version||oe===!0){t.activeTexture(n.TEXTURE0+$);let me=et.getPrimaries(et.workingColorSpace),Q=C.colorSpace===as?null:et.getPrimaries(C.colorSpace),ee=C.colorSpace===as||me===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let fe=C.isCompressedTexture||C.image[0].isCompressedTexture,O=C.image[0]&&C.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!fe&&!O?te[ve]=_(C.image[ve],!0,s.maxCubemapSize):te[ve]=O?C.image[ve].image:C.image[ve],te[ve]=Fe(C,te[ve]);let j=te[0],de=r.convert(C.format,C.colorSpace),ce=r.convert(C.type),ue=E(C.internalFormat,de,ce,C.normalized,C.colorSpace),Pe=C.isVideoTexture!==!0,Ye=he.__version===void 0||oe===!0,ae=ie.dataReady,Ne=y(C,j);Xe(n.TEXTURE_CUBE_MAP,C);let qe;if(C.isDepthTexture){if(ue=v(C.format===os,C.type),Ye)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,j.width,j.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,j.width,j.height,0,de,ce,null)}else if(fe){Pe&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ue,j.width,j.height);for(let ve=0;ve<6;ve++){qe=te[ve].mipmaps;for(let yt=0;yt<qe.length;yt++){let rn=qe[yt];C.format!==bi?de!==null?Pe?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt,0,0,rn.width,rn.height,de,rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt,ue,rn.width,rn.height,0,rn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt,0,0,rn.width,rn.height,de,ce,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt,ue,rn.width,rn.height,0,de,ce,rn.data)}}}else{if(qe=C.mipmaps,Pe&&Ye){qe.length>0&&Ne++;let ve=Ve(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(O){Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,de,ce,te[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,te[ve].width,te[ve].height,0,de,ce,te[ve].data);for(let yt=0;yt<qe.length;yt++){let ys=qe[yt].image[ve].image;Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt+1,0,0,ys.width,ys.height,de,ce,ys.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt+1,ue,ys.width,ys.height,0,de,ce,ys.data)}}else{Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de,ce,te[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,de,ce,te[ve]);for(let yt=0;yt<qe.length;yt++){let rn=qe[yt];Pe?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt+1,0,0,de,ce,rn.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,yt+1,ue,de,ce,rn.image[ve])}}}b(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),he.__version=ie.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Mt(D,C,$,oe,ie,he){let me=r.convert($.format,$.colorSpace),Q=r.convert($.type),ee=E($.internalFormat,me,Q,$.normalized,$.colorSpace),fe=i.get(C),O=i.get($);if(O.__renderTarget=C,!fe.__hasExternalTextures){let te=Math.max(1,C.width>>he),j=Math.max(1,C.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,ee,te,j,C.depth,0,me,Q,null):t.texImage2D(ie,he,ee,te,j,0,me,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),_e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,O.__webglTexture,0,Ot(C)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,O.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ii(D,C,$){if(n.bindRenderbuffer(n.RENDERBUFFER,D),C.depthBuffer){let oe=C.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,he=v(C.stencilBuffer,ie),me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(C),he,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(C),he,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,he,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,D)}else{let oe=C.textures;for(let ie=0;ie<oe.length;ie++){let he=oe[ie],me=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=E(he.internalFormat,me,Q,he.normalized,he.colorSpace);_e(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot(C),ee,C.width,C.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot(C),ee,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ee,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function sn(D,C,$){let oe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(C.depthTexture);ie.__renderTarget=C;let he=oe?C.depthTexture.image[0]:C.depthTexture.image;(!ie.__webglTexture||he.width!==C.width||he.height!==C.height)&&(he.width=C.width,he.height=C.height,C.depthTexture.needsUpdate=!0),oe?le(C.depthTexture,0):se(C.depthTexture,0);let me=ie.__webglTexture,Q=Ot(C),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,fe=C.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===es)_e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,me,0);else if(C.depthTexture.format===os)_e(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,me,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(D){let C=i.get(D),$=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let oe=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){let ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=oe}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if($)for(let oe=0;oe<6;oe++)sn(C.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?sn(C.__webglFramebuffer[0],D,0):sn(C.__webglFramebuffer,D,0);else if($){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ii(C.__webglDepthbuffer[oe],D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ii(C.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(D,C,$){let oe=i.get(D);C!==void 0&&Mt(oe.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ti(D)}function ii(D){let C=D.texture,$=i.get(D),oe=i.get(C);D.addEventListener("dispose",R),T(D);let ie=D.textures,he=D.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=C.version,o.memory.textures++),he){$.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0){$.__webglFramebuffer[Q]=[];for(let ee=0;ee<C.mipmaps.length;ee++)$.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else $.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(C.mipmaps.length>0){$.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)$.__webglFramebuffer[Q]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(me)for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=i.get(ie[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&_e(D)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];$.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Q]);let fe=r.convert(ee.format,ee.colorSpace),O=r.convert(ee.type),te=E(ee.internalFormat,fe,O,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),j=Ot(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,te,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,$.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ii($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0)for(let ee=0;ee<C.mipmaps.length;ee++)Mt($.__webglFramebuffer[Q][ee],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Mt($.__webglFramebuffer[Q],D,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,ee=ie.length;Q<ee;Q++){let fe=ie[Q],O=i.get(fe),te=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,O.__webglTexture),Xe(te,fe),Mt($.__webglFramebuffer,D,fe,n.COLOR_ATTACHMENT0+Q,te,0),b(fe)&&S(te)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Xe(Q,C),C.mipmaps.length>0)for(let ee=0;ee<C.mipmaps.length;ee++)Mt($.__webglFramebuffer[ee],D,C,n.COLOR_ATTACHMENT0,Q,ee);else Mt($.__webglFramebuffer,D,C,n.COLOR_ATTACHMENT0,Q,0);b(C)?S(Q):C.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ti(D)}function V(D){let C=D.textures;for(let $=0,oe=C.length;$<oe;$++){let ie=C[$];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let he=M(D),me=i.get(ie).__webglTexture;t.bindTexture(he,me),S(he),t.unbindTexture()}}}let si=[];function Ft(D){if(D.samples>0){if(_e(D)===!1){let C=D.textures,$=D.width,oe=D.height,ie=n.COLOR_BUFFER_BIT,he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(D),Q=C.length>1;if(Q)for(let fe=0;fe<C.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<C.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let O=i.get(C[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,$,oe,0,0,$,oe,ie,n.NEAREST),l===!0&&(si.length=0,si.push(n.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&si.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,si))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<C.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let O=i.get(C[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Ot(D){return Math.min(s.maxSamples,D.samples)}function _e(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Kt(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function Fe(D,C){let $=D.colorSpace,oe=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==na&&$!==as&&(et.getTransfer($)===_t?(oe!==bi||ie!==zn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",$)),C}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=we,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=ye,this.setTexture2D=se,this.setTexture2DArray=re,this.setTexture3D=xe,this.setTextureCube=le,this.rebindTextures=ni,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_e,this.dispose=F}function Zw(n,e){function t(i,s=as){let r,o=et.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return n.BYTE;if(i===Of)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===zf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===bi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Vf)return n.RED;if(i===Bc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===zc)return n.RGBA_INTEGER;if(i===Ca||i===Ra||i===Ia||i===Pa)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Vc||i===Gc||i===Wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===$c||i===qc||i===Yc||i===Zc||i===La||i===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xc||i===$c)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yc)return r.COMPRESSED_R11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===La)return r.COMPRESSED_RG11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jc||i===jc||i===Qc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ch)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uh||i===fh||i===dh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uh)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ph||i===mh||i===Da||i===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Kw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ni({vertexShader:Kw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kn(new da(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new pd,m={},_=t.getContextAttributes(),b=null,S=null,M=[],E=[],v=new Ce,y=null,T=null,w=new Dn;w.viewport=new kt;let A=new Dn;A.viewport=new kt;let R=[w,A],N=new Ic,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=M[K];return se===void 0&&(se=new so,M[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=M[K];return se===void 0&&(se=new so,M[K]=se),se.getGripSpace()},this.getHand=function(K){let se=M[K];return se===void 0&&(se=new so,M[K]=se),se.getHandSpace()};function B(K){let se=E.indexOf(K.inputSource);if(se===-1)return;let re=M[se];re!==void 0&&(re.update(K.inputSource,K.frame,c||o),re.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let K=0;K<M.length;K++){let se=E[K];se!==null&&(E[K]=null,M[K].disconnect(se))}P=null,F=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,S=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),T!==null){let K=T.camera;K.fov=T.fov,K.zoom=T.zoom,K.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,xe=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?os:es,xe=_.stencil?cr:yi);let De={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $n(f.textureWidth,f.textureHeight,{format:bi,type:zn,depthTexture:new ss(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new $n(d.framebufferWidth,d.framebufferHeight,{format:bi,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let se=0;se<K.removed.length;se++){let re=K.removed[se],xe=E.indexOf(re);xe>=0&&(E[xe]=null,M[xe].disconnect(re))}for(let se=0;se<K.added.length;se++){let re=K.added[se],xe=E.indexOf(re);if(xe===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(re),xe=De;break}else if(E[De]===null){E[De]=re,xe=De;break}if(xe===-1)break}let le=M[xe];le&&le.connect(re)}}function G(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,re=K.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(re=g.depthFar)),N.near=A.near=w.near=se,N.far=A.far=w.far=re,(P!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=K.layers.mask|6,w.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let xe=K.parent,le=N.cameras;G(N,xe);for(let De=0;De<le.length;De++)G(le[De],xe);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&K.isPerspectiveCamera&&(T={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,N,xe)};function Y(K,se,re){re===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=to*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(K){return m[K]};let ne=null;function ye(K,se){if(h=se.getViewerPose(c||o),p=se,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let xe=!1;re.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let Re=0;Re<re.length;Re++){let Xe=re[Re],rt=null;if(d!==null)rt=d.getViewport(Xe);else{let Vt=u.getViewSubImage(f,Xe);rt=Vt.viewport,Re===0&&(e.setRenderTargetTextures(S,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(S))}let $e=R[Re];$e===void 0&&($e=new Dn,$e.layers.enable(Re),$e.viewport=new kt,R[Re]=$e),$e.matrix.fromArray(Xe.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Xe.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(rt.x,rt.y,rt.width,rt.height),Re===0&&(N.matrix.copy($e.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push($e)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Re=u.getDepthInformation(re[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,s.renderState)}if(le&&le.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Re=0;Re<re.length;Re++){let Xe=re[Re].camera;if(Xe){let rt=m[Xe];rt||(rt=new ua,m[Xe]=rt);let $e=u.getCameraImage(Xe);rt.sourceTexture=$e}}}}for(let re=0;re<M.length;re++){let xe=E[re],le=M[re];xe!==null&&le!==void 0&&le.update(xe,se,c||o)}ne&&ne(K,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let we=new Jg;we.setAnimationLoop(ye),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}},jw=new ke,a0=new He;a0.set(-1,0,0,0,1,0,0,0,1);function Qw(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Jf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(jw.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(a0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eT(n,e,t,i){let s={},r={};function o(_,b){let S=b.program;i.uniformBlockBinding(_,S,s[_.id])}function a(_,b){let S=s[_.id];S===void 0&&(p(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let M=b.program;i.updateUBOMapping(_,M);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let b=n.createBuffer(),S=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,v=S.length;E<v;E++){let y=S[E];if(Array.isArray(y))for(let T=0,w=y.length;T<w;T++)h(y[T],E,T,M);else h(y,E,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,S,M){if(f(_,b,S,M)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let T=0;T<v.length;T++){let w=v[T],A=x(w,!0);u(w,_.__data,y),y+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function f(_,b,S,M){let E=_.value,v=b+"_"+S;if(Array.isArray(E)){M[v]===void 0&&(M[v]=[]);let y=M[v],T=!1;for(let w=0;w<E.length;w++)d(E[w],y,w)===!0&&(T=!0);return T}return d(E,M,v)}function d(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let M=b[S];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let b=_.uniforms,S=0,M=16;for(let v=0,y=b.length;v<y;v++){let T=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,A=T.length;w<A;w++){let R=T[w],N=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(b[v])||Array.isArray(R.value),F=S;for(let z=0,J=N.length;z<J;z++){let G=N[z],Y=x(G,P),ne=S%M,ye=ne%Y.boundary,we=ne+ye;S+=ye,we!==0&&M-we<Y.storage&&(S+=M-we),z===0&&(F=S),S+=Y.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((S-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let E=S%M;return E>0&&(S+=M-E),_.__size=S,_.__cache={},this}function x(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}var tT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function nT(){return Fi===null&&(Fi=new dc(tT,16,16,Ps,Si),Fi.name="DFG_LUT",Fi.minFilter=Nn,Fi.magFilter=Nn,Fi.wrapS=Li,Fi.wrapT=Li,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Sh=class{constructor(e={}){let{canvas:t=vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=zn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,g=new Set([zc,kc,Bc]),m=new Set([zn,yi,fo,cr,Fc,Oc]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},M=null,E=null,v=[],y=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,R=null,N=null,P=null,F=null;this._outputColorSpace=Ln;let B=0,z=0,J=null,G=-1,Y=null,ne=new kt,ye=new kt,we=null,K=new Oe(0),se=0,re=t.width,xe=t.height,le=1,De=null,ut=null,Re=new kt(0,0,re,xe),Xe=new kt(0,0,re,xe),rt=!1,$e=new Es,Vt=new pc,Ut=!1,dn=!1,Mt=new ke,Ii=new L,sn=new kt,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ni=!1;function ii(){return J===null?le:1}let V=i;function si(I,k){return t.getContext(I,k)}let Ft,Ot,_e,Kt,Fe,Ve,D,C,$,oe,ie,he,me,Q,ee,fe,O,te,j,de,ce,ue,Pe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),V===null){let k="webgl2";if(V=si(k,I),V===null)throw si(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(I){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be("WebGLRenderer: "+I.message),I}function Ye(){Ft=new dM(V),Ft.init(),ce=new Zw(V,Ft),Ot=new nM(V,Ft,e,ce),_e=new qw(V,Ft),Ot.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),N=V.createFramebuffer(),P=V.createFramebuffer(),F=V.createFramebuffer(),Kt=new gM(V),Fe=new Dw,Ve=new Yw(V,Ft,_e,Fe,Ot,ce,Kt),D=new fM(w),C=new xv(V),ue=new eM(V,C),$=new pM(V,C,Kt,ue),oe=new xM(V,$,C,ue,Kt),te=new _M(V,Ot,Ve),ee=new iM(Fe),ie=new Lw(w,D,Ft,Ot,ue,ee),he=new Qw(w,Fe),me=new Uw,Q=new Hw(Ft),O=new Qb(w,D,_e,oe,p,l),fe=new $w(w,oe,Ot),Pe=new eT(V,Kt,Ot,_e),j=new tM(V,Ft,Kt),de=new mM(V,Ft,Kt),Kt.programs=ie.programs,w.capabilities=Ot,w.extensions=Ft,w.properties=Fe,w.renderLists=me,w.shadowMap=fe,w.state=_e,w.info=Kt}x!==zn&&(T=new vM(x,t.width,t.height,a,s,r));let ae=new md(w,V);this.xr=ae,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(I){I!==void 0&&(le=I,this.setSize(re,xe,!1))},this.getSize=function(I){return I.set(re,xe)},this.setSize=function(I,k,Z=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}re=I,xe=k,t.width=Math.floor(I*le),t.height=Math.floor(k*le),Z===!0&&(t.style.width=I+"px",t.style.height=k+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,k)},this.getDrawingBufferSize=function(I){return I.set(re*le,xe*le).floor()},this.setDrawingBufferSize=function(I,k,Z){re=I,xe=k,le=Z,t.width=Math.floor(I*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,I,k)},this.setEffects=function(I){if(x===zn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let k=0;k<I.length;k++)if(I[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ne)},this.getViewport=function(I){return I.copy(Re)},this.setViewport=function(I,k,Z,X){I.isVector4?Re.set(I.x,I.y,I.z,I.w):Re.set(I,k,Z,X),_e.viewport(ne.copy(Re).multiplyScalar(ii()).round())},this.getScissor=function(I){return I.copy(Xe)},this.setScissor=function(I,k,Z,X){I.isVector4?Xe.set(I.x,I.y,I.z,I.w):Xe.set(I,k,Z,X),_e.scissor(ye.copy(Xe).multiplyScalar(ii()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){_e.setScissorTest(rt=I)},this.setOpaqueSort=function(I){De=I},this.setTransparentSort=function(I){ut=I},this.getClearColor=function(I){return I.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(I=!0,k=!0,Z=!0){let X=0;if(I){let q=!1;if(J!==null){let ge=J.texture.format;q=g.has(ge)}if(q){let ge=J.texture.type,Te=m.has(ge),pe=O.getClearColor(),be=O.getClearAlpha(),Ie=pe.r,Ge=pe.g,je=pe.b;Te?(_[0]=Ie,_[1]=Ge,_[2]=je,_[3]=be,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Ie,b[1]=Ge,b[2]=je,b[3]=be,V.clearBufferiv(V.COLOR,0,b))}else X|=V.COLOR_BUFFER_BIT}k&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),O.dispose(),me.dispose(),Q.dispose(),Ve.dispose(),Fe.dispose(),D.dispose(),oe.dispose(),$.dispose(),ue.dispose(),Pe.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",jp),ae.removeEventListener("sessionend",Qp),Ys.stop()};function Ne(I){I.preventDefault(),qf("WebGLRenderer: Context Lost."),A=!0}function qe(){qf("WebGLRenderer: Context Restored."),A=!1;let I=Kt.autoReset,k=fe.enabled,Z=fe.autoUpdate,X=fe.needsUpdate,q=fe.type;Ye(),Kt.autoReset=I,fe.enabled=k,fe.autoUpdate=Z,fe.needsUpdate=X,fe.type=q}function ve(I){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function yt(I){let k=I.target;k.removeEventListener("dispose",yt),rn(k)}function rn(I){ys(I),Fe.remove(I)}function ys(I){let k=Fe.get(I).programs;k!==void 0&&(k.forEach(function(Z){ie.releaseProgram(Z)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,k,Z,X,q,ge){k===null&&(k=ti);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=sy(I,k,Z,X,q);_e.setMaterial(X,Te);let be=Z.index,Ie=1;if(X.wireframe===!0){if(be=$.getWireframeAttribute(Z),be===void 0)return;Ie=2}let Ge=Z.drawRange,je=Z.attributes.position,Ee=Ge.start*Ie,Qe=(Ge.start+Ge.count)*Ie;ge!==null&&(Ee=Math.max(Ee,ge.start*Ie),Qe=Math.min(Qe,(ge.start+ge.count)*Ie)),be!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,be.count)):je!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,je.count));let $t=Qe-Ee;if($t<0||$t===1/0)return;ue.setup(q,X,pe,Z,be);let Ct,Tt=j;if(be!==null&&(Ct=C.get(be),Tt=de,Tt.setIndex(Ct)),q.isMesh)X.wireframe===!0?(_e.setLineWidth(X.wireframeLinewidth*ii()),Tt.setMode(V.LINES)):Tt.setMode(V.TRIANGLES);else if(q.isLine){let Mn=X.linewidth;Mn===void 0&&(Mn=1),_e.setLineWidth(Mn*ii()),q.isLineSegments?Tt.setMode(V.LINES):q.isLineLoop?Tt.setMode(V.LINE_LOOP):Tt.setMode(V.LINE_STRIP)}else q.isPoints?Tt.setMode(V.POINTS):q.isSprite&&Tt.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Mn=q._multiDrawStarts,Ae=q._multiDrawCounts,Pn=q._multiDrawCount,ft=be?C.get(be).bytesPerElement:1,Zs=Fe.get(X).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Zs.setValue(V,"_gl_DrawID",wn),Tt.render(Mn[wn]/ft,Ae[wn])}else if(q.isInstancedMesh)Tt.renderInstances(Ee,$t,q.count);else if(Z.isInstancedBufferGeometry){let Mn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,Mn);Tt.renderInstances(Ee,$t,Ae)}else Tt.render(Ee,$t)};function Jp(I,k,Z,X){R!==null&&I.isNodeMaterial&&R.setObject(X,I),Ut===!0&&ee.setState(I,Z,!1),I.transparent===!0&&I.side===cn&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,qo(I,k,X),I.side=xi,I.needsUpdate=!0,qo(I,k,X),I.side=cn):qo(I,k,X)}this.compile=function(I,k,Z=null){Z===null&&(Z=I),R!==null&&R.renderStart(I,k,Z),E=Q.get(Z),E.init(k),y.push(E),Z.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),I!==Z&&I.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),dn=this.localClippingEnabled,Ut=ee.init(this.clippingPlanes,dn),Ut===!0&&ee.setGlobalState(this.clippingPlanes,k),R!==null&&fe.render(E.state.shadowsArray,Z,k);let X=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ge=q.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let pe=ge[Te];Jp(pe,Z,k,q),X.add(pe)}else Jp(ge,Z,k,q),X.add(ge)}),E=y.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(I,k,Z=null){let X=this.compile(I,k,Z);return new Promise(q=>{function ge(){if(X.forEach(function(Te){let be=Fe.get(Te).currentProgram;(be===void 0||be.isReady())&&X.delete(Te)}),X.size===0){q(I);return}setTimeout(ge,10)}Ft.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ku=null;function ny(I){ku&&ku(I)}function jp(){Ys.stop()}function Qp(){Ys.start()}let Ys=new Jg;Ys.setAnimationLoop(ny),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(I){ku=I,ae.setAnimationLoop(I),I===null?Ys.stop():Ys.start()},ae.addEventListener("sessionstart",jp),ae.addEventListener("sessionend",Qp),this.render=function(I,k){if(k!==void 0&&k.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(I,k);let Z=ae.enabled===!0&&ae.isPresenting===!0,X=T!==null&&(J===null||Z)&&T.begin(w,J);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,k,J),E=Q.get(I,y.length),E.init(k),E.state.textureUnits=Ve.getTextureUnits(),y.push(E),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Vt.setFromArrayCamera(k):$e.setFromProjectionMatrix(Mt,oi,k.reversedDepth),dn=this.localClippingEnabled,Ut=ee.init(this.clippingPlanes,dn),M=me.get(I,v.length),M.init(),v.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=w.xr.getDepthSensingMesh();Te!==null&&zu(Te,k,-1/0,w.sortObjects)}zu(I,k,0,w.sortObjects),M.finish(),R!==null&&R.updateLights(E.state.lightsArray),w.sortObjects===!0&&M.sort(De,ut),ni=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ni&&O.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&ee.beginShadows();let q=E.state.shadowsArray;if(fe.render(q,I,k),Ut===!0&&ee.endShadows(),(X&&T.hasRenderPass())===!1){let Te=M.opaque,pe=M.transmissive;if(E.setupLights(),k.isArrayCamera){let be=k.cameras;if(pe.length>0)for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){let je=be[Ie];tm(Te,pe,I,je)}ni&&O.render(I);for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){let je=be[Ie];em(M,I,je,je.viewport)}}else pe.length>0&&tm(Te,pe,I,k),ni&&O.render(I),em(M,I,k)}J!==null&&z===0&&(Ve.updateMultisampleRenderTarget(J),Ve.updateRenderTargetMipmap(J)),X&&T.end(w),I.isScene===!0&&I.onAfterRender(w,I,k),ue.resetDefaultState(),G=-1,Y=null,y.pop(),y.length>0?(E=y[y.length-1],Ve.setTextureUnits(E.state.textureUnits),Ut===!0&&ee.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,R!==null&&R.renderEnd()};function zu(I,k,Z,X){if(I.visible===!1)return;if(I.layers.test(k.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(k);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let Te=k.isArrayCamera?Vt:$e;if(!I.frustumCulled||I.intersectsFrustum(Te)){X&&sn.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Mt);let pe=oe.update(I),be=I.material;be.visible&&M.push(I,pe,be,Z,sn.z,null,k)}}else if(I.isMesh||I.isLine||I.isPoints){let Te=k.isArrayCamera?Vt:$e;if(!I.frustumCulled||I.intersectsFrustum(Te)){let pe=oe.update(I),be=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),sn.copy(I.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),sn.copy(pe.boundingSphere.center)),sn.applyMatrix4(I.matrixWorld).applyMatrix4(Mt)),Array.isArray(be)){let Ie=pe.groups;for(let Ge=0,je=Ie.length;Ge<je;Ge++){let Ee=Ie[Ge],Qe=be[Ee.materialIndex];Qe&&Qe.visible&&M.push(I,pe,Qe,Z,sn.z,Ee,k)}}else be.visible&&M.push(I,pe,be,Z,sn.z,null,k)}}}let ge=I.children;for(let Te=0,pe=ge.length;Te<pe;Te++)zu(ge[Te],k,Z,X)}function em(I,k,Z,X){let{opaque:q,transmissive:ge,transparent:Te}=I;E.setupLightsView(Z),Ut===!0&&ee.setGlobalState(w.clippingPlanes,Z),X&&_e.viewport(ne.copy(X)),q.length>0&&wl(q,k,Z),ge.length>0&&wl(ge,k,Z),Te.length>0&&wl(Te,k,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function tm(I,k,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Ee=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new $n(1,1,{generateMipmaps:!0,type:Ee?Si:zn,minFilter:rs,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ge=E.state.transmissionRenderTarget[X.id],Te=X.viewport||ne;ge.setSize(Te.z*w.transmissionResolutionScale,Te.w*w.transmissionResolutionScale);let pe=w.getRenderTarget(),be=w.getActiveCubeFace(),Ie=w.getActiveMipmapLevel();w.setRenderTarget(ge),w.getClearColor(K),se=w.getClearAlpha(),se<1&&w.setClearColor(16777215,.5),w.clear(),ni&&O.render(Z);let Ge=w.toneMapping;w.toneMapping=Ui;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Ut===!0&&ee.setGlobalState(w.clippingPlanes,X),wl(I,Z,X),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,$t=k.length;Qe<$t;Qe++){let Ct=k[Qe],{object:Tt,geometry:Mn,material:Ae,group:Pn}=Ct;if(Ae.side===cn&&Tt.layers.test(X.layers)){let ft=Ae.side;Ae.side=_n,Ae.needsUpdate=!0,nm(Tt,Z,X,Mn,Ae,Pn),Ae.side=ft,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}w.setRenderTarget(pe,be,Ie),w.setClearColor(K,se),je!==void 0&&(X.viewport=je),w.toneMapping=Ge}function wl(I,k,Z){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ge=I.length;q<ge;q++){let Te=I[q],{object:pe,geometry:be,group:Ie}=Te,Ge=Te.material;Ge.allowOverride===!0&&X!==null&&(Ge=X),pe.layers.test(Z.layers)&&nm(pe,k,Z,be,Ge,Ie)}}function nm(I,k,Z,X,q,ge){R!==null&&q.isNodeMaterial&&R.setObject(I,q),I.onBeforeRender(w,k,Z,X,q,ge),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(w,k,Z,X,I,ge),q.transparent===!0&&q.side===cn&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,w.renderBufferDirect(Z,k,X,q,I,ge),q.side=xi,q.needsUpdate=!0,w.renderBufferDirect(Z,k,X,q,I,ge),q.side=cn):w.renderBufferDirect(Z,k,X,q,I,ge),I.onAfterRender(w,k,Z,X,q,ge)}function im(I){let k=0;for(let Z of I)Z.texture!==null&&k++;return k}function qo(I,k,Z){k.isScene!==!0&&(k=ti);let X=Fe.get(I),q=E.state.lights,ge=E.state.shadowsArray,Te=q.state.version,pe=ie.getParameters(I,q.state,ge,k,Z,E.state.lightProbeGridArray),be=ie.getProgramCacheKey(pe),Ie=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Ge=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=D.get(I.envMap||X.environment,Ge),X.envMapRotation=X.environment!==null&&I.envMap===null?k.environmentRotation:I.envMapRotation,Ie===void 0&&(I.addEventListener("dispose",yt),Ie=new Map,X.programs=Ie,X.programVariants=new Map);let je=Ie.get(be);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Te)return rm(I,pe),je}else pe.uniforms=ie.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,Z,pe),I.onBeforeCompile(pe,w),je=ie.acquireProgram(pe,be),Ie.set(be,je),X.uniforms=pe.uniforms;let Ee=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),rm(I,pe),X.needsLights=oy(I),X.lightsStateVersion=Te,X.needsLights&&(Ee.ambientLightColor.value=q.state.ambient,Ee.lightProbe.value=q.state.probe,Ee.sunLights.value=q.state.sun,Ee.sunLightShadows.value=q.state.sunShadow,Ee.directionalLights.value=q.state.directional,Ee.directionalLightShadows.value=q.state.directionalShadow,Ee.spotLights.value=q.state.spot,Ee.spotLightShadows.value=q.state.spotShadow,Ee.rectAreaLights.value=q.state.rectArea,Ee.ltc_1.value=q.state.rectAreaLTC1,Ee.ltc_2.value=q.state.rectAreaLTC2,Ee.pointLights.value=q.state.point,Ee.pointLightShadows.value=q.state.pointShadow,Ee.hemisphereLights.value=q.state.hemi,Ee.sunShadowMatrix.value=q.state.sunShadowMatrix,Ee.sunShadowCascade.value=q.state.sunShadowCascade,Ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ee.spotLightMatrix.value=q.state.spotLightMatrix,Ee.spotLightMap.value=q.state.spotLightMap,Ee.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=im(E.state.lightProbeGridArray),X.currentProgram=je,X.uniformsList=null,je}function iy(I,k,Z,X,q){let ge=Fe.get(I),Te=ge.currentProgram.id+","+X+","+q,pe=ge.programVariants.get(Te);return pe===void 0?(pe=qo(I,k,Z),ge.programVariants.set(Te,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=X,ge.toneMapping=q),pe}function sm(I){if(I.uniformsList===null){let k=I.currentProgram.getUniforms();I.uniformsList=mo.seqWithValue(k.seq,I.uniforms)}return I.uniformsList}function rm(I,k){let Z=Fe.get(I);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function sy(I,k,Z,X,q){k.isScene!==!0&&(k=ti),Ve.resetTextureUnits();let ge=k.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,pe=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:et.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ie=D.get(X.envMap||Te,be),Ge=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ee=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,$t=!!Z.morphAttributes.color,Ct=Ui;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ct=w.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mn=Tt!==void 0?Tt.length:0,Ae=Fe.get(X),Pn=E.state.lights;if(Ut===!0&&(dn===!0||I!==Y)){let Ht=I===Y&&X.id===G;ee.setState(X,I,Ht)}let ft=!1,Zs=!1;X.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Pn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ie||X.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==je||Ae.morphTargets!==Ee||Ae.morphNormals!==Qe||Ae.morphColors!==$t||Ae.morphTargetsCount!==Mn||Ae.numLightProbeGrids!==im(E.state.lightProbeGridArray)?ft=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==Ct)&&(Zs=!0):(ft=!0,Ae.__version=X.version);let wn=Ae.currentProgram;(ft===!0||Zs===!0)&&(wn=Zs===!0?iy(X,k,q,pe,Ct):qo(X,k,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,wn,Ae));let Tl=!1,vs=!1,Ks=!1,lt=wn.getUniforms(),pn=Ae.uniforms;if(_e.useProgram(wn.program)&&(Tl=!0,vs=!0,Ks=!0),X.id!==G&&(G=X.id,vs=!0),Tl||Y!==I){_e.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),lt.setValue(V,"projectionMatrix",I.projectionMatrix),lt.setValue(V,"viewMatrix",I.matrixWorldInverse);let on=lt.map.cameraPosition;on!==void 0&&on.setValue(V,Ii.setFromMatrixPosition(I.matrixWorld)),Ot.logarithmicDepthBuffer&&lt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,vs=!0,Ks=!0)}if(Ae.needsLights&&(Pn.state.sunShadowMap.length>0&&lt.setValue(V,"sunShadowMap",Pn.state.sunShadowMap,Ve),Pn.state.directionalShadowMap.length>0&&lt.setValue(V,"directionalShadowMap",Pn.state.directionalShadowMap,Ve),Pn.state.spotShadowMap.length>0&&lt.setValue(V,"spotShadowMap",Pn.state.spotShadowMap,Ve),Pn.state.pointShadowMap.length>0&&lt.setValue(V,"pointShadowMap",Pn.state.pointShadowMap,Ve)),q.isSkinnedMesh){lt.setOptional(V,q,"bindMatrix"),lt.setOptional(V,q,"bindMatrixInverse");let Ht=q.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),lt.setValue(V,"boneTexture",Ht.boneTexture,Ve))}q.isBatchedMesh&&(lt.setOptional(V,q,"batchingTexture"),lt.setValue(V,"batchingTexture",q._matricesTexture,Ve),lt.setOptional(V,q,"batchingIdTexture"),lt.setValue(V,"batchingIdTexture",q._indirectTexture,Ve),lt.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(V,"batchingColorTexture",q._colorsTexture,Ve));let fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&te.update(q,Z,wn),(vs||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,lt.setValue(V,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=nT()),vs){if(lt.setValue(V,"toneMappingExposure",w.toneMappingExposure),Ae.needsLights&&ry(pn,Ks),ge&&X.fog===!0&&he.refreshFogUniforms(pn,ge),he.refreshMaterialUniforms(pn,X,le,xe,E.state.transmissionRenderTarget[I.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Ht=S,on=0;for(let $i of E.state.lightProbeGridArray)$i.texture!==null&&(Ht.textures[on]=$i.texture,Ht.min[on]=$i.boundingBox.min,Ht.max[on]=$i.boundingBox.max,Ht.resolution[on]=$i.resolution,on++);for(let $i in Ht)Ht[$i].length=on;pn.probesSH.value=Ht.textures,pn.probesMin.value=Ht.min,pn.probesMax.value=Ht.max,pn.probesResolution.value=Ht.resolution}mo.upload(V,sm(Ae),pn,Ve)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mo.upload(V,sm(Ae),pn,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(V,"center",q.center),lt.setValue(V,"modelViewMatrix",q.modelViewMatrix),lt.setValue(V,"normalMatrix",q.normalMatrix),lt.setValue(V,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Ht=X.uniformsGroups;for(let on=0,$i=Ht.length;on<$i;on++){let am=Ht[on];Pe.update(am,wn),Pe.bind(am,wn)}}return wn}function ry(I,k){I.ambientLightColor.needsUpdate=k,I.lightProbe.needsUpdate=k,I.sunLights.needsUpdate=k,I.sunLightShadows.needsUpdate=k,I.directionalLights.needsUpdate=k,I.directionalLightShadows.needsUpdate=k,I.pointLights.needsUpdate=k,I.pointLightShadows.needsUpdate=k,I.spotLights.needsUpdate=k,I.spotLightShadows.needsUpdate=k,I.rectAreaLights.needsUpdate=k,I.hemisphereLights.needsUpdate=k}function oy(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(I,k,Z){let X=Fe.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Fe.get(I.texture).__webglTexture=k,Fe.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,k){let Z=Fe.get(I);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(I,k=0,Z=0){J=I,B=k,z=Z;let X=null,q=!1,ge=!1;if(I){let pe=Fe.get(I);if(pe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),ne.copy(I.viewport),ye.copy(I.scissor),we=I.scissorTest,_e.viewport(ne),_e.scissor(ye),_e.setScissorTest(we),G=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(I);else if(pe.__hasExternalTextures)Ve.rebindTextures(I,Fe.get(I.texture).__webglTexture,Fe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ge=I.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(I.width!==Ge.image.width||I.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(I)}}let be=I.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let Ie=Fe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?X=Ie[k][Z]:X=Ie[k],q=!0):I.samples>0&&Ve.useMultisampledRTT(I)===!1?X=Fe.get(I).__webglMultisampledFramebuffer:Array.isArray(Ie)?X=Ie[Z]:X=Ie,ne.copy(I.viewport),ye.copy(I.scissor),we=I.scissorTest}else ne.copy(Re).multiplyScalar(le).floor(),ye.copy(Xe).multiplyScalar(le).floor(),we=rt;if(Z!==0&&(X=N),_e.bindFramebuffer(V.FRAMEBUFFER,X)&&_e.drawBuffers(I,X),_e.viewport(ne),_e.scissor(ye),_e.setScissorTest(we),q){let pe=Fe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Z)}else if(ge){let pe=k;for(let be=0;be<I.textures.length;be++){let Ie=Fe.get(I.textures[be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+be,Ie.__webglTexture,Z,pe)}}else if(I!==null&&Z!==0){let pe=Fe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,Z)}G=-1};function om(I){let k=Fe.get(I);return(k.__readFormat!==I.format||k.__readType!==I.type)&&(k.__readFormat=I.format,k.__readType=I.type,k.__formatReadable=Ot.textureFormatReadable(I.format),k.__typeReadable=Ot.textureTypeReadable(I.type)),k}this.readRenderTargetPixels=function(I,k,Z,X,q,ge,Te,pe=0){if(!(I&&I.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be){_e.bindFramebuffer(V.FRAMEBUFFER,be);try{let Ie=I.textures[pe],Ge=Ie.format,je=Ie.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Ee=om(Ie);if(Ee.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=I.width-X&&Z>=0&&Z<=I.height-q&&V.readPixels(k,Z,X,q,ce.convert(Ge),ce.convert(je),ge)}finally{let Ie=J!==null?Fe.get(J).__webglFramebuffer:null;_e.bindFramebuffer(V.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(I,k,Z,X,q,ge,Te,pe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te],Array.isArray(be)&&(be=be[0])),be)if(k>=0&&k<=I.width-X&&Z>=0&&Z<=I.height-q){_e.bindFramebuffer(V.FRAMEBUFFER,be);let Ie=I.textures[pe],Ge=Ie.format,je=Ie.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);let Ee=om(Ie);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.bufferData(V.PIXEL_PACK_BUFFER,ge.byteLength,V.STREAM_READ),V.readPixels(k,Z,X,q,ce.convert(Ge),ce.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let $t=J!==null?Fe.get(J).__webglFramebuffer:null;_e.bindFramebuffer(V.FRAMEBUFFER,$t);let Ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await bg(V,Ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ge),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qe),V.deleteSync(Ct),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,k=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(I.image.width*X),ge=Math.floor(I.image.height*X),Te=k!==null?k.x:0,pe=k!==null?k.y:0;Ve.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Te,pe,q,ge),_e.unbindTexture()},this.copyTextureToTexture=function(I,k,Z=null,X=null,q=0,ge=0){let Te,pe,be,Ie,Ge,je,Ee,Qe,$t,Ct=I.isCompressedTexture?I.mipmaps[ge]:I.image;if(Z!==null)Te=Z.max.x-Z.min.x,pe=Z.max.y-Z.min.y,be=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,Ge=Z.min.y,je=Z.isBox3?Z.min.z:0;else{let lt=Math.pow(2,-q);Te=Math.floor(Ct.width*lt),pe=Math.floor(Ct.height*lt),I.isDataArrayTexture?be=Ct.depth:I.isData3DTexture?be=Math.floor(Ct.depth*lt):be=1,Ie=0,Ge=0,je=0}X!==null?(Ee=X.x,Qe=X.y,$t=X.z):(Ee=0,Qe=0,$t=0);let Tt=ce.convert(k.format),Mn=ce.convert(k.type),Ae;k.isData3DTexture?(Ve.setTexture3D(k,0),Ae=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Ae=V.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Ae=V.TEXTURE_2D),_e.activeTexture(V.TEXTURE0),_e.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let Pn=_e.getParameter(V.UNPACK_ROW_LENGTH),ft=_e.getParameter(V.UNPACK_IMAGE_HEIGHT),Zs=_e.getParameter(V.UNPACK_SKIP_PIXELS),wn=_e.getParameter(V.UNPACK_SKIP_ROWS),Tl=_e.getParameter(V.UNPACK_SKIP_IMAGES);_e.pixelStorei(V.UNPACK_ROW_LENGTH,Ct.width),_e.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ct.height),_e.pixelStorei(V.UNPACK_SKIP_PIXELS,Ie),_e.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),_e.pixelStorei(V.UNPACK_SKIP_IMAGES,je);let vs=I.isDataArrayTexture||I.isData3DTexture,Ks=k.isDataArrayTexture||k.isData3DTexture;if(I.isDepthTexture){let lt=Fe.get(I),pn=Fe.get(k),fi=Fe.get(lt.__renderTarget),Ht=Fe.get(pn.__renderTarget);_e.bindFramebuffer(V.READ_FRAMEBUFFER,fi.__webglFramebuffer),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let on=0;on<be;on++)vs&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(I).__webglTexture,q,je+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,ge,$t+on)),V.blitFramebuffer(Ie,Ge,Ie+Te,Ge+pe,Ee,Qe,Ee+Te,Qe+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);_e.bindFramebuffer(V.READ_FRAMEBUFFER,null),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||Fe.has(I)){let lt=Fe.get(I),pn=Fe.get(k);_e.bindFramebuffer(V.READ_FRAMEBUFFER,P),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,F);for(let fi=0;fi<be;fi++)vs?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.__webglTexture,q,je+fi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,lt.__webglTexture,q),Ks?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,ge,$t+fi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,ge),q!==0?V.blitFramebuffer(Ie,Ge,Ie+Te,Ge+pe,Ee,Qe,Ee+Te,Qe+pe,V.COLOR_BUFFER_BIT,V.NEAREST):Ks?V.copyTexSubImage3D(Ae,ge,Ee,Qe,$t+fi,Ie,Ge,Te,pe):V.copyTexSubImage2D(Ae,ge,Ee,Qe,Ie,Ge,Te,pe);_e.bindFramebuffer(V.READ_FRAMEBUFFER,null),_e.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ks?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(Ae,ge,Ee,Qe,$t,Te,pe,be,Tt,Mn,Ct.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ae,ge,Ee,Qe,$t,Te,pe,be,Tt,Ct.data):V.texSubImage3D(Ae,ge,Ee,Qe,$t,Te,pe,be,Tt,Mn,Ct):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ge,Ee,Qe,Te,pe,Tt,Mn,Ct.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ge,Ee,Qe,Ct.width,Ct.height,Tt,Ct.data):V.texSubImage2D(V.TEXTURE_2D,ge,Ee,Qe,Te,pe,Tt,Mn,Ct);_e.pixelStorei(V.UNPACK_ROW_LENGTH,Pn),_e.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ft),_e.pixelStorei(V.UNPACK_SKIP_PIXELS,Zs),_e.pixelStorei(V.UNPACK_SKIP_ROWS,wn),_e.pixelStorei(V.UNPACK_SKIP_IMAGES,Tl),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ae),_e.unbindTexture()},this.initRenderTarget=function(I){Fe.get(I).__webglFramebuffer===void 0&&Ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ve.setTextureCube(I,0):I.isData3DTexture?Ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ve.setTexture2DArray(I,0):Ve.setTexture2D(I,0),_e.unbindTexture()},this.resetState=function(){B=0,z=0,J=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var l0={type:"change"},_d={type:"start"},h0={type:"end"},Eh=new qn,c0=new Jt,iT=Math.cos(70*Hn.DEG2RAD),tn=new L,Vn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6,Ah=class extends Ta{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Is.ROTATE,MIDDLE:Is.DOLLY,RIGHT:Is.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Xn,this._lastTargetPosition=new L,this._quat=new Xn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lo,this._sphericalDelta=new lo,this._scale=1,this._panOffset=new L,this._rotateStart=new Ce,this._rotateEnd=new Ce,this._rotateDelta=new Ce,this._panStart=new Ce,this._panEnd=new Ce,this._panDelta=new Ce,this._dollyStart=new Ce,this._dollyEnd=new Ce,this._dollyDelta=new Ce,this._dollyDirection=new L,this._mouse=new Ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rT.bind(this),this._onPointerDown=sT.bind(this),this._onPointerUp=oT.bind(this),this._onContextMenu=dT.bind(this),this._onMouseWheel=cT.bind(this),this._onKeyDown=hT.bind(this),this._onTouchStart=uT.bind(this),this._onTouchMove=fT.bind(this),this._onMouseDown=aT.bind(this),this._onMouseMove=lT.bind(this),this._interceptControlDown=pT.bind(this),this._interceptControlUp=mT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(l0),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Vn:i>Math.PI&&(i-=Vn),s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Eh.origin.copy(this.object.position),Eh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eh.direction))<iT?this.object.lookAt(this.target):(c0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eh.intersectPlane(c0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(l0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function sT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function rT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function oT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(h0),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function aT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case Is.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case Is.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(_d)}function lT(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function cT(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(_d),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(h0))}function hT(n){this.enabled!==!1&&this._handleKeyDown(n)}function uT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(_d)}function fT(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function dT(n){this.enabled!==!1&&n.preventDefault()}function pT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ch=class extends sr{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new _a(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}parse(e){function t(c){let h=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let p=[115,111,108,105,100];for(let x=0;x<5;x++)if(i(p,h,x))return!1;return!0}function i(c,h,u){for(let f=0,d=c.length;f<d;f++)if(c[f]!==h.getUint8(u+f))return!1;return!0}function s(c){let h=new DataView(c),u=h.getUint32(80,!0),f,d,p,x=!1,g,m,_,b,S;for(let A=0;A<=70;A++)h.getUint32(A,!1)==1129270351&&h.getUint8(A+4)==82&&h.getUint8(A+5)==61&&(x=!0,g=new Float32Array(u*3*3),m=h.getUint8(A+6)/255,_=h.getUint8(A+7)/255,b=h.getUint8(A+8)/255,S=h.getUint8(A+9)/255);let M=84,E=50,v=new Rt,y=new Float32Array(u*3*3),T=new Float32Array(u*3*3),w=new Oe;for(let A=0;A<u;A++){let R=M+A*E,N=h.getFloat32(R,!0),P=h.getFloat32(R+4,!0),F=h.getFloat32(R+8,!0);if(x){let B=h.getUint16(R+48,!0);(B&32768)===0?(f=(B&31)/31,d=(B>>5&31)/31,p=(B>>10&31)/31):(f=m,d=_,p=b)}for(let B=1;B<=3;B++){let z=R+B*12,J=A*3*3+(B-1)*3;y[J]=h.getFloat32(z,!0),y[J+1]=h.getFloat32(z+4,!0),y[J+2]=h.getFloat32(z+8,!0),T[J]=N,T[J+1]=P,T[J+2]=F,x&&(w.setRGB(f,d,p,Ln),g[J]=w.r,g[J+1]=w.g,g[J+2]=w.b)}}return v.setAttribute("position",new ct(y,3)),v.setAttribute("normal",new ct(T,3)),x&&(v.setAttribute("color",new ct(g,3)),v.hasColors=!0,v.alpha=S),v}function r(c){let h=new Rt,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,p=0,x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),m=new RegExp("normal"+x+x+x,"g"),_=[],b=[],S=[],M=new L,E,v=0,y=0,T=0;for(;(E=u.exec(c))!==null;){y=T;let w=E[0],A=(E=d.exec(w))!==null?E[1]:"";for(S.push(A);(E=f.exec(w))!==null;){let P=0,F=0,B=E[0];for(;(E=m.exec(B))!==null;)M.x=parseFloat(E[1]),M.y=parseFloat(E[2]),M.z=parseFloat(E[3]),F++;for(;(E=g.exec(B))!==null;)_.push(parseFloat(E[1]),parseFloat(E[2]),parseFloat(E[3])),b.push(M.x,M.y,M.z),P++,T++;F!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+p),P!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+p),p++}let R=y,N=T-y;h.userData.groupNames=S,h.addGroup(R,N,v),v++}return h.setAttribute("position",new Bt(_,3)),h.setAttribute("normal",new Bt(b,3)),h}function o(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let h=new Uint8Array(c.length);for(let u=0;u<c.length;u++)h[u]=c.charCodeAt(u)&255;return h.buffer||h}else return c}let l=a(e);return t(l)?s(l):r(o(e))}};function xd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=u0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=u0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function u0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ct(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Go=py(w0());var Dd=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},H=(n,e,t)=>(Dd(n,e,"read from private field"),t?t.call(n):e.get(n)),Ke=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},un=(n,e,t,i)=>(Dd(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),OT=(n,e,t,i)=>({set _(s){un(n,e,s,t)},get _(){return H(n,e,i)}}),tt=(n,e,t)=>(Dd(n,e,"access private method"),t),ot=new Uint8Array(8),Hi=new DataView(ot.buffer),nn=n=>[(n%256+256)%256],pt=n=>(Hi.setUint16(0,n,!1),[ot[0],ot[1]]),BT=n=>(Hi.setInt16(0,n,!1),[ot[0],ot[1]]),E0=n=>(Hi.setUint32(0,n,!1),[ot[1],ot[2],ot[3]]),Me=n=>(Hi.setUint32(0,n,!1),[ot[0],ot[1],ot[2],ot[3]]),kT=n=>(Hi.setInt32(0,n,!1),[ot[0],ot[1],ot[2],ot[3]]),_r=n=>(Hi.setUint32(0,Math.floor(n/2**32),!1),Hi.setUint32(4,n,!1),[ot[0],ot[1],ot[2],ot[3],ot[4],ot[5],ot[6],ot[7]]),Nd=n=>(Hi.setInt16(0,2**8*n,!1),[ot[0],ot[1]]),ki=n=>(Hi.setInt32(0,2**16*n,!1),[ot[0],ot[1],ot[2],ot[3]]),Md=n=>(Hi.setInt32(0,2**30*n,!1),[ot[0],ot[1],ot[2],ot[3]]),ai=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Oh=n=>n&&n[n.length-1],Ud=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},zi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},A0=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},C0=A0(0),R0=n=>[ki(n[0]),ki(n[1]),Md(n[2]),ki(n[3]),ki(n[4]),Md(n[5]),ki(n[6]),ki(n[7]),Md(n[8])],Ha=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Ha):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ha(t)])),vo=n=>n>=0&&n<2**32,Yt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Dt=(n,e,t,i,s)=>Yt(n,[nn(e),E0(t),i??[]],s),zT=n=>{let e=512;return n.fragmented?Yt("ftyp",[ai("iso5"),Me(e),ai("iso5"),ai("iso6"),ai("mp41")]):Yt("ftyp",[ai("isom"),Me(e),ai("isom"),n.holdsAvc?ai("avc1"):[],ai("mp41")])},wd=n=>({type:"mdat",largeSize:n}),HT=n=>({type:"free",size:n}),Lh=(n,e,t=!1)=>Yt("moov",null,[VT(e,n),...n.map(i=>GT(i,e)),t?vE(n):null]),VT=(n,e)=>{let t=zi(Math.max(0,...e.filter(o=>o.samples.length>0).map(o=>{let a=Ud(o.samples);return a.presentationTimestamp+a.duration})),Ad),i=Math.max(...e.map(o=>o.id))+1,s=!vo(n)||!vo(t),r=s?_r:Me;return Dt("mvhd",+s,0,[r(n),r(n),Me(Ad),r(t),ki(1),Nd(1),Array(10).fill(0),R0(C0),Array(24).fill(0),Me(i)])},GT=(n,e)=>Yt("trak",null,[WT(n,e),XT(n,e)]),WT=(n,e)=>{let t=Ud(n.samples),i=zi(t?t.presentationTimestamp+t.duration:0,Ad),s=!vo(e)||!vo(i),r=s?_r:Me,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?A0(n.info.rotation):n.info.rotation:o=C0,Dt("tkhd",+s,3,[r(e),r(e),Me(n.id),Me(0),r(i),Array(8).fill(0),pt(0),pt(0),Nd(n.info.type==="audio"?1:0),pt(0),R0(o),ki(n.info.type==="video"?n.info.width:0),ki(n.info.type==="video"?n.info.height:0)])},XT=(n,e)=>Yt("mdia",null,[$T(n,e),qT(n.info.type==="video"?"vide":"soun"),YT(n)]),$T=(n,e)=>{let t=Ud(n.samples),i=zi(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!vo(e)||!vo(i),r=s?_r:Me;return Dt("mdhd",+s,0,[r(e),r(e),Me(n.timescale),r(i),pt(21956),pt(0)])},qT=n=>Dt("hdlr",0,0,[ai("mhlr"),ai(n),Me(0),Me(0),Me(0),ai("mp4-muxer-hdlr",!0)]),YT=n=>Yt("minf",null,[n.info.type==="video"?ZT():KT(),JT(),eE(n)]),ZT=()=>Dt("vmhd",0,1,[pt(0),pt(0),pt(0),pt(0)]),KT=()=>Dt("smhd",0,0,[pt(0),pt(0)]),JT=()=>Yt("dinf",null,[jT()]),jT=()=>Dt("dref",0,0,[Me(1)],[QT()]),QT=()=>Dt("url ",0,1),eE=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Yt("stbl",null,[tE(n),pE(n),mE(n),gE(n),_E(n),xE(n),e?yE(n):null])},tE=n=>Dt("stsd",0,0,[Me(1)],[n.info.type==="video"?nE(IE[n.info.codec],n):uE(LE[n.info.codec],n)]),nE=(n,e)=>Yt(n,[Array(6).fill(0),pt(1),pt(0),pt(0),Array(12).fill(0),pt(e.info.width),pt(e.info.height),Me(4718592),Me(4718592),Me(0),pt(1),Array(32).fill(0),pt(24),BT(65535)],[PE[e.info.codec](e),e.info.decoderConfig.colorSpace?oE(e):null]),iE={bt709:1,bt470bg:5,smpte170m:6},sE={bt709:1,smpte170m:6,"iec61966-2-1":13},rE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},oE=n=>Yt("colr",[ai("nclx"),pt(iE[n.info.decoderConfig.colorSpace.primaries]),pt(sE[n.info.decoderConfig.colorSpace.transfer]),pt(rE[n.info.decoderConfig.colorSpace.matrix]),nn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),aE=n=>n.info.decoderConfig&&Yt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),lE=n=>n.info.decoderConfig&&Yt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),cE=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),a=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Dt("vpcC",1,0,[nn(i),nn(s),nn(a),nn(2),nn(2),nn(2),pt(0)])},hE=()=>{let t=(1<<7)+1;return Yt("av1C",[t,0,0,0])},uE=(n,e)=>Yt(n,[Array(6).fill(0),pt(1),pt(0),pt(0),Me(0),pt(e.info.numberOfChannels),pt(16),pt(0),pt(0),ki(e.info.sampleRate)],[DE[e.info.codec](e)]),fE=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Dt("esds",0,0,[Me(58753152),nn(32+e.byteLength),pt(1),nn(0),Me(75530368),nn(18+e.byteLength),nn(64),nn(21),E0(0),Me(130071),Me(130071),Me(92307584),nn(e.byteLength),...e,Me(109084800),nn(1),nn(2)])},dE=n=>{var s;let e=3840,t=0,i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Yt("dOps",[nn(0),nn(n.info.numberOfChannels),pt(e),Me(n.info.sampleRate),Nd(t),nn(0)])},pE=n=>Dt("stts",0,0,[Me(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[Me(e.sampleCount),Me(e.sampleDelta)])]),mE=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Dt("stss",0,0,[Me(e.length),e.map(([t])=>Me(t+1))])},gE=n=>Dt("stsc",0,0,[Me(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[Me(e.firstChunk),Me(e.samplesPerChunk),Me(1)])]),_E=n=>Dt("stsz",0,0,[Me(0),Me(n.samples.length),n.samples.map(e=>Me(e.size))]),xE=n=>n.finalizedChunks.length>0&&Oh(n.finalizedChunks).offset>=2**32?Dt("co64",0,0,[Me(n.finalizedChunks.length),n.finalizedChunks.map(e=>_r(e.offset))]):Dt("stco",0,0,[Me(n.finalizedChunks.length),n.finalizedChunks.map(e=>Me(e.offset))]),yE=n=>Dt("ctts",0,0,[Me(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[Me(e.sampleCount),Me(e.sampleCompositionTimeOffset)])]),vE=n=>Yt("mvex",null,n.map(SE)),SE=n=>Dt("trex",0,0,[Me(n.id),Me(1),Me(0),Me(0),Me(0)]),T0=(n,e)=>Yt("moof",null,[bE(n),...e.map(ME)]),bE=n=>Dt("mfhd",0,0,[Me(n)]),I0=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},ME=n=>Yt("traf",null,[wE(n),TE(n),EE(n)]),wE=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:I0(t)};return Dt("tfhd",0,e,[Me(n.id),Me(i.duration),Me(i.size),Me(i.flags)])},TE=n=>Dt("tfdt",1,0,[_r(zi(n.currentChunk.startTimestamp,n.timescale))]),EE=n=>{let e=n.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(x=>x.size),i=n.currentChunk.samples.map(I0),s=n.currentChunk.samples.map(x=>zi(x.presentationTimestamp-x.decodeTimestamp,n.timescale)),r=new Set(e),o=new Set(t),a=new Set(i),l=new Set(s),c=a.size===2&&i[0]!==i[1],h=r.size>1,u=o.size>1,f=!c&&a.size>1,d=l.size>1||[...l].some(x=>x!==0),p=0;return p|=1,p|=4*+c,p|=256*+h,p|=512*+u,p|=1024*+f,p|=2048*+d,Dt("trun",1,p,[Me(n.currentChunk.samples.length),Me(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?Me(i[0]):[],n.currentChunk.samples.map((x,g)=>[h?Me(e[g]):[],u?Me(t[g]):[],f?Me(i[g]):[],d?kT(s[g]):[]])])},AE=n=>Yt("mfra",null,[...n.map(CE),RE()]),CE=(n,e)=>Dt("tfra",1,0,[Me(n.id),Me(63),Me(n.finalizedChunks.length),n.finalizedChunks.map(i=>[_r(zi(i.startTimestamp,n.timescale)),_r(i.moofOffset),Me(e+1),Me(1),Me(1)])]),RE=()=>Dt("mfro",0,0,[Me(0)]),IE={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},PE={avc:aE,hevc:lE,vp9:cE,av1:hE},LE={aac:"mp4a",opus:"Opus"},DE={aac:fE,opus:dE};var Gh=class{},Fd=class extends Gh{constructor(){super(...arguments),this.buffer=null}},P0=class extends Gh{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},NE=class extends Gh{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},fr,_o,L0=class{constructor(){this.pos=0,Ke(this,fr,new Uint8Array(8)),Ke(this,_o,new DataView(H(this,fr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){H(this,_o).setUint32(0,n,!1),this.write(H(this,fr).subarray(0,4))}writeU64(n){H(this,_o).setUint32(0,Math.floor(n/2**32),!1),H(this,_o).setUint32(4,n,!1),this.write(H(this,fr).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)H(this,_o).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(H(this,fr));n.length%8!==0&&this.write(H(this,fr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};fr=new WeakMap;_o=new WeakMap;var Dh,gr,$a,ka,Nh,Td,UE=class extends L0{constructor(n){super(),Ke(this,Nh),Ke(this,Dh,void 0),Ke(this,gr,new ArrayBuffer(2**16)),Ke(this,$a,new Uint8Array(H(this,gr))),Ke(this,ka,0),un(this,Dh,n)}write(n){tt(this,Nh,Td).call(this,this.pos+n.byteLength),H(this,$a).set(n,this.pos),this.pos+=n.byteLength,un(this,ka,Math.max(H(this,ka),this.pos))}finalize(){tt(this,Nh,Td).call(this,this.pos),H(this,Dh).buffer=H(this,gr).slice(0,Math.max(H(this,ka),this.pos))}};Dh=new WeakMap;gr=new WeakMap;$a=new WeakMap;ka=new WeakMap;Nh=new WeakSet;Td=function(n){let e=H(this,gr).byteLength;for(;e<n;)e*=2;if(e===H(this,gr).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(H(this,$a),0),un(this,gr,t),un(this,$a,i)};var FE=2**24,OE=2,Va,dr,za,cs,Kn,Bh,Ed,Od,D0,Bd,N0,Ga,kh,kd=class extends L0{constructor(n){var e,t;super(),Ke(this,Bh),Ke(this,Od),Ke(this,Bd),Ke(this,Ga),Ke(this,Va,void 0),Ke(this,dr,[]),Ke(this,za,void 0),Ke(this,cs,void 0),Ke(this,Kn,[]),un(this,Va,n),un(this,za,((e=n.options)==null?void 0:e.chunked)??!1),un(this,cs,((t=n.options)==null?void 0:t.chunkSize)??FE)}write(n){H(this,dr).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var t,i;if(H(this,dr).length===0)return;let n=[],e=[...H(this,dr)].sort((s,r)=>s.start-r.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let s=1;s<e.length;s++){let r=n[n.length-1],o=e[s];o.start<=r.start+r.size?r.size=Math.max(r.size,o.start+o.data.byteLength-r.start):n.push({start:o.start,size:o.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of H(this,dr))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);H(this,za)?(tt(this,Bh,Ed).call(this,s.data,s.start),tt(this,Ga,kh).call(this)):(i=(t=H(this,Va).options).onData)==null||i.call(t,s.data,s.start)}H(this,dr).length=0}finalize(){H(this,za)&&tt(this,Ga,kh).call(this,!0)}};Va=new WeakMap;dr=new WeakMap;za=new WeakMap;cs=new WeakMap;Kn=new WeakMap;Bh=new WeakSet;Ed=function(n,e){let t=H(this,Kn).findIndex(a=>a.start<=e&&e<a.start+H(this,cs));t===-1&&(t=tt(this,Bd,N0).call(this,e));let i=H(this,Kn)[t],s=e-i.start,r=n.subarray(0,Math.min(H(this,cs)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(tt(this,Od,D0).call(this,i,o),i.written[0].start===0&&i.written[0].end===H(this,cs)&&(i.shouldFlush=!0),H(this,Kn).length>OE){for(let a=0;a<H(this,Kn).length-1;a++)H(this,Kn)[a].shouldFlush=!0;tt(this,Ga,kh).call(this)}r.byteLength<n.byteLength&&tt(this,Bh,Ed).call(this,n.subarray(r.byteLength),e+r.byteLength)};Od=new WeakSet;D0=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Bd=new WeakSet;N0=function(n){let t={start:Math.floor(n/H(this,cs))*H(this,cs),data:new Uint8Array(H(this,cs)),written:[],shouldFlush:!1};return H(this,Kn).push(t),H(this,Kn).sort((i,s)=>i.start-s.start),H(this,Kn).indexOf(t)};Ga=new WeakSet;kh=function(n=!1){var e,t;for(let i=0;i<H(this,Kn).length;i++){let s=H(this,Kn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(t=(e=H(this,Va).options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start);H(this,Kn).splice(i--,1)}}};var BE=class extends kd{constructor(n){var e;super(new P0({onData:(t,i)=>n.stream.write({type:"write",data:t,position:i}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}))}},Ad=1e3,kE=["avc","hevc","vp9","av1"],zE=["aac","opus"],HE=2082844800,VE=["strict","offset","cross-track-offset"],Le,ze,zh,Zn,xn,hn,xo,yo,zd,pr,mr,Wa,Cd,U0,Rd,F0,Hd,O0,Id,B0,Vd,k0,Uh,Pd,Bi,ls,Gd,z0,Xa,Hh,Vh,Wd,So,qa,Fh,Ld,H0=class{constructor(n){if(Ke(this,Cd),Ke(this,Rd),Ke(this,Hd),Ke(this,Id),Ke(this,Vd),Ke(this,Uh),Ke(this,Bi),Ke(this,Gd),Ke(this,Xa),Ke(this,Vh),Ke(this,So),Ke(this,Fh),Ke(this,Le,void 0),Ke(this,ze,void 0),Ke(this,zh,void 0),Ke(this,Zn,void 0),Ke(this,xn,null),Ke(this,hn,null),Ke(this,xo,Math.floor(Date.now()/1e3)+HE),Ke(this,yo,[]),Ke(this,zd,1),Ke(this,pr,[]),Ke(this,mr,[]),Ke(this,Wa,!1),tt(this,Cd,U0).call(this,n),n.video=Ha(n.video),n.audio=Ha(n.audio),n.fastStart=Ha(n.fastStart),this.target=n.target,un(this,Le,{firstTimestampBehavior:"strict",...n}),n.target instanceof Fd)un(this,ze,new UE(n.target));else if(n.target instanceof P0)un(this,ze,new kd(n.target));else if(n.target instanceof NE)un(this,ze,new BE(n.target));else throw new Error(`Invalid target: ${n.target}`);tt(this,Id,B0).call(this),tt(this,Rd,F0).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(tt(this,Fh,Ld).call(this),!H(this,Le).video)throw new Error("No video track declared.");if(typeof H(this,Le).fastStart=="object"&&H(this,xn).samples.length===H(this,Le).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${H(this,Le).fastStart.expectedVideoChunks}).`);let o=tt(this,Uh,Pd).call(this,H(this,xn),n,e,t,i,s,r);if(H(this,Le).fastStart==="fragmented"&&H(this,hn)){for(;H(this,mr).length>0&&H(this,mr)[0].decodeTimestamp<=o.decodeTimestamp;){let a=H(this,mr).shift();tt(this,Bi,ls).call(this,H(this,hn),a)}o.decodeTimestamp<=H(this,hn).lastDecodeTimestamp?tt(this,Bi,ls).call(this,H(this,xn),o):H(this,pr).push(o)}else tt(this,Bi,ls).call(this,H(this,xn),o)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(tt(this,Fh,Ld).call(this),!H(this,Le).audio)throw new Error("No audio track declared.");if(typeof H(this,Le).fastStart=="object"&&H(this,hn).samples.length===H(this,Le).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${H(this,Le).fastStart.expectedAudioChunks}).`);let r=tt(this,Uh,Pd).call(this,H(this,hn),n,e,t,i,s);if(H(this,Le).fastStart==="fragmented"&&H(this,xn)){for(;H(this,pr).length>0&&H(this,pr)[0].decodeTimestamp<=r.decodeTimestamp;){let o=H(this,pr).shift();tt(this,Bi,ls).call(this,H(this,xn),o)}r.decodeTimestamp<=H(this,xn).lastDecodeTimestamp?tt(this,Bi,ls).call(this,H(this,hn),r):H(this,mr).push(r)}else tt(this,Bi,ls).call(this,H(this,hn),r)}finalize(){if(H(this,Wa))throw new Error("Cannot finalize a muxer more than once.");if(H(this,Le).fastStart==="fragmented"){for(let e of H(this,pr))tt(this,Bi,ls).call(this,H(this,xn),e);for(let e of H(this,mr))tt(this,Bi,ls).call(this,H(this,hn),e);tt(this,Vh,Wd).call(this,!1)}else H(this,xn)&&tt(this,Xa,Hh).call(this,H(this,xn)),H(this,hn)&&tt(this,Xa,Hh).call(this,H(this,hn));let n=[H(this,xn),H(this,hn)].filter(Boolean);if(H(this,Le).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let s=Lh(n,H(this,xo)),r=H(this,ze).measureBox(s);e=H(this,ze).measureBox(H(this,Zn));let o=H(this,ze).pos+r+e;for(let a of H(this,yo)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,e+=l.byteLength}if(o<2**32)break;e>=2**32&&(H(this,Zn).largeSize=!0)}let t=Lh(n,H(this,xo));H(this,ze).writeBox(t),H(this,Zn).size=e,H(this,ze).writeBox(H(this,Zn));for(let i of H(this,yo))for(let s of i.samples)H(this,ze).write(s.data),s.data=null}else if(H(this,Le).fastStart==="fragmented"){let e=H(this,ze).pos,t=AE(n);H(this,ze).writeBox(t);let i=H(this,ze).pos-e;H(this,ze).seek(H(this,ze).pos-4),H(this,ze).writeU32(i)}else{let e=H(this,ze).offsets.get(H(this,Zn)),t=H(this,ze).pos-e;H(this,Zn).size=t,H(this,Zn).largeSize=t>=2**32,H(this,ze).patchBox(H(this,Zn));let i=Lh(n,H(this,xo));if(typeof H(this,Le).fastStart=="object"){H(this,ze).seek(H(this,zh)),H(this,ze).writeBox(i);let s=e-H(this,ze).pos;H(this,ze).writeBox(HT(s))}else H(this,ze).writeBox(i)}tt(this,So,qa).call(this),H(this,ze).finalize(),un(this,Wa,!0)}};Le=new WeakMap;ze=new WeakMap;zh=new WeakMap;Zn=new WeakMap;xn=new WeakMap;hn=new WeakMap;xo=new WeakMap;yo=new WeakMap;zd=new WeakMap;pr=new WeakMap;mr=new WeakMap;Wa=new WeakMap;Cd=new WeakSet;U0=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Gh))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!kE.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!zE.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!VE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Rd=new WeakSet;F0=function(){var n;if(H(this,ze).writeBox(zT({holdsAvc:((n=H(this,Le).video)==null?void 0:n.codec)==="avc",fragmented:H(this,Le).fastStart==="fragmented"})),un(this,zh,H(this,ze).pos),H(this,Le).fastStart==="in-memory")un(this,Zn,wd(!1));else if(H(this,Le).fastStart!=="fragmented"){if(typeof H(this,Le).fastStart=="object"){let e=tt(this,Hd,O0).call(this);H(this,ze).seek(H(this,ze).pos+e)}un(this,Zn,wd(!0)),H(this,ze).writeBox(H(this,Zn))}tt(this,So,qa).call(this)};Hd=new WeakSet;O0=function(){if(typeof H(this,Le).fastStart!="object")return;let n=0,e=[H(this,Le).fastStart.expectedVideoChunks,H(this,Le).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};Id=new WeakSet;B0=function(){if(H(this,Le).video&&un(this,xn,{id:1,info:{type:"video",codec:H(this,Le).video.codec,width:H(this,Le).video.width,height:H(this,Le).video.height,rotation:H(this,Le).video.rotation??0,decoderConfig:null},timescale:H(this,Le).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Le).audio&&(un(this,hn,{id:H(this,Le).video?2:1,info:{type:"audio",codec:H(this,Le).audio.codec,numberOfChannels:H(this,Le).audio.numberOfChannels,sampleRate:H(this,Le).audio.sampleRate,decoderConfig:null},timescale:H(this,Le).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),H(this,Le).audio.codec==="aac")){let n=tt(this,Vd,k0).call(this,2,H(this,Le).audio.sampleRate,H(this,Le).audio.numberOfChannels);H(this,hn).info.decoderConfig={codec:H(this,Le).audio.codec,description:n,numberOfChannels:H(this,Le).audio.numberOfChannels,sampleRate:H(this,Le).audio.sampleRate}}};Vd=new WeakSet;k0=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=e.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let c=0;c<o.length;c+=8)l[c/8]=parseInt(o.slice(c,c+8),2);return l};Uh=new WeakSet;Pd=function(n,e,t,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,c=s/1e6,h=tt(this,Gd,z0).call(this,a,l,n);return a=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:zi(c,n.timescale)}};Bi=new WeakSet;ls=function(n,e){H(this,Le).fastStart!=="fragmented"&&n.samples.push(e);let t=zi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=zi(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,H(this,Le).fastStart!=="fragmented"){let o=Oh(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Oh(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===t?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,H(this,Le).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:zi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(H(this,Le).fastStart==="fragmented"){let r=H(this,xn)??H(this,hn),o=H(this,Le).minFragmentDuration??1;n===r&&e.type==="key"&&s>=o&&(i=!0,tt(this,Vh,Wd).call(this))}else i=s>=.5}i&&(n.currentChunk&&tt(this,Xa,Hh).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};Gd=new WeakSet;z0=function(n,e,t){var o,a;let i=H(this,Le).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(H(this,Le).firstTimestampBehavior==="offset"||H(this,Le).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let l;H(this,Le).firstTimestampBehavior==="offset"?l=t.firstDecodeTimestamp:l=Math.min(((o=H(this,xn))==null?void 0:o.firstDecodeTimestamp)??1/0,((a=H(this,hn))==null?void 0:a.firstDecodeTimestamp)??1/0),e-=l,n-=l}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Xa=new WeakSet;Hh=function(n){if(H(this,Le).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),H(this,yo).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Oh(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),H(this,Le).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=H(this,ze).pos;for(let e of n.currentChunk.samples)H(this,ze).write(e.data),e.data=null;tt(this,So,qa).call(this)}};Vh=new WeakSet;Wd=function(n=!0){if(H(this,Le).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[H(this,xn),H(this,hn)].filter(a=>a&&a.currentChunk);if(e.length===0)return;let t=OT(this,zd)._++;if(t===1){let a=Lh(e,H(this,xo),!0);H(this,ze).writeBox(a)}let i=H(this,ze).pos,s=T0(t,e);H(this,ze).writeBox(s);{let a=wd(!1),l=0;for(let h of e)for(let u of h.currentChunk.samples)l+=u.size;let c=H(this,ze).measureBox(a)+l;c>=2**32&&(a.largeSize=!0,c=H(this,ze).measureBox(a)+l),a.size=c,H(this,ze).writeBox(a)}for(let a of e){a.currentChunk.offset=H(this,ze).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)H(this,ze).write(l.data),l.data=null}let r=H(this,ze).pos;H(this,ze).seek(H(this,ze).offsets.get(s));let o=T0(t,e);H(this,ze).writeBox(o),H(this,ze).seek(r);for(let a of e)a.finalizedChunks.push(a.currentChunk),H(this,yo).push(a.currentChunk),a.currentChunk=null;n&&tt(this,So,qa).call(this)};So=new WeakSet;qa=function(){H(this,ze)instanceof kd&&H(this,ze).flush()};Fh=new WeakSet;Ld=function(){if(H(this,Wa))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var bo=Math.pow(2,-24),Ya=Symbol("SKIP_GENERATION"),Wh={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Ya]:!1};function Et(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function Za(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let s=n[i+3]-n[i];s>t&&(t=s,e=i)}return e}function Xd(n,e,t){for(let i=0;i<3;i++){let s=e[n+2*i],r=e[n+2*i+1],o=s-r,a=s+r;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function Xh(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}function at(n,e){return e[n+15]===65535}function xt(n,e){return e[n+6]}function wt(n,e){return e[n+14]}function mt(n){return n+8}function gt(n,e){let t=e[n+6];return n+t*8}function Mo(n,e){return e[n+7]}function $h(n,e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,p=-1/0,x=-1/0,g=-1/0,m=n.offset||0;for(let _=(e-m)*6,b=(e+t-m)*6;_<b;_+=6){let S=n[_+0],M=n[_+1],E=S-M,v=S+M;E<r&&(r=E),v>l&&(l=v),S<u&&(u=S),S>p&&(p=S);let y=n[_+2],T=n[_+3],w=y-T,A=y+T;w<o&&(o=w),A>c&&(c=A),y<f&&(f=y),y>x&&(x=y);let R=n[_+4],N=n[_+5],P=R-N,F=R+N;P<a&&(a=P),F>h&&(h=F),R<d&&(d=R),R>g&&(g=R)}i[0]=r,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=p,s[4]=x,s[5]=g}var Gi=8,qd=8,$d=new Int32Array(Gi),Vi=new Float32Array(Gi*6),wo=new Float32Array(Gi*6),Mi=new Float32Array(6),qh=new Float32Array(6),Ds=new Int32Array(qd),G0=new Float32Array(qd*6);function XE(n,e,t,i){for(let s=0;s<3;s++){let r=e[n+2*s],o=e[n+2*s+1],a=r-o,l=r+o;a<t[i+s]&&(t[i+s]=a),l>t[i+s+3]&&(t[i+s+3]=l)}}function W0(n,e){let t=n[e+3]-n[e],i=n[e+4]-n[e+1],s=n[e+5]-n[e+2];return 2*(t*i+i*s+s*t)}function X0(n,e,t,i,s,r){let o=-1,a=0;if(r===0)o=Za(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=Za(n),o!==-1&&(a=$E(t,i,s,o));else if(r===2){let l=Xh(n),c=1.25*s,h=t.offset||0,u=(i-h)*6,f=(i+s-h)*6;for(let d=0;d<3;d++){let p=e[d],m=(e[d+3]-p)/Gi;if(s<qd){for(let _=0;_<s;_++){let b=u+_*6,S=t[b+2*d],M=_;for(;M>0&&t[Ds[M-1]+2*d]>S;)Ds[M]=Ds[M-1],M--;Ds[M]=b}for(let _=0;_<3;_++)Mi[_]=1/0,Mi[_+3]=-1/0,qh[_]=1/0,qh[_+3]=-1/0;for(let _=s-1;_>=0;_--)Xd(Ds[_],t,qh),G0.set(qh,_*6);for(let _=0;_<s-1;_++){Xd(Ds[_],t,Mi);let b=t[Ds[_+1]+2*d];if(t[Ds[_]+2*d]===b)continue;let S=_+1,M=s-S,E=Xh(Mi)/l,v=W0(G0,S*6)/l,y=1+1.25*(E*S+v*M);y<c&&(o=d,c=y,a=b)}}else{for(let S=0;S<Gi;S++){$d[S]=0;for(let M=0;M<3;M++)Vi[S*6+M]=1/0,Vi[S*6+M+3]=-1/0}for(let S=u;S<f;S+=6){let v=~~((t[S+2*d]-p)/m);v>=Gi&&(v=Gi-1),$d[v]++,XE(S,t,Vi,v*6)}let _=(Gi-1)*6;for(let S=0;S<6;S++)wo[_+S]=Vi[_+S];for(let S=Gi-2;S>=0;S--){let M=S*6,E=M+6;for(let v=0;v<3;v++)wo[M+v]=Math.min(Vi[M+v],wo[E+v]),wo[M+v+3]=Math.max(Vi[M+v+3],wo[E+v+3])}let b=0;for(let S=0;S<Gi-1;S++){let M=S*6,E=$d[S];if(E!==0)for(let A=0;A<3;A++)b===0?(Mi[A]=Vi[M+A],Mi[A+3]=Vi[M+A+3]):(Mi[A]=Math.min(Mi[A],Vi[M+A]),Mi[A+3]=Math.max(Mi[A+3],Vi[M+A+3]));b+=E;let v=0,y=0;b!==0&&(v=Xh(Mi)/l);let T=s-b;T!==0&&(y=W0(wo,M+6)/l);let w=1+1.25*(v*b+y*T);w<c&&(o=d,c=w,a=p+m+S*m)}}}}else typeof r=="function"?{axis:o,pos:a}=r(n,e,t,i,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function $E(n,e,t,i){let s=0,r=n.offset;for(let o=e,a=e+t;o<a;o++)s+=n[(o-r)*6+i*2];return s/t}function $0(n,e,t,i,s,r){let o=i,a=i+s-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;o<=a&&t[(o-h)*6+c]<l;)o++;for(;o<=a&&t[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<e;u++){let f=n[o*e+u];n[o*e+u]=n[a*e+u],n[a*e+u]=f}for(let u=0;u<6;u++){let f=o-h,d=a-h,p=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=p}o++,a--}else return o}}var qE=Math.pow(2,32),To=new Float32Array(6),Yh=new Float32Array(6);function YE(n,e,t,i,s,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=n.primitiveBuffer,p=n.primitiveBufferStride,x=f?SharedArrayBuffer:ArrayBuffer,g=new x(32*Math.max(1,2*Math.ceil(i)-1)),m=new Float32Array(g),_=new Uint32Array(g),b=new Uint16Array(g),S=0,M=!1;return $h(e,t,i,To,Yh),y(t,i,0),g.slice(0,S*32);function E(T){u&&u((T-r.offset)/r.count)}function v(T,w,A){let R=T*2;_[T+6]=w,b[R+14]=A,b[R+15]=65535,E(w+A)}function y(T,w,A){let R=S++,N=R*8;m.set(To,N),!M&&A>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let P=w>c;if(w<=l&&!P||A>=o){v(N,T,w);return}let F=X0(To,Yh,e,T,w,h),B=F.axis===-1?-1:$0(d,p,e,T,w,F);if(F.axis===-1||B===T||B===T+w){if(!P){v(N,T,w);return}F.axis=Math.max(0,Za(To)),B=T+Math.max(1,Math.floor(w/2))}_[N+7]=F.axis;let z=B-T;$h(e,T,z,To,Yh),y(T,z,A+1);let J=S-R;if(J>qE)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[N+6]=J;let G=w-z;$h(e,B,G,To,Yh),y(B,G,A+1)}}function q0(n,e){let t=n.getRootRanges(e.range),i=t[0],s=t[t.length-1],r={offset:i.offset,count:s.offset+s.count-i.offset},o=new Float32Array(6*r.count);o.offset=r.offset,n.computePrimitiveBounds(r.offset,r.count,o),n._roots=t.map(a=>YE(n,o,a.offset,a.count,e,r))}var Ns=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Yd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Je=new Yd;var Us,Ao,Eo=[],Zh=new Ns(()=>new vt);function Y0(n,e,t,i,s,r){Us=Zh.getPrimitive(),Ao=Zh.getPrimitive(),Eo.push(Us,Ao),Je.setBuffer(n._roots[e]);let o=Zd(0,n.geometry,t,i,s,r);Je.clearBuffer(),Zh.releasePrimitive(Us),Zh.releasePrimitive(Ao),Eo.pop(),Eo.pop();let a=Eo.length;return a>0&&(Ao=Eo[a-1],Us=Eo[a-2]),o}function Zd(n,e,t,i,s=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(at(h,l)){let f=xt(n,c),d=wt(h,l);return Et(n,a,Us),i(f,d,!1,o,r+n/8,Us)}else{let w=function(R){let{uint16Array:N,uint32Array:P}=Je,F=R*2;for(;!at(F,N);)R=mt(R),F=R*2;return xt(R,P)},A=function(R){let{uint16Array:N,uint32Array:P}=Je,F=R*2;for(;!at(F,N);)R=gt(R,P),F=R*2;return xt(R,P)+wt(F,N)},f=mt(n),d=gt(n,c),p=f,x=d,g,m,_,b;if(s&&(_=Us,b=Ao,Et(p,a,_),Et(x,a,b),g=s(_),m=s(b),m<g)){p=d,x=f;let R=g;g=m,m=R,_=b}_||(_=Us,Et(p,a,_));let S=at(p*2,l),M=t(_,S,g,o+1,r+p/8),E;if(M===2){let R=w(p),P=A(p)-R;E=i(R,P,!0,o+1,r+p/8,_)}else E=M&&Zd(p,e,t,i,s,r,o+1);if(E)return!0;b=Ao,Et(x,a,b);let v=at(x*2,l),y=t(b,v,m,o+1,r+x/8),T;if(y===2){let R=w(x),P=A(x)-R;T=i(R,P,!0,o+1,r+x/8,b)}else T=y&&Zd(x,e,t,i,s,r,o+1);return!!T}}var Ka=new Je.constructor,Kh=new Je.constructor,Fs=new Ns(()=>new vt),Co=new vt,Ro=new vt,Jd=new vt,jd=new vt,Qd=!1;function Z0(n,e,t,i){if(Qd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Qd=!0;let s=n._roots,r=e._roots,o,a=0,l=0,c=new ke().copy(t).invert();for(let h=0,u=s.length;h<u;h++){Ka.setBuffer(s[h]),l=0;let f=Fs.getPrimitive();Et(0,Ka.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(Kh.setBuffer(r[d]),o=wi(0,0,t,c,i,a,l,0,0,f),Kh.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Fs.releasePrimitive(f),Ka.clearBuffer(),a+=s[h].byteLength/32,o)break}return Qd=!1,o}function wi(n,e,t,i,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,f;h?(u=Kh,f=Ka):(u=Ka,f=Kh);let d=u.float32Array,p=u.uint32Array,x=u.uint16Array,g=f.float32Array,m=f.uint32Array,_=f.uint16Array,b=n*2,S=e*2,M=at(b,x),E=at(S,_),v=!1;if(E&&M)h?v=s(xt(e,m),wt(e*2,_),xt(n,p),wt(n*2,x),l,o+e/8,a,r+n/8):v=s(xt(n,p),wt(n*2,x),xt(e,m),wt(e*2,_),a,r+n/8,l,o+e/8);else if(E){let y=Fs.getPrimitive();Et(e,g,y),y.applyMatrix4(t);let T=mt(n),w=gt(n,p);Et(T,d,Co),Et(w,d,Ro);let A=y.intersectsBox(Co),R=y.intersectsBox(Ro);v=A&&wi(e,T,i,t,s,o,r,l,a+1,y,!h)||R&&wi(e,w,i,t,s,o,r,l,a+1,y,!h),Fs.releasePrimitive(y)}else{let y=mt(e),T=gt(e,m);Et(y,g,Jd),Et(T,g,jd);let w=c.intersectsBox(Jd),A=c.intersectsBox(jd);if(w&&A)v=wi(n,y,t,i,s,r,o,a,l+1,c,h)||wi(n,T,t,i,s,r,o,a,l+1,c,h);else if(w)if(M)v=wi(n,y,t,i,s,r,o,a,l+1,c,h);else{let R=Fs.getPrimitive();R.copy(Jd).applyMatrix4(t);let N=mt(n),P=gt(n,p);Et(N,d,Co),Et(P,d,Ro);let F=R.intersectsBox(Co),B=R.intersectsBox(Ro);v=F&&wi(y,N,i,t,s,o,r,l,a+1,R,!h)||B&&wi(y,P,i,t,s,o,r,l,a+1,R,!h),Fs.releasePrimitive(R)}else if(A)if(M)v=wi(n,T,t,i,s,r,o,a,l+1,c,h);else{let R=Fs.getPrimitive();R.copy(jd).applyMatrix4(t);let N=mt(n),P=gt(n,p);Et(N,d,Co),Et(P,d,Ro);let F=R.intersectsBox(Co),B=R.intersectsBox(Ro);v=F&&wi(T,N,i,t,s,o,r,l,a+1,R,!h)||B&&wi(T,P,i,t,s,o,r,l,a+1,R,!h),Fs.releasePrimitive(R)}}return v}var Jh=new class{constructor(){let n=null,e=null,t=null,i=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(i)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=n=r._roots[o],this.uint16Array=t=new Uint16Array(n),this.uint32Array=e=new Uint32Array(n)},this.reset=()=>{this.root=null,this.buffer=n=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!at(o,t);)r=mt(r),o=r*2;return xt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!at(o,t);)r=gt(r,e),o=r*2;return xt(r,e)+wt(o,t)};let s=(r,o,a)=>{let l=o*2,c=at(l,t);if(!r(a,c,o)&&!c){let u=mt(o),f=gt(o,e);s(r,u,a+1),s(r,f,a+1)}};this.traverseBuffer=r=>{if(i)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");i=!0;try{s(r,0,0)}finally{i=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,h=e[l+6],u=t[c+14];return r(o,a,new Float32Array(n,l*4,6),h,u)}else{let c=Mo(l,e);return r(o,a,new Float32Array(n,l*4,6),c)}})}}};var K0="0.10.1";var J0=new vt,Io=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=K0);var jh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Wh,...e},q0(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,i,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,Io,0);let[d,p,x,g,m,_]=Io;d<r&&(r=d),g>l&&(l=g),p<o&&(o=p),m>c&&(c=m),x<a&&(a=x),_>h&&(h=_)}return i[s+0]=r,i[s+1]=o,i[s+2]=a,i[s+3]=l,i[s+4]=c,i[s+5]=h,i}computePrimitiveBounds(e,t,i){let s=i.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,Io,0);let[a,l,c,h,u,f]=Io,d=(a+h)/2,p=(l+u)/2,x=(c+f)/2,g=(h-a)/2,m=(u-l)/2,_=(f-c)/2,b=(r-s)*6;i[b+0]=d,i[b+1]=g+(Math.abs(d)+g)*bo,i[b+2]=p,i[b+3]=m+(Math.abs(p)+m)*bo,i[b+4]=x,i[b+5]=_+(Math.abs(x)+_)*bo}return i}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(i=>i+e>=2**16)){let i=t.buffer.constructor;t=new Uint32Array(new i(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let i=0,s=t.length;i<s;i++)t[i]+=e}else{let i=this._roots;for(let s=0;s<i.length;s++){let r=i[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;at(u,a)&&(o[h+6]+=e)}}}}traverse(e,t=0){Jh.setBVH(this,t),Jh.traverse(e),Jh.reset()}refit(){let e=this._roots;for(let t=0,i=e.length;t<i;t++){let s=e[t],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(at(u,o)){let d=xt(h,r),p=wt(u,o);this.writePrimitiveRangeBounds(d,p,Io,0),a.set(Io,h)}else{let d=mt(h),p=gt(h,r);for(let x=0;x<3;x++){let g=a[d+x],m=a[d+x+3],_=a[p+x],b=a[p+x+3];a[h+x]=g<_?g:_,a[h+x+3]=m>b?m:b}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{Et(0,new Float32Array(i),J0),e.union(J0)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:i,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(s&&r){let u=s;s=(f,d,p,x,g)=>u(f,d,p,x,g)?!0:a(f,d,this,r,p,x,o)}else s||(r?s=(u,f,d,p)=>a(u,f,this,r,d,p,o):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=Y0(this,u,i,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,i){let{intersectsRanges:s}=i;return Z0(this,e,t,s)}};function j0(){return typeof SharedArrayBuffer<"u"}function ep(n){return n.index?n.index.count:n.attributes.position.count}function Os(n){return ep(n)/3}function KE(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function Q0(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=KE(t,i);n.setIndex(new ct(s,1));for(let r=0;r<t;r++)s[r]=r}}function JE(n,e,t){let i=ep(n)/t,s=e||n.drawRange,r=s.start/t,o=(s.start+s.count)/t,a=Math.max(0,r),l=Math.min(i,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function jE(n,e){return n.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function tp(n,e,t){let i=JE(n,e,t),s=jE(n,t);if(!s.length)return[i];let r=[],o=i.offset,a=i.offset+i.count,l=ep(n)/t,c=[];for(let f of s){let{offset:d,count:p}=f,x=d,g=isFinite(p)?p:l-d,m=d+g;x<a&&m>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function QE(n,e){let t=n[n.length-1],i=t.offset+t.count>2**16,s=n.reduce((c,h)=>c+h.count,0),r=i?4:2,o=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=i?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<n.length;c++){let{offset:h,count:u}=n[c];for(let f=0;f<u;f++)a[l+f]=h+f;l+=u}return a}var Qh=class extends jh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!j0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Wh,...t},t[Ya]||this.init(t)}init(e){let{geometry:t,primitiveStride:i}=this;if(e.indirect){let s=tp(t,e.range,i),r=QE(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else Q0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new vt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:tp(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var jn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}setFromPoints(e,t){let i=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);i=l<i?l:i,s=l>s?l:s}this.min=i,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};jn.prototype.setFromBox=(function(){let n=new L;return function(t,i){let s=i.min,r=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){n.x=s.x*l+r.x*(1-l),n.y=s.y*c+r.y*(1-c),n.z=s.z*h+r.z*(1-h);let u=t.dot(n);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();var eA=(function(){let n=new L,e=new L,t=new L;return function(s,r,o){let a=s.start,l=n,c=r.start,h=e;t.subVectors(a,c),n.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(l),d=h.dot(h),p=t.dot(l),g=l.dot(l)*d-f*f,m,_;g!==0?m=(u*f-p*d)/g:m=0,_=(u+m*f)/d,o.x=m,o.y=_}})(),Ja=(function(){let n=new Ce,e=new L,t=new L;return function(s,r,o,a){eA(s,r,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=e,d=t;if(s.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){o.copy(f),a.copy(u);return}else{o.copy(h),a.copy(d);return}}}})(),e_=(function(){let n=new L,e=new L,t=new Jt,i=new gn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=h,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let m=x.projectPoint(l,e);if(o.containsPoint(m))return!0}return!1}})();var tA=["x","y","z"],hs=1e-15,t_=hs*hs;function li(n){return Math.abs(n)<hs}var yn=class extends mn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new jn),this.points=[this.a,this.b,this.c],this.plane=new Jt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gn,this.needsUpdate=!0}intersectsSphere(e){return e_(e,this)}update(){let e=this.a,t=this.b,i=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);let c=r[1],h=o[1];c.subVectors(e,t),h.setFromPoints(c,s);let u=r[2],f=o[2];u.subVectors(t,i),f.setFromPoints(u,s);let d=r[3],p=o[3];d.subVectors(i,e),p.setFromPoints(d,s);let x=c.length(),g=u.length(),m=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<hs?g<hs||m<hs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):g<hs?m<hs?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<hs&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};yn.prototype.closestPointToSegment=(function(){let n=new L,e=new L,t=new gn;return function(s,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,n)!==null&&this.containsPoint(n))return r&&r.copy(n),o&&o.copy(n),0;for(let p=0;p<3;p++){let x=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[x]),Ja(t,s,n,e),h=n.distanceToSquared(e),h<u&&(u=h,r&&r.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),h=a.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),h=l.distanceToSquared(n),h<u&&(u=h,r&&r.copy(n),o&&o.copy(l)),Math.sqrt(u)}})();yn.prototype.intersectsTriangle=(function(){let n=new yn,e=new jn,t=new jn,i=new L,s=new L,r=new L,o=new L,a=new gn,l=new gn,c=new L,h=new Ce,u=new Ce;function f(b,S,M,E){let v=i;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?v.copy(b.plane.normal):v.copy(S.plane.normal);let y=b.satBounds,T=b.satAxes;for(let R=1;R<4;R++){let N=y[R],P=T[R];if(e.setFromPoints(P,S.points),N.isSeparated(e)||(o.copy(v).cross(P),e.setFromPoints(o,b.points),t.setFromPoints(o,S.points),e.isSeparated(t)))return!1}let w=S.satBounds,A=S.satAxes;for(let R=1;R<4;R++){let N=w[R],P=A[R];if(e.setFromPoints(P,b.points),N.isSeparated(e)||(o.crossVectors(v,P),e.setFromPoints(o,b.points),t.setFromPoints(o,S.points),e.isSeparated(t)))return!1}return M&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function d(b,S,M,E,v,y,T,w,A,R,N){let P=T/(T-w);R.x=E+(v-E)*P,N.start.subVectors(S,b).multiplyScalar(P).add(b),P=T/(T-A),R.y=E+(y-E)*P,N.end.subVectors(M,b).multiplyScalar(P).add(b)}function p(b,S,M,E,v,y,T,w,A,R,N){if(v>0)d(b.c,b.a,b.b,E,S,M,A,T,w,R,N);else if(y>0)d(b.b,b.a,b.c,M,S,E,w,T,A,R,N);else if(w*A>0||T!=0)d(b.a,b.b,b.c,S,M,E,T,w,A,R,N);else if(w!=0)d(b.b,b.a,b.c,M,S,E,w,T,A,R,N);else if(A!=0)d(b.c,b.a,b.b,E,S,M,A,T,w,R,N);else return!0;return!1}function x(b,S,M,E){let v=S.degenerateSegment,y=b.plane.distanceToPoint(v.start),T=b.plane.distanceToPoint(v.end);return li(y)?li(T)?f(b,S,M,E):(M&&(M.start.copy(v.start),M.end.copy(v.start)),b.containsPoint(v.start)):li(T)?(M&&(M.start.copy(v.end),M.end.copy(v.end)),b.containsPoint(v.end)):b.plane.intersectLine(v,i)!=null?(M&&(M.start.copy(i),M.end.copy(i)),b.containsPoint(i)):!1}function g(b,S,M){let E=S.a;return li(b.plane.distanceToPoint(E))&&b.containsPoint(E)?(M&&(M.start.copy(E),M.end.copy(E)),!0):!1}function m(b,S,M){let E=b.degenerateSegment,v=S.a;return E.closestPointToPoint(v,!0,i),v.distanceToSquared(i)<t_?(M&&(M.start.copy(v),M.end.copy(v)),!0):!1}function _(b,S,M,E){if(b.isDegenerateIntoSegment)if(S.isDegenerateIntoSegment){let v=b.degenerateSegment,y=S.degenerateSegment,T=s,w=r;v.delta(T),y.delta(w);let A=i.subVectors(y.start,v.start),R=T.x*w.y-T.y*w.x;if(li(R))return!1;let N=(A.x*w.y-A.y*w.x)/R,P=-(T.x*A.y-T.y*A.x)/R;if(N<0||N>1||P<0||P>1)return!1;let F=v.start.z+T.z*N,B=y.start.z+w.z*P;return li(F-B)?(M&&(M.start.copy(v.start).addScaledVector(T,N),M.end.copy(v.start).addScaledVector(T,N)),!0):!1}else return S.isDegenerateIntoPoint?m(b,S,M):x(S,b,M,E);else{if(b.isDegenerateIntoPoint)return S.isDegenerateIntoPoint?S.a.distanceToSquared(b.a)<t_?(M&&(M.start.copy(b.a),M.end.copy(b.a)),!0):!1:S.isDegenerateIntoSegment?m(S,b,M):g(S,b,M);if(S.isDegenerateIntoPoint)return g(b,S,M);if(S.isDegenerateIntoSegment)return x(b,S,M,E)}}return function(S,M=null,E=!1){this.needsUpdate&&this.update(),S.isExtendedTriangle?S.needsUpdate&&S.update():(n.copy(S),n.update(),S=n);let v=_(this,S,M,E);if(v!==void 0)return v;let y=this.plane,T=S.plane,w=T.distanceToPoint(this.a),A=T.distanceToPoint(this.b),R=T.distanceToPoint(this.c);li(w)&&(w=0),li(A)&&(A=0),li(R)&&(R=0);let N=w*A,P=w*R;if(N>0&&P>0)return!1;let F=y.distanceToPoint(S.a),B=y.distanceToPoint(S.b),z=y.distanceToPoint(S.c);li(F)&&(F=0),li(B)&&(B=0),li(z)&&(z=0);let J=F*B,G=F*z;if(J>0&&G>0)return!1;s.copy(y.normal),r.copy(T.normal);let Y=s.cross(r),ne=0,ye=Math.abs(Y.x),we=Math.abs(Y.y);we>ye&&(ye=we,ne=1),Math.abs(Y.z)>ye&&(ne=2);let se=tA[ne],re=this.a[se],xe=this.b[se],le=this.c[se],De=S.a[se],ut=S.b[se],Re=S.c[se];if(p(this,re,xe,le,N,P,w,A,R,h,a))return f(this,S,M,E);if(p(S,De,ut,Re,J,G,F,B,z,u,l))return f(this,S,M,E);if(h.y<h.x){let Xe=h.y;h.y=h.x,h.x=Xe,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){let Xe=u.y;u.y=u.x,u.x=Xe,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();yn.prototype.distanceToPoint=(function(){let n=new L;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();yn.prototype.distanceToTriangle=(function(){let n=new L,e=new L,t=["a","b","c"],i=new gn,s=new gn;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=t[u],p=o[d];this.closestPointToPoint(p,n),f=p.distanceToSquared(n),f<h&&(h=f,a&&a.copy(n),l&&l.copy(p));let x=this[d];o.closestPointToPoint(x,n),f=x.distanceToSquared(n),f<h&&(h=f,a&&a.copy(x),l&&l.copy(n))}for(let u=0;u<3;u++){let f=t[u],d=t[(u+1)%3];i.set(this[f],this[d]);for(let p=0;p<3;p++){let x=t[p],g=t[(p+1)%3];s.set(o[x],o[g]),Ja(i,s,n,e);let m=n.distanceToSquared(e);m<h&&(h=m,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(h)}})();var Gt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new ke,this.invMatrix=new ke,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new jn),this.alignedSatBounds=new Array(3).fill().map(()=>new jn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Gt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?i.x:t.x,d.y=h?i.y:t.y,d.z=u?i.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){let h=o[c],u=r[c],f=1<<c,d=s[f];h.subVectors(a,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Gt.prototype.intersectsBox=(function(){let n=new jn;return function(t){this.needsUpdate&&this.update();let i=t.min,s=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=s.x,a[0].isSeparated(n)||(n.min=i.y,n.max=s.y,a[1].isSeparated(n))||(n.min=i.z,n.max=s.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],h=r[l];if(n.setFromBox(c,t),h.isSeparated(n))return!1}return!0}})();Gt.prototype.intersectsTriangle=(function(){let n=new yn,e=new Array(3),t=new jn,i=new jn,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let d=a[f],p=l[f];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}let c=o.satBounds,h=o.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],p=h[f];if(t.setFromPoints(p,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let x=h[p];if(s.crossVectors(d,x),t.setFromPoints(s,e),i.setFromPoints(s,u),t.isSeparated(i))return!1}}return!0}})();Gt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Gt.prototype.distanceToPoint=(function(){let n=new L;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Gt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new gn),t=new Array(12).fill().map(()=>new gn),i=new L,s=new L;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,i),o.clampPoint(i,s),l&&l.copy(i),c&&c.copy(s)),0;let h=a*a,u=o.min,f=o.max,d=this.points,p=1/0;for(let g=0;g<8;g++){let m=d[g];s.copy(m).clamp(u,f);let _=m.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(m),c&&c.copy(s),_<h))return Math.sqrt(_)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){let b=(g+1)%3,S=(g+2)%3,M=m<<b|_<<S,E=1<<g|m<<b|_<<S,v=d[M],y=d[E];e[x].set(v,y);let w=n[g],A=n[b],R=n[S],N=t[x],P=N.start,F=N.end;P[w]=u[w],P[A]=m?u[A]:f[A],P[R]=_?u[R]:f[R],F[w]=f[w],F[A]=m?u[A]:f[A],F[R]=_?u[R]:f[R],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let _=0;_<=1;_++){s.x=g?f.x:u.x,s.y=m?f.y:u.y,s.z=_?f.z:u.z,this.closestPointToPoint(s,i);let b=s.distanceToSquared(i);if(b<p&&(p=b,l&&l.copy(i),c&&c.copy(s),b<h))return Math.sqrt(b)}for(let g=0;g<12;g++){let m=e[g];for(let _=0;_<12;_++){let b=t[_];Ja(m,b,i,s);let S=i.distanceToSquared(s);if(S<p&&(p=S,l&&l.copy(i),c&&c.copy(s),S<h))return Math.sqrt(S)}}return Math.sqrt(p)}})();var np=class extends Ns{constructor(){super(()=>new yn)}},Un=new np;var ja=new L,ip=new L;function n_(n,e,t={},i=0,s=1/0){let r=i*i,o=s*s,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:h=>(ja.copy(e).clamp(h.min,h.max),ja.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<a&&f<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,ja);let f=e.distanceToSquared(ja);return f<a&&(ip.copy(ja),a=f,l=u),f<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(ip):t.point=ip.clone(),t.distance=c,t.faceIndex=l,t}var eu=parseInt("187")>=169,nA=parseInt("187")<=161,xr=new L,yr=new L,vr=new L,tu=new Ce,nu=new Ce,iu=new Ce,i_=new L,s_=new L,r_=new L,Qa=new L;function iA(n,e,t,i,s,r,o,a){let l;if(r===_n?l=n.intersectTriangle(i,t,e,!0,s):l=n.intersectTriangle(e,t,i,r!==cn,s),l===null)return null;let c=n.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function o_(n,e,t,i,s,r,o,a,l,c,h){xr.fromBufferAttribute(e,r),yr.fromBufferAttribute(e,o),vr.fromBufferAttribute(e,a);let u=iA(n,xr,yr,vr,Qa,l,c,h);if(u){if(i){tu.fromBufferAttribute(i,r),nu.fromBufferAttribute(i,o),iu.fromBufferAttribute(i,a),u.uv=new Ce;let d=mn.getInterpolation(Qa,xr,yr,vr,tu,nu,iu,u.uv);eu||(u.uv=d)}if(s){tu.fromBufferAttribute(s,r),nu.fromBufferAttribute(s,o),iu.fromBufferAttribute(s,a),u.uv1=new Ce;let d=mn.getInterpolation(Qa,xr,yr,vr,tu,nu,iu,u.uv1);eu||(u.uv1=d),nA&&(u.uv2=u.uv1)}if(t){i_.fromBufferAttribute(t,r),s_.fromBufferAttribute(t,o),r_.fromBufferAttribute(t,a),u.normal=new L;let d=mn.getInterpolation(Qa,xr,yr,vr,i_,s_,r_,u.normal);u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1),eu||(u.normal=d)}let f={a:r,b:o,c:a,normal:new L,materialIndex:0};if(mn.getNormal(xr,yr,vr,f.normal),u.face=f,u.faceIndex=r,eu){let d=new L;mn.getBarycoord(Qa,xr,yr,vr,d),u.barycoord=d}}return u}function a_(n){return n&&n.isMaterial?n.side:n}function Po(n,e,t,i,s,r,o){let a=i*3,l=a+0,c=a+1,h=a+2,{index:u,groups:f}=n;n.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:p,uv:x,uv1:g}=n.attributes;if(Array.isArray(e)){let m=i*3;for(let _=0,b=f.length;_<b;_++){let{start:S,count:M,materialIndex:E}=f[_];if(m>=S&&m<S+M){let v=a_(e[E]),y=o_(t,d,p,x,g,l,c,h,v,r,o);if(y)if(y.faceIndex=i,y.face.materialIndex=E,s)s.push(y);else return y}}}else{let m=a_(e),_=o_(t,d,p,x,g,l,c,h,m,r,o);if(_)if(_.faceIndex=i,_.face.materialIndex=0,s)s.push(_);else return _}return null}function Nt(n,e,t,i){let s=n.a,r=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),s.x=i.getX(a),s.y=i.getY(a),s.z=i.getZ(a),r.x=i.getX(l),r.y=i.getY(l),r.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function l_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++)Po(l,e,t,h,r,o,a)}function c_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Po(a,e,t,u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function h_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=h,Nt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function u_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(at(x,a)){let g=xt(f,o),m=wt(x,a),_=1/0,b=1/0,S=1/0,M=-1/0,E=-1/0,v=-1/0;for(let y=3*g,T=3*(g+m);y<T;y++){let w=i[y],A=s.getX(w),R=s.getY(w),N=s.getZ(w);A<_&&(_=A),A>M&&(M=A),R<b&&(b=R),R>E&&(E=R),N<S&&(S=N),N>v&&(v=N)}return l[f+0]!==_||l[f+1]!==b||l[f+2]!==S||l[f+3]!==M||l[f+4]!==E||l[f+5]!==v?(l[f+0]=_,l[f+1]=b,l[f+2]=S,l[f+3]=M,l[f+4]=E,l[f+5]=v,!0):!1}else{let g=mt(f),m=gt(f,o),_=p,b=!1,S=!1;if(e){if(!_){let w=g/8+d/32,A=m/8+d/32;b=e.has(w),S=e.has(A),_=!b&&!S}}else b=!0,S=!0;let M=_||b,E=_||S,v=!1;M&&(v=u(g,d,_));let y=!1;E&&(y=u(m,d,_));let T=v||y;if(T)for(let w=0;w<3;w++){let A=g+w,R=m+w,N=l[A],P=l[A+3],F=l[R],B=l[R+3];l[f+w]=N<F?N:F,l[f+w+3]=P>B?P:B}return T}}}function Cn(n,e,t,i,s){let r,o,a,l,c,h,u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,x=t.origin.y,g=t.origin.z,m=e[n],_=e[n+3],b=e[n+1],S=e[n+3+1],M=e[n+2],E=e[n+3+2];return u>=0?(r=(m-p)*u,o=(_-p)*u):(r=(_-p)*u,o=(m-p)*u),f>=0?(a=(b-x)*f,l=(S-x)*f):(a=(S-x)*f,l=(b-x)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(M-g)*d,h=(E-g)*d):(c=(E-g)*d,h=(M-g)*d),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=i)}function f_(n,e,t,i,s,r,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let h=i,u=i+s;h<u;h++){let f=c?c[h]:h;Po(l,e,t,f,r,o,a)}}function d_(n,e,t,i,s,r,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,h=null;for(let u=i,f=i+s;u<f;u++){let d;d=Po(a,e,t,l?l[u]:u,null,r,o),d&&d.distance<c&&(h=d,c=d.distance)}return h}function p_(n,e,t,i,s,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let h=n,u=e+n;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Nt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,s,r))return!0}return!1}function m_(n,e,t,i,s,r,o){Je.setBuffer(n._roots[e]),Cn(0,Je.float32Array,i,r,o)&&sp(0,n,t,i,s,r,o),Je.clearBuffer()}function sp(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(at(h,l)){let f=xt(n,c),d=wt(h,l);l_(e,t,i,f,d,s,r,o)}else{let f=mt(n);Cn(f,a,i,r,o)&&sp(f,e,t,i,s,r,o);let d=gt(n,c);Cn(d,a,i,r,o)&&sp(d,e,t,i,s,r,o)}}var sA=["x","y","z"];function g_(n,e,t,i,s,r){Je.setBuffer(n._roots[e]);let o=null;return Cn(0,Je.float32Array,i,s,r)&&(o=rp(0,n,t,i,s,r)),Je.clearBuffer(),o}function rp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Je,c=n*2;if(at(c,a)){let u=xt(n,l),f=wt(c,a);return c_(e,t,i,u,f,s,r)}else{let u=Mo(n,l),f=sA[u],p=i.direction[f]>=0,x,g;p?(x=mt(n),g=gt(n,l)):(x=gt(n,l),g=mt(n));let _=Cn(x,o,i,s,r)?rp(x,e,t,i,s,r):null;if(_){let M=_.point[f];if(p?M<=o[g+u]:M>=o[g+u+3])return _}let S=Cn(g,o,i,s,r)?rp(g,e,t,i,s,r):null;return _&&S?_.distance<=S.distance?_:S:_||S||null}}var su=new vt,Lo=new yn,Do=new yn,el=new ke,__=new Gt,ru=new Gt;function x_(n,e,t,i){Je.setBuffer(n._roots[e]);let s=op(0,n,t,i);return Je.clearBuffer(),s}function op(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),__.set(t.boundingBox.min,t.boundingBox.max,i),s=__),at(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=xt(n,a),g=wt(l,o);if(el.copy(i).invert(),t.boundsTree)return Et(n,r,ru),ru.matrix.copy(el),ru.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>ru.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let b=x*3,S=(g+x)*3;b<S;b+=3)if(Nt(Do,b,u,f),Do.needsUpdate=!0,_.intersectsTriangle(Do))return!0;return!1}});{let m=Os(t);for(let _=x*3,b=(g+x)*3;_<b;_+=3){Nt(Lo,_,u,f),Lo.a.applyMatrix4(el),Lo.b.applyMatrix4(el),Lo.c.applyMatrix4(el),Lo.needsUpdate=!0;for(let S=0,M=m*3;S<M;S+=3)if(Nt(Do,S,d,p),Do.needsUpdate=!0,Lo.intersectsTriangle(Do))return!0}}}else{let h=mt(n),u=gt(n,a);return Et(h,r,su),!!(s.intersectsBox(su)&&op(h,e,t,i,s)||(Et(u,r,su),s.intersectsBox(su)&&op(u,e,t,i,s)))}}var ou=new ke,ap=new Gt,tl=new Gt,rA=new L,oA=new L,aA=new L,lA=new L;function y_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),ap.set(e.boundingBox.min,e.boundingBox.max,t),ap.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Un.getPrimitive(),d=Un.getPrimitive(),p=rA,x=oA,g=null,m=null;s&&(g=aA,m=lA);let _=1/0,b=null,S=null;return ou.copy(t).invert(),tl.matrix.copy(ou),n.shapecast({boundsTraverseOrder:M=>ap.distanceToBox(M),intersectsBounds:(M,E,v)=>v<_&&v<o?(E&&(tl.min.copy(M.min),tl.max.copy(M.max),tl.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:y=>tl.distanceToBox(y),intersectsBounds:(y,T,w)=>w<_&&w<o,intersectsRange:(y,T)=>{for(let w=y,A=y+T;w<A;w++){Nt(d,3*w,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let R=M,N=M+E;R<N;R++){Nt(f,3*R,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(d,p,g);if(P<_&&(x.copy(p),m&&m.copy(g),_=P,b=R,S=w),P<r)return!0}}}});{let v=Os(e);for(let y=0,T=v;y<T;y++){Nt(d,3*y,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,A=M+E;w<A;w++){Nt(f,3*w,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(d,p,g);if(R<_&&(x.copy(p),m&&m.copy(g),_=R,b=w,S=y),R<r)return!0}}}}}),Un.releasePrimitive(f),Un.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=b,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(ou),x.applyMatrix4(ou),s.distance=x.sub(s.point).length(),s.faceIndex=S),i)}function v_(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,s=t.attributes.position,r,o,a,l,c=0,h=n._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(at(x,a)){let g=xt(f,o),m=wt(x,a),_=1/0,b=1/0,S=1/0,M=-1/0,E=-1/0,v=-1/0;for(let y=g,T=g+m;y<T;y++){let w=3*n.resolveTriangleIndex(y);for(let A=0;A<3;A++){let R=w+A;R=i?i[R]:R;let N=s.getX(R),P=s.getY(R),F=s.getZ(R);N<_&&(_=N),N>M&&(M=N),P<b&&(b=P),P>E&&(E=P),F<S&&(S=F),F>v&&(v=F)}}return l[f+0]!==_||l[f+1]!==b||l[f+2]!==S||l[f+3]!==M||l[f+4]!==E||l[f+5]!==v?(l[f+0]=_,l[f+1]=b,l[f+2]=S,l[f+3]=M,l[f+4]=E,l[f+5]=v,!0):!1}else{let g=mt(f),m=gt(f,o),_=p,b=!1,S=!1;if(e){if(!_){let w=g/8+d/32,A=m/8+d/32;b=e.has(w),S=e.has(A),_=!b&&!S}}else b=!0,S=!0;let M=_||b,E=_||S,v=!1;M&&(v=u(g,d,_));let y=!1;E&&(y=u(m,d,_));let T=v||y;if(T)for(let w=0;w<3;w++){let A=g+w,R=m+w,N=l[A],P=l[A+3],F=l[R],B=l[R+3];l[f+w]=N<F?N:F,l[f+w+3]=P>B?P:B}return T}}}function S_(n,e,t,i,s,r,o){Je.setBuffer(n._roots[e]),Cn(0,Je.float32Array,i,r,o)&&lp(0,n,t,i,s,r,o),Je.clearBuffer()}function lp(n,e,t,i,s,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Je,h=n*2;if(at(h,l)){let f=xt(n,c),d=wt(h,l);f_(e,t,i,f,d,s,r,o)}else{let f=mt(n);Cn(f,a,i,r,o)&&lp(f,e,t,i,s,r,o);let d=gt(n,c);Cn(d,a,i,r,o)&&lp(d,e,t,i,s,r,o)}}var cA=["x","y","z"];function b_(n,e,t,i,s,r){Je.setBuffer(n._roots[e]);let o=null;return Cn(0,Je.float32Array,i,s,r)&&(o=cp(0,n,t,i,s,r)),Je.clearBuffer(),o}function cp(n,e,t,i,s,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Je,c=n*2;if(at(c,a)){let u=xt(n,l),f=wt(c,a);return d_(e,t,i,u,f,s,r)}else{let u=Mo(n,l),f=cA[u],p=i.direction[f]>=0,x,g;p?(x=mt(n),g=gt(n,l)):(x=gt(n,l),g=mt(n));let _=Cn(x,o,i,s,r)?cp(x,e,t,i,s,r):null;if(_){let M=_.point[f];if(p?M<=o[g+u]:M>=o[g+u+3])return _}let S=Cn(g,o,i,s,r)?cp(g,e,t,i,s,r):null;return _&&S?_.distance<=S.distance?_:S:_||S||null}}var au=new vt,No=new yn,Uo=new yn,nl=new ke,M_=new Gt,lu=new Gt;function w_(n,e,t,i){Je.setBuffer(n._roots[e]);let s=hp(0,n,t,i);return Je.clearBuffer(),s}function hp(n,e,t,i,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Je,l=n*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),M_.set(t.boundingBox.min,t.boundingBox.max,i),s=M_),at(l,o)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=xt(n,a),g=wt(l,o);if(nl.copy(i).invert(),t.boundsTree)return Et(n,r,lu),lu.matrix.copy(nl),lu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>lu.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let b=x,S=g+x;b<S;b++)if(Nt(Uo,3*e.resolveTriangleIndex(b),u,f),Uo.needsUpdate=!0,_.intersectsTriangle(Uo))return!0;return!1}});{let m=Os(t);for(let _=x,b=g+x;_<b;_++){let S=e.resolveTriangleIndex(_);Nt(No,3*S,u,f),No.a.applyMatrix4(nl),No.b.applyMatrix4(nl),No.c.applyMatrix4(nl),No.needsUpdate=!0;for(let M=0,E=m*3;M<E;M+=3)if(Nt(Uo,M,d,p),Uo.needsUpdate=!0,No.intersectsTriangle(Uo))return!0}}}else{let h=mt(n),u=gt(n,a);return Et(h,r,au),!!(s.intersectsBox(au)&&hp(h,e,t,i,s)||(Et(u,r,au),s.intersectsBox(au)&&hp(u,e,t,i,s)))}}var cu=new ke,up=new Gt,il=new Gt,hA=new L,uA=new L,fA=new L,dA=new L;function T_(n,e,t,i={},s={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),up.set(e.boundingBox.min,e.boundingBox.max,t),up.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,h=e.attributes.position,u=e.index,f=Un.getPrimitive(),d=Un.getPrimitive(),p=hA,x=uA,g=null,m=null;s&&(g=fA,m=dA);let _=1/0,b=null,S=null;return cu.copy(t).invert(),il.matrix.copy(cu),n.shapecast({boundsTraverseOrder:M=>up.distanceToBox(M),intersectsBounds:(M,E,v)=>v<_&&v<o?(E&&(il.min.copy(M.min),il.max.copy(M.max),il.needsUpdate=!0),!0):!1,intersectsRange:(M,E)=>{if(e.boundsTree){let v=e.boundsTree;return v.shapecast({boundsTraverseOrder:y=>il.distanceToBox(y),intersectsBounds:(y,T,w)=>w<_&&w<o,intersectsRange:(y,T)=>{for(let w=y,A=y+T;w<A;w++){let R=v.resolveTriangleIndex(w);Nt(d,3*R,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let N=M,P=M+E;N<P;N++){let F=n.resolveTriangleIndex(N);Nt(f,3*F,c,l),f.needsUpdate=!0;let B=f.distanceToTriangle(d,p,g);if(B<_&&(x.copy(p),m&&m.copy(g),_=B,b=N,S=w),B<r)return!0}}}})}else{let v=Os(e);for(let y=0,T=v;y<T;y++){Nt(d,3*y,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let w=M,A=M+E;w<A;w++){let R=n.resolveTriangleIndex(w);Nt(f,3*R,c,l),f.needsUpdate=!0;let N=f.distanceToTriangle(d,p,g);if(N<_&&(x.copy(p),m&&m.copy(g),_=N,b=w,S=y),N<r)return!0}}}}}),Un.releasePrimitive(f),Un.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=b,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(cu),x.applyMatrix4(cu),s.distance=x.sub(s.point).length(),s.faceIndex=S),i)}function fp(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var hu=new Gt,uu=new qn,E_=new L,A_=new ke,C_=new L,dp=["getX","getY","getZ"],us=class n extends Qh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,s=e._roots,r=e._indirectBuffer,o=i.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:s,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new n(t,{...i,[Ya]:!0});if(a._roots=r,a._indirectBuffer=o||null,i.setIndex){let c=t.getIndex();if(c===null){let h=new ct(e.index,1,!1);t.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,x=u.byteLength/32;p<x;p++){let g=8*p,m=2*g;at(m,d)||(f[g+6]=f[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,f=c+2;a&&(h=a[h],u=a[u],f=a[f]);for(let d=0;d<3;d++){let p=o[dp[d]](h),x=o[dp[d]](u),g=o[dp[d]](f),m=p;x<m&&(m=x),g<m&&(m=g);let _=p;x>_&&(_=x),g>_&&(_=g),t[i+d]=m,t[i+d+3]=_}return t}computePrimitiveBounds(e,t,i){let s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(e<0||t+e-i.offset>i.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,h=o.offset||0,u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);let f=["getX","getY","getZ"],d=i.offset;for(let p=e,x=e+t;p<x;p++){let m=(r?r[p]:p)*3,_=(p-d)*6,b=m+0,S=m+1,M=m+2;a&&(b=a[b],S=a[S],M=a[M]),l||(b=b*u+h,S=S*u+h,M=M*u+h);for(let E=0;E<3;E++){let v,y,T;l?(v=o[f[E]](b),y=o[f[E]](S),T=o[f[E]](M)):(v=c[b+E],y=c[S+E],T=c[M+E]);let w=v;y<w&&(w=y),T<w&&(w=T);let A=v;y>A&&(A=y),T>A&&(A=T);let R=(A-w)/2,N=E*2;i[_+N+0]=w+R,i[_+N+1]=R+(Math.abs(w)+R)*bo}}return i}raycastObject3D(e,t,i=[]){let{material:s}=e;if(s===void 0)return;A_.copy(e.matrixWorld).invert(),uu.copy(t.ray).applyMatrix4(A_),C_.setFromMatrixScale(e.matrixWorld),E_.copy(uu.direction).multiply(C_);let r=E_.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(uu,s,o,a);l=fp(l,e,t),l&&i.push(l)}else{let l=this.raycast(uu,s,o,a);for(let c=0,h=l.length;c<h;c++){let u=fp(l[c],e,t);u&&i.push(u)}}return i}refit(e=null){return(this.indirect?v_:u_)(this,e)}raycast(e,t=xi,i=0,s=1/0){let r=this._roots,o=[],a=this.indirect?S_:m_;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,i,s);return o}raycastFirst(e,t=xi,i=0,s=1/0){let r=this._roots,o=null,a=this.indirect?b_:g_;for(let l=0,c=r.length;l<c;l++){let h=a(this,l,t,e,i,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(e,t){let i=!1,s=this._roots,r=this.indirect?w_:x_;for(let o=0,a=s.length;o<a&&(i=r(this,o,e,t),!i);o++);return i}shapecast(e){let t=Un.getPrimitive(),i=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?p_:h_});return Un.releasePrimitive(t),i}bvhcast(e,t,i){let{intersectsRanges:s,intersectsTriangles:r}=i,o=Un.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Un.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(r){if(!(e instanceof n))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,x,g,m,_,b,S)=>{for(let M=x,E=x+g;M<E;M++){let v=e.resolveTriangleIndex(M);Nt(c,v*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let y=d,T=d+p;y<T;y++){let w=this.resolveTriangleIndex(y);if(Nt(o,w*3,a,l),o.needsUpdate=!0,r(o,c,w,v,m,_,b,S))return!0}}return!1};if(s){let d=s;s=function(p,x,g,m,_,b,S,M){return d(p,x,g,m,_,b,S,M)?!0:f(p,x,g,m,_,b,S,M)}}else s=f}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return hu.set(e.min,e.max,t),hu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>hu.intersectsBox(i),intersectsTriangle:i=>hu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},s={},r=0,o=1/0){return(this.indirect?T_:y_)(this,e,t,i,s,r,o)}closestPointToPoint(e,t={},i=0,s=1/0){return n_(this,e,t,i,s)}};var sl=[{id:"pla",name:"PLA",density:1.24,tech:"fdm",minWall:.8,maxOverhang:45,note:"Einfach zu drucken, wird ab ca. 55 \xB0C weich (Auto/Sonne)."},{id:"petg",name:"PETG",density:1.27,tech:"fdm",minWall:.8,maxOverhang:40,note:"Z\xE4her und hitzefester als PLA, neigt zu F\xE4den."},{id:"abs",name:"ABS",density:1.04,tech:"fdm",minWall:.8,maxOverhang:45,note:"Hitzefest, braucht geschlossenen Drucker (Verzug)."},{id:"asa",name:"ASA",density:1.07,tech:"fdm",minWall:.8,maxOverhang:45,note:"Wie ABS, UV-best\xE4ndig \u2013 gut f\xFCr drau\xDFen."},{id:"tpu",name:"TPU 95A",density:1.21,tech:"fdm",minWall:1.2,maxOverhang:35,note:"Flexibel. Langsam drucken, \xDCberh\xE4nge schwierig."},{id:"pa",name:"Nylon (PA)",density:1.14,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr z\xE4h, muss trocken gelagert werden."},{id:"pc",name:"PC",density:1.2,tech:"fdm",minWall:1,maxOverhang:40,note:"Sehr hitzefest, braucht hohe Temperaturen und Geh\xE4use."},{id:"resin",name:"Resin (Standard)",density:1.12,tech:"sla",minWall:.5,maxOverhang:30,note:"Sehr fein, aber spr\xF6de. Hohle Teile brauchen Ablaufl\xF6cher."}],rl=[{id:"a1mini",name:"Bambu Lab A1 mini",vol:[180,180,180],tech:"fdm"},{id:"a1",name:"Bambu Lab A1",vol:[256,256,256],tech:"fdm"},{id:"p1s",name:"Bambu Lab P1S / X1C",vol:[256,256,256],tech:"fdm"},{id:"mk4",name:"Prusa MK4S",vol:[250,210,220],tech:"fdm"},{id:"prusaxl",name:"Prusa XL",vol:[360,360,360],tech:"fdm"},{id:"mini",name:"Prusa MINI+",vol:[180,180,180],tech:"fdm"},{id:"ender3v3",name:"Creality Ender-3 V3 SE",vol:[220,220,250],tech:"fdm"},{id:"k1",name:"Creality K1 / K1C",vol:[220,220,250],tech:"fdm"},{id:"neptune4",name:"Elegoo Neptune 4 Pro",vol:[225,225,265],tech:"fdm"},{id:"mars",name:"Elegoo Mars 5 (Resin)",vol:[153,77,165],tech:"sla"},{id:"saturn",name:"Elegoo Saturn 4 (Resin)",vol:[218,123,220],tech:"sla"},{id:"photon",name:"Anycubic Photon Mono M5s (Resin)",vol:[218,123,200],tech:"sla"}],L_=[10,15,20,40,100],Sr=new L,Fo=new L,Oo=new L,R_=new L,I_=new L,br=new L;function pA(n){if(n.userData.printFacts)return n.userData.printFacts;let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length/3:e.count/3,s=(T,w)=>t?t[T*3+w]:T*3+w,r=0,o=0,a=new Float32Array(i),l=new Float32Array(i*3),c=new Float32Array(i*3);for(let T=0;T<i;T++){Sr.fromBufferAttribute(e,s(T,0)),Fo.fromBufferAttribute(e,s(T,1)),Oo.fromBufferAttribute(e,s(T,2)),r+=Sr.dot(br.crossVectors(Fo,Oo)),R_.subVectors(Fo,Sr),I_.subVectors(Oo,Sr),br.crossVectors(R_,I_);let w=br.length(),A=w/2;a[T]=A,o+=A,w>0&&br.divideScalar(w),l.set([br.x,br.y,br.z],T*3),c.set([(Sr.x+Fo.x+Oo.x)/3,(Sr.y+Fo.y+Oo.y)/3,(Sr.z+Fo.z+Oo.z)/3],T*3)}if((r<0?-1:1)<0)for(let T=0;T<l.length;T++)l[T]=-l[T];let u=Math.abs(r)/6,f=1e3,d=new Map,p=new Int32Array(e.count);for(let T=0;T<e.count;T++){let w=Math.round(e.getX(T)*f)+","+Math.round(e.getY(T)*f)+","+Math.round(e.getZ(T)*f),A=d.get(w);A===void 0&&(A=d.size,d.set(w,A)),p[T]=A}let x=new Map;for(let T=0;T<i;T++)for(let w=0;w<3;w++){let A=p[s(T,w)],R=p[s(T,(w+1)%3)];if(A===R)continue;if(A>R){let P=A;A=R,R=P}let N=A*4194304+R;x.set(N,(x.get(N)||0)+1)}let g=0,m=0;for(let T of x.values())T===1?g++:T>2&&m++;let _=0;for(let T=0;T<i;T++)a[T]<1e-8&&_++;let b=new Int32Array(d.size);for(let T=0;T<b.length;T++)b[T]=T;let S=T=>{for(;b[T]!==T;)b[T]=b[b[T]],T=b[T];return T};for(let T=0;T<i;T++){let w=S(p[s(T,0)]),A=S(p[s(T,1)]),R=S(p[s(T,2)]);b[A]=w,b[S(R)]=S(w)}let M=new Set;for(let T=0;T<i;T++)M.add(S(p[s(T,0)]));let E=M.size,v=r<0;n.computeBoundingBox();let y={volume:u,area:o,triCount:i,triArea:a,triNormal:l,triCenter:c,openEdges:g,nonManifold:m,degenerate:_,shells:E,invertedNormals:v,box:n.boundingBox.clone(),thickness:null};return n.userData.printFacts=y,y}function mA(n,e,t=1500){if(e.thickness)return e.thickness;n.boundsTree||(n.boundsTree=new us(n,{indirect:!0}));let i=n.boundsTree,s=e.triArea.length,r=new Float64Array(s),o=0;for(let x=0;x<s;x++)o+=e.triArea[x],r[x]=o;let a=new qn,l=[],c=[],h=e.invertedNormals?-1:1,u=12345,f=()=>(u=u*1103515245+12345&2147483647)/2147483647,d=Math.min(t,s*4);for(let x=0;x<d;x++){let g=f()*o,m=0,_=s-1;for(;m<_;){let y=m+_>>1;r[y]<g?m=y+1:_=y}let b=m,S=e.triNormal[b*3],M=e.triNormal[b*3+1],E=e.triNormal[b*3+2];if(S===0&&M===0&&E===0)continue;a.direction.set(-S,-M,-E),a.origin.set(e.triCenter[b*3],e.triCenter[b*3+1],e.triCenter[b*3+2]).addScaledVector(a.direction,.001);let v=i.raycastFirst(a,cn);if(!(!v||v.distance<=.001)){if(v.face){let y=v.face.normal;if((y.x*S+y.y*M+y.z*E)*h>-.5)continue}l.push(v.distance),c.push({d:v.distance,t:b})}}l.sort((x,g)=>x-g);let p=x=>l.length?l[Math.min(l.length-1,Math.floor(l.length*x))]:null;return e.thickness={samples:l,points:c,p05:p(.05),p50:p(.5),min:l.length?l[0]:null},e.thickness}var gA=[{name:"wie im Modell (Z oben)",up:new L(0,0,1)},{name:"auf den Kopf gestellt",up:new L(0,0,-1)},{name:"auf die Vorderseite gelegt",up:new L(0,1,0)},{name:"auf die R\xFCckseite gelegt",up:new L(0,-1,0)},{name:"auf die linke Seite gelegt",up:new L(1,0,0)},{name:"auf die rechte Seite gelegt",up:new L(-1,0,0)}];function _A(n,e,t){let i=-Math.sin(Hn.degToRad(90-t)),s=1/0,r=n.triArea.length;for(let h=0;h<r;h++){let u=n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z;u<s&&(s=u)}let o=0,a=0,l=.05,c=new Uint8Array(r);for(let h=0;h<r;h++){let u=n.triNormal[h*3]*e.x+n.triNormal[h*3+1]*e.y+n.triNormal[h*3+2]*e.z;if(u>=i)continue;if(n.triCenter[h*3]*e.x+n.triCenter[h*3+1]*e.y+n.triCenter[h*3+2]*e.z-s<l&&u<-.99){a+=n.triArea[h];continue}o+=n.triArea[h],c[h]=1}return{over:o,bed:a,mask:c}}function P_(n,e){let t=[n.x,n.y,n.z],i=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];for(let s of i)if(t[s[0]]<=e[0]&&t[s[1]]<=e[1]&&t[s[2]]<=e[2])return!0;return!1}function ol(n,e,t,i=1.2){let s=n.volume*e.density/1e3;if(e.tech==="sla"||t>=100)return{grams:s,solid:s};let r=Math.min(n.volume,n.area*i),o=Math.max(0,n.volume-r);return{grams:(r+o*t/100)*e.density/1e3,solid:s}}function D_(n,e,t){let i=pA(n),s=mA(n,i),r=i.box.getSize(new L),o=[];P_(r,t.vol)||o.push({code:"BUILD_VOLUME",level:"bad",text:`Passt nicht in den Bauraum (${t.vol.join(" \xD7 ")} mm). Teilen oder anderen Drucker w\xE4hlen.`});let a=xA(i);for(let x of a)o.push(x);if(s.p05!==null){let x=s.samples.filter(g=>g<e.minWall).length/s.samples.length;s.p05<e.minWall*.5&&x>.02?o.push({code:"WALL_TOO_THIN",level:"bad",text:`Sehr d\xFCnne W\xE4nde (ca. ${nt(s.p05,2)} mm). F\xFCr ${e.name} mindestens ${nt(e.minWall,1)} mm.`}):x>.05&&o.push({code:"THIN_WALLS",level:"warn",text:`${Math.round(x*100)} % der W\xE4nde d\xFCnner als ${nt(e.minWall,1)} mm (d\xFCnnste ca. ${nt(s.p05,2)} mm).`})}let l=gA.map(x=>({...x,..._A(i,x.up,e.maxOverhang)})),c=l[0],h=l.reduce((x,g)=>g.over-g.bed*.2<x.over-x.bed*.2?g:x),u=c.over/i.area;u>.08?o.push({code:"OVERHANG_SUPPORT",level:e.tech==="sla"?"ok":"warn",text:`${Math.round(u*100)} % der Fl\xE4che \xFCberh\xE4ngen mehr als ${e.maxOverhang}\xB0 \u2013 St\xFCtzen n\xF6tig.`}):u>.01&&o.push({code:"OVERHANG_MINOR",level:"ok",text:`Kleine \xDCberh\xE4nge (${Math.round(u*100)} % der Fl\xE4che), evtl. St\xFCtzen an wenigen Stellen.`}),h!==c&&h.over<c.over*.6&&c.over/i.area>.02&&o.push({code:"ORIENTATION_TIP",level:"ok",text:`Tipp: ${h.name} braucht weniger St\xFCtzen (${Math.round(h.over/i.area*100)} % statt ${Math.round(u*100)} %).`});let f=c.bed/Math.max(r.x*r.y,1e-6);e.tech==="fdm"&&c.bed<20&&r.z>3*Math.sqrt(Math.max(c.bed,1))&&o.push({code:"SMALL_BED_CONTACT",level:"warn",text:`Wenig Auflagefl\xE4che auf dem Druckbett (${nt(c.bed,0)} mm\xB2) \u2013 Brim oder andere Ausrichtung verwenden.`});let d=Math.min(r.x,r.y);e.tech==="fdm"&&r.z>6*d&&r.z>40&&o.push({code:"TALL_THIN",level:"warn",text:"Hoch und schmal \u2013 kann beim Drucken wackeln. Liegend drucken oder Brim."});let p=o.some(x=>x.level==="bad")?"bad":o.some(x=>x.level==="warn")?"warn":"ok";return{dirs:l.map(x=>({name:x.name,up:[x.up.x,x.up.y,x.up.z],over:x.over,bed:x.bed})),facts:i,size:r,thickness:s,issues:o,level:p,overhangMask:c.mask,bedShare:f,geoOk:!a.some(x=>x.level!=="ok"),fits:P_(r,t.vol),overhangShare:u,bedContact:c.bed,bestOrientation:{name:h.name,up:[h.up.x,h.up.y,h.up.z],overhangShare:h.over/i.area}}}function nt(n,e=1){return n==null||!isFinite(n)?"\u2013":n.toFixed(e).replace(".",",")}function xA(n){let e=[],t=Math.max(n.triCount*1.5,1),i=n.openEdges/t,s=n.nonManifold/t,r=n.openEdges+n.nonManifold;return i>.01?e.push({code:"NOT_CLOSED",level:"bad",geo:!0,text:`Nicht geschlossen: ${n.openEdges} offene Kanten. Kein g\xFCltiger Volumenk\xF6rper \u2013 vor dem Druck reparieren.`}):i>.002&&e.push({code:"SMALL_GAPS",level:"warn",geo:!0,text:`Kleine L\xFCcken in der Oberfl\xE4che (${n.openEdges} offene Kanten). Slicer repariert das meist.`}),s>.002&&e.push({code:"NON_MANIFOLD",level:"warn",geo:!0,text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante).`}),n.invertedNormals&&e.push({code:"INVERTED_NORMALS",level:"warn",geo:!0,text:"Fl\xE4chen zeigen nach innen (Normalen invertiert)."}),e.length||e.push({code:"GEOMETRY_OK",level:"ok",geo:!0,text:r?`Geometrie geschlossen (${r} winzige Netz-N\xE4hte durch die Triangulierung, unkritisch).`:"Geometrie geschlossen und sauber."}),n.shells>1&&e.push({code:"MULTIPLE_SHELLS",level:"ok",geo:!0,text:`Besteht aus ${n.shells} getrennten K\xF6rpern.`}),e}function yA(n,e){let t=new qn(e.clone(),new L(.5773,.5774,.5775).normalize());return n.raycast(t,cn).length%2===1}function N_(n,e,t,i=400){t.boundsTree||(t.boundsTree=new us(t,{indirect:!0}));let s=e.triArea.length,r=new Float64Array(s),o=0;for(let d=0;d<s;d++)o+=e.triArea[d],r[d]=o;let a=777,l=0,c=0,h=()=>(a=a*1103515245+12345&2147483647)/2147483647,u=t.boundingBox,f=new L;for(let d=0;d<i;d++){let p=h()*o,x=0,g=s-1;for(;x<g;){let m=x+g>>1;r[m]<p?x=m+1:g=m}f.set(e.triCenter[x*3],e.triCenter[x*3+1],e.triCenter[x*3+2]).addScaledVector(new L(e.triNormal[x*3],e.triNormal[x*3+1],e.triNormal[x*3+2]),-.05),u.containsPoint(f)&&(c++,yA(t.boundsTree,f)&&l++)}return{share:l/i,hits:l,tested:c}}var mu=[["weld","Punkte verschwei\xDFen","F\xFCgt doppelte Punkte an Fl\xE4chenn\xE4hten zusammen."],["degenerate","Entartete Dreiecke entfernen","Dreiecke ohne Fl\xE4che (Nadeln, Doppelpunkte)."],["duplicates","Doppelte und innere Fl\xE4chen entfernen","Gleiche Dreiecke doppelt, oder als Innenwand gegeneinander."],["orient","Normalen einheitlich nach au\xDFen","Dreht falsch herum liegende Dreiecke um."],["holes","L\xF6cher schlie\xDFen","F\xFCllt offene R\xE4nder glatt, passend zur W\xF6lbung der Umgebung. Die R\xE4nder selbst bleiben scharf."],["slivers","Splitter entfernen","L\xF6scht winzige lose Teilk\xF6rper (Bruchst\xFCcke)."]];function Tr(n,e){let t=n.attributes.position,i=n.index?n.index.array:null,s=i?i.length/3:t.count/3,r=1/e,o=new Map,a=[],l=new Int32Array(t.count);for(let h=0;h<t.count;h++){let u=t.getX(h),f=t.getY(h),d=t.getZ(h),p=Math.round(u*r),x=Math.round(f*r),g=Math.round(d*r),m=-1;for(let _=-1;_<=1&&m<0;_++)for(let b=-1;b<=1&&m<0;b++)for(let S=-1;S<=1&&m<0;S++){let M=o.get(p+_+","+(x+b)+","+(g+S));if(M!==void 0){let E=M*3;Math.abs(a[E]-u)<=e&&Math.abs(a[E+1]-f)<=e&&Math.abs(a[E+2]-d)<=e&&(m=M)}}m<0&&(m=a.length/3,a.push(u,f,d),o.set(p+","+x+","+g,m)),l[h]=m}let c=new Int32Array(s*3);for(let h=0;h<s*3;h++)c[h]=l[i?i[h]:h];return{verts:new Float64Array(a),tris:c,before:t.count}}function vA(n){let e=n.attributes.position,t=n.index?n.index.array:null,i=t?t.length:e.count,s=new Float64Array(e.count*3);for(let o=0;o<e.count;o++)s[o*3]=e.getX(o),s[o*3+1]=e.getY(o),s[o*3+2]=e.getZ(o);let r=new Int32Array(i);for(let o=0;o<i;o++)r[o]=t?t[o]:o;return{verts:s,tris:r}}function pu(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3,o=t[s]-t[i],a=t[s+1]-t[i+1],l=t[s+2]-t[i+2],c=t[r]-t[i],h=t[r+1]-t[i+1],u=t[r+2]-t[i+2],f=a*u-l*h,d=l*c-o*u,p=o*h-a*c;return Math.sqrt(f*f+d*d+p*p)/2}function al(n,e){let t=[],i=[],s=0;for(let r=0;r<n.tris.length/3;r++)e(r)?(t.push(n.tris[r*3],n.tris[r*3+1],n.tris[r*3+2]),n.fid&&i.push(n.fid[r])):s++;return n.tris=Int32Array.from(t),n.fid&&(n.fid=Int32Array.from(i)),s}var ll=(n,e)=>n<e?n*67108864+e:e*67108864+n;function F_(n){let e=n.tris.length/3,t=new Map,i=new Map;for(let a=0;a<e;a++)for(let l=0;l<3;l++){let c=n.tris[a*3+l],h=n.tris[a*3+(l+1)%3];if(c===h)continue;let u=ll(c,h);t.set(u,(t.get(u)||0)+1);let f=c*67108864+h;i.set(f,(i.get(f)||0)+1)}let s=0,r=0,o=0;for(let[a,l]of t)if(l===1)s++;else if(l>2)r++;else{let c=Math.floor(a/67108864),h=a%67108864;((i.get(c*67108864+h)||0)===2||(i.get(h*67108864+c)||0)===2)&&o++}return{open:s,nonManifold:r,flipped:o,und:t}}function SA(n){let e=n.verts.length/3,t=n.tris.length/3,i=new Int32Array(e);for(let a=0;a<e;a++)i[a]=a;let s=a=>{for(;i[a]!==a;)i[a]=i[i[a]],a=i[a];return a};for(let a=0;a<t;a++){let l=s(n.tris[a*3]),c=s(n.tris[a*3+1]),h=s(n.tris[a*3+2]);i[c]=l,i[s(h)]=s(l)}let r=new Int32Array(t),o=new Map;for(let a=0;a<t;a++){let l=s(n.tris[a*3]);o.has(l)||o.set(l,o.size),r[a]=o.get(l)}return{comp:r,count:o.size}}function O_(n,e){let t=n.verts,i=n.tris[e*3]*3,s=n.tris[e*3+1]*3,r=n.tris[e*3+2]*3;return t[i]*(t[s+1]*t[r+2]-t[s+2]*t[r+1])-t[i+1]*(t[s]*t[r+2]-t[s+2]*t[r])+t[i+2]*(t[s]*t[r+1]-t[s+1]*t[r])}function pp(n){let{comp:e,count:t}=SA(n),i=Array.from({length:t},()=>({tris:0,vol6:0,min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]})),s=n.verts;for(let r=0;r<n.tris.length/3;r++){let o=i[e[r]];o.tris++,o.vol6+=O_(n,r);for(let a=0;a<3;a++){let l=n.tris[r*3+a]*3;for(let c=0;c<3;c++)s[l+c]<o.min[c]&&(o.min[c]=s[l+c]),s[l+c]>o.max[c]&&(o.max[c]=s[l+c])}}for(let r of i)r.diag=Math.hypot(r.max[0]-r.min[0],r.max[1]-r.min[1],r.max[2]-r.min[2]);return{comp:e,st:i}}function mp(n){let e=n.tris.length/3,t=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3],h=ll(l,c);t.set(h,(t.get(h)||0)+1)}let i=new Map;for(let o=0;o<e;o++)for(let a=0;a<3;a++){let l=n.tris[o*3+a],c=n.tris[o*3+(a+1)%3];l===c||t.get(ll(l,c))!==1||(i.has(c)||i.set(c,[]),i.get(c).push(l))}let s=[],r=0;for(let o of[...i.keys()])for(;i.has(o)&&i.get(o).length;){let a=[o],l=o,c=!1;for(let h=0;h<1e5;h++){let u=i.get(l);if(!u||!u.length)break;let f=u.pop();if(u.length||i.delete(l),f===o){c=!0;break}a.push(f),l=f}c&&a.length>=3?s.push(a):r++}return{loops:s,complex:r}}function ds(n,e={}){let t=e.tol||.001,i=vA(n),s=Tr(n,t),r=s.tris.length/3,o=0,a=1e-6;for(let _=0;_<r;_++){let b=s.tris[_*3],S=s.tris[_*3+1],M=s.tris[_*3+2];(b===S||S===M||b===M||pu(s,_)<a)&&o++}al(s,_=>{let b=s.tris[_*3],S=s.tris[_*3+1],M=s.tris[_*3+2];return b!==S&&S!==M&&b!==M&&pu(s,_)>=a});let l=new Set,c=0;for(let _=0;_<s.tris.length/3;_++){let b=[s.tris[_*3],s.tris[_*3+1],s.tris[_*3+2]].sort((S,M)=>S-M).join(",");l.has(b)?c++:l.add(b)}let h=F_(s),{st:u}=pp(s),f=Math.max(...u.map(_=>Math.abs(_.vol6)),0),d=u.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<f*1e-4).length,p=u.filter(_=>_.vol6<0&&_.tris>=4).length,x=0;for(let _ of u)x+=_.vol6;let g=mp(s),m={tris:r,vertsRaw:i.verts.length/3,verts:s.verts.length/3,seamPoints:i.verts.length/3-s.verts.length/3,openEdges:h.open,nonManifold:h.nonManifold,flippedEdges:h.flipped,degenerate:o,duplicates:c,shells:u.length,slivers:d,invertedShells:p,holes:g.loops.length,complexHoles:g.complex,volume:Math.abs(x)/6,selfIntersections:null};if(e.collectEdges){let _=[];for(let[b,S]of h.und){if(S===2)continue;let M=Math.floor(b/67108864),E=b%67108864;if(_.push(s.verts[M*3],s.verts[M*3+1],s.verts[M*3+2],s.verts[E*3],s.verts[E*3+1],s.verts[E*3+2]),_.length>6e5)break}m.markSegments=new Float32Array(_)}return e.selfIntersect&&(m.selfIntersections=r<=(e.maxSelfTris||4e5)?MA(s):-1),m.issues=bA(m),m.level=m.issues.some(_=>_.level==="bad")?"bad":m.issues.some(_=>_.level==="warn")?"warn":"ok",m}function bA(n){let e=[];return n.openEdges&&e.push({level:n.openEdges>.002*n.tris*1.5?"bad":"warn",code:"OPEN_EDGES",text:`${n.openEdges} offene Kanten in ${n.holes} Loch/L\xF6chern \u2013 nicht wasserdicht`}),n.nonManifold&&e.push({level:"warn",code:"NON_MANIFOLD",text:`${n.nonManifold} nicht-mannigfaltige Kanten (mehr als 2 Fl\xE4chen an einer Kante)`}),n.flippedEdges&&e.push({level:"warn",code:"FLIPPED",text:`${n.flippedEdges} Kanten mit falsch herum liegenden Nachbardreiecken`}),n.invertedShells&&e.push({level:"warn",code:"INVERTED",text:`${n.invertedShells} K\xF6rper mit nach innen zeigenden Normalen`}),n.degenerate&&e.push({level:"info",code:"DEGENERATE",text:`${n.degenerate} entartete Dreiecke ohne Fl\xE4che (st\xF6ren den Druck nicht, werden beim Reparieren entfernt)`}),n.duplicates&&e.push({level:"warn",code:"DUPLICATES",text:`${n.duplicates} doppelte Dreiecke`}),n.slivers&&e.push({level:"warn",code:"SLIVERS",text:`${n.slivers} winzige lose Splitter`}),n.selfIntersections>0&&e.push({level:"warn",code:"SELF_INTERSECT",text:`${n.selfIntersections} sich schneidende Dreieckspaare (Selbst\xFCberschneidung oder \xFCberlappende K\xF6rper)`}),n.selfIntersections===-1&&e.push({level:"info",code:"SELF_SKIPPED",text:"Selbst\xFCberschneidung nicht gepr\xFCft (Netz zu gro\xDF)"}),n.shells>1&&e.push({level:"info",code:"SHELLS",text:`${n.shells} getrennte K\xF6rper im Objekt`}),n.seamPoints>0&&e.push({level:"info",code:"SEAMS",text:`${n.seamPoints} doppelte Punkte an Fl\xE4chenn\xE4hten (normal bei STEP, werden verschwei\xDFt)`}),e.some(t=>t.level!=="info")||e.unshift({level:"ok",code:"OK",text:"Wasserdicht, mannigfaltig und richtig ausgerichtet"}),e}function MA(n){let e=gp(n),t=new us(e,{maxLeafSize:8}),i=e.index.array,s=0,r=(a,l)=>{for(let c=0;c<3;c++)for(let h=0;h<3;h++)if(i[a*3+c]===i[l*3+h])return!0;return!1},o=new gn;return t.bvhcast(t,new ke,{intersectsTriangles(a,l,c,h){return c>=h||r(c,h)?!1:(a.intersectsTriangle(l,o)&&o.distance()>1e-4&&s++,s>1e5)}}),e.dispose(),s}function cl(n,e,t={}){let i=t.tol||.01,s=[],r=(l,c)=>s.push({cmd:l,res:c}),o;if(e.weld?(o=Tr(n,i),r(`weld(toleranz = ${i} mm)`,`${o.before} \u2192 ${o.verts.length/3} Punkte`)):o=Tr(n,1e-6),o.fid=B_(t.brepFaces,o.tris.length/3),e.degenerate){let l=al(o,c=>{let h=o.tris[c*3],u=o.tris[c*3+1],f=o.tris[c*3+2];return h!==u&&u!==f&&h!==f&&pu(o,c)>=1e-6});r("remove_degenerate(min_fl\xE4che = 1e-6 mm\xB2)",`${l} Dreiecke entfernt`)}if(e.duplicates){let l=new Map;for(let f=0;f<o.tris.length/3;f++){let d=[o.tris[f*3],o.tris[f*3+1],o.tris[f*3+2]].sort((p,x)=>p-x).join(",");l.has(d)||l.set(d,[]),l.get(d).push(f)}let c=new Set,h=0,u=0;for(let f of l.values()){if(f.length<2)continue;let d=_=>{let b=o.tris[_*3],S=o.tris[_*3+1],M=o.tris[_*3+2],E=Math.min(b,S,M);return E===b?S<M:E===S?M<b:b<S},p=f.filter(d),x=f.filter(_=>!d(_)),g=Math.min(p.length,x.length);for(let _=0;_<g;_++)c.add(p[_]),c.add(x[_]),u+=2;let m=p.length>g?p.slice(g):x.slice(g);for(let _=1;_<m.length;_++)c.add(m[_]),h++}al(o,f=>!c.has(f)),r("remove_duplicates()",`${h} doppelte, ${u} Innenwand-Dreiecke entfernt`)}if(e.slivers){let{comp:l,st:c}=pp(o),h=Math.max(...c.map(d=>Math.abs(d.vol6)),0),u=c.map(d=>d.tris<4||d.diag<.2||Math.abs(d.vol6)<h*1e-4),f=al(o,d=>!u[l[d]]);r("remove_slivers(min_gr\xF6\xDFe = 0.2 mm)",`${u.filter(Boolean).length} Splitter (${f} Dreiecke) entfernt`)}if(e.holes){let{loops:l,complex:c}=mp(o),h=t.maxHole||2e3,u=0,f=0,d=0,p=Array.from(o.verts),x=Array.from(o.tris),g=new Set;for(let S of l)for(let M of S)g.add(M);let m=new Map,_=new Map;for(let S=0;S<o.tris.length/3;S++)for(let M=0;M<3;M++){let E=o.tris[S*3+M];if(!g.has(E))continue;m.has(E)||(m.set(E,new Set),_.set(E,[])),m.get(E).add(o.tris[S*3+(M+1)%3]),m.get(E).add(o.tris[S*3+(M+2)%3]);let v=o.tris[S*3]*3,y=o.tris[S*3+1]*3,T=o.tris[S*3+2]*3,w=o.verts,A=w[y]-w[v],R=w[y+1]-w[v+1],N=w[y+2]-w[v+2],P=w[T]-w[v],F=w[T+1]-w[v+1],B=w[T+2]-w[v+2],z=R*B-N*F,J=N*P-A*B,G=A*F-R*P,Y=Math.hypot(z,J,G);Y>0&&_.get(E).push([z/Y,J/Y,G/Y])}let b=o.fid?Array.from(o.fid):null;for(let S of l){if(S.length>h){d++;continue}let M=wA(S,p,{rimNb:m,rimN:_});for(let E of M)x.push(E);if(b)for(let E=0;E<M.length/3;E++)b.push(-1);f+=M.length/3,u++}o.verts=Float64Array.from(p),o.tris=Int32Array.from(x),b&&(o.fid=Int32Array.from(b)),r(`fill_holes(max_kanten = ${h})`,`${u} L\xF6cher mit ${f} Dreiecken geschlossen${d?`, ${d} zu gro\xDF`:""}${c?`, ${c} verzweigte R\xE4nder \xFCbersprungen`:""}`)}if(e.orient){let l=TA(o);r("orient_normals(nach_au\xDFen)",`${l.flipped} Dreiecke umgedreht, ${l.shellsFlipped} K\xF6rper gewendet`)}return{geometry:EA(o),log:s}}function wA(n,e,t={}){let i=n.length;if(i===3)return[n[0],n[1],n[2]];let s=n.map(y=>[e[y*3],e[y*3+1],e[y*3+2]]),r=0,o=0,a=0,l=0,c=0,h=0;for(let y=0;y<i;y++){let T=s[y],w=s[(y+1)%i];r+=(T[1]-w[1])*(T[2]+w[2]),o+=(T[2]-w[2])*(T[0]+w[0]),a+=(T[0]-w[0])*(T[1]+w[1]),l+=T[0],c+=T[1],h+=T[2]}l/=i,c/=i,h/=i;let u=Math.hypot(r,o,a),f=()=>{let y=0,T=0;for(let B=0;B<i;B++){let z=s[B],J=s[(B+1)%i];y+=Math.hypot(z[0]-J[0],z[1]-J[1],z[2]-J[2]),T+=Math.hypot(z[0]-l,z[1]-c,z[2]-h)}y/=i,T/=i;let w=Math.max(1,Math.min(12,Math.round(T/Math.max(y,1e-9)))),A=e.length/3,R=[n];for(let B=1;B<w;B++){let z=B/w,J=[];for(let G=0;G<i;G++)J.push(e.length/3),e.push(s[G][0]+(l-s[G][0])*z,s[G][1]+(c-s[G][1])*z,s[G][2]+(h-s[G][2])*z);R.push(J)}let N=e.length/3;e.push(l,c,h);let P=[];for(let B=0;B<w-1;B++){let z=R[B],J=R[B+1];for(let G=0;G<i;G++){let Y=(G+1)%i;P.push(z[G],z[Y],J[Y],z[G],J[Y],J[G])}}let F=R[w-1];for(let B=0;B<i;B++)P.push(F[B],F[(B+1)%i],N);if(N>A||w>1){let B=new Map,z=(G,Y)=>{G>=A&&(B.has(G)||B.set(G,new Set),B.get(G).add(Y))};for(let G=0;G<P.length;G+=3){let Y=P[G],ne=P[G+1],ye=P[G+2];z(Y,ne),z(Y,ye),z(ne,Y),z(ne,ye),z(ye,Y),z(ye,ne)}let J=[...B.keys()];for(let G=0;G<60;G++)for(let Y of J){let ne=0,ye=0,we=0,K=B.get(Y);for(let se of K)ne+=e[se*3],ye+=e[se*3+1],we+=e[se*3+2];e[Y*3]=ne/K.size,e[Y*3+1]=ye/K.size,e[Y*3+2]=we/K.size}if(t.rimNb){let G=new Map(B);for(let we of n){let K=new Set(t.rimNb.get(we)||[]);for(let se=0;se<P.length;se+=3)for(let re=0;re<3;re++)P[se+re]===we&&(K.add(P[se+(re+1)%3]),K.add(P[se+(re+2)%3]));G.set(we,K)}let Y=new Map,ne=we=>{let K=G.get(we),se=0,re=0,xe=0;for(let le of K)se+=e[le*3],re+=e[le*3+1],xe+=e[le*3+2];return[se/K.size-e[we*3],re/K.size-e[we*3+1],xe/K.size-e[we*3+2]]},ye=Math.min(4e3,Math.round(3e6/Math.max(J.length,1)));for(let we=0;we<ye;we++){let K=0;for(let se of G.keys())Y.set(se,ne(se));for(let se of J){let re=G.get(se),xe=Y.get(se),le=0,De=0,ut=0,Re=0,Xe=0;for(let dn of re){let Mt=Y.get(dn);Mt&&(le+=Mt[0],De+=Mt[1],ut+=Mt[2],Re+=1/G.get(dn).size,Xe++)}if(!Xe)continue;let rt=1+Re/re.size,$e=.8*(le/Xe-xe[0])/rt,Vt=.8*(De/Xe-xe[1])/rt,Ut=.8*(ut/Xe-xe[2])/rt;e[se*3]-=$e,e[se*3+1]-=Vt,e[se*3+2]-=Ut,K=Math.max(K,Math.abs($e),Math.abs(Vt),Math.abs(Ut))}if(K<y*1e-5)break}}}return P};if(u<1e-12||i>400)return f();let d=new L(r/u,o/u,a/u),p=new L,x=new L;p.set(Math.abs(d.x)<.9?1:0,Math.abs(d.x)<.9?0:1,0).cross(d).normalize(),x.crossVectors(d,p);let g=s.map(y=>[y[0]*p.x+y[1]*p.y+y[2]*p.z,y[0]*x.x+y[1]*x.y+y[2]*x.z]),m=0;for(let y of s)m=Math.max(m,Math.abs((y[0]-l)*d.x+(y[1]-c)*d.y+(y[2]-h)*d.z));let _=0;for(let y of s)_=Math.max(_,Math.hypot(y[0]-l,y[1]-c,y[2]-h));if(m>_*.05)return f();if(t.rimN){let y=1;for(let T of n)for(let w of t.rimN.get(T)||[])y=Math.min(y,Math.abs(w[0]*d.x+w[1]*d.y+w[2]*d.z));if(y<Math.cos(10*Math.PI/180)&&y>Math.cos(80*Math.PI/180))return f()}let b=[...Array(i).keys()],S=[],M=(y,T,w)=>(g[T][0]-g[y][0])*(g[w][1]-g[y][1])-(g[T][1]-g[y][1])*(g[w][0]-g[y][0]),E=(y,T,w,A)=>{let R=M(T,w,y),N=M(w,A,y),P=M(A,T,y);return R>0&&N>0&&P>0},v=0;for(;b.length>3&&v++<i*i;){let y=!1;for(let T=0;T<b.length;T++){let w=b[(T+b.length-1)%b.length],A=b[T],R=b[(T+1)%b.length];if(M(w,A,R)<=1e-12)continue;let N=!0;for(let P of b)if(P!==w&&P!==A&&P!==R&&E(P,w,A,R)){N=!1;break}if(N){S.push(n[w],n[A],n[R]),b.splice(T,1),y=!0;break}}if(!y)return f()}return b.length===3&&S.push(n[b[0]],n[b[1]],n[b[2]]),S}function TA(n){let e=n.tris.length/3,t=n.tris,i=new Map;for(let p=0;p<e;p++)for(let x=0;x<3;x++){let g=ll(t[p*3+x],t[p*3+(x+1)%3]);i.has(g)||i.set(g,[]),i.get(g).push(p)}let s=(p,x,g)=>{for(let m=0;m<3;m++)if(t[p*3+m]===x&&t[p*3+(m+1)%3]===g)return!0;return!1},r=p=>{let x=t[p*3+1];t[p*3+1]=t[p*3+2],t[p*3+2]=x},o=new Uint8Array(e),a=new Int32Array(e).fill(-1),l=0,c=0;for(let p=0;p<e;p++){if(o[p])continue;let x=[p];for(o[p]=1,a[p]=c;x.length;){let g=x.pop();for(let m=0;m<3;m++){let _=t[g*3+m],b=t[g*3+(m+1)%3],S=i.get(ll(_,b));if(!S||S.length!==2)continue;let M=S[0]===g?S[1]:S[0];o[M]||(s(M,_,b)&&(r(M),l++),o[M]=1,a[M]=c,x.push(M))}}c++}let h=new Float64Array(c);for(let p=0;p<e;p++)h[a[p]]+=O_(n,p);let u=new Uint8Array(c);for(let[p,x]of i)x.length!==2&&(u[a[x[0]]]=1);for(let p=0;p<c;p++)u[p]&&(h[p]=0);let f=0,d=new Uint8Array(c);for(let p=0;p<c;p++)h[p]<0&&(d[p]=1,f++);for(let p=0;p<e;p++)d[a[p]]&&r(p);return{flipped:l,shellsFlipped:f}}function gp(n){let e=new Rt;return e.setAttribute("position",new ct(Float32Array.from(n.verts),3)),e.setIndex(new ct(Uint32Array.from(n.tris),1)),e}function EA(n){return k_(n.verts,n.tris,_p,n.fid,1)}function B_(n,e){if(!n||!n.length)return null;let t=new Int32Array(e).fill(-1);return n.forEach((i,s)=>{for(let r=i.first;r<=i.last&&r<e;r++)t[r]=s}),t}var _p=40;function k_(n,e,t=_p,i=null,s=1){let r=e.length/3,o=n.length/3,a=new Float64Array(r*3),l=new Float64Array(r);for(let S=0;S<r;S++){let M=e[S*3]*3,E=e[S*3+1]*3,v=e[S*3+2]*3,y=n[E]-n[M],T=n[E+1]-n[M+1],w=n[E+2]-n[M+2],A=n[v]-n[M],R=n[v+1]-n[M+1],N=n[v+2]-n[M+2],P=T*N-w*R,F=w*A-y*N,B=y*R-T*A,z=Math.hypot(P,F,B);l[S]=z,z>0&&(a[S*3]=P/z,a[S*3+1]=F/z,a[S*3+2]=B/z)}let c=null;if(i){let S=new Map,M=new Map,E=new Set;for(let v=0;v<r;v++){let y=i[v];if(y<0||!l[v])continue;M.set(y,(M.get(y)||0)+1);let T=S.get(y);T?a[v*3]*a[T*3]+a[v*3+1]*a[T*3+1]+a[v*3+2]*a[T*3+2]<.99985&&E.add(y):S.set(y,v)}c=new Uint8Array(r);for(let v=0;v<r;v++){let y=i[v];y>=0&&!E.has(y)&&M.get(y)>=s&&(c[v]=1)}}let h=new Int32Array(o+1);for(let S=0;S<e.length;S++)h[e[S]+1]++;for(let S=0;S<o;S++)h[S+1]+=h[S];let u=h.slice(0,o),f=new Int32Array(e.length);for(let S=0;S<e.length;S++)f[u[e[S]]++]=S;let d=Math.cos(t*Math.PI/180),p=[],x=[],g=new Uint32Array(e.length),m=[],_=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S};for(let S=0;S<o;S++){let M=h[S],E=h[S+1],v=E-M;if(!v)continue;m.length=v;for(let w=0;w<v;w++)m[w]=w;let y=new Map;for(let w=0;w<v;w++){let A=f[M+w],R=A/3|0;for(let N=0;N<3;N++){let P=e[R*3+N];if(P===S)continue;let F=y.get(P);if(F===void 0){y.set(P,w);continue}let B=f[M+F]/3|0,z=a[R*3]*a[B*3]+a[R*3+1]*a[B*3+1]+a[R*3+2]*a[B*3+2],J=c&&i[R]===i[B];if(!(c&&!J&&(c[R]||c[B]))&&(z>=d||!l[R]||!l[B])){let Y=_(w),ne=_(F);Y!==ne&&(m[Y]=ne)}}}let T=new Map;for(let w=0;w<v;w++){let A=_(w),R=T.get(A);R===void 0&&(R=p.length/3,T.set(A,R),p.push(n[S*3],n[S*3+1],n[S*3+2]),x.push(0,0,0));let N=f[M+w],P=N/3|0,F=l[P];x[R*3]+=a[P*3]*F,x[R*3+1]+=a[P*3+1]*F,x[R*3+2]+=a[P*3+2]*F,g[N]=R}}for(let S=0;S<x.length;S+=3){let M=Math.hypot(x[S],x[S+1],x[S+2])||1;x[S]/=M,x[S+1]/=M,x[S+2]/=M}let b=new Rt;return b.setAttribute("position",new ct(Float32Array.from(p),3)),b.setAttribute("normal",new ct(Float32Array.from(x),3)),b.setIndex(new ct(p.length/3>65535?g:Uint16Array.from(g),1)),b.computeBoundingBox(),b}function xp(n,e=null,t=_p){let i=Tr(n,1e-4);return k_(i.verts,i.tris,t,B_(e,i.tris.length/3),3)}function z_(n){let e=0;for(let u of n)e+=(u.geometry.index?u.geometry.index.count:u.geometry.attributes.position.count)/3;let t=new ArrayBuffer(84+e*50),i=new DataView(t),s="Jannis CAD Compiler export";for(let u=0;u<s.length;u++)i.setUint8(u,s.charCodeAt(u));i.setUint32(80,e,!0);let r=84,o=new L,a=new L,l=new L,c=new L,h=new L;for(let u of n){let f=u.geometry.attributes.position,d=u.geometry.index,p=d?d.count:f.count;for(let x=0;x<p;x+=3){let g=d?d.getX(x):x,m=d?d.getX(x+1):x+1,_=d?d.getX(x+2):x+2;o.fromBufferAttribute(f,g),a.fromBufferAttribute(f,m),l.fromBufferAttribute(f,_),c.subVectors(a,o).cross(h.subVectors(l,o)).normalize();for(let b of[c,o,a,l])i.setFloat32(r,b.x,!0),i.setFloat32(r+4,b.y,!0),i.setFloat32(r+8,b.z,!0),r+=12;i.setUint16(r,0,!0),r+=2}}return new Blob([t],{type:"model/stl"})}var U_=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[e]);function H_(n){let e=[],t=[];n.forEach((a,l)=>{let c=l+1,h=gp(Tr(a.geometry,1e-5)),u=h.attributes.position,f=h.index,d=[];for(let m=0;m<u.count;m++)d.push(`<vertex x="${+u.getX(m).toFixed(5)}" y="${+u.getY(m).toFixed(5)}" z="${+u.getZ(m).toFixed(5)}"/>`);let p=[],x=f?f.count:u.count;for(let m=0;m<x;m+=3)p.push(`<triangle v1="${f?f.getX(m):m}" v2="${f?f.getX(m+1):m+1}" v3="${f?f.getX(m+2):m+2}"/>`);let g=a.color?` pid="1" pindex="${l}"`:"";e.push(`<object id="${c+1}" name="${U_(a.name)}" type="model"${g}><mesh><vertices>${d.join("")}</vertices><triangles>${p.join("")}</triangles></mesh></object>`),t.push(`<item objectid="${c+1}"/>`)});let s=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="de-DE" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Application">Jannis CAD</metadata><resources><basematerials id="1">${n.map(a=>`<base name="${U_(a.name)}" displaycolor="#${(a.color||"AAAAAA").toUpperCase()}"/>`).join("")}</basematerials>${e.join("")}</resources><build>${t.join("")}</build></model>`;return RA([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`],["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`],["3D/3dmodel.model",s]],"model/3mf")}var AA=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function CA(n){let e=4294967295;for(let t=0;t<n.length;t++)e=AA[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function RA(n,e){let t=new TextEncoder,i=[],s=[],r=0;for(let[l,c]of n){let h=typeof c=="string"?t.encode(c):c,u=t.encode(l),f=CA(h),d=new DataView(new ArrayBuffer(30));d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(8,0,!0),d.setUint32(14,f,!0),d.setUint32(18,h.length,!0),d.setUint32(22,h.length,!0),d.setUint16(26,u.length,!0),i.push(d.buffer,u,h);let p=new DataView(new ArrayBuffer(46));p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint32(16,f,!0),p.setUint32(20,h.length,!0),p.setUint32(24,h.length,!0),p.setUint16(28,u.length,!0),p.setUint32(42,r,!0),s.push(p.buffer,u),r+=30+u.length+h.length}let o=s.reduce((l,c)=>l+(c.byteLength||c.length),0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,o,!0),a.setUint32(16,r,!0),new Blob([...i,...s,a.buffer],{type:e})}var ci=n=>{let e=(+(+n).toFixed(6)).toString();return e==="-0"&&(e="0"),/[.eE]/.test(e)?e.replace(/e/,"E"):e+"."},fs=n=>"'"+String(n).replace(/\\/g,"\\\\").replace(/'/g,"''").replace(/[^\x20-\x7e]/g,e=>{let t=e.codePointAt(0);return t<65536?"\\X2\\"+t.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":"_"})+"'",Wi=new L,fu=new L,du=new L,Mr=new L,wr=new L;function IA(n,e,t){let i=t/3,s=new Int32Array(t);for(let g=0;g<t;g++)s[g]=e?e.getX(g):g;let r=new Float64Array(i*3),o=new Float64Array(i),a=new Uint8Array(i),l=new Uint8Array(i);for(let g=0;g<i;g++){if(Wi.fromBufferAttribute(n,s[g*3]),fu.fromBufferAttribute(n,s[g*3+1]),du.fromBufferAttribute(n,s[g*3+2]),s[g*3]===s[g*3+1]||s[g*3+1]===s[g*3+2]||s[g*3]===s[g*3+2])continue;Mr.subVectors(fu,Wi).cross(wr.subVectors(du,Wi));let m=Mr.length(),_=Math.max(Wi.distanceTo(fu),fu.distanceTo(du),du.distanceTo(Wi));if(m<1e-12){l[g]=2,a[g]=1;continue}Mr.divideScalar(m),m/Math.max(_,1e-12)<2e-4&&(l[g]=1),r[g*3]=Mr.x,r[g*3+1]=Mr.y,r[g*3+2]=Mr.z,o[g]=Mr.dot(Wi),a[g]=1}let c=67108864,h=new Map;for(let g=0;g<i;g++)if(a[g])for(let m=0;m<3;m++)h.set(s[g*3+m]*c+s[g*3+(m+1)%3],g);let u=(g,m)=>{for(let _=0;_<3;_++)if(Wi.fromBufferAttribute(n,s[g*3+_]),Math.abs(Wi.x*r[m*3]+Wi.y*r[m*3+1]+Wi.z*r[m*3+2]-o[m])>2e-4)return!1;return!0},f=new Int32Array(i).fill(-1),d=[],p=g=>({normal:new L(r[g*3],r[g*3+1],r[g*3+2]),loops:[[s[g*3],s[g*3+1],s[g*3+2]]]}),x=[];for(let g=0;g<i;g++)a[g]&&!l[g]&&x.push(g);for(let g=0;g<i;g++)a[g]&&l[g]&&x.push(g);for(let g of x){if(!a[g]||f[g]>=0)continue;if(l[g]){f[g]=d.length,l[g]===1&&d.push(p(g));continue}let m=d.length,_=[g];f[g]=m;for(let y=0;y<_.length;y++){let T=_[y];for(let w=0;w<3;w++){let A=s[T*3+w],R=s[T*3+(w+1)%3],N=h.get(R*c+A);if(!(N===void 0||f[N]>=0)){if(l[N]){u(N,g)&&(f[N]=m,_.push(N));continue}r[N*3]*r[g*3]+r[N*3+1]*r[g*3+1]+r[N*3+2]*r[g*3+2]<.9999995||Math.abs(o[N]-o[g])>2e-4||(f[N]=m,_.push(N))}}}if(_.length===1){for(let y of _)l[y]!==2&&d.push(p(y));continue}let b=new Set(_),S=new Map,M=!1;for(let y of _)for(let T=0;T<3;T++){let w=s[y*3+T],A=s[y*3+(T+1)%3],R=h.get(A*c+w);if(!(R!==void 0&&b.has(R))){if(S.has(w)){M=!0;break}S.set(w,A)}}let E=[];if(!M){let y=new Set;for(let T of S.keys()){if(y.has(T))continue;let w=[],A=T,R=0;for(;!y.has(A)&&R++<1e6;)if(y.add(A),w.push(A),A=S.get(A),A===void 0){M=!0;break}if(M||A!==T){M=!0;break}E.push(w)}}let v=new L(r[g*3],r[g*3+1],r[g*3+2]);if(!M){let y=A=>{let R=new L,N=new L,P=new L;for(let F=0;F<A.length;F++)N.fromBufferAttribute(n,A[F]),P.fromBufferAttribute(n,A[(F+1)%A.length]),R.add(N.clone().cross(P));return R.dot(v)/2},T=E.map(y);if(T.filter(A=>A>0).length!==1)M=!0;else{let A=T.findIndex(N=>N>0),R=[E[A],...E.filter((N,P)=>P!==A)];if(R.some(N=>N.length<3))M=!0;else{d.push({normal:v,loops:R});continue}}}for(let y of _)l[y]!==2&&d.push(p(y))}return d}function yp(n,e="model"){let t=[],i=0,s=v=>(t.push(`#${++i}=${v};`),i),r=s("APPLICATION_CONTEXT('automotive design')");s(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,#${r})`);let o=s(`PRODUCT_CONTEXT('',#${r},'mechanical')`),a=s(`PRODUCT_DEFINITION_CONTEXT('part definition',#${r},'design')`),l=s("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=s("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),h=s("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),u=s(`UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(1.E-07),#${l},'distance_accuracy_value','confusion accuracy')`),f=s(`(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#${u}))GLOBAL_UNIT_ASSIGNED_CONTEXT((#${l},#${c},#${h}))REPRESENTATION_CONTEXT('Context3D','3D'))`),d=()=>{let v=s("CARTESIAN_POINT('',(0.,0.,0.))"),y=s("DIRECTION('',(0.,0.,1.))"),T=s("DIRECTION('',(1.,0.,0.))");return s(`AXIS2_PLACEMENT_3D('',#${v},#${y},#${T})`)},p=v=>{let y=s(`PRODUCT(${fs(v)},${fs(v)},'',(#${o}))`),T=s(`PRODUCT_DEFINITION_FORMATION('','',#${y})`),w=s(`PRODUCT_DEFINITION('design','',#${T},#${a})`),A=s(`PRODUCT_DEFINITION_SHAPE('','',#${w})`);return{p:y,pd:w,pds:A}},x=p(e),g=d(),m=n.map(()=>d()),_=s(`SHAPE_REPRESENTATION(${fs(e)},(#${g}${m.map(v=>",#"+v).join("")}),#${f})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${x.pds},#${_})`);let b=[],S=[x.p];n.forEach((v,y)=>{let T=gp(Tr(v.geometry,1e-4)),w=T.attributes.position,A=T.index,R=A?A.count:w.count,N=p(v.name);S.push(N.p);let P=new Int32Array(w.count);for(let re=0;re<w.count;re++)P[re]=s(`CARTESIAN_POINT('',(${ci(w.getX(re))},${ci(w.getY(re))},${ci(w.getZ(re))}))`);let F=[],B=(re,xe,le)=>{wr.subVectors(le,re),wr.addScaledVector(xe,-wr.dot(xe)).normalize();let De=s(`DIRECTION('',(${ci(xe.x)},${ci(xe.y)},${ci(xe.z)}))`),ut=s(`DIRECTION('',(${ci(wr.x)},${ci(wr.y)},${ci(wr.z)}))`);return s(`PLANE('',#${s(`AXIS2_PLACEMENT_3D('',#${P[re.i]},#${De},#${ut})`)})`)},z=re=>{let xe=new L().fromBufferAttribute(w,re);return xe.i=re,xe};for(let re of IA(w,A,R)){let xe=z(re.loops[0][0]),le=z(re.loops[0][1]),De=B(xe,re.normal,le),ut=re.loops.map((Re,Xe)=>{let rt=s(`POLY_LOOP('',(${Re.map($e=>"#"+P[$e]).join(",")}))`);return s(`${Xe===0?"FACE_OUTER_BOUND":"FACE_BOUND"}('',#${rt},.T.)`)});F.push(s(`FACE_SURFACE('',(${ut.map(Re=>"#"+Re).join(",")}),#${De},.T.)`))}let J=v.closed!==!1,G;if(J){let re=s(`CLOSED_SHELL('',(${F.map(xe=>"#"+xe).join(",")}))`);G=s(`FACETED_BREP(${fs(v.name)},#${re})`)}else{let re=s(`OPEN_SHELL('',(${F.map(xe=>"#"+xe).join(",")}))`);G=s(`SHELL_BASED_SURFACE_MODEL(${fs(v.name)},(#${re}))`)}let Y=d(),ne=s(J?`FACETED_BREP_SHAPE_REPRESENTATION(${fs(v.name)},(#${G},#${Y}),#${f})`:`MANIFOLD_SURFACE_SHAPE_REPRESENTATION(${fs(v.name)},(#${G},#${Y}),#${f})`);s(`SHAPE_DEFINITION_REPRESENTATION(#${N.pds},#${ne})`);let ye=s(`NEXT_ASSEMBLY_USAGE_OCCURRENCE('${y+1}',${fs(v.name)},'',#${x.pd},#${N.pd},$)`),we=s(`PRODUCT_DEFINITION_SHAPE('','',#${ye})`),K=s(`ITEM_DEFINED_TRANSFORMATION('','',#${Y},#${m[y]})`),se=s(`(REPRESENTATION_RELATIONSHIP('','',#${ne},#${_})REPRESENTATION_RELATIONSHIP_WITH_TRANSFORMATION(#${K})SHAPE_REPRESENTATION_RELATIONSHIP())`);if(s(`CONTEXT_DEPENDENT_SHAPE_REPRESENTATION(#${se},#${we})`),v.color){let re=v.color.replace("#",""),xe=parseInt(re.slice(0,2),16)/255,le=parseInt(re.slice(2,4),16)/255,De=parseInt(re.slice(4,6),16)/255,ut=s(`COLOUR_RGB('',${ci(xe)},${ci(le)},${ci(De)})`),Re=s(`FILL_AREA_STYLE_COLOUR('',#${ut})`),Xe=s(`FILL_AREA_STYLE('',(#${Re}))`),rt=s(`SURFACE_STYLE_FILL_AREA(#${Xe})`),$e=s(`SURFACE_SIDE_STYLE('',(#${rt}))`),Vt=s(`SURFACE_STYLE_USAGE(.BOTH.,#${$e})`),Ut=s(`PRESENTATION_STYLE_ASSIGNMENT((#${Vt}))`);b.push(s(`STYLED_ITEM('color',(#${Ut}),#${G})`))}}),b.length&&s(`MECHANICAL_DESIGN_GEOMETRIC_PRESENTATION_REPRESENTATION('',(${b.map(v=>"#"+v).join(",")}),#${f})`),s(`PRODUCT_RELATED_PRODUCT_CATEGORY('part',$,(${S.map(v=>"#"+v).join(",")}))`);let M=new Date().toISOString().slice(0,19);return`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Jannis CAD Compiler export (faceted)'),'2;1');
FILE_NAME(${fs(e+".step")},'${M}',(''),(''),'Jannis CAD','Jannis CAD','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;
`}function vp(n,e={}){let t=e.tol||.01,i=e.max||20,s=_=>Math.round(_*1e3)/1e3,r=Tr(n,t);al(r,_=>{let b=r.tris[_*3],S=r.tris[_*3+1],M=r.tris[_*3+2];return b!==S&&S!==M&&b!==M&&pu(r,_)>=1e-6});let o=r.verts,a=_=>[o[_*3],o[_*3+1],o[_*3+2]],l=mp(r).loops.map(_=>{let b=[1/0,1/0,1/0],S=[-1/0,-1/0,-1/0],M=0,E=[0,0,0];return _.forEach((v,y)=>{let T=a(v),w=a(_[(y+1)%_.length]);M+=Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2]);for(let A=0;A<3;A++)E[A]+=T[A]/_.length,b[A]=Math.min(b[A],T[A]),S[A]=Math.max(S[A],T[A])}),{edges:_.length,center_mm:E.map(s),size_mm:S.map((v,y)=>s(v-b[y])),perimeter_mm:s(M)}}).sort((_,b)=>b.perimeter_mm-_.perimeter_mm),c=F_(r),h=new Map;for(let[_,b]of c.und){if(b<=2)continue;let S=Math.floor(_/67108864),M=_%67108864,E=a(S),v=a(M),y=[(E[0]+v[0])/2,(E[1]+v[1])/2,(E[2]+v[2])/2],T=y.map(A=>Math.floor(A)).join(","),w=h.get(T)||{edges:0,faces_at_edge:0,s:[0,0,0]};w.edges++,w.faces_at_edge=Math.max(w.faces_at_edge,b);for(let A=0;A<3;A++)w.s[A]+=y[A];h.set(T,w)}let u=[...h.values()].map(_=>({edges:_.edges,faces_at_edge:_.faces_at_edge,center_mm:_.s.map(b=>s(b/_.edges))})).sort((_,b)=>b.edges-_.edges),{st:f}=pp(r),d=Math.max(...f.map(_=>Math.abs(_.vol6)),0),p=_=>({center_mm:_.min.map((b,S)=>s((b+_.max[S])/2)),size_mm:_.min.map((b,S)=>s(_.max[S]-b))}),x=f.filter(_=>_.tris<4||_.diag<.2||Math.abs(_.vol6)<d*1e-4).map(_=>({triangles:_.tris,...p(_)})),g=f.filter(_=>_.vol6<0&&_.tris>=4).map(_=>({triangles:_.tris,...p(_)})),m=_=>({total:_.length,items:_.slice(0,i)});return{open_edge_loops:m(l),non_manifold_clusters:m(u),slivers:m(x),inverted_bodies:m(g)}}var St=(n,e=2)=>n==null||!isFinite(n)?null:+n.toFixed(e),hi=n=>[St(n.x??n[0]),St(n.y??n[1]),St(n.z??n[2])],gu={"0,0,1":null,"0,0,-1":{axis:"X",deg:180},"0,1,0":{axis:"X",deg:90},"0,-1,0":{axis:"X",deg:-90},"1,0,0":{axis:"Y",deg:-90},"-1,0,0":{axis:"Y",deg:90}};function PA(n,e){if(!n||!n.length)return null;let t=n.map(s=>s.first),i=new Int32Array(e).fill(-1);return n.forEach((s,r)=>{for(let o=s.first;o<=s.last&&o<e;o++)i[o]=r}),{of:i,count:t.length}}function V_(n,e){let t=0,i=new L,s=new L,r=1,o=new L;for(let a of e){let l=n.triArea[a];t+=l,i.x+=n.triCenter[a*3]*l,i.y+=n.triCenter[a*3+1]*l,i.z+=n.triCenter[a*3+2]*l,s.x+=n.triNormal[a*3]*l,s.y+=n.triNormal[a*3+1]*l,s.z+=n.triNormal[a*3+2]*l}t>0&&i.divideScalar(t),s.normalize();for(let a of e)o.set(n.triNormal[a*3],n.triNormal[a*3+1],n.triNormal[a*3+2]),r=Math.min(r,o.dot(s));return{area:t,center:i,normal:s,planar:r>.9995}}function G_(n,e,t,i){let s=new Map;for(let r of n){let o=t&&t.of[r]>=0?"f"+t.of[r]:"g"+Math.floor(e.triCenter[r*3]/i)+","+Math.floor(e.triCenter[r*3+1]/i)+","+Math.floor(e.triCenter[r*3+2]/i);s.has(o)||s.set(o,[]),s.get(o).push(r)}return s}function W_(n,e,t){return n[0]!=="f"?{brep_face_index:null,surface:"mesh_region"}:{brep_face_index:+n.slice(1),surface:t.planar?"planar":"curved"}}var LA=/komponent|kaufteil|zukauf|normteil|purchased|component|hardware|elektronik|vendor|referenz/i;function Sp(n){let e=n.some(({p:t})=>(t.path||[]).some(i=>/druck|print/i.test(i)));return new Map(n.map(({p:t})=>{let i=(t.path||[]).join(" / "),s=e?/druck|print/i.test(i):!LA.test(i);return[t,s?"printed":"reference"]}))}function DA(n,e,t,i,s,r){let o=e.facts,a=o.triArea.length,l=PA(n.brepFaces,a),c=e.size,h=Math.max(2,Math.max(c.x,c.y,c.z)/20),u=e.thickness,f=(u.points||[]).filter(y=>y.d<t.minWall),d=G_(f.map(y=>y.t),o,l,h),p=new Map;for(let y of f)(!p.has(y.t)||p.get(y.t)>y.d)&&p.set(y.t,y.d);let x=[...d].map(([y,T])=>{let w=y[0]==="f"&&l?n.brepFaces[+y.slice(1)]:null,A=w?Array.from({length:w.last-w.first+1},(P,F)=>w.first+F):T,R=V_(o,A),N=T.map(P=>p.get(P)).sort((P,F)=>P-F);return{...W_(y,l,R),center_mm:hi(R.center),normal:hi(R.normal),face_area_mm2:St(R.area,1),measured_thickness_mm:{min:St(N[0]),median:St(N[Math.floor(N.length/2)])},required_mm:t.minWall,samples:T.length}}).sort((y,T)=>y.measured_thickness_mm.min-T.measured_thickness_mm.min).slice(0,12),g=new L(0,0,1),m=[];for(let y=0;y<a;y++)e.overhangMask&&e.overhangMask[y]&&m.push(y);let _=G_(m,o,l,h),b=o.box.min.z,S=[..._].map(([y,T])=>{let w=V_(o,T),A=Hn.radToDeg(Math.asin(Math.min(1,Math.max(0,-w.normal.dot(g)))));return{...W_(y,l,w),center_mm:hi(w.center),normal:hi(w.normal),overhang_area_mm2:St(w.area,1),overhang_angle_deg:St(A,0),allowed_deg:t.maxOverhang,height_above_bed_mm:St(w.center.z-b,1)}}).filter(y=>y.overhang_area_mm2>=1).sort((y,T)=>T.overhang_area_mm2-y.overhang_area_mm2).slice(0,12),M=ol(o,t,s),E=(e.dirs||[]).map(y=>({up_vector:y.up,rotation_to_print:gu[y.up.join(",")],description:y.name,overhang_mm2:St(y.over,0),overhang_share:St(y.over/o.area,3),bed_contact_mm2:St(y.bed,0)})),v=e.bestOrientation;return{name:n.name,step_path:n.path||[],color:"#"+n.color.getHexString(),verdict:e.level,bbox_mm:{min:hi(o.box.min),max:hi(o.box.max),size:hi(c)},volume_mm3:St(o.volume,1),surface_mm2:St(o.area,1),weight_g:St(M.grams,2),weight_solid_g:St(M.solid,2),fits_build_volume:e.fits,brep_faces:l?l.count:null,mesh_check:r?{watertight:r.openEdges===0,open_edges:r.openEdges,holes:r.holes,non_manifold_edges:r.nonManifold,flipped_edges:r.flippedEdges,inverted_shells:r.invertedShells,degenerate_triangles:r.degenerate,duplicate_triangles:r.duplicates,shells:r.shells,slivers:r.slivers,note:"Nach Verschwei\xDFen der STEP-Fl\xE4chenn\xE4hte (0,01 mm) gepr\xFCft; reine Tessellierungsn\xE4hte z\xE4hlen nicht als Fehler."}:null,walls:{required_min_mm:t.minWall,p05_mm:St(u.p05),median_mm:St(u.p50),min_sample_mm:St(u.min),samples:u.samples.length,thin_regions:x},overhangs:{share:St(e.overhangShare,3),allowed_deg:t.maxOverhang,regions:S},bed_contact_mm2:St(e.bedContact,1),orientation:{current_up:[0,0,1],best:{up_vector:v.up,rotation_to_print:gu[v.up.join(",")],description:v.name,overhang_share:St(v.overhangShare,3)},candidates:E},issues:e.issues.map(y=>({code:y.code,level:y.level,text:y.text})),_bestKey:v.up.join(",")}}function NA(n,e){let t=[],i=n.slice(0,40),s={},r={},o=new ke;for(let a=0;a<i.length;a++)for(let l=a+1;l<i.length;l++){let c=i[a],h=i[l];if(!c.r.facts.box.clone().expandByScalar(1).intersectsBox(h.r.facts.box))continue;let f=c.p.mesh.geometry,d=h.p.mesh.geometry;f.boundsTree||(f.boundsTree=new us(f,{indirect:!0}));try{if(!f.boundsTree.closestPointToGeometry(d,o,s,r,0,1.5))continue;let x=s.distance;t.push({a:c.p.name,b:h.p.name,min_gap_mm:St(x,3),point_a_mm:x>1e-4?hi(s.point):null,point_b_mm:x>1e-4?hi(r.point):null})}catch{}e&&e()}return t}var UA=n=>Math.ceil(n/.4-1e-9)*.4;function $_({results:n,mat:e,printer:t,infill:i,interference:s,appVersion:r,sourceFile:o,designBox:a,compilerResults:l}){let c=Sp(n),h=n.map(({p:y,r:T})=>({role:c.get(y),...DA(y,T,e,t,i,l&&l.get(y))})),u=NA(n).filter(y=>{let T=h.find(A=>A.name===y.a),w=h.find(A=>A.name===y.b);return T&&T.role==="printed"||w&&w.role==="printed"}),f=s&&s.overlaps?s.overlaps:[],d=[],p=0,x=y=>d.push({id:"A"+ ++p,...y}),g=5;for(let y of h){if(y.role==="reference"){delete y._bestKey;continue}let T=y.mesh_check;T&&(T.open_edges||T.non_manifold_edges||T.flipped_edges||T.inverted_shells||T.duplicate_triangles)&&x({part:y.name,type:"repair_mesh",priority:T.open_edges?"high":"medium",detail:{open_edges:T.open_edges,holes:T.holes,non_manifold_edges:T.non_manifold_edges,flipped_edges:T.flipped_edges,duplicate_triangles:T.duplicate_triangles,inverted_shells:T.inverted_shells},how:"Im CAD: K\xF6rper schlie\xDFen (Sew/Heal, fehlende Fl\xE4chen erg\xE4nzen). Schnell: Compiler-Reiter \u2192 Reparieren \u2192 STL/3MF."}),y.fits_build_volume||x({part:y.name,type:"split_or_scale",priority:"high",detail:{size_mm:y.bbox_mm.size,build_volume_mm:t.vol}});for(let A of y.walls.thin_regions.slice(0,g))x({part:y.name,type:"thicken_wall",priority:A.measured_thickness_mm.min<e.minWall*.5?"high":"medium",target:{brep_face_index:A.brep_face_index,center_mm:A.center_mm,normal:A.normal},detail:{measured_min_mm:A.measured_thickness_mm.min,target_mm:St(Math.max(e.minWall,UA(e.minWall)),2)}});for(let A of y.overhangs.regions.slice(0,g))A.overhang_area_mm2<Math.max(5,y.surface_mm2*.005)||x({part:y.name,type:"reduce_overhang",priority:A.overhang_angle_deg>=80&&A.overhang_area_mm2>50?"high":"low",target:{brep_face_index:A.brep_face_index,center_mm:A.center_mm,normal:A.normal},detail:{angle_deg:A.overhang_angle_deg,allowed_deg:A.allowed_deg,area_mm2:A.overhang_area_mm2,height_above_bed_mm:A.height_above_bed_mm},options:["Fase/Schr\xE4ge auf max. "+A.allowed_deg+"\xB0 zur Senkrechten","Bohrungen als Tropfenform","Teil drehen (siehe reorient)","St\xFCtzstruktur im Slicer"]});let w=y.orientation.best;y._bestKey!=="0,0,1"&&w.overhang_share<y.overhangs.share*.6&&y.overhangs.share>.02&&x({part:y.name,type:"reorient",priority:"low",detail:{up_vector:w.up_vector,rotation_to_print:w.rotation_to_print,overhang_share_before:y.overhangs.share,overhang_share_after:w.overhang_share}}),y.issues.some(A=>A.code==="SMALL_BED_CONTACT")&&x({part:y.name,type:"improve_bed_contact",priority:"medium",detail:{bed_contact_mm2:y.bed_contact_mm2},options:["flache Auflagefl\xE4che erg\xE4nzen","Brim","andere Ausrichtung"]}),delete y._bestKey}let m=e.tech==="sla"?.1:.2;for(let y of u){let T=f.find(w=>w.a===y.a&&w.b===y.b||w.a===y.b&&w.b===y.a);y.status=T?"overlap":y.min_gap_mm<.02?"touching":y.min_gap_mm<m*.9?"too_tight":"ok",T&&(y.overlap_surface_share=St(T.surfaceShare,3)),y.status!=="ok"&&x({part:y.a+" \u2194 "+y.b,type:"adjust_clearance",priority:y.status==="overlap"?"high":y.status==="too_tight"?"medium":"low",note:y.status==="touching"?"Fl\xE4chen ber\xFChren sich. Bei fest verbundenen Teilen (Kleben, Schrauben) ok; bei Steck- oder Schiebepassung Spiel einplanen.":y.status==="overlap"?"Volumen \xFCberschneiden sich \u2013 im Druck nicht montierbar.":"Spalt kleiner als \xFCbliches Druckspiel.",target:{point_a_mm:y.point_a_mm,point_b_mm:y.point_b_mm},detail:{min_gap_mm:y.min_gap_mm,status:y.status,target_gap_mm:{press_fit:.1,sliding_fit:m,loose_fit:St(m+.2,2)}}})}let _={high:0,medium:1,low:2};d.sort((y,T)=>_[y.priority]-_[T.priority]),d.forEach((y,T)=>{y.id="A"+(T+1)});let b=a,S=0,M=0,E=0;for(let y of h)S+=y.volume_mm3,M+=y.weight_g,E+=y.weight_solid_g;let v=h.some(y=>y.verdict==="bad")?"bad":h.some(y=>y.verdict==="warn")?"warn":"ok";return{schema:"jannis-cad/print-analysis@2",generator:{app:"Jannis CAD",version:r,created:new Date().toISOString()},source_file:o,units:"mm",coordinate_system:"Koordinaten der Quelldatei (unexplodiert, unverschoben). Z = oben = Druckrichtung, Druckbett = kleinstes Z des Teils.",roles:"role = printed (wird gedruckt, alle Pr\xFCfungen) oder reference (Kauf-/Elektronikteil laut STEP-Struktur: nur Passung/Abstand zu den Druckteilen wird bewertet).",face_reference:"brep_face_index = 0-basierter Index der Fl\xE4che im K\xF6rper in TopExp_Explorer-Reihenfolge (OpenCascade, wie occt-import-js / CadQuery shape.Faces()). center_mm + normal identifizieren die Fl\xE4che auch ohne Index.",settings:{material:{id:e.id,name:e.name,density_g_cm3:e.density,technology:e.tech,min_wall_mm:e.minWall,max_overhang_deg:e.maxOverhang},printer:{id:t.id,name:t.name,build_volume_mm:t.vol,technology:t.tech},infill_percent:e.tech==="sla"?100:i,fit_clearance_mm:m},summary:{verdict:v,overall_size_mm:hi(b.getSize(new L)),overall_bbox_mm:{min:hi(b.min),max:hi(b.max)},parts_analyzed:h.length,parts_printed:h.filter(y=>y.role==="printed").length,parts_reference:h.filter(y=>y.role==="reference").map(y=>y.name),volume_mm3:St(S,1),weight_g:St(M,2),weight_solid_g:St(E,2),actions:{high:d.filter(y=>y.priority==="high").length,medium:d.filter(y=>y.priority==="medium").length,low:d.filter(y=>y.priority==="low").length}},fix_actions:d,clearances:u,parts:h}}var X_={ok:"gut druckbar",warn:"druckbar mit Einschr\xE4nkungen",bad:"problematisch"},FA={repair_mesh:"Netz reparieren",split_or_scale:"Teilen/Skalieren",thicken_wall:"Wand verst\xE4rken",reduce_overhang:"\xDCberhang entsch\xE4rfen",reorient:"Anders ausrichten",improve_bed_contact:"Auflage verbessern",adjust_clearance:"Spiel anpassen"},fn=(n,e=1)=>n==null?"\u2013":nt(n,e),Bo=n=>n?`(${n.map(e=>fn(e,1)).join(", ")})`:"\u2013";function q_(n){let e=[];if(e.push(`# Druck-Auswertung: ${n.source_file}`),e.push(`${n.generator.app} ${n.generator.version} \xB7 Schema ${n.schema} \xB7 ${n.settings.material.name} auf ${n.settings.printer.name} (${n.settings.printer.build_volume_mm.join(" \xD7 ")} mm) \xB7 Infill ${n.settings.infill_percent} %`),e.push(""),e.push("## Aufgabe f\xFCr Claude"),e.push("Die STEP-Datei liegt bei (sonst bitte anfordern). Arbeite die Liste **Korrekturen** von oben nach unten ab:"),e.push("1. Ordne jede Korrektur der Fl\xE4che im Modell zu: \xFCber `brep_face_index` (Reihenfolge wie CadQuery `shape.Faces()`), sonst \xFCber `center_mm` und `normal`."),e.push("2. Pr\xFCfe, ob die Korrektur konstruktiv sinnvoll ist (Funktion, Passung, Optik). Begr\xFCnde, wenn du eine verwirfst."),e.push("3. \xC4ndere das Modell parametrisch (z. B. CadQuery) mit den Zielwerten aus der Liste und gib eine neue STEP-Datei aus."),e.push("4. Antworte mit einer Tabelle `id | umgesetzt ja/nein | \xC4nderung in mm | Grund` und dem Skript."),e.push("Koordinaten in mm, Z = Druckrichtung, Werte gelten f\xFCr das unexplodierte Modell."),e.push(""),e.push(`## Ergebnis: ${X_[n.summary.verdict]}`),n.summary.parts_reference.length&&e.push(`Referenzteile (nicht gedruckt, nur Passung gepr\xFCft): ${n.summary.parts_reference.join(", ")}`),e.push(`Au\xDFenma\xDFe ${n.summary.overall_size_mm.map(t=>fn(t)).join(" \xD7 ")} mm \xB7 ${n.summary.parts_analyzed} Teile \xB7 ca. ${fn(n.summary.weight_g)} g (massiv ${fn(n.summary.weight_solid_g)} g) \xB7 Korrekturen: ${n.summary.actions.high} hoch, ${n.summary.actions.medium} mittel, ${n.summary.actions.low} niedrig`),e.push(""),e.push("## Korrekturen"),!n.fix_actions.length)e.push("Keine n\xF6tig.");else{e.push("| id | Prio | Teil | Was | Wo (Fl\xE4che, Punkt mm) | Ist \u2192 Soll |"),e.push("|---|---|---|---|---|---|");for(let t of n.fix_actions){let i=t.target||{},s=i.brep_face_index!==void 0&&i.brep_face_index!==null?`F${i.brep_face_index} ${Bo(i.center_mm)}`:i.center_mm?Bo(i.center_mm):i.point_a_mm?Bo(i.point_a_mm):"\u2013",r=t.detail||{},o="";t.type==="thicken_wall"?o=`${fn(r.measured_min_mm,2)} \u2192 \u2265 ${fn(r.target_mm,1)} mm`:t.type==="reduce_overhang"?o=`${r.angle_deg}\xB0 (${fn(r.area_mm2,0)} mm\xB2) \u2192 \u2264 ${r.allowed_deg}\xB0`:t.type==="adjust_clearance"?o=`${r.status==="overlap"?"\xDCberschneidung":r.status==="touching"?"ber\xFChren sich":fn(r.min_gap_mm,2)+" mm"} \u2192 ${fn(r.target_gap_mm.sliding_fit,1)} mm Spiel`:t.type==="reorient"?o=`${r.rotation_to_print?"drehen "+r.rotation_to_print.axis+" "+r.rotation_to_print.deg+"\xB0":""}: \xDCberhang ${Math.round(r.overhang_share_before*100)} % \u2192 ${Math.round(r.overhang_share_after*100)} %`:t.type==="repair_mesh"?o=[r.open_edges&&`${r.open_edges} offene Kanten`,r.non_manifold_edges&&`${r.non_manifold_edges} nicht-mannigfaltig`,r.flipped_edges&&`${r.flipped_edges} gedrehte Kanten`,r.duplicate_triangles&&`${r.duplicate_triangles} doppelte Dreiecke`,r.inverted_shells&&"Normalen innen"].filter(Boolean).join(", "):t.type==="split_or_scale"?o=`${r.size_mm.map(a=>fn(a)).join("\xD7")} > ${r.build_volume_mm.join("\xD7")}`:t.type==="improve_bed_contact"&&(o=`${fn(r.bed_contact_mm2,0)} mm\xB2 Auflage`),e.push(`| ${t.id} | ${t.priority} | ${t.part} | ${FA[t.type]||t.type} | ${s} | ${o} |`)}}e.push(""),e.push("## Teile");for(let t of n.parts)if(t.role!=="reference"){e.push(`### ${t.name} \u2013 ${X_[t.verdict]}`),e.push(`- Pfad: ${t.step_path.join(" / ")||"\u2013"} \xB7 ${t.brep_faces??"\u2013"} B-rep-Fl\xE4chen \xB7 Box ${Bo(t.bbox_mm.min)} \u2013 ${Bo(t.bbox_mm.max)}, Gr\xF6\xDFe ${t.bbox_mm.size.map(i=>fn(i)).join(" \xD7 ")} mm`),e.push(`- ${fn(t.weight_g)} g \xB7 Wand p05 ${fn(t.walls.p05_mm,2)} mm / Median ${fn(t.walls.median_mm,2)} mm (Soll \u2265 ${fn(t.walls.required_min_mm,1)}) \xB7 \xDCberhang ${Math.round(t.overhangs.share*100)} % \xB7 Auflage ${fn(t.bed_contact_mm2,0)} mm\xB2`),t.mesh_check&&e.push(`- Netz: ${t.mesh_check.watertight?"wasserdicht":`${t.mesh_check.open_edges} offene Kanten in ${t.mesh_check.holes} L\xF6chern`}, ${t.mesh_check.non_manifold_edges} nicht-mannigfaltige Kanten, ${t.mesh_check.shells} K\xF6rper`);for(let i of t.issues)i.level!=="ok"&&e.push(`- [${i.level}] ${i.text}`)}if(n.clearances.length){e.push(""),e.push("## Abst\xE4nde zwischen Teilen (unter 1,5 mm)");for(let t of n.clearances)e.push(`- ${t.a} \u2194 ${t.b}: ${fn(t.min_gap_mm,2)} mm bei ${Bo(t.point_a_mm)} \u2013 ${t.status}`)}return e.push(""),e.push("## Maschinenlesbare Daten"),e.push("```json"),e.push(JSON.stringify(n)),e.push("```"),e.join(`
`)}var U=n=>document.querySelector(n),mx=[],OA=U("#viewport"),zt=new Sh({antialias:!0,powerPreference:"high-performance"});zt.setPixelRatio(Math.min(window.devicePixelRatio,2));zt.setSize(window.innerWidth,window.innerHeight);zt.localClippingEnabled=!0;OA.appendChild(zt.domElement);var bn=new oa;bn.background=new Oe(1777446);jt.DEFAULT_UP.set(0,0,1);var It=new Dn(40,window.innerWidth/window.innerHeight,.1,1e5);It.up.set(0,0,1);var it=new rr(-1,1,1,-1,-1e5,1e5);it.up.set(0,0,1);var ht=It;It.position.set(150,-200,120);bn.add(new ya(16777215,4477030,1.6));var Ip=new Sa(16777215,1.6);Ip.position.set(.4,.6,1);It.add(Ip.clone());it.add(Ip.clone());bn.add(It);bn.add(it);var Pt=gx(ht);function gx(n,e){let t=new Ah(n,zt.domElement);return t.enableDamping=!0,t.dampingFactor=.12,t.rotateSpeed=.9,t.zoomSpeed=1.1,t.screenSpacePanning=!0,t.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},e&&t.target.copy(e),t.addEventListener("change",At),t.addEventListener("end",()=>{typeof Ci<"u"&&Ci&&Hs&&(U("#sl-zoom").value=Math.round(Math.log(Vx()/100)/Math.log(4)*100))}),t}var yu=new Di;bn.add(yu);var bt=null,Er=new Di;bn.add(Er);var Ep=!0;function At(){Ep=!0}var _x=new Ma;function xx(){requestAnimationFrame(xx);let n=Math.min(_x.getDelta(),.1);if(typeof Xs<"u"&&Xs)return;Pt.autoRotate&&(fl+=2*Math.PI/60*Pt.autoRotateSpeed*n,ks+=n,Ix()&&Cr());let e=Pt.update(n);(Ep||e)&&(Ep=!1,o1(),zt.render(bn,ht))}xx();window.addEventListener("resize",()=>{zt.setSize(window.innerWidth,window.innerHeight),It.aspect=window.innerWidth/window.innerHeight,It.updateProjectionMatrix(),yl(),Cu()});var W={parts:[],modelBox:new vt,modelCenter:new L,modelSize:1,selected:null,edges:!0,xray:!1,explode:0,section:{on:!1,axis:"z",t:.5,flip:!1},measuring:!1,measurePts:[]},ml=new Jt(new L(0,0,-1),0),ko=null,BA=0,hl=new Map;function kA(){return ko||(ko=new Worker("worker.js"),ko.onmessage=n=>{let e=hl.get(n.data.id);e&&(hl.delete(n.data.id),n.data.error?e.reject(new Error(n.data.error)):e.resolve(n.data.result))},ko.onerror=n=>{for(let e of hl.values())e.reject(new Error("Worker: "+(n.message||"Fehler")));hl.clear(),ko=null}),ko}var bp=null;function zA(){return bp||(bp=new Promise((n,e)=>{let t=document.createElement("script");t.src="occt-import-js.js",t.onload=()=>window.occtimportjs({locateFile:i=>i}).then(n,e),t.onerror=()=>e(new Error("OpenCascade konnte nicht geladen werden")),document.head.appendChild(t)})),bp}var Y_=!1;async function yx(n,e,t){let i=e.slice(0);if(!Y_)try{return await HA(n,e,t)}catch(a){if(!/Worker/.test(a.message))throw a;Y_=!0}let s=await zA(),r=t==="fine"?5e-4:t==="coarse"?.004:.0015,o=s.ReadFile(n,new Uint8Array(i),{linearUnit:"millimeter",linearDeflectionType:"bounding_box_ratio",linearDeflection:r,angularDeflection:t==="fine"?.2:.5});if(!o||!o.success)throw new Error("Datei konnte nicht gelesen werden.");for(let a of o.meshes)a.attributes.position.array=new Float32Array(a.attributes.position.array),a.attributes.normal&&(a.attributes.normal.array=new Float32Array(a.attributes.normal.array)),a.index.array=new Uint32Array(a.index.array);return o}function HA(n,e,t){return new Promise((i,s)=>{let r=++BA;hl.set(r,{resolve:i,reject:s}),kA().postMessage({id:r,format:n,buffer:e,quality:t},[e])})}function VA(n,e){let t=(n.split(".").pop()||"").toLowerCase();if(t==="step"||t==="stp")return"step";if(t==="iges"||t==="igs")return"iges";if(t==="brep"||t==="brp")return"brep";if(t==="stl")return"stl";let i=new TextDecoder().decode(e.slice(0,400));return i.includes("ISO-10303-21")?"step":i.includes("DBRep_DrawableShape")||i.includes("CASCADE Topology")?"brep":/^.{72}S\s*\d+\s*$/m.test(i)?"iges":/^\s*solid/.test(i)||e.length>84?"stl":null}async function Tu(n,e,t){let i=t&&t.url?null:e.slice(0),s=new Uint8Array(e),r=VA(n,s);if(!r){st("Unbekanntes Dateiformat");return}In(),Ri(`Lade ${n} \u2026`);let o=performance.now();try{let a;if(r==="stl"){let c=new Ch().parse(e);a=[{name:n.replace(/\.[^.]+$/,""),geometry:c,color:null,faceColors:null}]}else{Bp(`OpenCascade liest ${r.toUpperCase()} \u2026`);let c=U("#sel-quality").value,h=r==="step"&&new TextDecoder().decode(new Uint8Array(e,0,Math.min(800,e.byteLength))).includes("Jannis CAD Compiler export"),u=await yx(r,e,c);a=vx(u,h)}if(!a.length)throw new Error("Keine Geometrie in der Datei gefunden.");GA(a),U("#file-name").textContent=n,gs(),U("#empty-state").hidden=!0,document.body.classList.remove("no-model"),Bs=!1,Ap=50,setTimeout(()=>Bu(),0),window.__applyChosenBg&&window.__applyChosenBg(),C1(n,i,t&&t.url?t.url:null);let l=((performance.now()-o)/1e3).toFixed(1);st(`${a.length} ${a.length===1?"Teil":"Teile"} geladen (${l} s)`),c1(n),On=n,w1(),$o()}catch(a){console.error(a),st("Fehler: "+a.message,4e3)}finally{_s()}}function vx(n,e=!1){let t=[],i=(s,r,o)=>{let a=s.name||"";if(e&&(s.meshes||[]).length){let l=[],c=[],h=0,u=null;for(let d of s.meshes){let p=n.meshes[d],x=new Rt;x.setAttribute("position",new ct(p.attributes.position.array,3)),x.setIndex(new ct(p.index.array,1)),l.push(x),u=u||p.color||null;for(let g of p.brep_faces||[])c.push({first:g.first+h,last:g.last+h,color:null});h+=p.index.array.length/3}let f=l.length===1?l[0]:xd(l);t.push({name:a||r||`Teil ${t.length+1}`,path:o,geometry:xp(f,c),color:u,faceColors:null,brepFaces:c})}for(let l of e?[]:s.meshes||[]){let c=n.meshes[l],h=new Rt;h.setAttribute("position",new ct(c.attributes.position.array,3)),c.attributes.normal&&h.setAttribute("normal",new ct(c.attributes.normal.array,3)),h.setIndex(new ct(c.index.array,1)),c.attributes.normal||h.computeVertexNormals(),t.push({name:c.name||a||r||`Teil ${t.length+1}`,path:o,geometry:h,color:c.color||null,faceColors:c.brep_faces&&c.brep_faces.some(u=>u.color)?c.brep_faces:null,brepFaces:c.brep_faces||null})}for(let l of s.children||[])i(l,l.name||r,l.name?o.concat([l.name]):o)};return i(n.root,n.root.name,n.root.name?[n.root.name]:[]),t}var Z_=[9413567,13215339,8369050,11898815,12554127,9420735,10724259];function K_(n){return new ma({color:n,metalness:.05,roughness:.55,side:cn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})}function GA(n){Sx(),n.forEach((e,t)=>{let i=e.color?new Oe(e.color[0],e.color[1],e.color[2]):new Oe(Z_[t%Z_.length]),s=K_(i),r=e.geometry;if(e.faceColors){let l=[s],c=new Map;for(let h of e.faceColors){let u=0;if(h.color){let f=h.color.join(",");c.has(f)||(c.set(f,l.length),l.push(K_(new Oe(h.color[0],h.color[1],h.color[2])))),u=c.get(f)}r.addGroup(h.first*3,(h.last-h.first+1)*3,u)}s=l}r.computeBoundingBox();let o=new kn(r,s);o.userData.partIndex=t,yu.add(o);let a=r.boundingBox.getCenter(new L);W.parts.push({id:"p"+t,path:e.path||[],mesh:o,name:e.name,color:i.clone(),origColor:i.clone(),visible:!0,transparent:!1,center:a,edges:null,brepFaces:e.brepFaces||null})}),W.modelBox.setFromObject(yu),W.modelBox.getCenter(W.modelCenter),W.modelSize=Math.max(W.modelBox.getSize(new L).length(),.001),XA(),YA(),xl(),Xo(),Qn(),Dr(),Dp("iso"),W.edges&&Eu()}function WA(n){let e=Math.max(n,.001)/20,t=Math.pow(10,Math.floor(Math.log10(e)));for(let i of[1,2,5,10])if(i*t>=e*.999)return i*t;return 10*t}function XA(){let n=W.modelBox.getSize(new L),e=Math.max(n.x,n.y),t=WA(e),i=Math.max(2,Math.ceil(e*2/t/2)*2);bt=new wa(i*t,i,3818064,2764858),bt.rotation.x=Math.PI/2,bt.position.set(W.modelCenter.x,W.modelCenter.y,W.modelBox.min.z-.01),bt.visible=U("#tg-grid").checked,document.body.classList.contains("light-bg")&&(bt.material.color=new Oe(13883615)),bn.add(bt);let s=`${t.toLocaleString("de-DE")} mm`;U("#grid-step").textContent=`(${s})`,U("#grid-badge").textContent=`Raster ${s}`,_l()}function _l(){U("#grid-badge").hidden=!(bt&&bt.visible)}function Sx(){try{ps.length=0,ui="rep"}catch{}Rn(null),Fp();for(let n of W.parts)n.mesh.geometry.dispose(),(Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]).forEach(e=>e.dispose()),n.edges&&(n.edges.geometry.dispose(),n.edges.material.dispose()),n.origGeometry&&n.origGeometry!==n.mesh.geometry&&n.origGeometry.dispose(),n.repGeometry&&n.repGeometry!==n.mesh.geometry&&n.repGeometry.dispose();yu.clear(),W.parts=[],u1.clear(),bt&&(bn.remove(bt),bt.geometry.dispose(),bt=null),U("#grid-step").textContent="",_l(),U("#sl-explode2").value=0,W.explode=0,W.tree=null,W.units=[]}var J_=0;function Eu(){let n=++J_,e=0,t=()=>{if(n!==J_)return;let i=performance.now()+25;for(;e<W.parts.length&&performance.now()<i;){let s=W.parts[e++];if(!s.edges){let r=new fa(s.mesh.geometry,28),o=new is({color:1053722,transparent:!0,opacity:.75});s.edges=new ir(r,o),s.edges.raycast=()=>{},s.mesh.add(s.edges),Ei(s)}s.edges.visible=W.edges}At(),e<W.parts.length&&setTimeout(t,0)};t()}function bx(n){return Array.isArray(n.mesh.material)?n.mesh.material:[n.mesh.material]}function Ei(n){let e=W.section.on?[ml]:[],t=W.xray||n.transparent;for(let i of bx(n))i.transparent=t,i.opacity=t?.28:1,i.depthWrite=!t,i.emissive.setHex(ul.has(n)?2056104:0),i.clippingPlanes=e,i.needsUpdate=!0;n.edges&&(n.edges.material.clippingPlanes=e,n.edges.material.color.setHex(ul.has(n)?5088255:1053722),n.edges.visible=W.edges,n.edges.material.opacity=t?.3:.75),n.mesh.visible=n.visible,n.mesh.renderOrder=t?1:0}function xl(){W.parts.forEach(Ei),At()}var ul=new Set;function Ai(n){return n?n.mesh?[n]:n.all:[]}function Rn(n){let e=[...ul];W.selected=n,ul=new Set(Ai(n));for(let t of e)Ei(t);for(let t of ul)Ei(t);U("#selection-chip").hidden=!n||W.measuring,n&&(U("#selection-name").textContent=n.mesh?n.name:`${n.name} (${n.all.length} Teile)`),Au(),document.querySelectorAll("#parts-list [data-key]").forEach(t=>t.classList.toggle("sel",!!n&&t.dataset.key===n.id)),At()}function Mx(n){if(!n||!W.units)return[];if(W.units.includes(n))return[n];let e=new Set(Ai(n));return W.units.filter(t=>Ai(t).every(i=>e.has(i)))}function Au(){let n=document.getElementById("sel-move");if(!n)return;let e=Mx(W.selected),t=e.length>0&&e.every(i=>i.animate&&i.explodeMode!=="fixed");n.textContent=t?"Bewegung: an":"Bewegung: aus",n.classList.toggle("on",t)}function Wo(n){let e=new vt;for(let t of n)e.expandByObject(t.mesh);return e}var wx=0;function Mp(n,e){return{id:"n"+ ++wx,name:n,parent:e,children:[],parts:[],all:[],open:!1,explodeMode:"auto"}}function $A(n){return(n||"").trim().split(/\s+/)[0].toLowerCase()}function qA(n){let e=n.map(i=>i.trim().split(/\s+/)),t=[];for(let i=0;i<e[0].length&&e.every(s=>s[i]===e[0][i]);i++)t.push(e[0][i]);return t.join(" ")||n[0]}function YA(){wx=0;let n=Mp("",null);for(let r of W.parts){let o=n;for(let a of r.path){let l=o.children.find(c=>c.name===a);l||(l=Mp(a,o),o.children.push(l)),o=l}o.parts.push(r)}let e=r=>{r.children.forEach(e);let o=[];for(let a of r.children)!a.children.length&&a.parts.length===1?r.parts.push(a.parts[0]):o.push(a);r.children=o};e(n);let t=r=>{if(r.children.forEach(t),r.parts.length<3)return;let o=new Map;for(let l of r.parts){let c=$A(l.name);o.has(c)||o.set(c,[]),o.get(c).push(l)}if(o.size===1&&!r.children.length)return;let a=[];for(let l of o.values())if(l.length>=2){let c=Mp(qA(l.map(h=>h.name)),r);c.parts=l,c.prefix=!0,r.children.push(c)}else a.push(l[0]);r.parts=a};for(t(n);!n.parts.length&&n.children.length===1;)n=n.children[0];n.parent=null;let i=r=>{r.all=r.parts.slice();for(let o of r.children)o.parent=r===n?null:r,i(o),r.all.push(...o.all)};i(n),W.tree=n;for(let r of W.parts)r.center=r.mesh.geometry.boundingBox.getCenter(new L);let s=r=>{let o=r!==n&&!r.children.length&&r.parts.every(a=>a.name===r.name);if(r.prefix||o){r.isUnit=!0,r.center=Wo(r.all).getCenter(new L);return}r.children.forEach(s)};s(n),Pp()}function Pp(){W.units=[];let n=e=>{if(e.isUnit){if(e.split)for(let t of e.all)t.unit=t,t.explodeMode||(t.explodeMode=e.explodeMode||"auto"),t.animate===void 0&&(t.animate=!!e.animate),W.units.push(t);else W.units.push(e),e.all.forEach(t=>t.unit=e);return}for(let t of e.parts)t.unit=t,t.explodeMode=t.explodeMode||"auto",W.units.push(t);e.children.forEach(n)};n(W.tree)}function Tx(){let n=[],e=t=>{n.push(t),t.children.forEach(e)};return W.tree&&e(W.tree),n}function ZA(n){let e=[],t=n.mesh?KA(n):n.parent;for(;t&&t!==W.tree;)e.push(t),t=t.parent;return e}function KA(n){let e=t=>{if(t.parts.includes(n))return t;for(let i of t.children){let s=e(i);if(s)return s}return null};return e(W.tree)}var j_=[["#4da3ff","Hellblau"],["#2f6fd6","Blau"],["#8fa3bf","Graublau"],["#2bb673","Gr\xFCn"],["#7fb39a","Mint"],["#f2c94c","Gelb"],["#c9a66b","Sand"],["#f2994a","Orange"],["#eb5757","Rot"],["#bf8f8f","Altrosa"],["#b58fbf","Flieder"],["#9b51e0","Lila"],["#f5f5f5","Wei\xDF"],["#a3a3a3","Grau"],["#4f4f4f","Anthrazit"],["#1c1c1c","Schwarz"]];function JA(n){let e=[...new Set(n.map(o=>"#"+o.color.getHexString()))],i=n.every(o=>o.color.equals(o.origColor))?"orig":e.length===1?e[0]:"mixed",s=j_.some(([o])=>o===i);return{html:['<option value="orig">Original aus Datei</option>'].concat(i==="mixed"?['<option value="mixed">Gemischt</option>']:[]).concat(j_.map(([o,a])=>`<option value="${o}">${a}</option>`)).concat(i.startsWith("#")&&!s?[`<option value="${i}">Eigene (${i})</option>`]:[]).concat(['<option value="custom">Eigene Farbe \u2026</option>']).join(""),cur:i,swatch:e.length===1?e[0]:null}}function Q_(n,e){for(let t of n)kp(t,e==="orig"?"#"+t.origColor.getHexString():e);h1()}function jA(n,e,t){let i=JA(t),s=t.some(a=>a.visible),r=t.every(a=>a.transparent),o=i.swatch?`background:${i.swatch}`:"background:conic-gradient(#eb5757,#f2c94c,#2bb673,#4da3ff,#9b51e0,#eb5757)";return{c:i,html:`
      <div class="prow"><span class="swatch" style="${o}"></span><span class="pname"></span>${e?`<span class="pcount">${e}</span>`:""}
        <button class="eye tr ${r?"on":""}" aria-label="Transparenz">${e1}</button>
        <button class="eye vis" aria-label="Sichtbarkeit">${s?QA:t1}</button></div>
      <div class="pcolor"><span>Farbe</span><select class="csel">${i.html}</select><input type="color" class="cpick" value="${i.swatch||"#888888"}"></div>`}}function ex(n,e,t,i){let{c:s,html:r}=jA(e,i.mesh?0:t.length,t);n.insertAdjacentHTML("beforeend",r),n.querySelector(":scope > .prow .pname").textContent=e;let o=n.querySelector(":scope > .pcolor .csel");o.value=s.cur;let a=n.querySelector(":scope > .pcolor .cpick");o.onchange=()=>{if(o.value==="custom"){a.click(),o.value=s.cur;return}o.value!=="mixed"&&(Q_(t,o.value),Qn())},a.onchange=()=>{Q_(t,a.value),Qn()},n.querySelector(":scope > .prow .pname").onclick=()=>{Rn(i),Ws(Wo(t))},n.querySelector(":scope > .prow .tr").onclick=()=>{let l=!t.every(c=>c.transparent);t.forEach(c=>{c.transparent=l,Ei(c)}),Qn(),At()},n.querySelector(":scope > .prow .vis").onclick=()=>{let l=!t.some(c=>c.visible);t.forEach(c=>{c.visible=l,Ei(c)}),Qn(),gs(),At()}}function Qn(){let n=U("#parts-list"),e=U("#sheet-parts").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(i,s,r)=>{for(let o of i.children){let a=document.createElement("li");if(a.className="grp"+(o.all.some(l=>l.visible)?"":" off"),a.dataset.key=o.id,a.style.setProperty("--depth",r),a.insertAdjacentHTML("beforeend",`<button class="chev" aria-label="Aufklappen">${o.open?"\u25BE":"\u25B8"}</button>`),ex(a,o.name,o.all,o),a.querySelector(".chev").onclick=()=>{o.open=!o.open,Qn()},W.selected===o&&a.classList.add("sel"),s.appendChild(a),o.open){let l=document.createElement("ul");l.className="sub",a.appendChild(l),t(o,l,r+1)}}for(let o of i.parts){let a=document.createElement("li");a.className=(o.visible?"":"off")+(W.selected===o?" sel":""),a.dataset.key=o.id,ex(a,o.name,[o],o),s.appendChild(a)}};t(W.tree,n,0),U("#sheet-parts").scrollTop=e}var QA='<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',e1='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" fill-opacity=".35"/></svg>',t1='<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2"/></svg>';function vu(){let n=new vt;for(let e of W.parts)e.visible&&n.expandByObject(e.mesh);return n.isEmpty()?W.modelBox.clone():n}function Lp(){let n=new vt;for(let e of W.parts)e.visible&&n.union(e.mesh.geometry.boundingBox);return n.isEmpty()?W.modelBox.clone():n}function gs(){if(!W.parts.length){U("#file-info").textContent="";return}let n=Lp().getSize(new L),e=i=>(i>=100?i.toFixed(0):i.toFixed(1)).replace(".",","),t=W.parts.filter(i=>i.visible).length;U("#file-info").textContent=`${e(n.x)} \xD7 ${e(n.y)} \xD7 ${e(n.z)} mm \xB7 ${t}/${W.parts.length} Teile`}var Ex={iso:[1,-1.2,.9],front:[0,-1,1e-4],back:[0,1,1e-4],top:[0,-1e-4,1],bottom:[0,-1e-4,-1],left:[-1,0,1e-4],right:[1,0,1e-4]},Su=new L(...Ex.iso).normalize();function Dp(n){if(n==="fit"){Ws(vu());return}Su=new L(...Ex[n]).normalize(),Ws(vu(),Su)}function Ws(n,e){if(n.isEmpty())return;let t=n.getCenter(new L),i=Math.max(n.getSize(new L).length()/2,.5),s=e||ht.position.clone().sub(Pt.target).normalize(),r=Hn.degToRad(It.fov/2),o=Math.atan(Math.tan(r)*It.aspect),a=i/Math.sin(Math.min(r,o))*1.08;It.position.copy(t).addScaledVector(s,a),It.near=Math.max(a/1e3,.01),It.far=a*100,It.updateProjectionMatrix(),it.position.copy(It.position),it.zoom=1,Ar=i*1.15/Math.min(1,window.innerWidth/window.innerHeight),yl(),Pt.target.copy(t),ht.lookAt(t),Pt.update(),At()}var Ar=100;function yl(){let n=window.innerWidth/window.innerHeight,e=Ar;it.left=-e*n,it.right=e*n,it.top=e,it.bottom=-e,it.updateProjectionMatrix()}function Np(n){let e=Pt.target.clone(),t=ht;if(ht=n?it:It,ht.position.copy(t.position),ht.quaternion.copy(t.quaternion),n)Ar=t.position.distanceTo(e)*Math.tan(Hn.degToRad(It.fov/2)),it.zoom=1,yl();else{let r=(it.top-it.bottom)/it.zoom/2/Math.tan(Hn.degToRad(It.fov/2));It.position.copy(e).addScaledVector(t.position.clone().sub(e).normalize(),r)}let i=Pt.autoRotate;Pt.dispose(),Pt=gx(ht,e),Pt.autoRotate=i,Pt.autoRotateSpeed=Ti,At()}var Up=["x","y","z"];function bu(n){return Up.filter(e=>(n||"").includes(e)&&n!=="auto"&&n!=="fixed")}function Ax(){return W.explode/100*2.4*W.modelSize*.5}function Cx(){let n=W.units||[],e=n.filter(s=>s.explodeMode==="fixed"),t=e.length?Wo(e.flatMap(Ai)).getCenter(new L):W.modelCenter,i=W.modelSize*.005;for(let s of n){let r=new L,o=s.center.clone().sub(t),a=s.explodeMode||"auto";if(a==="auto")o.length()<i&&o.set(0,0,1),r.copy(o.normalize());else if(a!=="fixed"){for(let l of bu(a)){let c={x:0,y:1,z:2}[l],h=o.getComponent(c);r.setComponent(c,Math.abs(h)<i?1:Math.sign(h))}r.lengthSq()===0&&r.set(0,0,1),r.normalize()}s.dir=r}}var Bs=!1,Ap=50,fl=0,ks=0,Xi=4,Sn=0,dl=1;try{Xi=+(localStorage.getItem("oscSpeed")||4),Sn=+(localStorage.getItem("oscHold")||0)}catch{}function Mu(){return 60/Xi}function pl(){return Mu()+Sn}function n1(){return Math.max(Ax(),W.modelSize*.35)}function i1(n){let e=pl()*dl,t=Sn*dl,i=Mu()*dl,s=(n%e+e)%e;return s<t?0:.5-.5*Math.cos(2*Math.PI*(s-t)/i)}function s1(n){return n.paused?n.pausedS||0:i1(ks)}function Rx(){return!Bs&&(W.units||[]).some(n=>n.animate&&n.explodeMode!=="fixed")}function Ix(){return(Ci||typeof Xs<"u"&&Xs)&&Rx()}function Lr(){Cx(),Cr()}function Cr(){(W.units||[]).some(i=>!i.dir)&&Cx();let n=Ax(),e=Ix(),t=n1();for(let i of W.units||[]){let s=i.dir.clone();e&&i.animate&&i.explodeMode!=="fixed"?s.multiplyScalar(t*s1(i)):s.multiplyScalar(n);for(let r of Ai(i))r.mesh.position.copy(s)}At()}function Px(n,e){for(let t of n)t.explodeMode=e,e==="fixed"&&(t.animate=!1);Lr(),Dr(),Au()}function tx(n){let e=n.map(s=>s.explodeMode||"auto"),t=s=>{let r=e.filter(s).length;return r===e.length?"on":r?"part":""},i=(s,r,o)=>`<button class="chip ${o}" data-k="${s}">${r}</button>`;return`<div class="chips">${i("auto","Auto",t(s=>s==="auto"))}${Up.map(s=>i(s,s.toUpperCase(),t(r=>bu(r).includes(s)))).join("")}${i("fixed","Fixiert",t(s=>s==="fixed"))}</div>`}function nx(n,e){n.querySelectorAll(".chips .chip").forEach(t=>t.onclick=()=>{let i=t.dataset.k;if(i==="auto"||i==="fixed"){Px(e,i);return}let s=e.every(r=>bu(r.explodeMode).includes(i));for(let r of e){let o=bu(r.explodeMode);o=s?o.filter(a=>a!==i):[...new Set([...o,i])],r.explodeMode=o.length?Up.filter(a=>o.includes(a)).join(""):"auto"}Lr(),Dr()})}function ix(n,e){n.split=e;for(let t of n.all)t.dir=null;if(!e)for(let t of n.all)t.explodeMode=void 0,t.animate=void 0,t.paused=!1;Pp(),Lr(),Dr()}function r1(n){return W.units.filter(e=>Ai(e).every(t=>n.all.includes(t)))}function Dr(){let n=U("#explode-list");if(!n)return;let e=U("#sheet-explode").scrollTop;if(n.innerHTML="",!W.tree)return;let t=(r,o)=>{for(let a of r.children){if(a.isUnit){a.split?s(a,o):i(a,o);continue}let l=r1(a),c=document.createElement("li");if(c.className="grp",c.innerHTML=`<div class="prow"><button class="chev">${a.open?"\u25BE":"\u25B8"}</button><span class="pname"></span><span class="pcount">${l.length}</span></div>
        <div class="mrow"><span>Alle</span>${tx(l)}</div>`,c.querySelector(".pname").textContent=a.name,nx(c.querySelector(".mrow"),l),c.querySelector(".chev").onclick=()=>{a.open=!a.open,Dr()},c.querySelector(".pname").onclick=()=>Rn(a),o.appendChild(c),a.open){let h=document.createElement("ul");h.className="sub",c.appendChild(h),t(a,h)}}for(let a of r.parts)i(a,o)},i=(r,o)=>{let a=document.createElement("li"),l=!r.mesh&&r.all.length>1,c=l?`<span class="pcount">${r.all.length} K\xF6rper</span>`:"";a.innerHTML=`<div class="prow"><span class="swatch" style="background:#${Ai(r)[0].color.getHexString()}"></span><span class="pname"></span>${c}
        ${l?'<button class="mini split">Trennen</button>':""}</div>
      <div class="mrow">${tx([r])}</div>
      <label class="anim-row"><input type="checkbox" class="anim" ${r.animate?"checked":""} ${r.explodeMode==="fixed"?"disabled":""}><span>Bewegung</span></label>`,a.querySelector(".pname").textContent=r.name,nx(a.querySelector(".mrow"),[r]),a.querySelector(".anim").onchange=h=>{r.animate=h.target.checked,r.paused=!1,r.animate&&(Bs=!1),Cr(),Au(),Bu()},l&&(a.querySelector(".split").onclick=()=>ix(r,!0)),a.querySelector(".pname").onclick=()=>Rn(r),o.appendChild(a)},s=(r,o)=>{let a=document.createElement("li");a.className="grp",a.innerHTML='<div class="prow"><span class="pname"></span><span class="pcount">getrennt</span><button class="mini join">Verbinden</button></div>',a.querySelector(".pname").textContent=r.name,a.querySelector(".join").onclick=()=>ix(r,!1),a.querySelector(".pname").onclick=()=>Rn(r);let l=document.createElement("ul");l.className="sub",a.appendChild(l);for(let c of r.all)i(c,l);o.appendChild(a)};t(W.tree,n),U("#sheet-explode").scrollTop=e}U("#sl-explode2").oninput=n=>{W.explode=+n.target.value,Lr()};U("#explode-reset").onclick=()=>Px(W.units,"auto");function Xo(){let n=W.section,e=W.modelBox,t={x:0,y:1,z:2}[n.axis],i=new L;i.setComponent(t,n.flip?1:-1);let s=e.min.getComponent(t),r=e.max.getComponent(t),o=s+(r-s)*n.t;ml.normal.copy(i),ml.constant=n.flip?-o:o;let a=l=>l.toFixed(1).replace(".",",");U("#section-pos-label").textContent=`${n.axis.toUpperCase()} = ${a(o)} mm`,xl()}var sx=new ba;function rx(n,e){let t=zt.domElement.getBoundingClientRect(),i=new Ce((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);sx.setFromCamera(i,ht);let s=sx.intersectObjects(W.parts.filter(r=>r.visible).map(r=>r.mesh),!1);for(let r of s)if(!(W.section.on&&ml.distanceToPoint(r.point)<0))return r;return null}function o1(){if(Er.children.length)for(let n of Er.children){if(!n.isMesh)continue;let e=ht.isPerspectiveCamera?ht.position.distanceTo(n.position)*.012:(ht.top-ht.bottom)/ht.zoom*.006;n.scale.setScalar(e)}}function Fp(){W.measurePts=[],Er.children.slice().forEach(n=>{n.geometry.dispose(),n.material.dispose(),Er.remove(n)}),At()}function a1(n){W.measurePts.length>=2&&Fp(),W.measurePts.push(n.clone());let e=new kn(new pa(1,16,12),new nr({color:16763955,depthTest:!1}));if(e.renderOrder=10,e.position.copy(n),Er.add(e),W.measurePts.length===2){let[t,i]=W.measurePts,s=new ro(new Rt().setFromPoints([t,i]),new is({color:16763955,depthTest:!1}));s.renderOrder=10,Er.add(s);let r=i.clone().sub(t),o=a=>Math.abs(a).toFixed(2).replace(".",",");U("#measure-chip").innerHTML=`Abstand <b>${o(r.length())} mm</b><br>\u0394X ${o(r.x)} \xB7 \u0394Y ${o(r.y)} \xB7 \u0394Z ${o(r.z)}`}else U("#measure-chip").innerHTML="Zweiten Punkt antippen";At()}function Op(n){W.measuring=n,U("#btn-measure").classList.toggle("on",n),U("#measure-chip").hidden=!n,U("#measure-chip").innerHTML="Ersten Punkt auf dem Modell antippen",n?Rn(null):Fp(),U("#selection-chip").hidden=!0}var vn=null,wp=0;zt.domElement.addEventListener("pointerdown",n=>{if(!n.isPrimary){vn=null;return}vn={x:n.clientX,y:n.clientY,t:performance.now(),multi:!1,fromShow:Ci}});zt.domElement.addEventListener("pointerdown",n=>{!n.isPrimary&&vn&&(vn.multi=!0)});zt.domElement.addEventListener("pointerup",n=>{if(vn&&n.isPrimary&&!vn.multi&&vn.fromShow&&Ci){let a=Math.hypot(n.clientX-vn.x,n.clientY-vn.y);if(vn=null,a>10)return;let l=rx(n.clientX,n.clientY),c=l?W.parts[l.object.userData.partIndex]:null;Rn(c?c.unit||c:null);return}if(!vn||!n.isPrimary||vn.multi||vn.fromShow)return;let e=Math.hypot(n.clientX-vn.x,n.clientY-vn.y),t=performance.now()-vn.t;if(vn=null,e>10||t>400)return;let i=performance.now(),s=rx(n.clientX,n.clientY);if(W.measuring){s&&a1(s.point);return}if(i-wp<320){if(wp=0,s){let a=W.parts[s.object.userData.partIndex];Ws(Wo(Ai(a.unit||a)))}else Ws(vu());return}if(wp=i,!s){Rn(null);return}let r=W.parts[s.object.userData.partIndex],o=r.unit||r;Rn(W.selected===o&&o!==r?r:o)});var ei=null;function Rr(n){if(ei===n){In();return}In(),ei=n,U(`#sheet-${n}`).hidden=!1,U("#sheet-backdrop").hidden=!1,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.toggle("on",e.dataset.sheet===n)),requestAnimationFrame(Cu)}function Cu(){let n=ei?U(`#sheet-${ei}`):null,e=window.innerWidth,t=window.innerHeight,i=n?n.offsetHeight:0,s=70;if(n&&e>=900&&document.body.classList.contains("web")){let o=n.offsetWidth+24;for(let a of[It,it])a.setViewOffset(e,t,-o/2,0,e,t),a.updateProjectionMatrix();At();return}let r=Math.max(t-i-s,t*.25);for(let o of[It,it]){if(i>0){let a=Math.min(1,Math.max(r/Math.min(e,t)*.95,.3)),l=e*a,c=t*a,h=s+r/2;o.setViewOffset(l,c,(l-e)/2,c/2-h,e,t)}else o.clearViewOffset();o.updateProjectionMatrix()}At()}function In(){let n=ei;ei=null,n&&requestAnimationFrame(Cu),document.querySelectorAll(".sheet").forEach(e=>e.hidden=!0),U("#sheet-backdrop").hidden=!0,document.querySelectorAll("#bottombar [data-sheet]").forEach(e=>e.classList.remove("on"))}U("#sheet-backdrop").addEventListener("click",In);document.querySelectorAll(".sheet").forEach(n=>{let e=null;n.addEventListener("touchstart",t=>{e=n.scrollTop<=0?t.touches[0].clientY:null},{passive:!0}),n.addEventListener("touchmove",t=>{if(e===null)return;let i=t.touches[0].clientY-e;i>0&&(n.style.transform=`translateY(${i}px)`)},{passive:!0}),n.addEventListener("touchend",t=>{if(e===null)return;let i=t.changedTouches[0].clientY-e;n.style.transform="",i>80&&In(),e=null})});document.querySelectorAll("#bottombar button").forEach(n=>n.addEventListener("click",()=>{if(n.dataset.sheet){if(n.dataset.sheet!=="parts"&&n.dataset.sheet!=="view"&&!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}n.dataset.sheet==="video"&&qx(),Rr(n.dataset.sheet),n.dataset.sheet==="compiler"&&ei==="compiler"&&N1(),n.dataset.sheet==="print"&&ei==="print"&&Iu()}else if(n.dataset.action==="open"){if(ei==="open"){In();return}Sl(),Rr("open")}else if(n.dataset.action==="measure"){if(In(),!W.parts.length){st("Zuerst eine Datei \xF6ffnen");return}Op(!W.measuring)}}));function Lx(){U("#file-input").value="",U("#file-input").click()}U("#btn-open-empty").onclick=Lx;U("#btn-open-file").onclick=()=>{In(),Lx()};U("#btn-open-examples").onclick=()=>Rr("examples");U("#file-input").addEventListener("change",async n=>{let e=n.target.files[0];if(!e)return;Ri(`Lese ${e.name} \u2026`);let t=await e.arrayBuffer();Tu(e.name,t)});document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>Dp(n.dataset.view));U("#tg-edges").onchange=n=>{W.edges=n.target.checked,W.edges?Eu():xl()};U("#tg-xray").onchange=n=>{W.xray=n.target.checked,xl()};U("#tg-ortho").onchange=n=>Np(n.target.checked);U("#tg-grid").onchange=n=>{bt&&(bt.visible=n.target.checked),_l(),At()};U("#tg-section").onchange=n=>{W.section.on=n.target.checked,Xo()};document.querySelectorAll("#section-axis button").forEach(n=>n.onclick=()=>{document.querySelectorAll("#section-axis button").forEach(e=>e.classList.toggle("on",e===n)),W.section.axis=n.dataset.axis,W.section.on||(W.section.on=!0,U("#tg-section").checked=!0),Xo()});U("#sl-section").oninput=n=>{W.section.t=+n.target.value/1e3,W.section.on||(W.section.on=!0,U("#tg-section").checked=!0),Xo()};U("#tg-section-flip").onchange=n=>{W.section.flip=n.target.checked,Xo()};U("#sel-close").onclick=()=>Rn(null);U("#sel-hide").onclick=()=>{let n=Ai(W.selected);n.length&&(Rn(null),n.forEach(e=>{e.visible=!1,Ei(e)}),Qn(),gs(),At())};U("#sel-isolate").onclick=()=>{let n=Ai(W.selected);if(!n.length)return;let e=new Set(n);W.parts.forEach(t=>{t.visible=e.has(t),Ei(t)}),Qn(),gs(),Ws(Wo(n))};U("#sel-move").onclick=()=>{let n=Mx(W.selected);if(!n.length)return;let e=!n.every(t=>t.animate&&t.explodeMode!=="fixed");for(let t of n)t.animate=e,t.paused=!1,e&&t.explodeMode==="fixed"&&(t.explodeMode="auto");Lr(),Dr(),Au(),e&&!Ci&&st("Bewegung l\xE4uft in der Drehansicht")};U("#sel-transp").onclick=()=>{let n=Ai(W.selected);if(!n.length)return;let e=!n.every(t=>t.transparent);n.forEach(t=>{t.transparent=e,Ei(t)}),Qn(),At()};U("#sel-color").onclick=()=>{let n=W.selected;if(!n)return;ZA(n).forEach(t=>t.open=!0),Qn(),ei!=="parts"&&Rr("parts");let e=document.querySelector(`#parts-list [data-key="${n.id}"]`);e&&e.scrollIntoView({block:"center"})};U("#parts-show-all").onclick=()=>{W.parts.forEach(n=>{n.visible=!0,Ei(n)}),Qn(),gs(),At()};var l1=U("#examples-list");for(let n of mx){let e=document.createElement("li");e.innerHTML='<span class="pname"></span><span class="meta"></span>',e.querySelector(".pname").textContent=n.title,e.querySelector(".meta").textContent=n.file.split(".").pop().toUpperCase(),e.onclick=()=>Ru("examples/"+encodeURIComponent(n.file),n.file,!0),l1.appendChild(e)}U("#btn-examples-empty").onclick=()=>Rr("examples");mx.length||(U("#btn-examples-empty").hidden=!0,U("#btn-open-examples").hidden=!0);async function Ru(n,e,t){In(),Ri(`Lade ${e} \u2026`);try{let i=await fetch(n);if(!i.ok)throw new Error("HTTP "+i.status);await Tu(e,await i.arrayBuffer(),t?{url:n}:null)}catch(i){_s(),st("Konnte Datei nicht laden: "+i.message,4e3)}}function Ri(n){U("#loading").hidden=!1,Bp(n)}function Bp(n){U("#loading-text").textContent=n}function _s(){U("#loading").hidden=!0}var ox=0;function st(n,e=2200){let t=U("#toast");t.textContent=n,t.hidden=!1,clearTimeout(ox),ox=setTimeout(()=>t.hidden=!0,e)}window.openIntentFile=n=>Ru("/__intent?ts="+Date.now(),n||"Datei");window.handleBack=()=>ei?(In(),!0):W.measuring?(Op(!1),!0):W.selected?(Rn(null),!0):!1;if(window.AndroidBridge&&window.AndroidBridge.pendingFileName){let n=window.AndroidBridge.pendingFileName();n&&window.openIntentFile(n)}var Dx=!!window.AndroidBridge;document.body.classList.toggle("web",!Dx);Dx||(window.addEventListener("dragover",n=>{n.preventDefault(),document.body.classList.add("drop")}),window.addEventListener("dragleave",n=>{n.relatedTarget||document.body.classList.remove("drop")}),window.addEventListener("drop",async n=>{n.preventDefault(),document.body.classList.remove("drop");let e=n.dataTransfer.files&&n.dataTransfer.files[0];e&&(In(),Ri(`Lese ${e.name} \u2026`),Tu(e.name,await e.arrayBuffer()))}),window.addEventListener("keydown",n=>{n.key==="Escape"&&!n.target.closest("input,select,textarea")&&window.handleBack()}),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&!/claude|claudeusercontent/.test(location.hostname)&&navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__cad={state:W,loadUrl:Ru,setView:Dp};var On="";function Nx(n){return"colors:"+n}function c1(n){try{let e=JSON.parse(localStorage.getItem(Nx(n))||"null");if(!e)return;for(let t of W.parts)e[t.name]&&kp(t,e[t.name]);Qn()}catch{}}function h1(){if(!On)return;let n={};for(let e of W.parts)e.color.equals(e.origColor)||(n[e.name]="#"+e.color.getHexString());try{localStorage.setItem(Nx(On),JSON.stringify(n))}catch{}}function kp(n,e){n.color.set(e);for(let t of bx(n))t.color.set(e);At()}var u1=new Map,Wt={material:"pla",printer:"a1",infill:15,showOverhang:!1};try{Object.assign(Wt,JSON.parse(localStorage.getItem("printSettings")||"{}"))}catch{}function f1(){let n=U("#pr-material"),e=U("#pr-printer"),t=U("#pr-infill");n.innerHTML=sl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),e.innerHTML=rl.map(s=>`<option value="${s.id}">${s.name}</option>`).join(""),t.innerHTML=L_.map(s=>`<option value="${s}">${s} %${s===100?" (massiv)":""}</option>`).join(""),n.value=Wt.material,e.value=Wt.printer,t.value=String(Wt.infill),U("#tg-overhang").checked=!!Wt.showOverhang;let i=()=>{Wt.material=n.value,Wt.printer=e.value,Wt.infill=+t.value;let s=sl.find(o=>o.id===Wt.material),r=rl.find(o=>o.id===Wt.printer);if(s.tech!==r.tech){let o=rl.find(a=>a.tech===s.tech);Wt.printer=o.id,e.value=o.id,st(`Drucker auf ${o.name} umgestellt (passend zu ${s.name})`)}U("#pr-infill-row").hidden=s.tech==="sla";try{localStorage.setItem("printSettings",JSON.stringify(Wt))}catch{}Iu()};n.onchange=e.onchange=t.onchange=i,U("#tg-overhang").onchange=s=>{Wt.showOverhang=s.target.checked;try{localStorage.setItem("printSettings",JSON.stringify(Wt))}catch{}Ux()},U("#pr-infill-row").hidden=sl.find(s=>s.id===Wt.material).tech==="sla"}f1();var Tp=0;function Iu(){if(!W.parts.length)return;let n=++Tp,e=sl.find(l=>l.id===Wt.material),t=rl.find(l=>l.id===Wt.printer),i=e.id+"|"+t.id,s=xs(),r=[];U("#pr-parts").innerHTML='<li class="pr-wait">Analysiere Teile \u2026</li>',U("#pr-total").innerHTML="";let o=0,a=()=>{if(n!==Tp)return;let l=performance.now();for(;o<s.length&&performance.now()-l<40;){let c=s[o++],h=c.print&&c.print.key===i?c.print:null;if(!h){try{h=D_(c.mesh.geometry,e,t)}catch(u){console.error(u),h=null}h&&(h.key=i,c.print=h)}h&&r.push({p:c,r:h})}if(U("#pr-parts").firstChild&&(U("#pr-parts").firstChild.textContent=`Analysiere Teile \u2026 ${o}/${s.length}`),o<s.length){setTimeout(a,0);return}Fn={results:r,mat:e,printer:t,interference:null,shown:s},d1(r,e,t),Ux(),setTimeout(()=>{n===Tp&&p1(r)},0)};setTimeout(a,30)}var ax={ok:{cls:"ok",text:"Gut druckbar"},warn:{cls:"warn",text:"Druckbar mit Einschr\xE4nkungen"},bad:{cls:"bad",text:"Problematisch"}};function d1(n,e,t){let s=Lp().getSize(new L),r=0,o=0,a=0;for(let{r:u}of n){r+=u.facts.volume;let f=ol(u.facts,e,Wt.infill);o+=f.grams,a+=f.solid}let l=n.some(u=>u.r.level==="bad")?"bad":n.some(u=>u.r.level==="warn")?"warn":"ok",c=e.tech==="sla"?"massiv (Resin)":`${Wt.infill} % Infill, 3 W\xE4nde`;U("#pr-total").innerHTML=`
    <div class="pr-badge ${ax[l].cls}">${ax[l].text}</div>
    <div class="pr-grid">
      <div><span>Au\xDFenma\xDFe</span><b>${nt(s.x)} \xD7 ${nt(s.y)} \xD7 ${nt(s.z)} mm</b></div>
      <div><span>Gewicht ca.</span><b>${nt(o,o<10?1:0)} g</b><small>${e.name}, ${c}</small></div>
      <div><span>Volumen</span><b>${nt(r/1e3,2)} cm\xB3</b><small>massiv w\xE4ren es ${nt(a,a<10?1:0)} g</small></div>
      <div><span>Teile</span><b>${n.length}</b><small>${t.name}</small></div>
    </div>
    <p class="hint">${e.note}</p>${Jx()}`;let h=U("#pr-parts");h.innerHTML="";for(let{p:u,r:f}of n){let d=ol(f.facts,e,Wt.infill),p=document.createElement("li");p.innerHTML=`
      <div class="pr-head"><span class="swatch" style="background:#${u.color.getHexString()}"></span><span class="pname"></span><span class="pr-dot ${f.level}"></span></div>
      <div class="pr-facts">${nt(f.size.x)} \xD7 ${nt(f.size.y)} \xD7 ${nt(f.size.z)} mm \xB7 ${nt(d.grams,d.grams<10?1:0)} g \xB7 Wand min. ${nt(f.thickness.p05,1)} mm</div>
      <ul class="pr-issues"></ul>`,p.querySelector(".pname").textContent=u.name;let x=p.querySelector(".pr-issues"),g=f.issues.length?f.issues:[{level:"ok",text:"Keine Probleme gefunden."}];for(let m of g){let _=document.createElement("li");_.className=m.level,_.textContent=m.text,x.appendChild(_)}p.querySelector(".pr-head").onclick=()=>{Rn(u)},h.appendChild(p)}}function Ux(){for(let n of W.parts){if(n.overhang&&(n.mesh.remove(n.overhang),n.overhang.geometry.dispose(),n.overhang.material.dispose(),n.overhang=null),!Wt.showOverhang||!n.print||!n.visible)continue;let e=n.print.overhangMask,t=n.mesh.geometry,i=t.index.array,s=[];for(let a=0;a<e.length;a++)e[a]&&s.push(i[a*3],i[a*3+1],i[a*3+2]);if(!s.length)continue;let r=new Rt;r.setAttribute("position",t.attributes.position),r.setIndex(s);let o=new nr({color:16726832,side:cn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,clippingPlanes:W.section.on?[ml]:[]});n.overhang=new kn(r,o),n.overhang.raycast=()=>{},n.mesh.add(n.overhang)}At()}function p1(n){let e=U("#pr-geo");if(n.length<2){e.innerHTML="";return}let t=n.slice(0,40),i=[],s=0;for(let l=0;l<t.length;l++)for(let c=0;c<t.length;c++){if(l===c)continue;let h=t[l],u=t[c];if(!h.r.facts.box.intersectsBox(u.r.facts.box)||(c>l&&s++,u.r.facts.openEdges>0))continue;let f=N_(h.p.mesh.geometry,h.r.facts,u.p.mesh.geometry,300);f.share>.01&&i.push({a:h.p,b:u.p,share:f.share})}let r=new Map;for(let l of i){let c=[W.parts.indexOf(l.a),W.parts.indexOf(l.b)].sort((h,u)=>h-u).join("-");(!r.has(c)||r.get(c).share<l.share)&&r.set(c,l)}let o=[...r.values()];if(Fn&&(Fn.interference={pairsChecked:s,overlaps:o.map(l=>({a:l.a.name,b:l.b.name,surfaceShare:+l.share.toFixed(3)}))}),!o.length){e.innerHTML=`<div class="pr-geo-box ok">\u2713 Keine \xDCberschneidungen zwischen den Teilen (${s} Paare gepr\xFCft).</div>`;return}e.innerHTML='<div class="pr-geo-box warn"><b>Teile \xFCberschneiden sich:</b><ul></ul><small>Bei Steck-/Pressverbindungen evtl. gewollt, sonst Toleranz einplanen.</small></div>';let a=e.querySelector("ul");for(let l of o){let c=document.createElement("li");c.textContent=`${l.a.name} \u2194 ${l.b.name} (ca. ${Math.max(1,Math.round(l.share*100))} % der Oberfl\xE4che)`,c.onclick=()=>{Rn(l.a)},a.appendChild(c)}}var Fx="0.9.5",Fn=null;function zp(){let{results:n,mat:e,printer:t,interference:i}=Fn,s=new Map;for(let{p:r}of n){if(!r.compilerCheck)try{r.compilerCheck=ds(r.mesh.geometry,{tol:.01})}catch(o){console.error(o)}r.compilerCheck&&s.set(r,r.compilerCheck)}return $_({results:n,mat:e,printer:t,infill:Wt.infill,interference:i,appVersion:Fx,sourceFile:On+(Nu()?ui==="rep"?" (repariert, Compiler)":" (Original)":""),designBox:Lp(),compilerResults:s})}var zs=null;async function m1(){let n=Fn&&(Fn.shown.length!==xs().length||Fn.shown.some(t=>!t.visible));if(!Fn||n){n&&Iu(),st("Auswertung l\xE4uft noch \u2026");return}Ri("Erstelle Auswertung \u2026"),await new Promise(t=>setTimeout(t,30));let e;try{e=zp()}finally{_s()}zs={data:e,md:q_(e),json:JSON.stringify(e,null,2)},U("#export-preview").textContent=zs.md.slice(0,1500)+(zs.md.length>1500?`
\u2026`:""),Rr("export")}var ms=()=>window.AndroidBridge;function Nr(){return(On||"modell").replace(/\.[^.]+$/,"")}U("#btn-export").onclick=m1;U("#ex-share").onclick=async()=>{let n=zs.md;if(ms()&&ms().shareText){ms().shareText(`Druck-Auswertung ${On}`,n);return}if(navigator.share){try{await navigator.share({title:`Druck-Auswertung ${On}`,text:n})}catch{}return}Ox(n)};function Ox(n){if(ms()&&ms().copyText){ms().copyText(n),st("In die Zwischenablage kopiert");return}navigator.clipboard.writeText(n).then(()=>st("In die Zwischenablage kopiert"),()=>st("Kopieren nicht m\xF6glich"))}U("#ex-copy").onclick=()=>Ox(zs.md);function Hp(n,e,t){if(ms()&&ms().saveFile){ms().saveFile(n,e,t);return}Bx(n,new Blob([t],{type:e}))}var _u;async function Bx(n,e){try{if(_u===void 0&&(_u=window.claude&&window.claude.use?await window.claude.use("downloads"):null),_u){await _u.save({filename:n,data:e}),st("Gespeichert: "+n);return}}catch(i){console.warn("downloads",i)}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4)}U("#ex-save-md").onclick=()=>Hp(`${Nr()}_druck-auswertung.md`,"text/markdown",zs.md);U("#ex-save-json").onclick=()=>Hp(`${Nr()}_druck-auswertung.json`,"application/json",zs.json);window.onNativeToast=n=>st(n);window.__cad.buildReportData=()=>zp();var lx=[["#1b1f26","Dunkel (Standard)"],["#000000","Schwarz"],["#2b3240","Schiefer"],["#5a6372","Mittelgrau"],["#c9ced6","Hellgrau"],["#ffffff","Wei\xDF"],["#1d2b44","Nachtblau"],["#e8f0fa","Hellblau"]];function xu(n){bn.background=new Oe(n),zt.domElement.style.background=n;let e=bn.background.getHSL({h:0,s:0,l:0}).l>.5;bt&&(bt.material.color=new Oe(e?13883615:2764858)),document.body.classList.toggle("light-bg",e);try{localStorage.setItem("background",n)}catch{}Ir(),At()}var Vp="#1b1f26",zo=Vp;function kx(n){bn.background=new Oe(n),zt.domElement.style.background=n;let e=bn.background.getHSL({h:0,s:0,l:0}).l>.5;document.body.classList.toggle("light-bg",e),Ir(),At()}function cx(n,e,t){let i=parseInt(n.slice(1),16),s=parseInt(e.slice(1),16),r=(o,a)=>o>>a&255;return"#"+[16,8,0].map(o=>Math.round(r(i,o)*(1-t)+r(s,o)*t).toString(16).padStart(2,"0")).join("")}function Ir(){let n=window.AndroidBridge;if(!n||!n.setBars)return;if(!W.parts.length){n.setBars("","");return}let e="#"+bn.background.getHexString(),t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-alpha"))||.62,i=document.body.classList.contains("show-mode"),s=i?e:cx(e,"#14171c",Math.min(1,t+.1)),r=i?e:cx(e,"#1e232b",Math.min(1,t+.15));n.setBars(s,r)}(()=>{let n=U("#sel-bg"),e="#1b1f26";try{e=localStorage.getItem("background")||e}catch{}let t=()=>{let i=lx.some(([s])=>s===e);n.innerHTML=lx.map(([s,r])=>`<option value="${s}">${r}</option>`).join("")+(i?"":`<option value="${e}">Eigene (${e})</option>`)+'<option value="custom">Eigene Farbe \u2026</option>',n.value=e};t(),zo=e,kx(Vp),n.onchange=()=>{if(n.value==="custom"){U("#bg-pick").value=e,U("#bg-pick").click(),n.value=e;return}e=n.value,zo=e,xu(e)},U("#bg-pick").onchange=i=>{e=i.target.value,zo=e,t(),xu(e)},window.__applyChosenBg=()=>{bn.background.getHexString()!==zo.slice(1)?xu(zo):Ir()}})();function Pu(){let n=ht===it;U("#fab-ortho").innerHTML=n?_1:g1,U("#fab-ortho").setAttribute("aria-label",n?"Orthografisch (tippen f\xFCr Perspektive)":"Perspektive (tippen f\xFCr orthografisch)"),U("#tg-ortho").checked=n}var g1='<svg viewBox="0 0 24 24"><path d="M4 7l8-4 8 4v10l-8 4-8-4z M4 7l8 4 8-4 M12 11v10"/></svg><small>3D</small>',_1='<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z M5 12h14 M12 5v14"/></svg><small>2D</small>';function zx(){W.parts.length&&(Su=new L(.61,-.61,.5).normalize(),Ws(vu(),Su))}U("#fab-center").onclick=zx;U("#spin-center").onclick=()=>{zx(),Gp()};U("#fab-ortho").onclick=()=>{Np(ht!==it),Pu()};U("#tg-ortho").addEventListener("change",Pu);Pu();var Ci=!1;function vl(n){Ci=n,document.body.classList.toggle("show-mode",n),In(),Rn(null);let e=window.AndroidBridge;Pt.autoRotate=n,Pt.autoRotateSpeed=Ti,n?(Gp(),Hx(),fl=0,ks=0,Lu()):(W.units||[]).forEach(t=>{t.paused=!1}),Cr(),Ir(),!n&&document.body.classList.contains("clean")&&Wp(!1),At()}U("#fab-spin").onclick=()=>{W.parts.length&&vl(!0)};var Ti=2;try{Ti=+(localStorage.getItem("spinSpeed")||2)}catch{}U("#sl-spin").value=Ti;function Lu(){U("#v-spin").textContent=`${nt(60/Ti,1)} s`,U("#v-osc").textContent=`${nt(60/Xi,1)} s`,U("#v-hold").textContent=`${nt(Sn,1)} s`,U("#v-zoom").textContent=`${Math.round(Vx())} %`}U("#sl-spin").oninput=n=>{Ti=+n.target.value,Pt.autoRotateSpeed=Ti;try{localStorage.setItem("spinSpeed",String(Ti))}catch{}Lu()};U("#sl-osc").value=Xi;U("#sl-hold").value=Sn;function Du(n,e){let t=pl(),i=(ks%t+t)%t,s=i<Sn,r=s?Sn?i/Sn:0:(i-Sn)/Mu();Xi=n,Sn=e,ks=s?r*Sn:Sn+r*Mu();try{localStorage.setItem("oscSpeed",String(Xi)),localStorage.setItem("oscHold",String(Sn))}catch{}Lu(),Cr()}U("#sl-osc").oninput=n=>Du(+n.target.value,Sn);U("#sl-hold").oninput=n=>Du(Xi,+n.target.value);U("#spin-exit").onclick=()=>vl(!1);function x1(n){let e=Math.round(n/100*.92*255);return"#"+[e,e,e].map(t=>t.toString(16).padStart(2,"0")).join("")}U("#sl-grey2").oninput=n=>{U("#sl-grey").value=n.target.value,U("#sl-grey").oninput({target:U("#sl-grey")})};U("#sl-grey").oninput=n=>{U("#sl-grey2").value=n.target.value;let e=x1(+n.target.value);zo=e,xu(e);let t=U("#sel-bg");[...t.options].some(i=>i.value===e)||t.insertAdjacentHTML("afterbegin",`<option value="${e}">Grau (${e})</option>`),t.value=e};function Hx(){let n=bn.background.getHSL({h:0,s:0,l:0}).l;U("#sl-grey").value=U("#sl-grey2").value=Math.round(Math.min(1,n/.92)*100)}Hx();var Hs=null;function Gp(){Hs={dist:It.position.distanceTo(Pt.target),zoom:it.zoom},U("#sl-zoom").value=0}function Vx(){return Hs?ht===it?it.zoom/Hs.zoom*100:Hs.dist/ht.position.distanceTo(Pt.target)*100:100}U("#sl-zoom").oninput=n=>{Hs||Gp();let e=Math.pow(4,+n.target.value/100);if(ht===it)it.zoom=Hs.zoom*e,it.updateProjectionMatrix();else{let t=ht.position.clone().sub(Pt.target).normalize();ht.position.copy(Pt.target).addScaledVector(t,Hs.dist/e)}Pt.update(),At(),Lu()};var hx=!0;function Wp(n){document.body.classList.toggle("clean",n),Ir(),bt&&(n?(hx=bt.visible,bt.visible=!1):bt.visible=hx&&U("#tg-grid").checked,_l()),At()}U("#spin-clean").onclick=()=>Wp(!0);zt.domElement.addEventListener("pointerdown",()=>{document.body.classList.contains("clean")&&Wp(!1)},!0);var y1=window.handleBack;window.handleBack=()=>Ci?(vl(!1),!0):y1();function ux(n){document.documentElement.style.setProperty("--ui-alpha",(n/100).toFixed(2)),typeof Ir=="function"&&Ir();try{localStorage.setItem("uiAlpha",String(n))}catch{}}(()=>{let n=62;try{n=+(localStorage.getItem("uiAlpha")||62)}catch{}U("#sl-ui-alpha").value=n,ux(n),U("#sl-ui-alpha").oninput=e=>ux(+e.target.value)})();function wu(n){return"view:"+n}function v1(){let n=e=>({id:e.id,name:e.name});return{camera:{ortho:ht===it,pos:ht.position.toArray(),target:Pt.target.toArray(),zoom:it.zoom,orthoHalf:Ar},parts:W.parts.map(e=>({name:e.name,visible:e.visible,transparent:e.transparent,color:"#"+e.color.getHexString()})),explode:W.explode,explodeModes:(W.units||[]).map(e=>[e.name,e.explodeMode||"auto",!!e.animate]),splits:Tx().filter(e=>e.split).map(e=>e.name),section:{...W.section},edges:W.edges,xray:W.xray,grid:U("#tg-grid").checked}}function S1(n){if(!n)return;n.camera.ortho!==(ht===it)&&(Np(n.camera.ortho),Pu()),Ar=n.camera.orthoHalf||Ar,yl(),ht.position.fromArray(n.camera.pos),Pt.target.fromArray(n.camera.target),it.zoom=n.camera.zoom||1,it.updateProjectionMatrix(),ht.lookAt(Pt.target),Pt.update();let e=new Map(n.parts.map(s=>[s.name,s]));for(let s of W.parts){let r=e.get(s.name);r&&(s.visible=r.visible,s.transparent=r.transparent,kp(s,r.color))}let t=new Set(n.splits||[]);for(let s of Tx())s.isUnit&&(s.split=t.has(s.name));Pp();let i=new Map((n.explodeModes||[]).map(s=>[s[0],s]));for(let s of W.units||[])i.has(s.name)&&(s.explodeMode=i.get(s.name)[1],s.animate=!!i.get(s.name)[2]);W.explode=n.explode||0,U("#sl-explode2").value=W.explode,Object.assign(W.section,n.section||{}),U("#tg-section").checked=W.section.on,U("#sl-section").value=Math.round(W.section.t*1e3),U("#tg-section-flip").checked=W.section.flip,document.querySelectorAll("#section-axis button").forEach(s=>s.classList.toggle("on",s.dataset.axis===W.section.axis)),W.edges=n.edges!==!1,U("#tg-edges").checked=W.edges,W.edges&&Eu(),W.xray=!!n.xray,U("#tg-xray").checked=W.xray,U("#tg-grid").checked=n.grid!==!1,bt&&(bt.visible=U("#tg-grid").checked),_l(),Lr(),Xo(),xl(),Qn(),Dr(),gs()}function Gx(){try{return!!localStorage.getItem(wu(On))}catch{return!1}}function Xp(){let n=!!On&&Gx();U("#fab-lock").classList.toggle("on",n),U("#fab-lock").innerHTML=n?M1:b1}var b1='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>',M1='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';U("#fab-lock").onclick=()=>{if(W.parts.length){try{Gx()?(localStorage.removeItem(wu(On)),st("Ansicht entsperrt")):(localStorage.setItem(wu(On),JSON.stringify(v1())),st("Ansicht gespeichert \u2013 wird beim n\xE4chsten \xD6ffnen dieser Datei wiederhergestellt",3e3))}catch{st("Speichern nicht m\xF6glich")}Xp()}};function w1(){Xp();try{let n=JSON.parse(localStorage.getItem(wu(On))||"null");n&&(S1(n),st("Gesperrte Ansicht geladen"))}catch{}}Xp();var T1=12,E1=200*1024*1024;function A1(){return new Promise((n,e)=>{let t=indexedDB.open("jannis-cad",1);t.onupgradeneeded=()=>t.result.createObjectStore("recent",{keyPath:"name"}),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function gl(n,e){let t=await A1();return new Promise((i,s)=>{let r=t.transaction("recent",n),o=e(r.objectStore("recent"));r.oncomplete=()=>i(o&&o.result!==void 0?o.result:o),r.onerror=()=>s(r.error)})}async function Wx(){try{return(await gl("readonly",e=>e.getAll())||[]).sort((e,t)=>t.time-e.time)}catch{return[]}}async function C1(n,e,t){try{await gl("readwrite",o=>o.put({name:n,time:Date.now(),size:e?e.byteLength:0,data:e,url:t}));let i=await Wx(),s=0,r=[];i.forEach((o,a)=>{s+=o.size,(a>=T1||a>0&&s>E1)&&r.push(o.name)}),r.length&&await gl("readwrite",o=>r.forEach(a=>o.delete(a)))}catch(i){console.warn("recent",i)}Sl()}async function R1(n){Ri(`Lade ${n} \u2026`);try{let e=await gl("readonly",t=>t.get(n));if(!e)throw new Error("nicht mehr gespeichert");if(e.url){await Ru(e.url,n,!0);return}await Tu(n,e.data.slice(0),null)}catch(e){_s(),st("Konnte Datei nicht laden: "+e.message,4e3)}}function I1(n){let e=Math.round((Date.now()-n)/6e4);if(e<1)return"gerade eben";if(e<60)return`vor ${e} min`;let t=Math.round(e/60);return t<24?`vor ${t} h`:new Date(n).toLocaleDateString("de-DE")}function P1(n){return n?n>1048576?nt(n/1048576,1)+" MB":Math.max(1,Math.round(n/1024))+" KB":"Beispiel"}async function Sl(){let n=await Wx();for(let e of[U("#recent-start"),U("#recent-open")]){e.innerHTML="";for(let t of n){let i=document.createElement("li");i.innerHTML=`<svg viewBox="0 0 24 24" class="ficon"><path d="M6 2h8l4 4v16H6z M14 2v4h4"/></svg>
        <div class="rmeta"><span class="rname"></span><small>${I1(t.time)} \xB7 ${P1(t.size)}</small></div>
        <button class="rdel" aria-label="Aus Liste entfernen">\u2715</button>`,i.querySelector(".rname").textContent=t.name,i.onclick=()=>{In(),R1(t.name)},i.querySelector(".rdel").onclick=async s=>{s.stopPropagation(),await gl("readwrite",r=>r.delete(t.name)),Sl()},e.appendChild(i)}e.previousElementSibling.hidden=!n.length}}document.body.classList.add("no-model");Sl();var Xs=!1,Cp=!1,Zt=null,fx={gif:[[360,"Klein (360 px)"],[480,"Mittel (480 px)"],[640,"Gro\xDF (640 px)"]],mp4:[[720,"720 px"],[1080,"1080 px"]]},Vs="mp4",Vo="loop",Pr=10;try{Vo=localStorage.getItem("recMode")||"loop",Pr=+(localStorage.getItem("recSeconds")||10)}catch{}function Xx(){let n=Vs==="gif"?15:60,e=Vs==="gif"?40:120,t=U("#rec-rotate").checked,i=60/Ti,s=Rx();if(Vo==="free"){let u=Math.min(Pr,e),f=Math.round(u*n);return{mode:"free",period:i,fps:n,frames:f,seconds:f/n,turns:t?u/i:0,swings:s?u/pl():0,scale:1,anim:s,rotate:t,capped:Pr>e}}let r=1,o=0,a=1,l=i;if(!t)l=s?pl():2,r=0,o=s?1:0;else if(s){let u=pl(),f=null;for(let d=1;d<=6&&d*i<=e+1e-6;d++){let p=Math.max(1,Math.round(d*i/u)),x=d*i/(p*u);if(Math.abs(x-1)<=.04){f={k:d,n:p,sc:x};break}(!f||Math.abs(x-1)<Math.abs(f.sc-1))&&(f={k:d,n:p,sc:x,approx:!0})}if(f.approx){let d=Math.max(1,Math.round(i/u));f={k:1,n:d,sc:i/(d*u)}}r=f.k,o=f.n,a=f.sc}let c=t?r*i:l,h=Math.min(Math.round(c*n),Math.round(e*n));return{mode:"loop",period:i,fps:n,frames:h,seconds:h/n,turns:r,swings:o,scale:a,anim:s,rotate:t,capped:h<Math.round(c*n)}}function $x(){U("#rec-size").innerHTML=fx[Vs].map(([n,e])=>`<option value="${n}">${e}</option>`).join(""),U("#rec-size").value=String(fx[Vs][Vs==="gif"?1:0][0]),qs()}function qs(){let n=Xx();U("#rec-len-row").hidden=Vo!=="free",U("#rec-seconds").max=Vs==="gif"?40:120,U("#v-seconds").textContent=`${Math.min(Pr,+U("#rec-seconds").max)} s`,document.querySelectorAll("#rec-mode button").forEach(t=>t.classList.toggle("on",t.dataset.m===Vo));let e;n.mode==="free"?(e=`${nt(n.seconds,0)} s, ${n.fps} fps, ${n.frames} Bilder.`,n.rotate&&(e+=` Kamera: ${nt(n.turns,2)} Umdrehungen.`),n.anim&&(e+=` ${nt(n.swings,1)} Bewegungen.`),n.capped&&(e+=" GIF h\xF6chstens 40 s.")):(e=n.rotate?`${n.turns===1?"Eine Umdrehung":n.turns+" Umdrehungen"} = ${nt(n.seconds,1)} s, ${n.fps} fps, ${n.frames} Bilder.`:`Ohne Drehung: ${nt(n.seconds,1)} s, ${n.fps} fps.`,n.anim&&n.rotate&&(e+=` ${n.swings} Bewegung${n.swings===1?"":"en"} im Loop`,e+=Math.abs(n.scale-1)>.002?` (Bewegung f\xFCr nahtlosen Loop um ${nt(Math.abs(n.scale-1)*100,1)} % ${n.scale>1?"verlangsamt":"beschleunigt"}).`:"."),!n.anim&&!n.rotate&&(e+=" Nichts bewegt sich \u2013 Kamera drehen oder Bewegung einschalten."),n.capped&&(e+=" Auf Maximall\xE4nge gek\xFCrzt, Loop dadurch nicht nahtlos.")),U("#rec-meta").textContent=e,U("#v-spin2").textContent=`${nt(60/Ti,1)} s`,U("#v-osc2").textContent=`${nt(60/Xi,1)} s`,U("#v-hold2").textContent=`${nt(Sn,1)} s`}document.querySelectorAll("#rec-format button").forEach(n=>n.onclick=()=>{Vs=n.dataset.f,document.querySelectorAll("#rec-format button").forEach(e=>e.classList.toggle("on",e===n)),$x()});document.querySelectorAll("#rec-mode button").forEach(n=>n.onclick=()=>{Vo=n.dataset.m;try{localStorage.setItem("recMode",Vo)}catch{}qs()});U("#rec-seconds").value=Pr;U("#rec-seconds").oninput=n=>{Pr=+n.target.value;try{localStorage.setItem("recSeconds",String(Pr))}catch{}qs()};U("#rec-rotate").onchange=qs;U("#sl-spin2").oninput=n=>{U("#sl-spin").value=n.target.value,U("#sl-spin").oninput({target:U("#sl-spin")}),qs()};U("#sl-osc2").oninput=n=>{U("#sl-osc").value=n.target.value,Du(+n.target.value,Sn),qs()};U("#sl-hold2").oninput=n=>{U("#sl-hold").value=n.target.value,Du(Xi,+n.target.value),qs()};function qx(){Xs||(U("#rec-progress").hidden=!0,U("#rec-start").hidden=!1),Zt||(U("#rec-done").hidden=!0),U("#rec-size").options.length||$x(),U("#sl-spin2").value=Ti,U("#sl-osc2").value=Xi,U("#sl-hold2").value=Sn,U("#rec-grid").checked=(()=>{try{let n=localStorage.getItem("recGrid");if(n!==null)return n==="1"}catch{}return!!bt&&U("#tg-grid").checked})(),qs(),U("#rec-preview").textContent=Ci?"Schlie\xDFen":"Vorschau"}U("#spin-rec").onclick=()=>{qx(),Rr("video")};U("#rec-preview").onclick=()=>{if(Ci){In();return}W.parts.length&&vl(!0)};U("#rec-grid").onchange=n=>{try{localStorage.setItem("recGrid",n.target.checked?"1":"0")}catch{}};U("#rec-cancel").onclick=()=>{Xs&&(Cp=!0)};U("#rec-start").onclick=()=>{Zt=null,U("#rec-done").hidden=!0,Zx(Vs,+U("#rec-size").value).catch(n=>{console.error(n),st("Rendern fehlgeschlagen: "+n.message,5e3),Yx()})};function Yx(){Xs=!1,U("#rec-start").hidden=!1,U("#rec-progress").hidden=!0}var dx=()=>new Promise(n=>setTimeout(n,0));async function Zx(n,e){if(n==="mp4"&&typeof VideoEncoder>"u")throw new Error("MP4-Export wird von diesem Ger\xE4t nicht unterst\xFCtzt \u2013 bitte GIF w\xE4hlen");let t=Xx(),i=zt.domElement.getBoundingClientRect(),s=Math.round(e/2)*2,r=Math.round(s*i.height/i.width/2)*2,o=null;if(n==="mp4"){for(let R of["avc1.640033","avc1.4d0033","avc1.42003e","avc1.42001f"])try{if((await VideoEncoder.isConfigSupported({codec:R,width:s,height:r,bitrate:8e6,framerate:t.fps})).supported){o=R;break}}catch{}if(!o)throw new Error("kein passender H.264-Encoder gefunden \u2013 bitte GIF oder kleinere Gr\xF6\xDFe w\xE4hlen")}Xs=!0,Cp=!1,U("#rec-start").hidden=!0,U("#rec-done").hidden=!0,U("#rec-progress").hidden=!1;let a=U("#rec-bar"),l=U("#rec-label"),c=zt.getPixelRatio(),h=zt.getSize(new Ce),u=Pt.target.clone(),f=ht.position.clone(),d=fl,p=ks,x=f.clone().sub(u),g=bt?bt.visible:!1;bt&&(bt.visible=U("#rec-grid").checked),dl=t.scale;let m=0;zt.setPixelRatio(1),zt.setSize(s,r,!1);for(let R of[It,it])R.clearViewOffset();It.aspect=s/r,It.updateProjectionMatrix();let _=s/r,b=Ar;it.left=-b*_,it.right=b*_,it.top=b,it.bottom=-b,it.updateProjectionMatrix();let S=document.createElement("canvas");S.width=s,S.height=r;let M=S.getContext("2d",{willReadFrequently:!0}),E=null,v=null,y=null,T=null,w=null;n==="gif"?E=(0,Go.GIFEncoder)():(T=new H0({target:new Fd,video:{codec:"avc",width:s,height:r,frameRate:t.fps},fastStart:"in-memory"}),y=new VideoEncoder({output:(R,N)=>T.addVideoChunk(R,N),error:R=>{w=R}}),y.configure({codec:o,width:s,height:r,bitrate:s>=1e3?16e6:8e6,framerate:t.fps}));let A=new L(0,0,1);try{for(let N=0;N<t.frames;N++){if(Cp)throw new Error("abgebrochen");if(w)throw w;let P=N/t.fps,F=t.rotate?t.mode==="loop"?2*Math.PI*t.turns*N/t.frames:2*Math.PI*P/t.period:0;if(ht.position.copy(u).add(x.clone().applyAxisAngle(A,-F)),ht.lookAt(u),fl=d+F,ks=m+P,Cr(),zt.render(bn,ht),n==="gif"){M.drawImage(zt.domElement,0,0);let B=M.getImageData(0,0,s,r).data;v||(v=(0,Go.quantize)(B,256,{format:"rgb565"}));let z=(0,Go.applyPalette)(B,v,"rgb565");E.writeFrame(z,s,r,{palette:N===0?v:void 0,delay:Math.round(1e3/t.fps),repeat:0})}else{let B=new VideoFrame(zt.domElement,{timestamp:Math.round(N*1e6/t.fps),duration:Math.round(1e6/t.fps)});for(y.encode(B,{keyFrame:N%(t.fps*2)===0}),B.close();y.encodeQueueSize>6;)await new Promise(z=>setTimeout(z,5))}N%3===0&&(a.style.width=`${Math.round(N/t.frames*100)}%`,l.textContent=`Rendere Bild ${N+1} von ${t.frames} \u2026`,await dx())}l.textContent="Speichere \u2026",await dx();let R;n==="gif"?(E.finish(),R=new Blob([E.bytes()],{type:"image/gif"})):(await y.flush(),T.finalize(),R=new Blob([T.target.buffer],{type:"video/mp4"})),Zt={blob:R,name:`${Nr()}_${t.mode==="loop"?"loop":Math.round(t.seconds)+"s"}.${n}`,mime:R.type},U("#rec-done-meta").textContent=`${n.toUpperCase()}, ${s} \xD7 ${r} px, ${nt(t.seconds,1)} s, ${nt(R.size/1048576,1)} MB`,U("#rec-done").hidden=!1}catch(R){if(R.message!=="abgebrochen")throw R;st("Rendern abgebrochen")}finally{if(y&&y.state!=="closed")try{y.close()}catch{}zt.setPixelRatio(c),zt.setSize(h.x,h.y),It.aspect=h.x/h.y,It.updateProjectionMatrix(),yl(),Cu(),ht.position.copy(f),ht.lookAt(u),Pt.update(),fl=d,dl=1,ks=p,bt&&(bt.visible=g),Cr(),Yx(),_x.getDelta()}}async function Kx(n,e,t,i){n.fileBegin(e,t);let s=3*256*1024;for(let r=0;r<i.size;r+=s){let o=await new Promise((a,l)=>{let c=new FileReader;c.onload=()=>a(c.result),c.onerror=l,c.readAsDataURL(i.slice(r,r+s))});n.fileChunk(o.slice(o.indexOf(",")+1))}}async function bl(n,e,t){let i=window.AndroidBridge;if(i&&i.fileBegin){await Kx(i,n,e,t),i.fileEnd();return}Bx(n,t)}U("#rec-save").onclick=()=>{Zt&&bl(Zt.name,Zt.mime,Zt.blob)};U("#rec-share").onclick=()=>{let n=window.AndroidBridge;if(Zt){if(n&&n.fileShareLast){Kx(n,Zt.name,Zt.mime,Zt.blob).then(()=>n.fileShareLast());return}navigator.canShare&&navigator.canShare({files:[new File([Zt.blob],Zt.name,{type:Zt.mime})]})?navigator.share({files:[new File([Zt.blob],Zt.name,{type:Zt.mime})]}).catch(()=>{}):st("Teilen nicht verf\xFCgbar \u2013 bitte speichern")}};window.__cad.renderLoop=Zx;window.__cad.getRec=()=>Zt;function $p(){In(),U("#welcome").hidden=!1,U("#welcome .welcome-card").scrollTop=0,U("#welcome-ok").focus({preventScroll:!0})}function qp(){U("#welcome").hidden=!0;try{localStorage.setItem("welcomeSeen","1")}catch{}}U("#welcome-ok").onclick=qp;U("#welcome").addEventListener("click",n=>{n.target.id==="welcome"&&qp()});U("#btn-help-empty").onclick=$p;U("#btn-help-view").onclick=$p;{let n=window.handleBack;window.handleBack=()=>U("#welcome").hidden?n():(qp(),!0);let e=!1;try{e=localStorage.getItem("welcomeSeen")==="1"}catch{}e||$p()}var Ho=Object.fromEntries(mu.map(([n])=>[n,!0]));try{Object.assign(Ho,JSON.parse(localStorage.getItem("cpSteps")||"{}"))}catch{}var px=0,ps=[],L1={ok:["ok","In Ordnung"],warn:["warn","Fehler gefunden"],bad:["bad","Nicht druckfertig"]};function D1(){U("#cp-steps").innerHTML=mu.map(([n,e,t],i)=>`<li><label><input type="checkbox" data-k="${n}" ${Ho[n]?"checked":""}><span><b>${i+1}. ${e}</b><small>${t}</small></span></label></li>`).join(""),U("#cp-steps").querySelectorAll("input").forEach(n=>n.onchange=()=>{Ho[n.dataset.k]=n.checked;try{localStorage.setItem("cpSteps",JSON.stringify(Ho))}catch{}})}D1();var Gs=()=>+U("#cp-tol").value;function xs(){return W.parts.filter(n=>n.visible)}function Jx(){let n=W.parts.length-xs().length;return n?`<p class="hint">${n} ausgeblendete${n===1?"s Teil wird":" Teile werden"} ignoriert.</p>`:""}function N1(){W.parts.length&&(xs().some(n=>!n.compilerCheck)?Ml():$s())}function Ml(n){let e=++px,t=xs();n&&t.forEach(r=>{r.compilerCheck=null});let i=0,s=()=>{if(e!==px)return;let r=performance.now();for(;i<t.length&&performance.now()-r<60;){let o=t[i++];if(!o.compilerCheck)try{o.compilerCheck=ds(o.mesh.geometry,{tol:Gs(),selfIntersect:U("#cp-self").checked,collectEdges:!0})}catch(a){console.error(a)}}if(U("#cp-summary").innerHTML=`<p class="hint">Pr\xFCfe Teile \u2026 ${i}/${t.length}</p>`,i<t.length){setTimeout(s,0);return}$s()};setTimeout(s,20)}function Rp(){for(let n of W.parts){n.cpMarks&&(n.mesh.remove(n.cpMarks),n.cpMarks.geometry.dispose(),n.cpMarks=null);let e=n.compilerCheck;if(!U("#cp-marks").checked||!e||!e.markSegments||!e.markSegments.length)continue;let t=new Rt;t.setAttribute("position",new ct(e.markSegments,3)),n.cpMarks=new ir(t,new is({color:16726843,depthTest:!1,transparent:!0})),n.cpMarks.renderOrder=5,n.cpMarks.raycast=()=>{},n.mesh.add(n.cpMarks)}At()}function $s(){let n=xs(),e=n.filter(s=>s.compilerCheck&&s.compilerCheck.level!=="ok"),t=n.filter(s=>s.repaired).length;if(!n.length){U("#cp-summary").innerHTML='<p class="hint">Alle Teile sind ausgeblendet.</p>',U("#cp-list").innerHTML="",Rp();return}U("#cp-summary").innerHTML=`<div class="pr-badge ${e.length?"warn":"ok"}">${e.length?`${e.length} von ${n.length} Teilen mit Fehlern`:`Alle ${n.length} Teile in Ordnung`}</div>${Jx()}${t?`<p class="hint">${t} Teil(e) repariert \u2013 Anzeige und Export nutzen das reparierte Netz.</p>`:""}`;let i=U("#cp-list");i.innerHTML="";for(let s of n){let r=s.compilerCheck,o=document.createElement("li"),a=r?L1[r.level]:["","\u2026"];o.innerHTML=`<div class="prow"><span class="swatch" style="background:#${s.color.getHexString()}"></span><span class="pname"></span><span class="pr-badge mini-badge ${a[0]}">${s.repaired?"Repariert \xB7 ":""}${a[1]}</span></div>
      <ul class="cp-issues">${r?r.issues.map(h=>`<li class="${h.level}">${h.text}</li>`).join(""):""}</ul>
      <div class="cp-meta">${r?`${r.tris.toLocaleString("de-DE")} Dreiecke \xB7 ${r.shells} K\xF6rper \xB7 ${nt(r.volume/1e3,2)} cm\xB3`:""}</div>
      <div class="cp-btns"><button class="mini show">Zeigen</button>${r&&r.level!=="ok"?'<button class="mini fix">Reparieren</button>':""}${s.repaired?'<button class="mini undo">Original</button>':""}</div>`,o.querySelector(".pname").textContent=s.name,o.querySelector(".show").onclick=()=>{Rn(s),Ws(Wo([s]))};let l=o.querySelector(".fix");l&&(l.onclick=()=>{Zp(s),$s()});let c=o.querySelector(".undo");c&&(c.onclick=()=>{Kp(s),$s()}),i.appendChild(o)}U("#cp-log").textContent=ps.length?ps.join(`
`):"Noch nichts repariert.",Rp()}function U1(n,e,t){n.edges&&(n.mesh.remove(n.edges),n.edges.geometry.dispose(),n.edges.material.dispose(),n.edges=null),n.mesh.geometry=e,t&&(n.mesh.material=t),n.print=null,Ei(n),W.edges&&Eu(),At()}var ui="rep",Nu=()=>W.parts.some(n=>n.repGeometry);function Uu(n){if(!n.repGeometry)return;let e=ui==="rep",t=Array.isArray(n.origMaterial)?n.origMaterial[0]:n.origMaterial;U1(n,e?n.repGeometry:n.origGeometry,e?t:n.origMaterial),n.brepFaces=e?n.repBrepFaces:n.origBrepFaces,n.compilerCheck=e?n.checkRep:n.checkOrig,n.repaired=e?n.repInfo:null}function Yp(n){ui=n,W.parts.forEach(Uu),$o(),ei==="compiler"&&$s(),ei==="print"?Iu():Fn=null,gs()}function $o(){let n=Nu();document.querySelectorAll(".variant-seg").forEach(e=>{e.hidden=!n,e.querySelectorAll("button").forEach(t=>t.classList.toggle("on",t.dataset.v===ui))})}document.querySelectorAll(".variant-seg button").forEach(n=>n.onclick=()=>Yp(n.dataset.v));function Zp(n){let e=n.origGeometry||n.mesh.geometry,t=n.checkOrig||n.compilerCheck||ds(e,{tol:Gs()}),i;try{i=cl(e,Ho,{tol:Gs(),brepFaces:n.origBrepFaces||n.brepFaces})}catch(o){console.error(o),st("Reparatur fehlgeschlagen: "+o.message,5e3);return}n.origGeometry||(n.origGeometry=n.mesh.geometry,n.origMaterial=n.mesh.material,n.origBrepFaces=n.brepFaces,n.checkOrig=t),n.repGeometry&&n.repGeometry.dispose(),n.repGeometry=i.geometry,n.repBrepFaces=null,n.checkRep=ds(i.geometry,{tol:Gs(),selfIntersect:U("#cp-self").checked,collectEdges:!0}),n.repInfo={log:i.log},ui="rep",Uu(n),ps.push(`# ${n.name}`);for(let o of i.log)ps.push(`${o.cmd.padEnd(42)} \u2192 ${o.res}`);let s=t,r=n.checkRep;ps.push(`check()${" ".repeat(35)} \u2192 offene Kanten ${s.openEdges}\u2192${r.openEdges}, nicht-mannigfaltig ${s.nonManifold}\u2192${r.nonManifold}, umgedreht ${s.flippedEdges}\u2192${r.flippedEdges}, Splitter ${s.slivers}\u2192${r.slivers}`),ps.push(""),$o()}function Kp(n){if(!n.repGeometry)return;let e=n.repGeometry;ui="orig",Uu(n),ui="rep",e.dispose(),n.repGeometry=null,n.repBrepFaces=null,n.checkRep=null,n.repInfo=null,n.repaired=null,n.compilerCheck=n.checkOrig,n.origGeometry=null,n.origMaterial=null,n.checkOrig=null,ps.push(`# ${n.name}
restore_original()${" ".repeat(25)} \u2192 Reparatur verworfen
`),$o()}U("#cp-check").onclick=()=>Ml(!0);U("#cp-tol").onchange=()=>Ml(!0);U("#cp-self").onchange=()=>Ml(!0);U("#cp-marks").onchange=Rp;U("#cp-fix-all").onclick=async()=>{ui==="orig"&&Nu()&&Yp("rep");let n=xs().filter(t=>{let i=t.checkOrig||t.compilerCheck;return i&&i.level!=="ok"});if(!n.length){st("Keine Fehler zu reparieren");return}Ri("Repariere \u2026");for(let t=0;t<n.length;t++)Bp(`Repariere ${t+1}/${n.length}: ${n[t].name}`),await new Promise(i=>setTimeout(i,0)),Zp(n[t]);_s(),$s();let e=n.filter(t=>t.compilerCheck.level!=="ok").length;st(e?`${n.length-e} von ${n.length} Teilen fehlerfrei, Rest siehe Liste`:`${n.length} Teile repariert`,4e3)};U("#cp-restore-all").onclick=()=>{W.parts.filter(n=>n.repaired).forEach(Kp),$s()};function Fu(){let n=new Map;return W.parts.filter(e=>e.visible).map(e=>{let t=(n.get(e.name)||0)+1;return n.set(e.name,t),{part:e,name:t>1?`${e.name} (${t})`:e.name,geometry:e.mesh.geometry,color:e.color.getHexString(),closed:!e.compilerCheck||e.compilerCheck.openEdges===0}})}function Ou(){return`${Nr().replace(/_repariert$/,"")}${W.parts.some(n=>n.repaired)?"_repariert":""}`}async function jx(){let n=Fu();if(!n.length)return null;Ri("Schreibe STEP \u2026"),await new Promise(e=>setTimeout(e,30));try{let e={weld:!0,degenerate:!0,duplicates:!0};for(let t of n)t.part.repGeometry&&ui==="rep"||(t.geometry=cl(t.geometry,e,{tol:Gs()}).geometry);return yp(n,Ou())}finally{_s()}}U("#cp-step").onclick=async()=>{let n=await jx();n&&bl(`${Ou()}.step`,"model/step",new Blob([n],{type:"model/step"}))};U("#cp-reload").onclick=async()=>{ui==="orig"&&Nu()&&Yp("rep");let n=Fu();if(!n.length)return;let e=await jx();if(e){Ri("OpenCascade liest die reparierte STEP-Datei \u2026");try{let t=await yx("step",new TextEncoder().encode(e).buffer,U("#sel-quality").value),i=new Map;for(let a of vx(t))i.has(a.name)||i.set(a.name,[]),i.get(a.name).push(a);let s=n.map(a=>{let l=i.get(a.name);if(!l)throw new Error(`Teil \u201E${a.name}\u201C fehlt in der STEP-Datei`);let c=l.length===1?l[0].geometry:xd(l.map(h=>(h.geometry.clearGroups(),h.geometry)));return{p:a.part,geometry:c,brepFaces:l.length===1?l[0].brepFaces:null}}),r=s.filter(a=>!(a.geometry.index?a.geometry.index.count:a.geometry.attributes.position.count));if(r.length)throw new Error(`OpenCascade konnte ${r.length} K\xF6rper nicht vernetzen (Datei zu gro\xDF). Die Ansicht bleibt beim Compiler-Netz.`);let o=0;s.forEach(a=>{let l=a.p;{let c=xp(a.geometry,a.brepFaces);a.geometry.dispose(),a.geometry=c}l.origGeometry||(l.origGeometry=l.mesh.geometry,l.origMaterial=l.mesh.material,l.origBrepFaces=l.brepFaces,l.checkOrig=l.checkOrig||l.compilerCheck),l.repGeometry&&l.repGeometry!==a.geometry&&l.repGeometry.dispose(),l.repGeometry=a.geometry,l.repBrepFaces=a.brepFaces||null,l.checkRep=ds(a.geometry,{tol:Gs(),collectEdges:!0}),l.repInfo=Object.assign({},l.repInfo||{log:[]},{fromStep:!0}),o++}),ui="rep",W.parts.forEach(Uu),ps.push(`# alle sichtbaren Teile
export_step() + read_step(OpenCascade)${" ".repeat(4)} \u2192 ${o} K\xF6rper neu eingelesen, Ansicht zeigt jetzt die STEP-Fassung
`),$o(),$s(),gs(),st(`${o} Teile aus der reparierten STEP-Datei eingelesen`,3500)}catch(t){console.error(t),st("Neu einlesen fehlgeschlagen: "+t.message,5e3)}finally{_s()}}};async function F1(){if(!Fn||!Fn.results.length)return null;let n=Sp(Fn.results),e=Fn.results.filter(({p:t})=>n.get(t)!=="reference");if(!e.length)return null;Ri("Schreibe STEP in Drucklage \u2026"),await new Promise(t=>setTimeout(t,30));try{let t=new Map,i={weld:!0,degenerate:!0,duplicates:!0},s=[],r=0;for(let{p:o,r:a}of e){let l=cl(o.mesh.geometry,i,{tol:Gs()}).geometry,c=a.bestOrientation,u=c.overhangShare<a.overhangShare*.6&&a.overhangShare>.02?gu[c.up.join(",")]:null;u&&l.applyMatrix4(u.axis==="X"?new ke().makeRotationX(Hn.degToRad(u.deg)):new ke().makeRotationY(Hn.degToRad(u.deg))),l.computeBoundingBox();let f=l.boundingBox;l.translate(r-f.min.x,-(f.min.y+f.max.y)/2,-f.min.z),r+=f.max.x-f.min.x+6;let d=(t.get(o.name)||0)+1;t.set(o.name,d),s.push({part:o,name:d>1?`${o.name} (${d})`:o.name,geometry:l,color:o.color.getHexString(),closed:a.facts.openEdges===0,turned:!!u})}return{text:yp(s,`${Nr()} Druckteile in Drucklage`),items:s,width:r-6}}finally{_s()}}U("#btn-step-print").onclick=async()=>{if(!Fn){st("Auswertung l\xE4uft noch \u2026");return}let n;try{n=await F1()}catch(t){console.error(t),st("Export fehlgeschlagen: "+t.message,5e3);return}if(!n){st("Keine Druckteile sichtbar");return}bl(`${Nr()}_Drucklage.step`,"model/step",new Blob([n.text],{type:"model/step"}));let e=n.items.filter(t=>t.turned).length;st(`${n.items.length} Teile, ${e} gedreht \xB7 Platte ca. ${nt(n.width,0)} mm breit`,4e3)};U("#cp-3mf").onclick=()=>{let n=Fu();n.length&&bl(`${Ou()}.3mf`,"model/3mf",H_(n))};U("#cp-stl").onclick=()=>{let n=Fu();n.length&&bl(`${Ou()}.stl`,"model/stl",z_(n))};function Qx(){W.parts.length&&(Ci&&vl(!1),In(),W.measuring&&Op(!1),Sx(),On="",Fn=null,zs=null,Zt=null,U("#file-name").textContent="Keine Datei ge\xF6ffnet",gs(),U("#empty-state").hidden=!1,document.body.classList.add("no-model"),$o(),kx(Vp),Sl(),At(),st("Ansicht geleert"))}U("#btn-close-file").onclick=Qx;U("#btn-close-top").onclick=Qx;function ey(){let n=Gs(),e=o=>{if(!o)return null;let{markSegments:a,issues:l,...c}=o;return{...c,issues:(l||[]).map(h=>({level:h.level,code:h.code,text:h.text}))}},t=xs().map(o=>{let a=o.origGeometry||o.mesh.geometry,l=o.checkOrig||(o.repGeometry?null:o.compilerCheck)||ds(a,{tol:n}),c={name:o.name,step_path:(o.path||[]).join(" / "),visible:o.visible!==!1,original:{check:e(l),defects:l.level==="ok"?null:vp(a,{tol:n})}};if(o.repGeometry){let h=o.checkRep||ds(o.repGeometry,{tol:n});c.repaired={from_step_reload:!!(o.repInfo&&o.repInfo.fromStep),log:(o.repInfo&&o.repInfo.log||[]).map(u=>`${u.cmd} \u2192 ${u.res}`),check:e(h),defects:h.level==="ok"?null:vp(o.repGeometry,{tol:n})}}return c.status=c.repaired?c.repaired.check.level:c.original.check.level,c}),i={schema:"jannis-cad/compiler-analysis@1",app_version:Fx,created:new Date().toISOString(),source_file:On||null,units:"mm (Koordinaten wie in der STEP-Datei)",settings:{weld_tolerance_mm:n,repair_steps:Object.fromEntries(mu.map(([o,a])=>[o,{enabled:!!Ho[o],name:a}])),self_intersection_check:U("#cp-self").checked},summary:{parts:t.length,hidden_parts_ignored:W.parts.length-t.length,with_errors_original:t.filter(o=>o.original.check.level!=="ok").length,repaired:t.filter(o=>o.repaired).length,with_errors_now:t.filter(o=>o.status!=="ok").length},legend:{open_edge_loops:"R\xE4nder von L\xF6chern im Netz (Kante geh\xF6rt nur zu 1 Fl\xE4che). center_mm/size_mm = Lage und Ausdehnung des Lochs.",non_manifold_clusters:"Kanten mit mehr als 2 Fl\xE4chen (z. B. zwei K\xF6rper ber\xFChren sich an einer Kante, innere W\xE4nde), in 1-mm-Zellen gruppiert.",slivers:"Winzige lose Teilk\xF6rper (Bruchst\xFCcke) im Teil.",inverted_bodies:"Geschlossene K\xF6rper, deren Normalen nach innen zeigen.",issues:"level bad = verhindert sauberes Slicen, warn = pr\xFCfen, info = harmlos."},parts:t},s=t.filter(o=>o.status!=="ok"),r=[];r.push(`# Compiler-Auswertung: ${On||"Modell"}`,""),r.push("## Auftrag an Claude",""),r.push("Du bekommst die Netzpr\xFCfung meines Jannis-CAD-Compilers f\xFCr ein 3D-Druck-Modell (Bambu Lab A1, PLA, 0,4-mm-D\xFCse). Die Original-STEP-Datei h\xE4nge ich an."),r.push("1. Erkl\xE4re f\xFCr jedes Teil mit Status `bad` oder `warn`, was der Fehler konstruktiv bedeutet und ob er den Druck st\xF6rt."),r.push("2. Korrigiere die Ursachen direkt in der STEP-Geometrie (B-Rep, z. B. mit OCP/CadQuery), nicht nur im Dreiecksnetz. Nutze die Orte in `defects` (mm, Koordinaten der STEP-Datei)."),r.push("3. \xC4ndere keine Ma\xDFe, Radien oder Lochkanten, die nicht betroffen sind. Teile mit Status `ok` bleiben unver\xE4ndert."),r.push("4. Liefere eine neue STEP-Datei mit gleicher Baugruppenstruktur und Namen, plus eine kurze Liste, was du wo ge\xE4ndert hast. Pr\xFCfe vorher: 0 offene Kanten, 0 nicht-mannigfaltige Kanten pro Druckteil.",""),r.push("## \xDCbersicht",""),r.push(`Teile: ${i.summary.parts} \xB7 mit Fehlern (Original): ${i.summary.with_errors_original} \xB7 repariert: ${i.summary.repaired} \xB7 mit Fehlern jetzt: ${i.summary.with_errors_now} \xB7 Verschwei\xDF-Toleranz ${n} mm`,""),s.length||r.push("Alle Teile sind wasserdicht und mannigfaltig.","");for(let o of s){let a=o.repaired||o.original;r.push(`### ${o.name} \u2013 ${o.status}${o.repaired?" (nach Reparatur)":""}`),o.step_path&&r.push(`STEP-Pfad: ${o.step_path}`);for(let c of a.check.issues)c.level!=="ok"&&r.push(`- [${c.level}] ${c.text}`);let l=a.defects;if(l){for(let c of l.open_edge_loops.items.slice(0,5))r.push(`  - Loch bei (${c.center_mm.join(", ")}) mm, Gr\xF6\xDFe ${c.size_mm.join(" \xD7 ")} mm, ${c.edges} Kanten`);for(let c of l.non_manifold_clusters.items.slice(0,5))r.push(`  - Nicht-mannigfaltig bei (${c.center_mm.join(", ")}) mm, ${c.edges} Kanten, bis ${c.faces_at_edge} Fl\xE4chen je Kante`);for(let c of l.slivers.items.slice(0,3))r.push(`  - Splitter bei (${c.center_mm.join(", ")}) mm, ${c.triangles} Dreiecke`);for(let c of l.inverted_bodies.items.slice(0,3))r.push(`  - Umgedrehter K\xF6rper bei (${c.center_mm.join(", ")}) mm`)}if(o.repaired&&o.repaired.log.length){r.push("  Reparaturprotokoll:");for(let c of o.repaired.log)r.push(`    ${c}`)}r.push("")}return r.push("## Daten (JSON)","","```json",JSON.stringify(i,null,1),"```",""),r.join(`
`)}U("#cp-claude").onclick=()=>{if(!W.parts.length){st("Keine Datei ge\xF6ffnet");return}if(!xs().length){st("Alle Teile sind ausgeblendet");return}Ri("Erstelle Compiler-Auswertung \u2026"),setTimeout(()=>{try{Hp(`${Nr()}_compiler-auswertung.md`,"text/markdown",ey())}catch(n){console.error(n),st("Export fehlgeschlagen: "+n.message,5e3)}finally{_s()}},30)};window.__cad.compilerExport=ey;window.__cad.compiler={inspectGeometry:ds,repairGeometry:cl,repairPart:Zp,restorePart:Kp,runCompilerCheck:Ml,buildReportData:()=>zp()};function Bu(){let n=!Bs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));for(let e of[U("#fab-explode"),U("#spin-explode")])e.classList.toggle("on",n),e.setAttribute("aria-label",n?"Explosion ausschalten":"Explosion einschalten")}function ty(){if(!W.parts.length)return;let n=!Bs&&(W.explode>0||(W.units||[]).some(e=>e.animate&&e.explodeMode!=="fixed"));n?(W.explode>0&&(Ap=W.explode),Bs=!0,W.explode=0):(Bs=!1,W.explode=Ap||50),U("#sl-explode2").value=W.explode,Lr(),Bu(),st(n?"Explosion aus":"Explosion an",1200)}U("#fab-explode").onclick=ty;U("#spin-explode").onclick=ty;for(let n of["#sl-explode2"])U(n).addEventListener("input",()=>{Bs=!1,Bu()});window.__cad.getRec=()=>Zt;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
